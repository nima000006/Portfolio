import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router";
import { renderer } from "./knot";

const routes = ["/", "/about", "/lists-skills", "/resume", "/portfolio", "/contact"];

export default function Stage() {
  const { pathname } = useLocation();
  const canvas = useRef(null);
  const stage = useRef(null);
  const [paused, setPaused] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    const node = canvas.current;
    const host = stage.current;
    let scene = renderer(node);
    let frame, last = 0, time = 0, progress = 0, target = 0;
    let x = 0, y = 0, dx = 0, dy = 0;
    const offset = routes.indexOf(pathname) * 1.13;
    function scroll() {
      target = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight);
      host.style.setProperty("--read", Math.min(1, Math.max(0,target)));
    }
    function pointer(e) {
      dx = e.clientX / innerWidth - .5;
      dy = e.clientY / innerHeight - .5;
    }
    function draw(now) {
      if (!scene || document.hidden) return;
      const dt = Math.min(50, now - last);
      if (dt >= 30 || paused || !last) {
        last = now;
        if (!paused) time += dt * .00024;
        progress += (target - progress) * .17;
        x += (dx - x) * .12;
        y += (dy - y) * .12;
        const p = offset + (paused ? 0 : progress * 10);
        scene.draw(.29 + y + .44*Math.sin(p+time), x + .21 + p*.67,
          -.38 + time*.38 + p*.84, time + p);
        host.classList.add("ready");
      }
      if (!paused) frame = requestAnimationFrame(draw);
    }
    function restart() {
      cancelAnimationFrame(frame);
      const size = Math.min(1152, Math.round(node.clientWidth * Math.min(devicePixelRatio,2)));
      if (node.width !== size) node.width = node.height = size;
      last = 0;
      draw(performance.now());
    }
    function lost(event) {
      event.preventDefault();
      cancelAnimationFrame(frame);
      host.classList.remove("ready");
      scene = null;
    }
    function restore() {
      scene = renderer(node);
      restart();
    }
    scroll();
    progress = target;
    restart();
    const observer = new ResizeObserver(() => { scroll(); restart(); });
    observer.observe(document.body);
    observer.observe(node);
    window.addEventListener("scroll",scroll,{ passive:true });
    window.addEventListener("pointermove",pointer);
    document.addEventListener("visibilitychange",restart);
    node.addEventListener("webglcontextlost",lost);
    node.addEventListener("webglcontextrestored",restore);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll",scroll);
      window.removeEventListener("pointermove",pointer);
      document.removeEventListener("visibilitychange",restart);
      node.removeEventListener("webglcontextlost",lost);
      node.removeEventListener("webglcontextrestored",restore);
      scene?.dispose();
      host.classList.remove("ready");
    };
  },[pathname,paused]);

  return (
    <div ref={stage} className="stage" data-paused={paused}>
      <div className="orbit" aria-hidden="true">
        <svg viewBox="0 0 100 100">
          <defs>
            <linearGradient id="glass" x2="1" y2="1">
              <stop stopColor="#85ffe7"/><stop offset=".45" stopColor="#456eff"/>
              <stop offset=".65" stopColor="#eadcff"/><stop offset="1" stopColor="#9b62ff"/>
            </linearGradient>
          </defs>
          {[0,120,240].map(a => <ellipse key={a} transform={`rotate(${a} 50 50)`} cx="50" cy="36" rx="19" ry="28" fill="none" stroke="url(#glass)" strokeWidth="9"/>)}
        </svg>
        <canvas ref={canvas} width="512" height="512" />
      </div>
      <button type="button" className="motion" onClick={() => setPaused(!paused)}>
        {paused ? "▶ Play motion" : "Ⅱ Pause motion"}
      </button>
      <div className="read" aria-hidden="true" />
    </div>
  );
}
