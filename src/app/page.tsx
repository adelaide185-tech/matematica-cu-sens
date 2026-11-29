import Link from "next/link";
import Image from "next/image";

export default function Acasa() {
  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-10">
      <Image src="/brand/logo-orizontal.jpg" alt="Fabrica de Inteligență" width={420} height={142} priority className="h-auto w-[300px] sm:w-[420px]" />
      <h1 className="mt-4 text-3xl sm:text-4xl font-bold text-mov text-center">Matematică cu Sens</h1>
      <p className="mt-2 text-center text-lg text-gray-600 max-w-xl">Fișe de lucru și jocuri pentru clasele I–V, aliniate cu programa școlară.</p>

      <div className="mt-10 grid gap-6 sm:grid-cols-3 w-full max-w-5xl">
        <Link href="/profesor/clase" className="group rounded-3xl bg-white p-8 shadow-md ring-2 ring-mov/10 hover:ring-mov transition">
          <div className="text-5xl">📝</div>
          <h2 className="mt-3 text-2xl font-bold text-mov">Sunt profesor</h2>
          <p className="mt-2 text-gray-600">Fișe pe 4 niveluri cu PDF și barem, teme și jocuri pentru clasă, rapoarte cu greșelile frecvente și ce facem.</p>
          <span className="mt-4 inline-block font-semibold text-mov group-hover:underline">Clasele mele →</span>
        </Link>
        <Link href="/elev" className="group rounded-3xl bg-galben-deschis p-8 shadow-md ring-2 ring-galben/40 hover:ring-galben transition">
          <div className="text-5xl">🎮</div>
          <h2 className="mt-3 text-2xl font-bold text-mov">Sunt elev</h2>
          <p className="mt-2 text-gray-700">Exersez, construiesc cu blocuri și bare în Atelier, îmi fac temele. Câștig stele și trofee!</p>
          <span className="mt-4 inline-block font-semibold text-mov group-hover:underline">Hai la joacă →</span>
        </Link>
        <Link href="/parinte" className="group rounded-3xl bg-mov-deschis p-8 shadow-md ring-2 ring-mov/20 hover:ring-mov transition">
          <div className="text-5xl">👪</div>
          <h2 className="mt-3 text-2xl font-bold text-mov">Sunt părinte</h2>
          <p className="mt-2 text-gray-700">Văd progresul copilului, unde greșește și ce să exersăm acasă împreună.</p>
          <span className="mt-4 inline-block font-semibold text-mov group-hover:underline">Copiii mei →</span>
        </Link>
      </div>
    </main>
  );
}
