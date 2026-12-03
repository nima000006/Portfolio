import { env } from "node:process";

const maxBodyBytes = 24 * 1024;
const invalidMessage = "Enter your name, a valid email address, and a message.";
const unavailableMessage = "The contact form is unavailable. Please use the email link.";

function reply(status, message, headers = {}) {
  return Response.json(
    { ok: status === 200, message },
    { status, headers: { "Cache-Control": "no-store", ...headers } },
  );
}

async function readJson(request) {
  const size = request.headers.get("content-length");
  if (size !== null && Number(size) > maxBodyBytes) return { tooLarge: true };
  const reader = request.body?.getReader();
  if (!reader) return {};
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let bytes = 0;
  let text = "";

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > maxBodyBytes) {
        await reader.cancel().catch(() => {});
        return { tooLarge: true };
      }
      text += decoder.decode(value, { stream: true });
    }
    return { data: JSON.parse(text + decoder.decode()) };
  } catch {
    return {};
  } finally {
    reader.releaseLock();
  }
}

function validate(data) {
  if (!data || typeof data !== "object" || Array.isArray(data)) return;
  if (data.website !== undefined && data.website !== "") return;
  if (![data.name, data.email, data.message].every((field) => typeof field === "string")) {
    return;
  }

  const name = data.name.trim();
  const email = data.email.trim();
  const message = data.message.trim();
  if (!name || name.length > 100 || /[\r\n]/.test(name)) return;
  if (email.length > 254 || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)) return;
  if (!message || message.length > 4000) return;

  return { name, email, message };
}

export default {
  async fetch(request) {
    if (request.method !== "POST") {
      return reply(405, "Use POST to submit the contact form.", { Allow: "POST" });
    }
    const origin = request.headers.get("origin");
    const site = request.headers.get("sec-fetch-site");
    if ((origin && origin !== new URL(request.url).origin) || site === "cross-site") {
      return reply(403, "Submit the form from this portfolio.");
    }
    const contentType = request.headers.get("content-type")?.split(";", 1)[0].trim();
    if (contentType?.toLowerCase() !== "application/json") {
      return reply(415, "The contact form requires JSON.");
    }

    const { data, tooLarge } = await readJson(request);
    if (tooLarge) return reply(413, "The message is too long.");
    const fields = validate(data);
    if (!fields) return reply(400, invalidMessage);

    const formId = env.CONTACT_FORM_ID?.trim();
    if (!formId || !/^[a-zA-Z0-9]{6,32}$/.test(formId)) {
      return reply(503, unavailableMessage);
    }

    try {
      const upstream = await fetch(`https://formspree.io/f/${formId}`, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(fields),
        redirect: "error",
        signal: AbortSignal.timeout(8000),
      });
      if (upstream.status === 429) {
        return reply(429, "Too many submissions. Wait a minute or use the email link.");
      }
      if (!upstream.ok) return reply(502, unavailableMessage);

      // Formspree's public AJAX client identifies success by its JSON "next" field.
      // Never use the returned URL or disclose it to visitors.
      const result = await upstream.json();
      if (!result || typeof result.next !== "string" || !result.next ||
          typeof result.error === "string" || Array.isArray(result.errors)) {
        return reply(502, unavailableMessage);
      }
      return reply(200, "Your message was accepted for delivery.");
    } catch {
      return reply(502, unavailableMessage);
    }
  },
};
