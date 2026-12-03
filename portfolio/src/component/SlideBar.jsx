import { useEffect, useState } from "react";
import { NavLink } from "react-router";
import CustomerPicture from "./CustomerPicture";
import FooterSideBar from "./FooterSideBar";
import { profile } from "../profile";

const menuItems = [
  { path: "/", name: "Home" },
  { path: "/about", name: "About" },
  { path: "/lists-skills", name: "Skills" },
  { path: "/resume", name: "Resume" },
  { path: "/portfolio", name: "Portfolio" },
  { path: "/contact", name: "Contact" },
];

export default function SlideBar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    function closeOnEscape(event) {
      if (event.key === "Escape") setIsOpen(false);
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  return (
    <aside className="relative bg-slate-900 font-sans text-slate-100">
      <button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        aria-label={isOpen ? "Close navigation" : "Open navigation"}
        aria-controls="primary-navigation"
        aria-expanded={isOpen}
        className="fixed left-4 top-4 z-50 rounded-md border border-slate-600 bg-slate-800 px-3 py-2 text-sm font-semibold text-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300 lg:hidden"
      >
        {isOpen ? "Close" : "Menu"}
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-30 bg-black/50 lg:hidden" onClick={() => setIsOpen(false)} aria-hidden="true" />
      )}

      <nav
        aria-label="Primary"
        id="primary-navigation"
        className={`fixed inset-y-0 left-0 z-40 w-[min(18rem,100vw)] overflow-y-auto border-r border-slate-800 bg-slate-900 px-4 pb-6 pt-20 lg:visible lg:static lg:h-full lg:w-full lg:pt-6 ${isOpen ? "visible" : "invisible"}`}
      >
        <div className="mb-5 flex flex-col items-center">
          <CustomerPicture />
          <p className="mt-3 text-center text-lg font-semibold">{profile.name}</p>
          <p className="mt-1 text-center text-sm text-slate-300">{profile.role}</p>
        </div>

        <ul className="space-y-1">
          {menuItems.map(({ path, name }) => (
            <li key={path}>
              <NavLink
                to={path}
                end={path === "/"}
                className={({ isActive }) =>
                  `block rounded-md px-4 py-2 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-300 ${isActive ? "bg-slate-800 text-emerald-300" : "text-slate-300 hover:bg-slate-800 hover:text-slate-100"}`
                }
                onClick={() => setIsOpen(false)}
              >
                {name}
              </NavLink>
            </li>
          ))}
        </ul>
        <FooterSideBar />
      </nav>
    </aside>
  );
}
