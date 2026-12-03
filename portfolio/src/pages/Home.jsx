import { NavLink } from "react-router";

function Home() {
  const buttonClass =
    "rounded-md border px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300";

  return (
    <section className="relative flex min-h-full items-center font-sans bg-hero-pattern-home bg-cover bg-center px-6 pb-12 pt-24 text-slate-100 sm:px-10 lg:px-14 lg:pt-12">
      <div aria-hidden="true" className="absolute inset-0 bg-slate-950/90" />
      <div className="relative mx-auto w-full max-w-4xl">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">
          Frontend developer / Tehran, Iran
        </p>
        <h1 className="text-5xl font-semibold sm:text-6xl">Nima Chehreh</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200 sm:text-xl">
          I build web interfaces with React, Next.js, and TypeScript, with
          experience in operational dashboards and multilingual applications.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <NavLink
            to="/portfolio"
            className={`${buttonClass} border-emerald-300 bg-emerald-300 text-slate-950 hover:bg-emerald-200`}
          >
            View case studies
          </NavLink>
          <NavLink
            to="/contact"
            className={`${buttonClass} border-slate-400 text-slate-100 hover:border-emerald-300 hover:text-emerald-300`}
          >
            Contact
          </NavLink>
        </div>
      </div>
    </section>
  );
}

export default Home;
