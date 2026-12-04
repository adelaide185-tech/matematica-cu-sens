import { BaraCont } from "@/componente/BaraCont";

/** Lecții, teste și formule: aceeași temă caldă ca zona elevului; le folosesc și profesorii. */
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`font-nunito zona-elev min-h-screen bg-crem tabular-nums text-cerneala print:bg-white`}>
      <div className="print:hidden"><BaraCont /></div>
      {children}
    </div>
  );
}
