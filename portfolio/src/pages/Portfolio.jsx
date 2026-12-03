import { Link } from "react-router";
import { personalProjects } from "../profile";

const caseStudies = [
  {
    number: "01",
    name: "Campus Relay",
    type: "Campus operations console",
    description:
      "The operations interface brought housing, dining, and support workflows into one place for staff.",
    contribution:
      "I built React and Ant Design interfaces for service workflows and integrated them with REST APIs.",
    tools: ["React", "Ant Design", "REST APIs"],
  },
  {
    number: "02",
    name: "Open Atlas",
    type: "Multilingual admissions",
    description:
      "An application journey for international students, from finding a program to submitting an application in a multilingual interface.",
    contribution:
      "I worked on the Next.js frontend for navigating program and campus choices and completing the multi-step application flow.",
    tools: ["Next.js", "React", "Internationalization"],
  },
  {
    number: "03",
    name: "Campus Signal",
    type: "University services landing page",
    description:
      "A public-facing introduction to a university services platform for Persian-speaking visitors.",
    contribution:
      "I built the Next.js page that presented the platform and its services in Persian.",
    tools: ["Next.js", "React", "Persian-language UI"],
  },
];

function Portfolio() {
  return (
    <section
      aria-labelledby="selected-work-title"
      className="min-h-full bg-slate-950 font-sans px-5 pb-14 pt-24 text-slate-100 sm:px-8 lg:px-12 lg:pt-12"
    >
      <div className="mx-auto max-w-5xl">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">
          Frontend engineering / Selected work
        </p>
        <h1 id="selected-work-title" className="text-4xl font-semibold sm:text-5xl">
          Building for university services
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
          Three case studies describe comparable features I worked on in a
          professional university-services role. These are fictional names,
          not client products or live demos.
        </p>

        <div className="mt-9 grid gap-4 xl:grid-cols-3">
          {caseStudies.map((study) => (
            <article
              key={study.number}
              aria-labelledby={`case-study-${study.number}`}
              className="flex flex-col rounded-xl border border-slate-700 bg-slate-900 p-6"
            >
              <p className="mb-6 text-xs font-semibold tracking-widest text-emerald-300">
                CASE STUDY {study.number}
              </p>
              <h2 id={`case-study-${study.number}`} className="text-2xl font-semibold">
                {study.name}
              </h2>
              <p className="mt-1 text-sm font-medium text-slate-100">{study.type}</p>
              <p className="mt-5 text-sm leading-6 text-slate-300">
                {study.description}
              </p>
              <p className="mt-5 text-sm leading-6 text-slate-300">
                <strong className="text-slate-100">My contribution:</strong>{" "}
                {study.contribution}
              </p>
              <ul
                aria-label="Technology and scope"
                className="mt-auto flex flex-wrap gap-2 pt-6"
              >
                {study.tools.map((tool) => (
                  <li
                    key={tool}
                    className="rounded-md border border-slate-600 px-2 py-1 text-xs text-slate-200"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <section aria-labelledby="personal-projects-title" className="mt-14 border-t border-slate-700 pt-8">
          <h2 id="personal-projects-title" className="text-3xl font-semibold">Personal projects</h2>
          <p className="mt-3 max-w-3xl leading-7 text-slate-300">
            Independent projects, separate from the professional case studies above.
          </p>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {personalProjects.map(({ name, description, demo, source }) => (
              <article key={name} className="min-w-0 rounded-xl border border-slate-700 bg-slate-900 p-6">
                <h3 className="text-xl font-semibold">{name}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{description}</p>
                <div className="mt-4 flex flex-wrap gap-4">
                  <a
                    className="text-sm font-semibold text-emerald-300 underline underline-offset-4"
                    href={demo}
                    aria-label={`External demo: ${name}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    External demo
                  </a>
                  {source && (
                    <a
                      className="text-sm font-semibold text-emerald-300 underline underline-offset-4"
                      href={source}
                      aria-label={`Source code: ${name}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Source code
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <Link
          to="/contact"
          className="mt-9 inline-flex rounded-md border border-emerald-300 px-4 py-2 text-sm font-semibold text-emerald-300 hover:bg-emerald-300 hover:text-slate-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300"
        >
          Get in touch
        </Link>
      </div>
    </section>
  );
}

export default Portfolio;
