import { ENGLEZA_DESCHISA, InCurand } from "@/componente/InCurand";

export default function LayoutFiseEngleza({ children }: { children: React.ReactNode }) {
  if (!ENGLEZA_DESCHISA) return <InCurand curs="🇬🇧 Fișe English 4–6 ani" text="Generatorul de fișe pentru educatoare se deschide odată cu cursul de Engleză." />;
  return children;
}
