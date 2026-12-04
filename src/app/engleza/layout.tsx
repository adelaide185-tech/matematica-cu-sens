import { ENGLEZA_DESCHISA, InCurand } from "@/componente/InCurand";

export default function LayoutEngleza({ children }: { children: React.ReactNode }) {
  if (!ENGLEZA_DESCHISA) return <InCurand curs="🇬🇧 Engleză · English 4–6 ani" text="Pregătim cuvinte, cântece și jocuri în engleză pentru cei mici. Cursul se deschide în curând!" />;
  return children;
}
