/* eslint-disable react/prop-types */
import { useEffect, useRef } from "react";
import { useLocation } from "react-router";
import { createScene, rooms } from "./gallery";

const clamp=x=>Math.max(0,Math.min(x,1));
const smooth=x=>x*x*(3-2*x);
const mix=(a,b,t)=>a+(b-a)*t;

export function camera(stops,y,quiet){
  let index=0;
  while(index+1<stops.length && stops[index+1].start<=y)index++;
  const current=stops[index], next=stops[index+1];
  const duration=next ? next.start-current.start : Math.max(1,current.end-current.start);
  const transition=next?Math.min(duration*.55,innerHeight*.82):0;
  const t=next?smooth(clamp(1-(next.start-y)/transition)):0;
  const progress=clamp((y-current.start)/Math.max(1,duration-transition));
  const pose=(stop,u)=>{
    let focus=0,height=2.04,zoom=6.55;
    if(stop.id===3){
      const cards=stop.cards;
      let slot=-1;
      cards.forEach((top,i)=>{if(top<=y)slot=i;});
      if(slot>=0){
        focus=(slot%4-1.5)*2.12;
        height=slot<4?3.13:1.55;
        zoom=2.45;
      }else {zoom=8;height=2.34;}
    }
    if(stop.id===5){focus=mix(-1.35,1.15,u);zoom=6.9;}
    if(stop.id===0){height=1.84;zoom=5.96;}
    return {at:stop.id,focus,height,zoom,pan:(u-.5)*1.5,tilt:0};
  };
  if(quiet)return pose(t>.5?next:current,.5);
  const a=pose(current,progress);
  if(next){
    const b=pose(next,0);
    for(const key of Object.keys(a))a[key]=mix(a[key],b[key],t);
    a.zoom+=Math.sin(t*Math.PI)*1.12;
  }
  return a;
}

export default function Tour({still}){
  const node=useRef(null);
  const {pathname}=useLocation();
  const pause=useRef(still);
  useEffect(()=>{
    pause.current=still;
    node.current?.dispatchEvent(new Event("motionchange"));
  },[still]);
  useEffect(()=>{
    const canvas=node.current;
    const reduced=matchMedia("(prefers-reduced-motion: reduce)");
    const small=matchMedia("(max-width: 900px)");
    const sections=[...document.querySelectorAll("main [data-scene]")];
    if(!sections.length)return;
    let scene,frame=0,last=0,stops=[],view,dx=0,dy=0;
    function draw(now){
      frame=0;
      if(document.hidden||!scene||!stops.length)return;
      const quiet=pause.current||reduced.matches;
      const target=camera(stops,scrollY,quiet);
      if(!quiet){ target.pan+=dx;target.tilt+=dy; }
      const ease=quiet||!view?1:1-Math.exp(-Math.min(50,now-last)/88);
      last=now;
      view ||= {...target};
      let moving=false;
      for(const key of Object.keys(target)){
        if(Math.abs(target[key]-view[key])<.001)view[key]=target[key];
        else {view[key]=mix(view[key],target[key],ease);moving=true;}
      }
      scene.render(view,small.matches);
      canvas.classList.add("loaded");
      if(moving&&!quiet)schedule();
    }
    function schedule(){
      if(!frame&&!document.hidden)frame=requestAnimationFrame(draw);
    }
    function measure(){
      const w=canvas.clientWidth,h=canvas.clientHeight;
      if(!w||!h)return;
      const density=Math.min(devicePixelRatio,small.matches?1.5:1.35,
        Math.sqrt((small.matches?420000:1650000)/(w*h)));
      const width=Math.floor(w*density),height=Math.floor(h*density);
      if(canvas.width!==width||canvas.height!==height){
        canvas.width=width;canvas.height=height;
      }
      const top=el=>el.getBoundingClientRect().top+scrollY;
      stops=sections.map((el,i)=>({
        id:rooms.indexOf(el.dataset.scene),start:i?top(el)-innerHeight*.23:0,
        end:top(el)+el.offsetHeight-innerHeight,
        cards:[...el.querySelectorAll("article")].map(card=>top(card)-innerHeight*.64)
      }));
      schedule();
    }
    function point(e){
      if(small.matches||e.pointerType!=="mouse"||pause.current||reduced.matches)return;
      dx=(e.clientX/innerWidth-.5)*1.2;
      dy=(e.clientY/innerHeight-.5)*.8;
      schedule();
    }
    function lost(e){
      e.preventDefault();scene=null;canvas.classList.remove("loaded");
    }
    function setup(){
      scene=createScene(canvas,small.matches,schedule);
      canvas.classList.toggle("failed",!scene);
      measure();
    }
    const observer=new ResizeObserver(measure);
    observer.observe(canvas);
    sections.forEach(el=>observer.observe(el));
    const events=[[window,"scroll",schedule],[window,"resize",measure],[window,"pointermove",point],
      [document,"visibilitychange",schedule],[canvas,"motionchange",schedule],
      [canvas,"webglcontextlost",lost],[canvas,"webglcontextrestored",setup],[reduced,"change",schedule]];
    events.forEach(([obj,key,fn])=>obj.addEventListener(key,fn,{passive:key==="scroll"}));
    const init=requestAnimationFrame(setup);
    return ()=>{
      events.forEach(([obj,key,fn])=>obj.removeEventListener(key,fn));
      observer.disconnect();
      cancelAnimationFrame(init);cancelAnimationFrame(frame);
      scene?.dispose();canvas.classList.remove("loaded");
    };
  },[pathname]);
  return <canvas aria-hidden="true" ref={node} className="gallery"/>;
}
