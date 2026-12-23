import ContentPage from "../component/ContentPage";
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
    <>
      <ContentPage eyebrow="Home" title={profile.name}>
        <bdi dir="rtl" lang="fa">{profile.nameFa}</bdi>
        <p className="lead">{profile.summary}</p>
        <p className="relocation">{profile.relocation}</p>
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

        <a className="explore" href="#upstream">↓　Open source · Storybook PR #38327</a>
        <div id="upstream"><OpenSourceContributions /></div>
      </ContentPage>
      <About/>
      <WhatIdo/>
      <Portfolio/>
      <Resume/>
      <ContentPage eyebrow="Next" title="Beyond the browser" intro="I want to grow into full-stack development and learn machine learning. Here’s the project I’d like to build to connect the two.">
        <article><h3>01　React interface</h3><p>Start with a dashboard where users can explore historical data and compare a prediction with the actual result.</p></article>
        <article><h3>02　Full-stack development</h3><p>Learn to build a Node.js API, store observations in PostgreSQL and validate requests before serving the dashboard.</p></article>
        <article><h3>03　Machine learning</h3><p>Learn Python and scikit-learn, train a baseline model and measure its errors on unseen data before connecting it to the API.</p></article>
      </ContentPage>
      <Contact/>
    </>
  );
}

export default Home;
