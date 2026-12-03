import ContentPage from "../component/ContentPage";

const skills = [
  ["Frontend architecture", "React, Next.js, TypeScript, JavaScript, and React Router."],
  ["State and data", "Redux Toolkit, RTK Query, TanStack Query, and REST API integration."],
  ["UI implementation", "Ant Design, Tailwind CSS, HTML, and CSS. Responsive layouts and turning Figma designs into interfaces."],
  ["Existing applications", "ASP.NET MVC/Razor and jQuery, with Git for collaboration and version control."],
];

export default function WhatIdo() {
  return (
    <ContentPage eyebrow="Skills" title="What I build" intro="I work on dashboards, multilingual portals, and customer-facing interfaces.">
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {skills.map(([title, detail]) => (
          <article key={title} className="rounded-xl border border-slate-700 bg-slate-900 p-6">
            <h2 className="text-2xl font-semibold">{title}</h2>
            <p className="mt-3 leading-7 text-slate-300">{detail}</p>
          </article>
        ))}
      </div>
    </ContentPage>
  );
}
