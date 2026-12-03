import ContentPage from "../component/ContentPage";
import { profile } from "../profile";

const links = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { label: "LinkedIn", value: "Nima Chehreh", href: profile.linkedin, external: true },
  { label: "GitHub", value: "nima000006", href: profile.github, external: true },
];

export default function Contact() {
  return (
    <ContentPage eyebrow="Contact" title="Get in touch" intro={`Based in ${profile.location}. ${profile.relocation}.`}>
      <ul className="mt-8 grid gap-4 md:grid-cols-3">
        {links.map(({ label, value, href, external }) => (
          <li key={label} className="min-w-0 rounded-xl border border-slate-700 bg-slate-900 p-5">
            <p className="text-sm font-medium text-slate-300">{label}</p>
            <a
              className="mt-2 inline-block break-all font-semibold text-emerald-300 underline underline-offset-4"
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {value}
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-sm text-slate-300">The email link opens your email app.</p>
    </ContentPage>
  );
}
