import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CLASE_INVATA, clasaDinParam, continutClasa, testDin } from "@/continut/clase";
import { RulareTest } from "./RulareTest";

export function generateStaticParams() {
  return CLASE_INVATA.flatMap((c) => continutClasa(c).teste.map((t) => ({ clasa: String(c), test: t.id })));
}

export async function generateMetadata({ params }: { params: Promise<{ clasa: string; test: string }> }): Promise<Metadata> {
  const { clasa, test } = await params;
  const C = clasaDinParam(clasa);
  return { title: `${(C && testDin(C, test)?.titlu) ?? "Test"} · Matematică cu Sens` };
}

export default async function PaginaTest({ params }: { params: Promise<{ clasa: string; test: string }> }) {
  const { clasa, test } = await params;
  const C = clasaDinParam(clasa);
  if (!C || !testDin(C, test)) notFound();
  return (
    <Suspense fallback={<p className="p-8 text-center">Se încarcă testul…</p>}>
      <RulareTest clasa={C.clasa} id={test} />
    </Suspense>
  );
}
