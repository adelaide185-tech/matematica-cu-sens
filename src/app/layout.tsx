import type { Metadata } from "next";
import "./fonturi.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Matematică cu Sens · Fabrica de Inteligență",
  description: "Fișe de lucru și jocuri de matematică pentru clasele I–V, aliniate cu programa școlară.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ro">
      <body className="antialiased">{children}</body>
    </html>
  );
}
