import { useEffect, useId, useRef } from "react";
import "./contributions.css";

function MergePath() {
  const panel = useRef(null);
  useEffect(() => {
    const node = panel.current;
    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) => {
      node.classList.toggle("playing", entry.intersectionRatio >= .55);
    }, { threshold: [0, .55], rootMargin: "-15% 0px -5%" });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="merge-path" ref={panel} aria-hidden="true">
      <svg viewBox="0 0 320 128" fill="none">
        <g fontFamily="monospace" fontSize="13" fontWeight="bold">
          <text x="14" y="24" fill="#ff86b3">Storybook</text>
          <text x="306" y="24" textAnchor="end" fill="#7efad3">Merged</text>
          <text x="150" y="114" textAnchor="middle" fill="#eadfff">PR #38327</text>
        </g>
        <path d="M16 48H300" stroke="#66738e" strokeWidth="3" />
        <path className="branch" pathLength="1" stroke="#bc9aff" strokeWidth="4"
          d="M36 48C72 48 64 86 104 86H196C236 86 228 48 268 48"/>
        <g fill="#191b32" strokeWidth="3">
          <circle cx="36" cy="48" r="6" stroke="#ff86b3"/>
          <circle cx="105" cy="86" r="6" stroke="#c6a9ff"/>
          <circle cx="196" cy="86" r="6" stroke="#c6a9ff"/>
        </g>
        <circle className="signal" r="5" fill="white"/>
        <g className="merged">
          <circle cx="268" cy="48" r="20" fill="#77ffd3" opacity=".16"/>
          <circle cx="268" cy="48" r="13" fill="#77ffd3"/>
          <path d="m262 48 4 4 8-9" stroke="#102737" strokeWidth="3" strokeLinecap="round"/>
        </g>
      </svg>
    </div>
  );
}

export default function OpenSourceContributions() {
  const heading = useId();
  return (
    <section
      aria-labelledby={heading}
      className="contribution rounded-xl border border-emerald-300/40 bg-slate-900 p-4 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id={heading} className="text-xl font-semibold text-slate-100 sm:text-2xl">
          Open Source Contributions
        </h2>
        <span className="rounded-full border border-emerald-300/40 bg-emerald-300/10 px-3 py-1 text-xs font-semibold text-emerald-300">
          Merged upstream
        </span>
      </div>
      <MergePath />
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
