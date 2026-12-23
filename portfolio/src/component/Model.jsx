/* eslint-disable react/prop-types */
import { useState } from "react";
import { personalProjects, experience } from "../profile";

// All six faces share the same local coordinate system, in model units.
function Block({x=0,y=0,z=0,w,h,d=12,color="#ece9db",turn="",children}) {
  return <div className="solid" style={{
    width:w+"em",height:h+"em","--depth":d+"em","--paint":color,
    transform:`translate3d(${x}em,${y}em,${z}em) ${turn}`
  }}>
    <i className="back"/><i className="left"/><i className="right"/>
    <i className="top"/><i className="bottom"/>
    <div className="face">{children}</div>
  </div>;
}

function Atom() {
  return <svg viewBox="-110 -85 220 170" fill="none" stroke="currentColor" strokeWidth="5">
    {[0,60,120].map(a=><ellipse key={a} rx="99" ry="37" transform={`rotate(${a})`}/>)}
    <circle r="16" fill="currentColor"/>
  </svg>;
}

function Display({index}) {
  const title = personalProjects[index]?.name;
  return <div className={"glass screen"+index}>
    <small>● ● ●　　 {title || "NIMA / DEV"}　　_</small>
    {index===-1 && <Atom/>}
    {index===0 && <div className="chats"><span>Choose a model　⌄</span><span>سلام　 ✦</span><span>How can I help?</span></div>}
    {index===1 && <div className="bars">{["Read","Write","Listen","Speak"].map((item,i)=><span key={item} style={{width:[90,72,80,61][i]+"%"}}>{item}</span>)}</div>}
    {index===2 && <pre>{"function add(a, b) {\n  return a + b\n}\n\n✓ Tests passed"}</pre>}
    {index===3 && <div className="map">⚑<span>⚑</span></div>}
    {index===4 && <div className="pizza"><b/>Add to cart　＋</div>}
    {index>=5 && <div className="dashboard">{[40,66,34,72,62,90,54,75].map((h,i)=><i key={i} style={{height:h+"%"}}/>)}</div>}
  </div>;
}

function Computer({index}) {
  return <>
    <Block x={88} y={329} z={-28} w={292} h={20} d={136} color="#949fa9"/>
    <Block x={188} y={247} z={-52} w={90} h={85} d={42}/>
    <Block x={66} y={36} w={336} h={265} d={110}>
      <Display index={index}/>
      <div className="vents"/><strong className="logo">NC • 01</strong>
    </Block>
    <Block x={360} y={268} z={7} w={19} h={13} d={7} color="#fa5428"/>
    <Block x={69} y={356} z={164} w={309} h={109} d={18} turn="rotateX(70deg)" color="#c6c5bd">
      {Array.from({length:44},(_,i)=><Block key={i} x={7+i%11*27} y={6+Math.floor(i/11)*25}
        z={9} d={9} w={24} h={21} color={i===0||i===32?"#ff592b":i%11===0?"#87909e":"#fffef2"}>
        <span className="key">{"ESC12345678QWERTYUIOP[ASDFGHJKL;↵ZXCVBNM,./↑"[i]}</span>
      </Block>)}
    </Block>
    <Block x={412} y={357} z={135} w={48} h={75} d={28} turn="rotateX(73deg)" >
      <div className="wheel"/>
    </Block>
  </>;
}

function Layers({history}) {
  const items=history ? experience.map(e=>e.company) : ["REST API","Redux Toolkit","TypeScript","React / Next.js"];
  return items.map((item,i)=><Block key={item} x={73} y={300-i*(history?108:82)} w={324} h={60} d={158}
    z={i*9} color={["#8593a6","#b7bffa","#ff6736","#f9f7ef"][i]}>
    <div className="drive">{item}<b>● ●</b></div>
  </Block>);
}

function Pipeline() {
  return <>
    {[0,1,2].map((k)=><Block key={k} x={40+145*k} y={298} w={112} h={47} d={89}
      color={["#f2eee3","#b2bffe","#ff6434"][k]}><div className="drive">{["UI","API","ML"][k]}</div></Block>)}
    <svg className="network" viewBox="0 0 480 300">
      {[0,1].flatMap(k=>[0,1,2].flatMap(i=>[0,1,2].map(j=>
        <path key={k+"-"+i+"-"+j} d={`M${96+145*k} ${60+85*i} l145 ${85*(j-i)}`}/>)))}
    </svg>
    {[0,1,2].flatMap(k=>[0,1,2].map(i=><Block key={k+"-"+i} x={81+145*k} y={45+i*85} w={30} h={30} d={30} z={15} color={["#ece9db","#adb9ff","#ff6638"][k]}/>))}
  </>;
}

function Badge() {
  return <Block x={103} y={40} w={270} h={350} d={16} turn="rotateZ(8deg)">
    <div className="idcard"><i/><img alt="" src="/1763973049351.jpg"/><b>NIMA CHEHREH</b><span>FRONTEND　 /　 THR</span><em/></div>
  </Block>;
}

function Mail() {
  return <>
    <Block x={68} y={148} w={343} h={215} d={86} color="#ff602b"/>
    <Block x={92} y={56} w={292} h={245} z={57} turn="rotateZ(-7deg)">
      <div className="letter">@<hr/><hr/><hr/></div>
    </Block>
    <Block x={68} y={193} w={343} h={170} d={12} z={98} color="#ff713d">
      <div className="fold"/>
    </Block>
  </>;
}

export default function Model({kind,index=0}) {
  const [turn,setTurn] = useState(0);
  return <div className="model-wrap">
    <div className="viewport" aria-hidden="true">
      <div className="rig" style={{"--turn":turn+"deg"}}>
        {kind==="Home" && <Computer index={-1}/>}
        {kind==="Portfolio" && <Computer index={index}/>}
        {kind==="About" && <Badge/>}
        {kind==="Skills" && <Layers/>}
        {kind==="Résumé" && <Layers history/>}
        {kind==="Next" && <Pipeline/>}
        {kind==="Contact" && <Mail/>}
      </div>
    </div>
    <div className="spin">
      <button type="button" aria-label={"Rotate "+kind+" left"} onClick={()=>setTurn(turn-45)}>↶</button>
      <span>{kind==="Portfolio" ? personalProjects[index]?.name || "Professional work" : kind+" / 3D"}</span>
      <button type="button" aria-label={"Rotate "+kind+" right"} onClick={()=>setTurn(turn+45)}>↷</button>
    </div>
  </div>;
}
