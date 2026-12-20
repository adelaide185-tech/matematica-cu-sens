import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { hartaClasa, HARTI } from "@/continut/evaluare-initiala/harta";
import { FisaHartie } from "../FisaHartie";

export function generateStaticParams() {
  return Object.keys(HARTI).map((clasa) => ({ clasa }));
}

export async function generateMetadata({ params }: { params: Promise<{ clasa: string }> }): Promise<Metadata> {
  const { clasa } = await params;
  return { title: `Evaluare inițială pe hârtie · ${hartaClasa(Number(clasa))?.nume ?? ""} · Mate cu Sens` };
}

/** Evaluarea inițială de tipărit: ?varianta=1|2|3&mod=fisa|barem|ambele */
export default async function PaginaHartie({ params }: { params: Promise<{ clasa: string }> }) {
  const { clasa } = await params;
  if (!hartaClasa(Number(clasa))) notFound();
  return (
    <Suspense fallback={<p className="p-8 text-center">Se pregătește fișa…</p>}>
      <FisaHartie clasa={Number(clasa)} />
    </Suspense>
  );
}
