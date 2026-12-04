import Link from "next/link";
import { CLASE_INVATA, type ClasaInvata } from "@/continut/clase";

/**
 * Bara de navigare comună: ← Acasă · Generator de fișe · Generator de calcul · Lecții, teste, barem,
 * plus trecerea între clase (aceleași butoane ca în panoul profesorului).
 */
export function NavInvata({ clasa }: { clasa: ClasaInvata }) {
  const nume = ["", "I", "II"];
  return (
    <nav className="flex flex-wrap items-center gap-2 py-3 text-sm print:hidden" aria-label="Navigare principală">
      <Link href="/" className="rounded-xl px-2 py-1 font-semibold text-mov hover:bg-mov/10">← Acasă</Link>
      <Link href={`/profesor?clasa=${clasa}`} className="rounded-xl bg-white px-3 py-1.5 font-semibold text-mov shadow-sm ring-1 ring-mov/15 hover:bg-mov/5">📄 Generator de fișe</Link>
      <Link href={`/profesor/calcul?clasa=${clasa}`} className="rounded-xl bg-white px-3 py-1.5 font-semibold text-mov shadow-sm ring-1 ring-mov/15 hover:bg-mov/5">🧮 Generator de calcul</Link>
      <Link href={`/invata/${clasa}`} className="rounded-xl bg-mov px-3 py-1.5 font-semibold text-white shadow-sm">📖 Lecții, teste, barem</Link>
      <span className="ml-auto flex items-center gap-1" aria-label="Alege clasa">
        <span className="text-gray-600">Clasa:</span>
        {CLASE_INVATA.map((c) => (
          <Link key={c} href={`/invata/${c}`} aria-current={c === clasa ? "page" : undefined}
            className={`min-w-9 rounded-full px-2.5 py-1 text-center font-bold ${c === clasa ? "bg-mov text-white" : "bg-mov-deschis text-mov hover:bg-mov/20"}`}>{nume[c]}</Link>
        ))}
      </span>
    </nav>
  );
}
