import { TransitionLink as Link } from "../component/TransitionLinks";
import ContentPage from "../component/ContentPage";
import MockDemoLinks from "../component/MockDemoLinks";
import OpenSourceContributions from "../component/OpenSourceContributions";
import { experience, profile } from "../profile";

export default function Resume() {
  return (
    <ContentPage eyebrow="Résumé" title="Experience and education" intro={profile.summary}>
      <div className="mt-8 space-y-4">
        <OpenSourceContributions />
        {experience.map(({ company, dates, role, bullets, publicLinks, mockLinks }) => (
          <article key={company} className="rounded-xl border border-slate-700 bg-slate-900 p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-2xl font-semibold">{company}</h2>
              <p className="text-sm font-semibold text-emerald-300">{dates}</p>
            </div>
            <p className="mt-2 text-sm text-slate-200">{role}</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-300">
              {bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
            </ul>
            <MockDemoLinks links={mockLinks} />
            {publicLinks && (
              <div className="mt-4 border-t border-slate-700 pt-4">
                <p className="text-sm font-medium text-slate-300">Public product pages</p>
                <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
                  {publicLinks.map(([label, url]) => (
                    <li key={url}>
                      <a target="_blank" rel="noopener noreferrer" href={url} className="text-sm text-emerald-300 underline underline-offset-4">
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </article>
        ))}
        <article className="rounded-xl border border-slate-700 bg-slate-900 p-6">
          <h2 className="text-2xl font-semibold">Education</h2>
          <p className="mt-3 text-slate-300">BSc in Civil Engineering</p>
          <p className="mt-1 text-slate-300">Islamic Azad University, Qazvin · 2014</p>
        </article>
        <article className="rounded-xl border border-slate-700 bg-slate-900 p-6">
          <h2 className="text-2xl font-semibold">Technical Skills</h2>
          <p className="mt-3 max-w-3xl leading-7 text-slate-300">
            <strong>AI-assisted frontend engineering:</strong>{" "}
            Use AI coding assistants to trace React and Next.js data flows, debug REST API integrations, and draft TypeScript changes. Review diffs, run type checks, and smoke-test key flows in the browser. Write Markdown READMEs covering local setup, API integration, and test steps.
          </p>
        </article>
      </div>
      <Link to="/portfolio" className="mt-6 inline-block text-emerald-300 underline underline-offset-4">
        View projects and public work
      </Link>
    </ContentPage>
  );
}
