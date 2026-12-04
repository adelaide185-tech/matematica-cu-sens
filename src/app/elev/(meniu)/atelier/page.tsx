import Link from "next/link";

/**
 * Atelierul interactiv: manipulative digitale (metoda Concret → Desen → Simbol).
 * Copilul construiește singur răspunsul: trage, mută, colorează, desenează. Merge pe tabletă și pe tabla interactivă.
 */
const UNELTE = [
  { href: "/elev/atelier/bare", icon: "📏", titlu: "Model în bare", text: "Desenează problema (Singapore Math): trage segmentele, apoi află „?”.", culoare: "#6a59a7", clase: "I–IV" },
  { href: "/elev/atelier/blocuri", icon: "🧱", titlu: "Blocuri U / Z / S", text: "Construiește numere, adună cu schimb (10 U → 1 Z), scade cu împrumut.", culoare: "#2f6fd1", clase: "I–III" },
  { href: "/elev/atelier/axa", icon: "🐸", titlu: "Axa numerelor", text: "Sari din 10 în 10 și din 1 în 1; înmulțirea ca salturi egale.", culoare: "#2e9e5b", clase: "I–III" },
  { href: "/elev/atelier/degete", icon: "✋", titlu: "Finger Math", text: "Zecile pe mâna stângă, unitățile pe dreapta; la clasa a II-a, sutele pe jetoane (10–1000).", culoare: "#e07a1f", clase: "I–II" },
  { href: "/elev/atelier/fractii", icon: "🍕", titlu: "Fracții: colorează", text: "Colorează exact 1/4, 2/3, 3/8 dintr-o figură.", culoare: "#e0483e", clase: "II–IV" },
  { href: "/elev/atelier/ceas", icon: "🕒", titlu: "Ceasul", text: "Trage acele ceasului la ora cerută.", culoare: "#4f4183", clase: "I–III" },
  { href: "/elev/atelier/bani", icon: "🪙", titlu: "Magazinul", text: "Trage bancnotele și monedele potrivite ca să plătești exact.", culoare: "#b38f00", clase: "I–III" },
];

export default function Atelier() {
  return (
    <main className="mx-auto max-w-5xl px-4 pb-12">
      <div className="py-4"><Link href="/elev" className="text-mov underline">← Meniul</Link></div>
      <h1 className="text-center text-3xl font-bold text-mov sm:text-4xl">🧩 Atelierul interactiv</h1>
      <p className="mx-auto mt-2 max-w-2xl text-center text-lg text-gray-700">
        Aici nu alegi răspunsul — îl <b>construiești</b>: tragi blocuri, desenezi bare, muți acele ceasului, plătești cu bani.
        Merge și la tabla din clasă.
      </p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {UNELTE.map((u) => (
          <Link key={u.href} href={u.href} className="rounded-3xl bg-hartie p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl" style={{ borderTop: `8px solid ${u.culoare}` }}>
            <div className="text-5xl" aria-hidden>{u.icon}</div>
            <h2 className="mt-2 text-2xl font-bold" style={{ color: u.culoare }}>{u.titlu}</h2>
            <p className="mt-1 text-gray-600">{u.text}</p>
            <p className="mt-2 text-xs font-semibold text-gray-500">Clasele {u.clase}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
