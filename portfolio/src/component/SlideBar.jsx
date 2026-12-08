import { useEffect, useRef, useState } from "react";
import { TransitionNavLink as NavLink } from "./TransitionLinks";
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
  const menuButton = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    function closeOnEscape(event) {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButton.current?.focus({ preventScroll: true });
      }
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  return (
    <aside className="sticky top-0 z-30 h-14 border-b border-slate-800 bg-slate-900 font-sans text-slate-100 lg:h-dvh lg:self-start lg:border-b-0">
      <div className="flex h-14 items-center justify-between gap-2 px-4 lg:hidden">
        <span className="truncate text-sm font-semibold">{profile.name}</span>
        <button
          ref={menuButton}
          type="button"
          onClick={() => setIsOpen((current) => !current)}
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          aria-controls="primary-navigation"
          aria-expanded={isOpen}
          className="rounded-md border border-slate-600 bg-slate-800 px-3 py-1.5 text-sm font-semibold text-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
        >
          {isOpen ? "Close" : "Menu"}
        </button>
      </div>

      {isOpen && (
        <div className="fixed inset-x-0 bottom-0 top-14 z-30 bg-black/50 lg:hidden" onClick={() => setIsOpen(false)} aria-hidden="true" />
      )}

      <nav
        aria-label="Primary"
        id="primary-navigation"
        className={`fixed bottom-0 left-0 top-14 z-40 w-[min(18rem,100vw)] overflow-y-auto overscroll-contain border-r border-slate-800 bg-slate-900 px-4 py-6 lg:visible lg:static lg:h-full lg:w-full ${isOpen ? "visible" : "invisible"}`}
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
                onClick={(event) => {
                  if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
                    if (event.currentTarget.getAttribute("aria-current") === "page") {
                      event.preventDefault();
                      if (isOpen) menuButton.current?.focus({ preventScroll: true });
                    }
                    setIsOpen(false);
                  }
                }}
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
