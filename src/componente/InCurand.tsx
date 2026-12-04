import Image from "next/image";
import Link from "next/link";
import { MASCOTA_PORTRET } from "@/componente/Mascota";

export { ENGLEZA_DESCHISA } from "@/lib/cursuri";

export function InCurand({ curs, text }: { curs: string; text: string }) {
  return (
    <main className="fundal-fabrica flex min-h-screen flex-col items-center justify-center gap-6 px-4 py-10 text-center">
      <Image src={MASCOTA_PORTRET} alt="Sclipici, mascota Fabricii de Inteligență" width={315} height={428} className="portret-mascota h-auto w-[180px] rounded-[2rem]" />
      <span className="rounded-full bg-galben px-5 py-2 text-xl font-extrabold tracking-wide text-mov-inchis shadow">ÎN CURÂND</span>
      <h1 className="text-3xl font-bold text-violet-inchis sm:text-4xl">{curs}</h1>
      <p className="max-w-md text-lg text-gray-700">{text}</p>
      <Link href="/" className="rounded-2xl bg-mov px-5 py-3 font-bold text-white shadow hover:bg-mov-inchis">← Înapoi la cursuri</Link>
    </main>
  );
}
