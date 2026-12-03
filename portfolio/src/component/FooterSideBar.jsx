import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { profile } from "../profile";

const profiles = [
  { label: "LinkedIn", href: profile.linkedin, Icon: FaLinkedinIn },
  { label: "GitHub", href: profile.github, Icon: FaGithub },
];

export default function FooterSideBar() {
  return (
    <ul className="mt-5 flex gap-2">
      {profiles.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            aria-label={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-md p-2 text-slate-300 hover:bg-slate-800 hover:text-emerald-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-300"
          >
            <Icon className="text-xl" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
