import { Link } from "react-router";
import ContentPage from "../component/ContentPage";
import { profile } from "../profile";

export default function About() {
  return (
    <ContentPage eyebrow="About" title="Frontend development for real workflows" intro={profile.summary}>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <article className="rounded-xl border border-slate-700 bg-slate-900 p-6">
          <h2 className="text-2xl font-semibold">What I work on</h2>
          <p className="mt-4 leading-7 text-slate-300">
            My recent work includes campus operations and international admissions.
            Earlier, I worked on a property management platform and on web
            applications that combined React with an existing ASP.NET MVC/Razor stack.
          </p>
          <Link className="mt-5 inline-block text-emerald-300 underline underline-offset-4" to="/portfolio">
            See selected work
          </Link>
        </article>
        <article className="rounded-xl border border-slate-700 bg-slate-900 p-6">
          <h2 className="text-2xl font-semibold">Location and languages</h2>
          <ul className="mt-4 space-y-3 leading-7 text-slate-300">
            <li>Based in {profile.location}. {profile.relocation}.</li>
            <li>Persian: native.</li>
            <li>English (self-assessed): B2 speaking and listening, C1 reading and writing.</li>
          </ul>
        </article>
      </div>
    </ContentPage>
  );
}
