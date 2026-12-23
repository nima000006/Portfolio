import { personalProjects, experience } from "../profile";

export const rooms = ["Home","About","Skills","Portfolio","Résumé","Next","Contact"];
const signs = ["NIMA.DEV", "TEHRAN", "REACT", ...personalProjects.map(p=>p.name),
  ...experience.map(e=>e.company), "EXPERIENCE", "API", "MACHINE LEARNING", "CONTACT"];
const ink=0x202335, ivory=0xffeed9, coral=0xff5b38, blue=0x545ff4, aqua=0x5fffd7;
const tau=Math.PI*2;
const sub=(a,b)=>a.map((v,i)=>v-b[i]);
const cross=([x,y,z],[u,v,w])=>[y*w-z*v,z*u-x*w,x*v-y*u];
const unit=a=>a.map(v=>v/Math.hypot(...a));

// Bake static surfaces into a single interleaved buffer, grouped by room.
// The first four rows hold 480 × 306 site captures. Reserve two columns
// below them for the room signs and keep UVs half a pixel inside each tile.
function tile(label){
  if(label>=16) {
    const k=label-16;
    return [k%12*80,1736+Math.floor(k/12)*80,80,80];
  }
  const site=label>=3 && label<=10;
  const i=site?label-3:label>10?label-8:label;
  return [i%2*480,site?Math.floor(i/2)*306:1224+Math.floor(i/2)*128,480,site?306:128];
}
export function build(compact) {
  const data=[], ranges=[];
  let origin=0;
  function face(a,b,c,d,color,light=0,label=-1) {
    const n=unit(cross(sub(b,a),sub(c,a)));
    const rgb=[color>>16,(color>>8)&255,color&255].map(v=>v/255);
    const [tx,ty,tw,th]=tile(label);
    const vertex=(p,u,v)=>data.push(origin+p[0],p[1],p[2],...n,...rgb,light,
      label<0?-1:(tx+.5+u*(tw-1))/960,(ty+.5+v*(th-1))/1896);
    vertex(a,0,1); vertex(b,1,1); vertex(c,1,0);
    if(d){ vertex(c,1,0); vertex(d,0,0); vertex(a,0,1); }
  }
  function box(x,y,z,w,h,d,color,light=0,label=-1){
    const l=x-w/2,r=x+w/2,b=y-h/2,t=y+h/2,f=z+d/2,k=z-d/2;
    const A=[l,b,f],B=[r,b,f],C=[r,t,f],D=[l,t,f];
    const E=[l,b,k],F=[r,b,k],G=[r,t,k],H=[l,t,k];
    face(A,B,C,D,color,light,label); face(F,E,H,G,color,light);
    face(D,C,G,H,color,light);face(E,F,B,A,color,light);
    face(B,F,G,C,color,light);face(E,A,D,H,color,light);
  }
  function tube(a,b,r,color,light=0,count=compact?6:9,end=r){
    const axis=unit(sub(b,a));
    const u=unit(cross(axis,Math.abs(axis[1])>.9?[1,0,0]:[0,1,0]));
    const v=cross(axis,u);
    function edge(p,i,size){
      const t=tau*i/count;
      return p.map((x,j)=>x+size*(Math.cos(t)*u[j]+Math.sin(t)*v[j]));
    }
    for(let i=0;i<count;i++){
      const p=edge(a,i,r),q=edge(a,i+1,r),s=edge(b,i+1,end),t=edge(b,i,end);
      face(p,q,s,t,color,light);face(a,q,p,null,color,light);face(b,t,s,null,color,light);
    }
  }
  function ball(x,y,z,r,color,light=0){
    const n=compact?8:12;
    const point=(i,j)=>{
      const a=i*tau/n,t=j*tau/n;
      return [x+r*Math.cos(a)*Math.sin(t),y+r*Math.cos(t),z+r*Math.sin(a)*Math.sin(t)];
    };
    for(let j=0;j<n/2;j++) for(let i=0;i<n;i++){
      const a=point(i,j),b=point(i+1,j),c=point(i+1,j+1),d=point(i,j+1);
      if(j===0) face(a,c,d,null,color,light);
      else face(a,b,c,j===n/2-1?null:d,color,light);
    }
  }
  function ring(x,y,z,r,width,color,angle=0,ratio=1){
    const at=t=>[x+r*(Math.cos(t)*Math.cos(angle)-ratio*Math.sin(t)*Math.sin(angle)),
      y+r*(Math.cos(t)*Math.sin(angle)+ratio*Math.sin(t)*Math.cos(angle)),z];
    const n=compact?24:40;
    for(let i=0;i<n;i++) tube(at(tau*i/n),at(tau*(i+1)/n),width,color,1,4);
  }
  function plant(x,z) {
    tube([x,0,z],[x,.69,z],.28,ivory,0,12,.4);
    for(let i=0;i<8;i++){
      const a=i*2.4;
      tube([x,.62,z],[x+.54*Math.sin(a),1.25+i*.12,z+.44*Math.cos(a)],.14,i%2?0x338c74:0x74c994,0,5,.008);
    }
  }
  function monitor(x,y,z,w,h,label){
    box(x,y,z,w,h,.14,ink);
    box(x,y,z+.08,w-.12,h-.12,.03,0x243051,1,label);
  }
  function office(){
    box(0,1.27,0,4,.16,1.46,ivory);
    for(const x of [-1.77,1.77])box(x,.62,0,.15,1.24,1.28,blue);
    box(.6,1.65,-.33,.16,.65,.15,ink);
    monitor(.6,2.25,-.34,2.16,1.34,0);
    box(.38,1.38,.38,1.19,.07,.39,ink);
    for(let i=0;i<30;i++)box(.38+(i%10-4.5)*.11,1.43,.26+Math.floor(i/10)*.11,.085,.03,.075,i%9?ivory:coral);
    tube([-1.62,1.35,0],[-1.62,1.76,0],.15,coral);
    // Seated developer, headphones and adjustable chair.
    const skin=0xd98b5d;
    box(-.85,.86,1.14,1.04,.18,1.02,ink);
    tube([-.85,.08,1.14],[-.85,.85,1.14],.09,ink);
    tube([-.85,0,1.14],[-.85,.08,1.14],.51,ink);
    for(const s of [-1,1]){
      const x=-.77+s*.24;
      tube([x,1,1],[x,.94,.33],.18,ink);
      tube([x,.94,.33],[x,.23,.26],.15,ink);
      box(x,.15,.13,.34,.25,.56,ivory);
      const elbow=[-.72+s*.52,1.41,.92];
      tube([-.78+s*.31,1.81,1.06],elbow,.16,coral);
      tube(elbow,[.16+s*.35,1.53,.54],.125,coral);
      ball(.16+s*.35,1.53,.54,.12,skin);
    }
    tube([-.85,.93,1.16],[-.77,1.88,1.05],.43,coral,0,12,.35);
    box(-.97,1.38,1.55,.91,.94,.14,0x373951);
    ball(-.71,2.26,1,.43,skin);ball(-.77,2.41,1.08,.44,ink);
    ball(-.35,2.27,.85,.09,skin);
    ring(-.77,2.31,1.1,.46,.042,ivory);
    for(const s of [-1,1])ball(-.77+s*.44,2.32,1.1,.145,blue);
    plant(2.63,-.52);
  }
  function architecture(i){
    const wall=[0xffac79,0xc0adff,0x505cca,0x242438,0xd18c66,0x163758,0x7460c2][i];
    box(0,2.7,-2.61,11,5.6,.2,wall);
    box(0,-.12,0,11,.24,16,i<2?0xd59371:0x33364d);
    box(0,5.56,0,11,.18,16,ink);
    for(let k=-5;k<=5;k++){
      box(k,.004,0,.012,.008,16,ink);
      box(0,.004,k,11,.008,.012,ink);
    }
    for(const s of [-1,1]){
      box(s*(i===3?4.32:3.48),2.62,-2.34,.1,5.24,.1,ivory,1);
      box(s*(i===3?4.56:4.05),2.62,-1.98,.65,5.24,.95,wall);
      box(0,5.43,s*1.6,6,.06,.19,ivory,1);
    }
    // Portal ribs between adjacent galleries.
    for(let j=0;j<3;j++){
      const x=4.8+j*.42;
      box(x,2.55,-1.62,.21,5.1,.3,ink);
      box(x,5.01,2,.21,.23,7.3,ink);
      box(x,2.53,-1.45,.055,4.95,.05,j===1?coral:ivory,1);
    }
    box(0,.08,-2.43,11,.09,.08,ivory,1);
    if(i!==3 && i!==5)ring(0,2.58,-2.34,2.21,.048,ivory);
  }
  for(let i=0;i<rooms.length;i++){
    origin=i*11;
    const start=data.length/12;
    architecture(i);
    if(i===0)office();
    if(i===1){
      for(let j=0;j<17;j++){
        const h=.55+((j*37)%11)*.18;
        box((j-8)*.35,h/2,-.8,.31,h,.64,j%2?blue:ink);
      }
      tube([.26,0,0],[.26,2.65,0],.25,ivory,0,10,.06);
      tube([.26,2.55,0],[.26,2.93,0],.22,ink);
      tube([.26,2.93,0],[.26,3.8,0],.05,ivory,0,8,.01);
      monitor(-1.22,3.14,-1.1,2.1,1,1);plant(2.4,1);
    }
    if(i===2){
      // A curved bank of keys, one for each logo in the skills list.
      for(let j=0;j<24;j++){
        const col=j%6-2.5;
        const x=col*.79,y=3.67-Math.floor(j/6)*.81,z=col*col*.064;
        box(x,y,z,.73,.73,.34,ink);
        box(x,y,z+.18,.69,.69,.04,ink,1,16+j);
      }
      box(0,.57,0,4.95,.08,1.4,aqua,1);
      box(0,.27,0,4.78,.52,1.2,ink);
    }
    if(i===3){
      for(let j=0;j<8;j++){
        const x=(j%4-1.5)*2.12,y=j<4?3.13:1.55;
        box(x,y,-1.84,2,1.36,.21,j<5?ivory:coral);
        monitor(x,y,-1.69,1.89,1.25,3+j);
      }
      for(let j=-2;j<=2;j++)tube([j*1.7,0,.34],[j*1.7,.13,.34],.24,ivory,1);
    }
    if(i===4){
      for(let j=0;j<3;j++){
        const x=(j-1)*1.94,h=2.2-j*.62;
        box(x,h/2,0,1.78,h,1.46,j===0?blue:ink);
        monitor(x,h+.56,0,1.73,1.06,8+j);
        box(x,h,.02,1.81,.06,1.5,ivory,1);
      }
    }
    if(i===5){
      for(const x of [-2.6,-1.48]){
        box(x,1.78,0,1.02,3.56,1.18,ink);
        for(let j=0;j<11;j++){
          box(x,.29+j*.29,.61,.89,.23,.09,0x38435c);
          box(x-.25,.29+j*.29,.67,.26,.045,.02,j%3?aqua:coral,1);
        }
      }
      monitor(-2.01,3.99,0,1.94,.83,12);
      const point=(k,j)=>[.06+1.26*k,.85+j*.76,.5*Math.sin(k*3+j)];
      for(let k=0;k<3;k++)for(let j=0;j<4;j++){
        ball(...point(k,j),.13,k===1?coral:aqua,1);
        if(k<2)for(let l=0;l<4;l++)tube(point(k,j),point(k+1,l),.013,0x889aff,1,4);
      }
      monitor(1.34,3.96,0,2.79,1,13);
    }
    if(i===6){
      box(0,1.9,0,3.4,2,.46,ivory);
      for(const s of [-1,1])tube([1.66*s,2.87,.26],[0,1.65,.26],.042,coral);
      ball(0,1.7,.28,.22,coral);monitor(0,3.39,-.15,2.38,.92,14);
      plant(-2.4,0);plant(2.4,0);
    }
    ranges.push([start,data.length/12-start]);
  }
  return {vertices:new Float32Array(data),ranges};
}

