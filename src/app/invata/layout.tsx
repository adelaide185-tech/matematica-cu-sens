import { Nunito } from "next/font/google";
import { BaraCont } from "@/componente/BaraCont";

const nunito = Nunito({ subsets: ["latin", "latin-ext"], weight: ["500", "600", "700", "800"], display: "swap" });

/** Lecții, teste și formule: aceeași temă caldă ca zona elevului; le folosesc și profesorii. */
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${nunito.className} zona-elev min-h-screen bg-crem tabular-nums text-cerneala print:bg-white`}>
      <div className="print:hidden"><BaraCont /></div>
      {children}
    </div>
  );
}
