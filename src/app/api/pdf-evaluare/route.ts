import { NextRequest } from "next/server";
import { pdfDinPagina, verificaProfesor } from "@/lib/pdf";
import { hartaClasa } from "@/continut/evaluare-initiala/harta";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** PDF-ul evaluării inițiale pe hârtie: ?clasa=1–5&varianta=1–3&mod=fisa|barem|ambele */
export async function GET(req: NextRequest) {
  const interzis = await verificaProfesor(req);
  if (interzis) return interzis;
  const sp = req.nextUrl.searchParams;
  const clasa = Number(sp.get("clasa"));
  const h = hartaClasa(clasa);
  if (!h) return new Response("Clasă necunoscută.", { status: 400 });
  const varianta = [1, 2, 3].includes(Number(sp.get("varianta"))) ? Number(sp.get("varianta")) : 1;
  const m = sp.get("mod");
  const mod = m === "barem" || m === "ambele" ? m : "fisa";
  const q = (extra: string) => `/profesor/evaluare-initiala/${clasa}/hartie?varianta=${varianta}&mod=${mod}&${extra}`;
  const nume = mod === "fisa" ? "fisa-copil" : mod === "barem" ? "barem-punctaj" : "fisa-si-barem";
  return pdfDinPagina(req, q("pdf=1"), q("tipareste=1"), `evaluare-initiala-clasa-${clasa}-varianta-${varianta}-${nume}.pdf`);
}
