"use client";

export function BtnPrint({ text = "Tipărește 🖨️" }: { text?: string }) {
  return (
    <button onClick={() => window.print()} className="rounded-2xl bg-mov px-4 py-2 font-bold text-white shadow print:hidden">{text}</button>
  );
}