function atlas(){
  const canvas=document.createElement("canvas");
  canvas.width=960;canvas.height=1896;
  const ctx=canvas.getContext("2d");
  signs.forEach((text,i)=>{
    const [x,y,w,h]=tile(i);
    ctx.save();ctx.translate(x,y);ctx.scale(w/384,h/128);
    ctx.fillStyle=["#1d2242","#3443cb","#123144"][i%3];
    ctx.fillRect(0,0,384,128);
    ctx.fillStyle="#ff7351";ctx.fillRect(16,12,10,9);
    ctx.fillStyle="#76ffda";ctx.fillRect(31,12,10,9);
    ctx.fillStyle="white";ctx.font="bold 33px sans-serif";
    ctx.fillText(text,15,67,350);
    for(let j=0;j<3;j++){
      ctx.fillStyle=["#897bff","#64ffdd","#ff9472"][j];
      ctx.fillRect(16+j*18,82+12*j,70+(i*47+j*43)%207,6);
    }
    ctx.restore();
  });
  // Reuse the same 24-unit Simple Icons paths as the accessible HTML list.
  // Bake once per route, without a second image download or extra draw calls.
  document.querySelectorAll('[data-scene="Skills"] svg[data-tech]').forEach((icon,i)=>{
    const [x,y]=tile(16+i);
    ctx.save();
    ctx.fillStyle="#15192c";
    ctx.fillRect(x,y,80,80);
    ctx.translate(x+12,y+12);
    ctx.scale(56/24,56/24);
    ctx.fillStyle=getComputedStyle(icon).color;
    icon.querySelectorAll("path").forEach(path=>ctx.fill(new Path2D(path.getAttribute("d"))));
    ctx.restore();
  });
  return canvas;
}

