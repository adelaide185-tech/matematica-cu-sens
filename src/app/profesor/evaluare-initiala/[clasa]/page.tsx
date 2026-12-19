import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { hartaClasa, HARTI } from "@/continut/evaluare-initiala/harta";
import { Evaluare } from "./Evaluare";

export function generateStaticParams() {
  return Object.keys(HARTI).map((clasa) => ({ clasa }));
}

export async function generateMetadata({ params }: { params: Promise<{ clasa: string }> }): Promise<Metadata> {
  const { clasa } = await params;
  return { title: `Evaluare inițială · ${hartaClasa(Number(clasa))?.nume ?? ""} · Mate cu Sens` };
}

export default async function PaginaEvaluare({ params }: { params: Promise<{ clasa: string }> }) {
  const { clasa } = await params;
  if (!hartaClasa(Number(clasa))) notFound();
  return <Evaluare clasa={Number(clasa)} />;
}
