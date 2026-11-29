import "server-only";
import type { Prisma, Tema } from "@prisma/client";
import { db } from "./db";
import type { Sesiune } from "./sesiune-token";
import { curata } from "@/motor/calcul/config";
import { genereazaCalcul, hash } from "@/motor/calcul/generator";
import type { ConfigCalcul, ExCalcul } from "@/motor/calcul/tipuri";

/** hash simplu al unui text (id de elev) → întreg */
function hashText(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

/** Exercițiile temei pentru un elev: aceleași pentru toți sau (seed null) diferite pentru fiecare elev. */
export function exercitiiTema(tema: Pick<Tema, "config" | "seed">, elevId: string): { cfg: ConfigCalcul; exercitii: ExCalcul[] } {
  const cfg = curata((tema.config ?? {}) as Record<string, unknown>);
  const c = tema.seed === null ? { ...cfg, seed: hash(cfg.seed, hashText(elevId)) % 2 ** 31, inlocuiri: {} } : cfg;
  return { cfg: c, exercitii: genereazaCalcul(c).exercitii };
}

/** Temele pe care le vede un elev: ale claselor în care e înscris și cele primite personal. */
export function filtruTemeElev(elevId: string, mecanici: string[] = ["calcul", "antrenament"]): Prisma.TemaWhereInput {
  return { mecanica: { in: mecanici }, OR: [{ elevId }, { elevId: null, clasa: { elevi: { some: { elevId } } } }] };
}

export async function temaPentruElev(cod: string, elevId: string) {
  return db.tema.findFirst({ where: { cod: cod.toUpperCase(), ...filtruTemeElev(elevId, ["calcul"]) } });
}

/** Configurația unei teme de tip „antrenament” (noțiuni + nivel + nr. exerciții). */
export interface ConfigTemaAntrenament {
  clasa: number;
  subiecte: string[];
  nivel: "usor" | "mediu" | "provocare";
  n: number;
  /** nivelul se adaptează fiecărui elev după stăpânire (AI Memory Engine) */
  adaptiv?: boolean;
}

/** Linkul care pornește direct sesiunea (temă, recomandare). */
export function linkSesiune(c: { clasa: number; subiecte: string[]; nivel: string; n: number }, extra: { tema?: string; sursa?: string } = {}): string {
  const q = new URLSearchParams({ clasa: String(c.clasa), subiecte: c.subiecte.join(","), nivel: c.nivel, n: String(c.n) });
  if (extra.tema) q.set("tema", extra.tema);
  if (extra.sursa) q.set("sursa", extra.sursa);
  return `/elev/antrenament/porneste?${q}`;
}

/** Grupele (clasele) unui profesor; administratorul vede toate clasele școlii. */
export function filtruClaseProfesor(s: Sesiune): Prisma.ClasaWhereInput {
  return s.rol === "ADMIN_SCOALA" ? { scoalaId: s.scoalaId } : { profesori: { some: { id: s.id } } };
}

/** Temele unui profesor; administratorul vede toate temele din școală. */
export function filtruTemeProfesor(s: Sesiune): Prisma.TemaWhereInput {
  return s.rol === "ADMIN_SCOALA" ? { profesor: { scoalaId: s.scoalaId } } : { profesorId: s.id };
}

export const steleDinProcent = (p: number) => (p >= 90 ? 3 : p >= 70 ? 2 : p >= 50 ? 1 : 0);