const vs=`
attribute vec3 p,n,color;
attribute vec2 tex;
attribute float glow;
uniform vec3 eye;
uniform vec3 target;
uniform vec3 lens;
varying mediump vec3 shade;
varying mediump vec2 uv;
varying mediump float fog;
void main(){
  vec3 forward=normalize(target-eye);
  vec3 right=normalize(cross(forward,vec3(0.,1.,0.)));
  vec3 up=cross(right,forward);
  vec3 delta=p-eye;
  float z=dot(delta,forward);
  gl_Position=vec4(dot(delta,right)*lens.x+lens.z*z,dot(delta,up)*lens.y,1.008*z-.201,z);
  float diffuse=max(0.,dot(n,normalize(vec3(-.55,.8,.55))));
  float rim=max(0.,dot(n,normalize(vec3(.8,.5,-.4))));
  vec3 lit=color*(vec3(.46,.45,.54)+vec3(.65,.58,.46)*diffuse+vec3(.18,.19,.4)*rim);
  shade=mix(lit,color,glow);
  uv=tex;
  fog=smoothstep(9.,19.,z);
}`;
const fs=`
precision mediump float;
varying mediump vec3 shade;
varying mediump vec2 uv;
varying mediump float fog;
uniform sampler2D labels;
void main(){
  vec3 c=shade;
  if(uv.x>=0.) c=texture2D(labels,uv).rgb;
  gl_FragColor=vec4(mix(c,vec3(.12,.13,.22),fog),1.);
}`;

