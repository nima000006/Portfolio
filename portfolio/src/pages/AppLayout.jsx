import { useLayoutEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router";
import SlideBar from "../component/SlideBar";

export default function AppLayout() {
  const mainRef = useRef(null);
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    if (mainRef.current) mainRef.current.scrollTop = 0;
  }, [pathname]);

  return (
    <div className="grid h-dvh grid-cols-1 grid-rows-[0_minmax(0,1fr)] overflow-hidden bg-slate-950 lg:grid-cols-[250px_minmax(0,1fr)] lg:grid-rows-1">
      <SlideBar />
      <main ref={mainRef} className="min-w-0 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}
