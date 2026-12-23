/* eslint-disable react/prop-types */
import { useEffect, useId, useRef, useState } from "react";
import { useLocation } from "react-router";
import { profile } from "../profile";
import Model from "./Model";

export default function ContentPage({ eyebrow, title, intro, children }) {
  const { pathname } = useLocation();
  const heading = useId();
  const chapter = useRef(null);
  const [index,setIndex] = useState(0);

  useEffect(()=>{
    const section = chapter.current;
    const cards = [...section.querySelectorAll("article, .rounded-xl, form")];
    const projects = [...section.querySelectorAll("article")];
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame;
    function update(){
      frame = 0;
      const rect = section.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > innerHeight) return;
      const progress = (innerHeight - rect.top)/(innerHeight + rect.height);
      const animated = !motion.matches && !section.closest(".still");
      section.style.setProperty("--orbit", (animated ? (progress-.5)*48 : 0)+"deg");
      section.style.setProperty("--spread", animated ? Math.sin(progress*Math.PI)*16+"em" : "0em");
      let active = 0;
      for (const card of cards) {
        const {top,height} = card.getBoundingClientRect();
        const pos = (top+height/2)/innerHeight-.5;
        const tilt = animated ? Math.min(1,Math.max(-1,pos*1.6)) : 0;
        card.style.setProperty("--tilt", (tilt*9)+"deg");
        card.style.setProperty("--push", (-Math.abs(tilt)*55)+"px");
        if (top < innerHeight*.67 && projects.includes(card)) active=projects.indexOf(card);
      }
      if(eyebrow==="Portfolio") setIndex(active);
    }
    function schedule(){ if(!frame) frame=requestAnimationFrame(update); }
    function point(event){
      if(event.pointerType!=="mouse" || motion.matches) return;
      section.style.setProperty("--yaw", (event.clientX/innerWidth-.5)*18+"deg");
      section.style.setProperty("--pitch", (.5-event.clientY/innerHeight)*14+"deg");
    }
    section.addEventListener("pointermove",point);
    update();
    window.addEventListener("scroll",schedule,{passive:true});
    window.addEventListener("resize",schedule);
    motion.addEventListener("change",schedule);
    return ()=>{
      section.removeEventListener("pointermove",point);
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll",schedule);
      window.removeEventListener("resize",schedule);
      motion.removeEventListener("change",schedule);
    };
  },[eyebrow]);

  const Title = pathname!=="/" || eyebrow==="Home" ? "h1" : "h2";
  return (
    <section ref={chapter} aria-labelledby={heading} data-scene={eyebrow} className="chapter">
      <Model kind={eyebrow} index={index}/>
      <div className="script">
        <p className="tag">{eyebrow==="Home" ? profile.role+" / "+profile.location : eyebrow}</p>
        <Title className="headline" id={heading}>{title}</Title>
        {intro && <p className="lead">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