export function createScene(canvas,compact,invalidate){
  const gl=canvas.getContext("webgl",{alpha:false,antialias:!compact,powerPreference:"low-power"});
  if(!gl)return null;
  const program=gl.createProgram();
  for(const [type,source] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
    const shader=gl.createShader(type);
    gl.shaderSource(shader,source);gl.compileShader(shader);
    gl.attachShader(program,shader);gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)){
    gl.deleteProgram(program);return null;
  }
  gl.useProgram(program);
  const buffer=gl.createBuffer();
  const {vertices,ranges}=build(compact);
  gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
  gl.bufferData(gl.ARRAY_BUFFER,vertices,gl.STATIC_DRAW);
  for(const [name,size,offset] of [["p",3,0],["n",3,3],["color",3,6],["glow",1,9],["tex",2,10]]){
    const a=gl.getAttribLocation(program,name);
    gl.vertexAttribPointer(a,size,gl.FLOAT,false,48,offset*4);
    gl.enableVertexAttribArray(a);
  }
  const texture=gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D,texture);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,atlas());
  for(const param of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,param,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  let image;
  function requestPreviews(){
    image=new Image();
    image.decoding="async";
    image.onload=()=>{
      if(gl.isContextLost())return;
      gl.bindTexture(gl.TEXTURE_2D,texture);
      gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,image);
      invalidate();
    };
    image.src=new URL("./gallery-previews.webp",import.meta.url).href;
  }
  const [eye,target,lens]=["eye","target","lens"].map(k=>gl.getUniformLocation(program,k));
  gl.enable(gl.DEPTH_TEST);
  gl.clearColor(.12,.13,.22,1);
  return {
    render({at,focus,height,zoom,pan,tilt},small){
      if(!image && Math.abs(at-3)<1.9)requestPreviews();
      gl.viewport(0,0,canvas.width,canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      const ratio=canvas.width/canvas.height;
      const scale=small?Math.min(2.15,ratio*1.72):Math.min(2.5,ratio*1.32);
      gl.uniform3f(lens,scale/ratio,scale,small?0:.46);
      // Look directly at the display plane when a project is in focus.
      const wall=Math.max(0,1-Math.abs(at-3)*2);
      const front=wall*Math.min(1,Math.max(0,(8-zoom)/3));
      const skills=Math.max(0,1-Math.abs(at-2)*2);
      gl.uniform3f(eye,at*11+focus+(1.63+pan)*(1-.9*wall-.65*skills),
        3.26+tilt+(height-3.26-tilt)*front-.52*skills,zoom+.42*skills);
      gl.uniform3f(target,at*11+focus,height+.21*skills,-1.595*wall);
      for(let i=0;i<ranges.length;i++){
        if(Math.abs(at-i)<1.55)gl.drawArrays(gl.TRIANGLES,...ranges[i]);
      }
    },
    dispose(){
      if(image)image.onload=null;
      gl.deleteTexture(texture);gl.deleteBuffer(buffer);
      gl.useProgram(null);gl.deleteProgram(program);
    }
  };
}
