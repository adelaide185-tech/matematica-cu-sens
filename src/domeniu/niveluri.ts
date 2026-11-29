import type { NivelJoc } from "@/antrenament/tipuri";

/** Nivelurile afișate elevului. Intern corespund nivelurilor de joc existente. */
export type NivelElev = "start" | "antrenament" | "campion";

export const NIVEL_ELEV: Record<NivelElev, { nume: string; joc: NivelJoc }> = {
  start: { nume: "Start", joc: "usor" },
  antrenament: { nume: "Antrenament", joc: "mediu" },
  campion: { nume: "Campion", joc: "provocare" },
};

export function nivelJoc(n: NivelElev): NivelJoc {
  return NIVEL_ELEV[n].joc;
}
