import { TransitionLink as Link } from "../component/TransitionLinks";
import ContentPage from "../component/ContentPage";
import MockDemoLinks from "../component/MockDemoLinks";
import { experience, personalProjects } from "../profile";

const linkStyle = "inline-flex rounded-sm text-sm font-semibold text-emerald-300 underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300";

export default function Portfolio() {
  return (
    <ContentPage
      eyebrow="Portfolio"
      title="Projects and professional work"
      intro="Explore my personal projects through public demos and source code where available. Employer product sites and synthetic demos are listed separately."
    >
      <section aria-labelledby="personal-projects-title" className="mt-8">
        <h2 id="personal-projects-title" className="text-3xl font-semibold">Personal projects</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {personalProjects.map(({ name, description, demo, demoLabel = "Live demo", source, contribution }) => (
            <article key={name} className="flex min-w-0 flex-col rounded-xl border border-slate-700 bg-slate-900 p-6">
              <h3 className="text-xl font-semibold">{name}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">{description}</p>
              {contribution && (
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  <strong className="font-semibold text-slate-100">Implementation:</strong>{" "}
                  {contribution}
                </p>
              )}
              <div className="mt-auto flex flex-wrap gap-4 pt-4">
                <a className={linkStyle} href={demo} aria-label={`${demoLabel}: ${name} (opens in a new tab)`} target="_blank" rel="noopener noreferrer">
                  {demoLabel} <span aria-hidden="true" className="ml-1">↗</span>
                </a>
                {source && (
                  <a className={linkStyle} href={source} aria-label={`Source code: ${name} (opens in a new tab)`} target="_blank" rel="noopener noreferrer">
                    Source code <span aria-hidden="true" className="ml-1">↗</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="professional-work-title" className="mt-12 border-t border-slate-700 pt-8">
        <h2 id="professional-work-title" className="text-3xl font-semibold">Professional work</h2>
        <p className="mt-3 max-w-3xl leading-7 text-slate-300">
          These are products I contributed to through my employers. Public product sites show the products, not my individual changes. Mock demos use synthetic data and are not employer production systems.
        </p>
        <div className="mt-5 space-y-4">
          {experience.map(({ company, dates, bullets, publicLinks, mockLinks }) => (
            <article key={company} className="rounded-xl border border-slate-700 bg-slate-900 p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl font-semibold">{company}</h3>
                <p className="text-sm text-slate-300">{dates}</p>
              </div>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-300">
                {bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
              <MockDemoLinks links={mockLinks} />
              {publicLinks && (
                <ul aria-label={`${company} public product sites`} className="mt-4 flex flex-wrap gap-x-4 gap-y-3 border-t border-slate-700 pt-4">
                  {publicLinks.map(([label, url]) => (
                    <li key={url}>
                      <a className={linkStyle} href={url} aria-label={`${label}: public product site (opens in a new tab)`} target="_blank" rel="noopener noreferrer">
                        {label} <span aria-hidden="true" className="ml-1">↗</span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </section>

      <Link to="/contact" className="mt-9 inline-flex rounded-md border border-emerald-300 px-4 py-2 text-sm font-semibold text-emerald-300 hover:bg-emerald-300 hover:text-slate-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300">
        Get in touch
      </Link>
    </ContentPage>
  );
}
