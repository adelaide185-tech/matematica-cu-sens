import { VizualExercitiu } from "@/antrenament/mecanici/Mecanici";
import type { Vizual } from "@/domeniu/teorie";

/** Desenul unei secțiuni de teorie (aceleași componente ca în exerciții). */
export function Desen({ v }: { v: Vizual }) {
  return (
    <figure className="my-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-mov/10 break-inside-avoid">
      <VizualExercitiu m={v.m} indiciu={v.indiciu ?? 0} rezolvat />
      {v.legenda && <figcaption className="mt-2 text-center text-sm font-semibold text-gray-600">{v.legenda}</figcaption>}
    </figure>
  );
}
