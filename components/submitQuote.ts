export type QuoteStatus = "idle" | "sending" | "success" | "error";

export type QuoteResult =
  | { ok: true }
  | { ok: false; error: "validation" | "unavailable" | "delivery" | "network"; fields?: string[] };

/** Posts a Request a Quote form to /api/quote. Resolves `ok: true` only once the server accepts it. */
export async function submitQuote(form: HTMLFormElement, lang: "en" | "ar"): Promise<QuoteResult> {
  const data = Object.fromEntries(new FormData(form).entries());
  try {
    const response = await fetch("/api/quote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, lang }),
    });
    const result = (await response.json().catch(() => null)) as QuoteResult | null;
    if (response.ok && result?.ok) return { ok: true };
    if (result && !result.ok) return result;
    return { ok: false, error: "delivery" };
  } catch {
    return { ok: false, error: "network" };
  }
}
