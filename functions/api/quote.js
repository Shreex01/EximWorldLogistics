import { quoteAccepted, quoteRecipient, quoteSchema, quoteSubject, quoteText } from "../../server/quote.js";

function reply(status, message) {
  return Response.json({ message }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get("Origin");
  if (origin && origin !== new URL(request.url).origin) {
    return reply(403, "Submit your request from the Exim World website.");
  }
  if (request.headers.get("Content-Type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return reply(415, "Send quote details as JSON.");
  }

  let details;
  try {
    const reader = request.body?.getReader();
    const decoder = new TextDecoder("utf-8", { fatal: true });
    let size = 0;
    let body = "";
    if (reader) {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        size += value.byteLength;
        if (size > 10_240) {
          await reader.cancel().catch(() => {});
          return reply(413, "The request is too large. Shorten the shipment details and try again.");
        }
        body += decoder.decode(value, { stream: true });
      }
    }
    details = JSON.parse(body + decoder.decode());
  } catch {
    return reply(400, "The quote request could not be read. Check the shipment details and try again.");
  }

  const parsed = quoteSchema.safeParse(details);
  if (!parsed.success) {
    return reply(400, parsed.error.issues[0]?.message || "Check the shipment details and try again.");
  }

  const { QUOTE_EMAIL_ACCOUNT_ID, QUOTE_EMAIL_API_TOKEN, QUOTE_EMAIL_FROM } = env;
  if (!QUOTE_EMAIL_ACCOUNT_ID || !QUOTE_EMAIL_API_TOKEN || !QUOTE_EMAIL_FROM) {
    return reply(503, "Quote email is temporarily unavailable.");
  }

  try {
    const response = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${QUOTE_EMAIL_ACCOUNT_ID}/email/sending/send`,
      {
        method: "POST",
        headers: { Authorization: `Bearer ${QUOTE_EMAIL_API_TOKEN}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: QUOTE_EMAIL_FROM,
          to: quoteRecipient,
          subject: quoteSubject,
          text: quoteText(parsed.data),
        }),
        signal: AbortSignal.timeout(10_000),
      },
    );
    const result = await response.json();
    if (response.ok && result.success && (result.result?.delivered?.length || result.result?.queued?.length)) {
      return reply(202, quoteAccepted);
    }
    console.error("Quote email rejected:", response.status, result.errors?.map(({ code }) => code));
  } catch {
    console.error("Quote email provider could not be reached.");
  }

  return reply(502, "We couldn't deliver your quote request right now.");
}
