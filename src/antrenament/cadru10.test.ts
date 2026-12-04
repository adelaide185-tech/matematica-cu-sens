import { describe, expect, test } from "vitest";
import { subiect } from "./registru";
import { Rng } from "@/motor/rng";

describe("op.cadru10 interactiv: copilul pune / taie bulinele cu click, apoi scrie rezultatul", () => {
  const s = subiect("op.cadru10")!;
  test("bulinele încap în cadre, iar răspunsul e cel corect", () => {
    let interactive = 0;
    for (const nivel of ["usor", "mediu", "provocare"] as const) {
      for (let seed = 1; seed <= 300; seed++) {
        const e = s.exercitiu(new Rng(seed), nivel, 1);
        const m = e.mecanica;
        if (m.tip !== "cadru10" || !m.interactiv) continue;
        interactive++;
        expect(e.raspuns.tip).toBe("numar"); // copilul scrie singur rezultatul
        const cadre = m.cadre ?? 1;
        const maxBuline = m.operatie === "+" ? m.a + m.b : m.a;
        expect(maxBuline, e.enunt).toBeLessThanOrEqual(cadre * 10);
        const v = e.raspuns.tip === "numar" ? e.raspuns.valoare : NaN;
        expect(v, e.enunt).toBe(m.lipsa ? m.b : m.operatie === "+" ? m.a + m.b : m.a - m.b);
        expect(m.b, e.enunt).toBeGreaterThan(0); // copilul are mereu cel puțin o atingere de făcut
      }
    }
    expect(interactive).toBeGreaterThan(600);
  });
});
