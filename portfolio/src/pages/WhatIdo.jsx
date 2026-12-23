import ContentPage from "../component/ContentPage";

import {
  SiReact, SiNextdotjs, SiTypescript, SiJavascript, SiReactrouter, SiVite,
  SiRedux, SiReactquery, SiReacthookform,
  SiAntdesign, SiTailwindcss, SiMui, SiShadcnui, SiHtml5, SiCss3, SiBootstrap, SiFigma, SiStorybook,
  SiDotnet, SiJquery, SiGit, SiGitlab, SiGithub, SiNpm,
} from "react-icons/si";

const technologies = [
  [
    [SiReact, "React", "#61DAFB"],
    [SiNextdotjs, "Next.js", "#FFFFFF"],
    [SiTypescript, "TypeScript", "#459BFF"],
    [SiJavascript, "JavaScript", "#F7DF1E"],
    [SiReactrouter, "React Router", "#FF6672"],
    [SiVite, "Vite", "#B699FF"],
  ],
  [
    [SiRedux, "Redux Toolkit", "#BB8BFF"],
    [SiReactquery, "TanStack Query", "#FF645D"],
    [SiReacthookform, "React Hook Form", "#FF669A"],
  ],
  [
    [SiAntdesign, "Ant Design", "#499FFF"],
    [SiTailwindcss, "Tailwind CSS", "#38BDF8"],
    [SiMui, "MUI", "#48A1FF"],
    [SiShadcnui, "shadcn/ui", "#FFFFFF"],
    [SiHtml5, "HTML", "#FF6943"],
    [SiCss3, "CSS", "#48ABFF"],
    [SiBootstrap, "Bootstrap", "#B487FF"],
    [SiFigma, "Figma", "#FA8465"],
    [SiStorybook, "Storybook", "#FF6099"],
  ],
  [
    [SiDotnet, "ASP.NET", "#AC93FF"],
    [SiJquery, "jQuery", "#45B1FA"],
    [SiGit, "Git", "#FF674B"],
    [SiGitlab, "GitLab", "#FC8845"],
    [SiGithub, "GitHub", "#FFFFFF"],
    [SiNpm, "npm", "#FF605C"],
  ],
];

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
        {skills.map(([title, detail], index) => (
          <article key={title} className="rounded-xl border border-slate-700 bg-slate-900 p-6">
            <h2 className="text-2xl font-semibold">{title}</h2>
            <p className="mt-3 leading-7 text-slate-300">{detail}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {technologies[index].map(([Icon, name, color]) => (
                <li key={name} className="flex items-center gap-2 rounded-lg bg-slate-950/60 px-3 py-2 text-sm">
                  <Icon data-tech={name} color={color} size={22} aria-hidden="true" />
                  {name}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </ContentPage>
  );
}
