"use server";

import { revalidatePath } from "next/cache";
import { Prisma } from "@prisma/client";
import { db } from "./db";
import { cereRol, hashParola, parolaTemporara } from "./auth";
import { filtruClaseProfesor } from "./teme";
import { subiect } from "@/antrenament/registru";
import { analizeaza, rezumatText } from "@/servicii/interventii";
import { textAI } from "@/servicii/llm";

export interface StareActiune {
  eroare?: string;
  ok?: string;
  cont?: { nume: string; prenume: string; email: string; parola: string | null; copil: string };
  cod?: string;
}

const LITERE = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
function codNou(): string {
  const r = new Uint32Array(6);
  crypto.getRandomValues(r);
  return Array.from(r, (x) => LITERE[x % LITERE.length]).join("");
}

export interface DateTemaAntrenament {
  titlu: string;
  /** „clasa:<id>” sau „elev:<id>” */
  tinta: string;
  clasa: number;
  subiecte: string[];
  nivel: "usor" | "mediu" | "provocare";
  n: number;
  adaptiv: boolean;
  termen: string | null;
}

/** Temă de tip joc/antrenament (noțiuni din programă), pentru o clasă sau un elev. */
export async function creeazaTemaAntrenament(d: DateTemaAntrenament): Promise<StareActiune> {
  const s = await cereRol("PROFESOR", "ADMIN_SCOALA");
  const subiecte = [...new Set(d.subiecte)].filter((id) => subiect(id)?.clase.includes(d.clasa as 1)).slice(0, 12);
  if (!subiecte.length) return { eroare: "Alege cel puțin o noțiune." };
  if (!["usor", "mediu", "provocare"].includes(d.nivel)) return { eroare: "Nivel invalid." };
  const n = Math.max(5, Math.min(50, Math.round(Number(d.n) || 10)));
  const [fel, id] = d.tinta.split(":");
  let clasaId: string | null = null, elevId: string | null = null;
  if (fel === "clasa") {
    const c = await db.clasa.findFirst({ where: { id, ...filtruClaseProfesor(s) } });
    if (!c) return { eroare: "Alege una dintre clasele tale." };
    clasaId = c.id;
  } else if (fel === "elev") {
    const e = await db.utilizator.findFirst({ where: { id, rol: "ELEV", inscrieri: { some: { clasa: filtruClaseProfesor(s) } } } });
    if (!e) return { eroare: "Alege un elev dintr-o clasă a ta." };
    elevId = e.id;
  } else return { eroare: "Alege clasa sau elevul." };
  const titlu = d.titlu.trim().slice(0, 120) || subiecte.map((x) => subiect(x)!.titlu).join(", ").slice(0, 120);
  const termen = d.termen && /^\d{4}-\d{2}-\d{2}$/.test(d.termen) ? new Date(`${d.termen}T23:59:59`) : null;
  for (let i = 0; i < 5; i++) {
    try {
      const t = await db.tema.create({
        data: {
          cod: codNou(), titlu, profesorId: s.id, clasaId, elevId, mecanica: "antrenament", generatoare: subiecte,
          nivel: "CONSOLIDARE", nrItemi: n, termen,
          config: { clasa: d.clasa, subiecte, nivel: d.nivel, n, adaptiv: Boolean(d.adaptiv) } as Prisma.InputJsonValue,
        },
      });
      revalidatePath("/profesor/clase");
      revalidatePath("/profesor/teme");
      return { ok: `Tema „${titlu}” a fost trimisă.`, cod: t.cod };
    } catch (e) {
      if (!(e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002")) throw e;
    }
  }
  return { eroare: "Încearcă din nou." };
}

/**
 * Cont de părinte legat de un elev din clasa profesorului. Dacă emailul e deja al unui părinte din școală,
 * doar adăugăm copilul (un părinte, mai mulți copii). Parola temporară se arată o singură dată.
 */
export async function creeazaContParinte(_: StareActiune, f: FormData): Promise<StareActiune> {
  const s = await cereRol("PROFESOR", "ADMIN_SCOALA");
  const elevId = String(f.get("elevId") ?? "");
  const email = String(f.get("email") ?? "").trim().toLowerCase();
  const nume = String(f.get("nume") ?? "").trim();
  const prenume = String(f.get("prenume") ?? "").trim();
  const elev = await db.utilizator.findFirst({ where: { id: elevId, rol: "ELEV", inscrieri: { some: { clasa: filtruClaseProfesor(s) } } } });
  if (!elev) return { eroare: "Elevul nu este într-o clasă a ta." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { eroare: "Scrie un email valid pentru părinte." };
  const copil = `${elev.prenume} ${elev.nume}`;
  const existent = await db.utilizator.findUnique({ where: { email } });
  if (existent) {
    if (existent.rol !== "PARINTE" || existent.scoalaId !== elev.scoalaId) return { eroare: "Emailul este folosit deja de un alt tip de cont." };
    await db.legaturaParinte.upsert({ where: { parinteId_elevId: { parinteId: existent.id, elevId } }, create: { parinteId: existent.id, elevId }, update: {} });
    revalidatePath("/profesor/clase");
    return { ok: `${copil} a fost adăugat(ă) în contul de părinte existent (${email}).`, cont: { nume: existent.nume, prenume: existent.prenume, email, parola: null, copil } };
  }
  if (!nume || !prenume) return { eroare: "Completează numele și prenumele părintelui." };
  const parola = parolaTemporara();
  await db.utilizator.create({
    data: {
      email, nume, prenume, rol: "PARINTE", parolaHash: await hashParola(parola), scoalaId: elev.scoalaId,
      copii: { create: { elevId } },
    },
  });
  revalidatePath("/profesor/clase");
  return { ok: "Contul de părinte a fost creat.", cont: { nume, prenume, email, parola, copil } };
}

/** Scoate legătura părinte–copil (contul părintelui rămâne). */
export async function stergeLegaturaParinte(f: FormData) {
  const s = await cereRol("PROFESOR", "ADMIN_SCOALA");
  const parinteId = String(f.get("parinteId") ?? "");
  const elevId = String(f.get("elevId") ?? "");
  const elev = await db.utilizator.findFirst({ where: { id: elevId, rol: "ELEV", inscrieri: { some: { clasa: filtruClaseProfesor(s) } } } });
  if (elev) await db.legaturaParinte.deleteMany({ where: { parinteId, elevId } });
  revalidatePath("/profesor/clase");
}

/** Rezumatul raportului, scris de AI (fără nume de elevi trimise modelului) sau determinist. */
export async function rezumatAI(clasaId: string, zile: number): Promise<{ text: string; ai: boolean }> {
  const s = await cereRol("PROFESOR", "ADMIN_SCOALA");
  const clasa = await db.clasa.findFirst({ where: { id: clasaId, ...filtruClaseProfesor(s) }, include: { elevi: true } });
  if (!clasa) return { text: "Clasa nu este a ta.", ai: false };
  const dela = new Date(Date.now() - Math.max(1, Math.min(365, zile)) * 86400000);
  const ev = await db.evenimentInvatare.findMany({ where: { elevId: { in: clasa.elevi.map((e) => e.elevId) }, la: { gte: dela } } });
  const r = analizeaza(ev);
  const anonim = new Map(clasa.elevi.map((e, i) => [e.elevId, `Elevul ${i + 1}`]));
  const baza = rezumatText(r, (id) => anonim.get(id) ?? "un elev");
  if (!r.totalEvenimente) return { text: baza, ai: false };
  const date = {
    procentGeneral: r.procentGeneral,
    notiuni: r.subiecte.slice(0, 8).map((x) => ({ notiune: x.titlu, procentDinPrima: x.procent, incercari: x.incercari, eleviSub60: x.eleviInDificultate.length })),
    greseli: r.greseli.slice(0, 5).map((g) => ({ tip: g.nume, aparitii: g.n, elevi: g.elevi.length, exemple: g.exemple })),
  };
  const text = await textAI(
    "Ești consilier metodic pentru învățători (clasele I–IV, România), adept al metodei Singapore (concret → desen → simbol). " +
      "Scrii în română, cu diacritice, concis: 1 paragraf de diagnostic, apoi 3 recomandări concrete de intervenție pentru săptămâna viitoare " +
      "(activitate la clasă, material concret, temă scurtă). Fără liste lungi, fără să inventezi date.",
    `Datele clasei ${clasa.nume} din ultimele ${zile} zile:\n${JSON.stringify(date)}`,
    700,
  );
  return text ? { text, ai: true } : { text: baza, ai: false };
}
