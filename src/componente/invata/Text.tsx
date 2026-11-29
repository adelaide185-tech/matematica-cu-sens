import { Fragment } from "react";

/** Text cu **îngroșări** (formatul din conținutul lecțiilor). */
export function T({ s }: { s: string }) {
  const parti = s.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parti.map((p, i) => (p.startsWith("**") && p.endsWith("**") ? <strong key={i} className="text-mov-inchis">{p.slice(2, -2)}</strong> : <Fragment key={i}>{p}</Fragment>))}
    </>
  );
}
