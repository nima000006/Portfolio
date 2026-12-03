import { useRef, useState } from "react";
import ContentPage from "../component/ContentPage";
import { profile } from "../profile";

const fieldClass = "mt-2 block w-full min-w-0 rounded-md border border-slate-600 bg-slate-950 px-3 py-2.5 text-base text-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300";
const directLinkClass = "inline-flex break-all text-emerald-300 underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300";

export default function Contact() {
  const [status, setStatus] = useState({ state: "idle", text: "" });
  const inFlight = useRef(false);

  async function sendMessage(event) {
    event.preventDefault();
    if (inFlight.current) return;

    const form = event.currentTarget;
    const values = new FormData(form);
    const payload = {
      name: String(values.get("name") ?? "").trim(),
      email: String(values.get("email") ?? "").trim(),
      message: String(values.get("message") ?? "").trim(),
      website: String(values.get("website") ?? "").trim(),
    };

    if (!payload.name || !payload.email || !payload.message) {
      setStatus({ state: "error", text: "Enter your name, email, and message before sending." });
      return;
    }

    inFlight.current = true;
    setStatus({ state: "sending", text: "Sending your message…" });
    const request = new AbortController();
    const timeout = window.setTimeout(() => request.abort(), 12000);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: request.signal,
      });
      const result = await response.json().catch(() => null);

      if (response.ok && result?.ok === true) {
        form.reset();
        setStatus({ state: "success", text: "Thanks. Your message was accepted for delivery." });
      } else if (response.status === 429) {
        setStatus({ state: "error", text: "Too many attempts. Try again in a few minutes or use email or LinkedIn." });
      } else if (response.status === 503 || response.status === 404 || !result) {
        setStatus({ state: "error", text: "The form is unavailable right now. Please use email or LinkedIn instead." });
      } else {
        setStatus({ state: "error", text: "Your message could not be confirmed. Please use email or LinkedIn instead." });
      }
    } catch {
      setStatus({ state: "error", text: "Your message could not be confirmed. Please use email or LinkedIn instead." });
    } finally {
      clearTimeout(timeout);
      inFlight.current = false;
    }
  }

  return (
    <ContentPage eyebrow="Contact" title="Get in touch" intro={`Based in ${profile.location}. ${profile.relocation}.`}>
      <div className="mt-8 grid items-start gap-5 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <form aria-label="Portfolio contact form" aria-describedby="contact-privacy" onSubmit={sendMessage} className="min-w-0 space-y-5 rounded-xl border border-slate-700 bg-slate-900 p-5 sm:p-6">
          <div>
            <label htmlFor="contact-name" className="text-sm font-semibold">Name</label>
            <input id="contact-name" name="name" autoComplete="name" required maxLength={100} className={fieldClass} />
          </div>
          <div>
            <label htmlFor="contact-email" className="text-sm font-semibold">Email</label>
            <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} className={fieldClass} />
          </div>
          <div>
            <label htmlFor="contact-message" className="text-sm font-semibold">Message</label>
            <textarea id="contact-message" name="message" rows={6} required maxLength={4000} className={`${fieldClass} resize-y`} />
          </div>
          <div hidden>
            <label htmlFor="contact-website">Leave this blank</label>
            <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
          </div>
          <button type="submit" disabled={status.state === "sending"} className="rounded-md border border-emerald-300 bg-emerald-300 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-emerald-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300 disabled:cursor-wait disabled:opacity-70">
            {status.state === "sending" ? "Sending…" : "Send message"}
          </button>
          <div role="status" aria-live="polite" aria-atomic="true" className={`text-sm leading-6 ${status.state === "error" ? "text-rose-300" : "text-emerald-300"}`}>
            {status.text}
          </div>
          <p id="contact-privacy" className="text-sm leading-6 text-slate-400">
            When the form is enabled, Formspree processes your name, email, and message to send your inquiry. Please don&apos;t include sensitive personal information.
          </p>
        </form>

        <aside aria-labelledby="direct-contact-heading" className="min-w-0 rounded-xl border border-slate-700 bg-slate-900 p-5 sm:p-6">
          <h2 id="direct-contact-heading" className="text-2xl font-semibold">Contact me directly</h2>
          <p className="mt-3 text-sm leading-6 text-slate-300">You can also reach me by email or on LinkedIn.</p>
          <ul className="mt-5 space-y-4 text-sm">
            <li><a href={`mailto:${profile.email}`} className={directLinkClass}>{profile.email}</a></li>
            <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={directLinkClass}>LinkedIn profile</a></li>
            <li><a href={profile.github} target="_blank" rel="noopener noreferrer" className={directLinkClass}>GitHub profile</a></li>
          </ul>
        </aside>
      </div>
    </ContentPage>
  );
}
