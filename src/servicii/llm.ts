import "server-only";

/**
 * Stratul AI opțional (v2): dacă în Vercel există ANTHROPIC_API_KEY, textele (explicații pentru copil,
 * rezumatul raportului) sunt reformulate de un model de limbaj. Fără cheie, aplicația folosește
 * explicațiile deterministe — totul funcționează la fel, doar textul e mai „șablon”.
 * Nu trimitem niciodată nume de elevi către model: doar cifre, noțiuni și tipuri de greșeli.
 */
export const aiDisponibil = () => Boolean(process.env.ANTHROPIC_API_KEY);

export async function textAI(sistem: string, prompt: string, maxTokens = 500): Promise<string | null> {
  const cheie = process.env.ANTHROPIC_API_KEY;
  if (!cheie) return null;
  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "content-type": "application/json", "x-api-key": cheie, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({
        model: process.env.AI_MODEL || "claude-haiku-5-5",
        max_tokens: maxTokens,
        system: sistem,
        messages: [{ role: "user", content: prompt }],
      }),
      signal: AbortSignal.timeout(15000),
    });
    if (!r.ok) return null;
    const j = (await r.json()) as { content?: { type: string; text?: string }[] };
    const t = j.content?.filter((c) => c.type === "text").map((c) => c.text).join("\n").trim();
    return t || null;
  } catch {
    return null;
  }
}
