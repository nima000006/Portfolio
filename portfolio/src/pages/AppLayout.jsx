import Tour from "../component/Tour";
import { useState } from "react";
import { useLayoutEffect, useRef } from "react";
import { Outlet, useLocation, useNavigationType } from "react-router";
import SlideBar from "../component/SlideBar";

export default function AppLayout() {
  const [still, setStill] = useState(false);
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
    <div className={still ? "studio still" : "studio"}>
      <SlideBar />
      <Tour still={still}/>
      <button className="freeze" aria-pressed={still} onClick={()=>setStill(!still)}>{still ? "Enable motion" : "Pause motion"}</button>
      <main className="portfolio-page min-h-[calc(100dvh-3.5rem)] min-w-0 lg:min-h-dvh">
        <Outlet />
      </main>
    </div>
  );
}
