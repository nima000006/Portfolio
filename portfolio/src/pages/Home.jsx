import About from "./About";
import WhatIdo from "./WhatIdo";
import Resume from "./Resume";
import Portfolio from "./Portfolio";
import Contact from "./Contact";
import { TransitionNavLink as NavLink } from "../component/TransitionLinks";
import { profile } from "../profile";
import OpenSourceContributions from "../component/OpenSourceContributions";

function Home() {
  const buttonClass =
    "rounded-md border px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300";

  return (
    <div className="journey">
      <section className="intro">
      <div className="relative mx-auto w-full max-w-4xl">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">
          {profile.role} / {profile.location}
        </p>
        <h1 className="text-5xl font-semibold sm:text-6xl">
          {profile.name}
          <bdi lang="fa" dir="rtl" className="mt-4 block text-left text-2xl font-medium text-slate-300 sm:text-3xl">
            {profile.nameFa}
          </bdi>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200 sm:text-xl">
          {profile.summary}
        </p>
        <p className="mt-3 text-sm text-emerald-300">{profile.relocation}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <NavLink
            to="/portfolio"
            className={`${buttonClass} border-emerald-300 bg-emerald-300 text-slate-950 hover:bg-emerald-200`}
          >
            View projects
          </NavLink>
          <NavLink
            to="/contact"
            className={`${buttonClass} border-slate-400 text-slate-100 hover:border-emerald-300 hover:text-emerald-300`}
          >
            Contact
          </NavLink>
          <a
            href={profile.github}
            className={`${buttonClass} basis-full border-transparent px-0 text-emerald-300 underline decoration-emerald-300/60 underline-offset-4 hover:text-emerald-200 sm:basis-auto sm:px-5`}
          >
            {profile.name} on GitHub
          </a>
        </div>
      </div>
      <a className="explore" href="#upstream">↓ &nbsp; Scroll to explore</a>
      </section>
      <div id="upstream">
        <div className="mt-6 max-w-2xl">
          <OpenSourceContributions />
        </div>
      </div>
      <About />
      <WhatIdo />
      <Resume />
      <Portfolio />
      <Contact />
    </div>
  );
}

export default Home;
