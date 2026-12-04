import { NextRequest, NextResponse } from "next/server";
import type { Prisma } from "@prisma/client";
import { db, dbConfigurata } from "@/lib/db";
import { sesiuneCurenta } from "@/lib/auth";
import { verdicte, type RezultatExercitiu } from "@/antrenament/sesiune";
import { subiect } from "@/antrenament/registru";
import { actualizeazaStapanire } from "@/servicii/memorie";
import { steleDinProcent } from "@/lib/teme";

export const dynamic = "force-dynamic";

/** Ultima sesiune neterminată a utilizatorului (pentru „Continuă de unde ai rămas”). */
export async function GET() {
  const s = dbConfigurata ? await sesiuneCurenta() : null;
  if (!s) return NextResponse.json({ conectat: false });
  const ses = await db.sesiuneJoc.findFirst({ where: { elevId: s.id, stare: { in: ["in_curs", "pauza"] } }, orderBy: { actualizat: "desc" } });
  return NextResponse.json({ conectat: true, sesiune: ses });
}

function configValida(c: unknown): c is { clasa: number; nivel: string; subiecte: string[]; n: number; seed: number } {
  const x = c as Record<string, unknown>;
  return Boolean(
    x && [1, 2, 3, 4, 5].includes(Number(x.clasa)) && ["usor", "mediu", "provocare"].includes(String(x.nivel)) &&
      Array.isArray(x.subiecte) && x.subiecte.length > 0 && x.subiecte.length <= 40 && x.subiecte.every((id) => typeof id === "string" && subiect(id)) &&
      Number.isInteger(x.n) && Number(x.n) >= 1 && Number(x.n) <= 100 && Number.isInteger(x.seed) &&
      (x.temaId === undefined || (typeof x.temaId === "string" && x.temaId.length < 40)),
  );
}

function rezultateValide(r: unknown): r is RezultatExercitiu[] {
  return Array.isArray(r) && r.length <= 100 && r.every((x) => x && typeof x.subiectId === "string" && Number.isInteger(x.incercari) && x.incercari >= 1 && x.incercari <= 20);
}

/** Creează sau actualizează sesiunea (pauză, progres, final). */
export async function PUT(req: NextRequest) {
  const s = dbConfigurata ? await sesiuneCurenta() : null;
  if (!s) return NextResponse.json({ salvat: false });
  const b = await req.json().catch(() => null);
  if (!b || !configValida(b.config) || !rezultateValide(b.rezultate)) return NextResponse.json({ eroare: "date invalide" }, { status: 400 });
  const stare = ["in_curs", "pauza", "terminata"].includes(b.stare) ? b.stare : "in_curs";
  const pozitie = Math.max(0, Math.min(Number(b.config.n), Number(b.pozitie) || 0));
  const date = { config: b.config as Prisma.InputJsonValue, rezultate: b.rezultate as unknown as Prisma.InputJsonValue, pozitie, stare };

  let id: string;
  if (typeof b.id === "string") {
    const existenta = await db.sesiuneJoc.findFirst({ where: { id: b.id, elevId: s.id } });
    if (!existenta) return NextResponse.json({ eroare: "sesiune negăsită" }, { status: 404 });
    if (existenta.stare === "terminata") return NextResponse.json({ salvat: true, id: existenta.id });
    await db.sesiuneJoc.update({ where: { id: b.id }, data: date });
    id = b.id;
  } else {
    // o singură sesiune deschisă: celelalte neterminate se închid
    await db.sesiuneJoc.updateMany({ where: { elevId: s.id, stare: { in: ["in_curs", "pauza"] } }, data: { stare: "terminata" } });
    id = (await db.sesiuneJoc.create({ data: { ...date, elevId: s.id } })).id;
  }

  if (stare === "terminata") await inregistreaza(s.id, b.config, b.rezultate);
  return NextResponse.json({ salvat: true, id });
}

const scurt = (x: unknown, n: number) => (typeof x === "string" ? x.slice(0, n) : null);

/**
 * Sesiunea terminată devine evenimente de învățare: stăpânirea pe noțiune (AI Memory Engine, cu dată de
 * repetare), puncte de logică și, dacă sesiunea e o temă de la profesor, încercarea temei.
 */
async function inregistreaza(elevId: string, config: { temaId?: string; sursa?: string }, rezultate: RezultatExercitiu[]) {
  const acum = new Date();
  let tema: { id: string } | null = null;
  if (config.temaId) {
    tema = await db.tema.findFirst({
      where: { id: config.temaId, mecanica: "antrenament", OR: [{ elevId }, { elevId: null, clasa: { elevi: { some: { elevId } } } }] },
      select: { id: true },
    });
  }
  const sursa = tema ? "tema" : config.sursa === "recomandare" ? "recomandare" : "antrenament";
  const v = verdicte(rezultate);
  const existente = await db.stapanire.findMany({ where: { elevId, competenta: { in: v.map((x) => x.subiectId) } } });
  const ops: Prisma.PrismaPromise<unknown>[] = v.map((x) => {
    const cur = existente.find((e) => e.competenta === x.subiectId);
    const obs = rezultate.filter((r) => r.subiectId === x.subiectId).map((r) => ({ corect: r.incercari === 1, incercari: r.incercari, cuAjutor: r.cuAjutor }));
    const nou = actualizeazaStapanire(cur, obs, acum);
    return db.stapanire.upsert({
      where: { elevId_competenta: { elevId, competenta: x.subiectId } },
      create: { elevId, competenta: x.subiectId, ...nou },
      update: nou,
    });
  });
  ops.push(db.utilizator.update({ where: { id: elevId }, data: { puncteLogica: { increment: v.reduce((t, x) => t + x.dinPrima, 0) } } }));
  ops.push(db.evenimentInvatare.createMany({
    data: rezultate.map((r) => ({
      elevId, subiect: r.subiectId, sursa, temaId: tema?.id ?? null,
      corect: r.incercari === 1, incercari: r.incercari, cuAjutor: Boolean(r.cuAjutor),
      eroare: scurt(r.eroare, 30), fapt: scurt(r.fapt, 30), raspunsDat: scurt(r.gresit, 20),
      timpMs: Math.max(0, Math.min(Math.round(Number(r.timpMs) || 0), 3_600_000)), la: acum,
    })),
  }));
  if (tema) {
    const corecte = rezultate.filter((r) => r.incercari === 1).length;
    const timp = rezultate.reduce((t, r) => t + Math.max(0, Number(r.timpMs) || 0), 0);
    ops.push(db.incercare.create({
      data: {
        elevId, temaId: tema.id, mecanica: "antrenament", inceput: new Date(acum.getTime() - Math.min(timp, 86_400_000)), terminat: acum,
        corecte, total: rezultate.length, stele: steleDinProcent((100 * corecte) / Math.max(1, rezultate.length)),
      },
    }));
  }
  await db.$transaction(ops);
}
