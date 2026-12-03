/* eslint-disable react/prop-types */
export default function MockDemoLinks({ links }) {
  if (!links?.length) return null;

  return (
    <div className="mt-4 border-t border-slate-700 pt-4">
      <p className="text-sm font-medium text-slate-300">Mock demos</p>
      <p className="mt-1 text-sm leading-6 text-slate-400">
        These demos use mock data. They are not production systems.
      </p>
      <ul aria-label="Mock demos" className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
        {links.map(([label, url]) => (
          <li key={url}>
            <a
              className="inline-flex rounded-sm text-sm font-semibold text-emerald-300 underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300"
              href={url}
              aria-label={`${label}: mock demo (opens in a new tab)`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {label} <span aria-hidden="true" className="ml-1">↗</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
