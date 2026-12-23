import { useId } from "react";
export default function OpenSourceContributions() {
  const heading = useId();
  return (
    <section
      aria-labelledby={heading}
      className="rounded-xl border border-emerald-300/40 bg-slate-900 p-4 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id={heading} className="text-xl font-semibold text-slate-100 sm:text-2xl">
          Open Source Contributions
        </h2>
        <span className="rounded-full border border-emerald-300/40 bg-emerald-300/10 px-3 py-1 text-xs font-semibold text-emerald-300">
          Merged upstream
        </span>
      </div>
      <p className="mt-3 font-semibold text-slate-100">Storybook · Codemod bug fix</p>
      <p className="mt-2 text-sm leading-6 text-slate-300">
        Preserved stories during CSF2-to-CSF3 migration when annotations read values before initialization, with regression tests for unsafe and safe migration paths.
      </p>
      <p className="mt-3 text-xs text-slate-400">
        Merged into Storybook&#39;s next branch on <time dateTime="2026-12-22">December 22, 2026</time>.
      </p>
      <a
        href="https://github.com/storybookjs/storybook/pull/38327"
        className="mt-3 inline-block rounded-sm text-sm font-semibold text-emerald-300 underline underline-offset-4 hover:text-emerald-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300"
      >
        View merged Storybook PR #38327
      </a>
    </section>
  );
}
