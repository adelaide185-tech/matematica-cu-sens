// Nunito (găzduit local, src/app/fonturi.css): diacritice românești corecte (ș, ț cu virgulă), cifre lizibile pentru copii.

/** Tema zonei elev: font pentru copii, cifre aliniate (tabular-nums), fundal cald anti-oboseală. */
export default function Layout({ children }: { children: React.ReactNode }) {
  return <div className={`font-nunito zona-elev min-h-screen bg-crem tabular-nums text-cerneala`}>{children}</div>;
}
