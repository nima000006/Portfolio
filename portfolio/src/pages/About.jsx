import { Link } from "react-router";
import ContentPage from "../component/ContentPage";
import { experience, profile } from "../profile";

export default function About() {
  return (
    <ContentPage eyebrow="About" title="About Nima Chehreh" intro={profile.summary}>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <article className="rounded-xl border border-slate-700 bg-slate-900 p-6">
          <h2 className="text-2xl font-semibold">Current and previous work</h2>
          <ul className="mt-4 space-y-4 text-slate-300">
            {experience.map(({ company, dates, bullets }) => (
              <li key={company}>
                <p className="font-semibold text-slate-100">{company} · {dates}</p>
                <p className="mt-1 text-sm leading-6">{bullets[0]}</p>
              </li>
            ))}
          </ul>
          <Link className="mt-5 inline-block text-emerald-300 underline underline-offset-4" to="/resume">
            View my experience and education
          </Link>
        </article>
        <article className="rounded-xl border border-slate-700 bg-slate-900 p-6">
          <h2 className="text-2xl font-semibold">Location and languages</h2>
          <ul className="mt-4 space-y-3 leading-7 text-slate-300">
            <li>I am {profile.age} and based in {profile.location}.</li>
            <li>{profile.relocation}.</li>
            <li>Persian: native.</li>
            <li>English (self-assessed): B2 speaking and listening, C1 reading and writing.</li>
          </ul>
          <Link className="mt-5 inline-block text-emerald-300 underline underline-offset-4" to="/portfolio">
            See projects and public work
          </Link>
        </article>
      </div>
    </ContentPage>
  );
}
