import { useId } from "react";
/* eslint-disable react/prop-types */
export default function ContentPage({ eyebrow, title, intro, children }) {
  const heading = useId();
  return (
    <section
      aria-labelledby={heading}
      className="min-h-[calc(100dvh-3.5rem)] bg-slate-950 px-5 pb-14 pt-8 font-sans text-slate-100 sm:px-8 lg:min-h-dvh lg:px-12 lg:pt-12"
    >
      <div className="mx-auto max-w-5xl">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">
          {eyebrow}
        </p>
        <h1 id={heading} className="text-4xl font-semibold sm:text-5xl">
          {title}
        </h1>
        {intro && <p className="mt-5 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
