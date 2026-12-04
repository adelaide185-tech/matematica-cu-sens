import { NextRequest, NextResponse } from "next/server";
import { textAI } from "@/servicii/llm";

export const dynamic = "force-dynamic";

const SISTEM =
  "Ești un învățător răbdător pentru copii de 7–10 ani, în limba română, cu diacritice. " +
  "Explici o greșeală de calcul în 3–4 propoziții scurte, calde, fără a da direct rezultatul final. " +
  "Folosești imagini concrete (bețișoare, blocuri de zeci și unități, salturi pe axa numerelor, grupe egale). Fără liste, fără emoji.";

/** Reformularea AI a explicației (opțională). Fără ANTHROPIC_API_KEY întoarce { text: null }. */
export async function POST(req: NextRequest) {
  const b = await req.json().catch(() => null);
  const t = (x: unknown, n: number) => String(x ?? "").slice(0, n);
  if (!b) return NextResponse.json({ text: null });
  const prompt =
    `Exercițiul: ${t(b.enunt, 200)}\nCalculul: ${t(b.fapt, 30)}\nTipul greșelii copilului: ${t(b.eroare, 30)}\n` +
    `Rezolvarea pas cu pas (pentru tine, nu o copia): ${(Array.isArray(b.pasi) ? b.pasi : []).slice(0, 8).map((p: unknown) => t(p, 200)).join(" | ")}\n` +
    "Explică altfel, ca să înțeleagă copilul unde a greșit și cum să gândească.";
  return NextResponse.json({ text: await textAI(SISTEM, prompt, 300) });
}
