import { Suspense } from "react";
import { notFound } from "next/navigation";
import { TESTE_CLASA_2, testClasa2 } from "@/continut/clasa-2/teste";
import { RulareTest } from "./RulareTest";

export function generateStaticParams() {
  return TESTE_CLASA_2.map((t) => ({ clasa: "2", test: t.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ test: string }> }) {
  const { test } = await params;
  return { title: `${testClasa2(test)?.titlu ?? "Test"} · Matematică cu Sens` };
}

export default async function PaginaTest({ params }: { params: Promise<{ clasa: string; test: string }> }) {
  const { clasa, test } = await params;
  if (clasa !== "2" || !testClasa2(test)) notFound();
  return (
    <Suspense fallback={<p className="p-8 text-center">Se încarcă testul…</p>}>
      <RulareTest id={test} />
    </Suspense>
  );
}
