import { useLayoutEffect, useRef } from "react";
import { Outlet, useLocation, useNavigationType } from "react-router";
import SlideBar from "../component/SlideBar";

export default function AppLayout() {
  const { key } = useLocation();
  const navigationType = useNavigationType();
  const positions = useRef(new Map());

  useLayoutEffect(() => {
    const originalRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    return () => { window.history.scrollRestoration = originalRestoration; };
  }, []);

  useLayoutEffect(() => {
    const restoreTo = navigationType === "POP" ? (positions.current.get(key) ?? 0) : 0;
    window.scrollTo(0, restoreTo);
    positions.current.set(key, restoreTo);

    function recordScroll() {
      positions.current.set(key, window.scrollY);
    }

    window.addEventListener("scroll", recordScroll, { passive: true });
    return () => window.removeEventListener("scroll", recordScroll);
  }, [key, navigationType]);

  return (
    <div className="min-h-dvh bg-slate-950 lg:grid lg:grid-cols-[250px_minmax(0,1fr)]">
      <SlideBar />
      <main className="portfolio-page min-h-[calc(100dvh-3.5rem)] min-w-0 lg:min-h-dvh">
        <Outlet />
      </main>
    </div>
  );
}
