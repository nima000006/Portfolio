// Sweep a circular section along a closed (2,3) torus knot.
// Shared seam normals keep the metallic reflections continuous.
export function knot(steps = 300, sides = 48) {
  const vertices = [], indices = [];
  const tau = Math.PI * 2;
  const { sin, cos } = Math;
  const center = t => [
    (1.22 + .55 * cos(3*t)) * cos(2*t),
    (1.22 + .55 * cos(3*t)) * sin(2*t),
    .69 * sin(3*t),
  ];
  for (let i = 0; i <= steps; i++) {
    const t = i * tau / steps;
    const c = center(t);
    const prev = center(t - .001);
    const d = center(t + .001).map((v,k) => v - prev[k]);
    const [x,y,z] = d.map(v => v / Math.hypot(...d));
    const r = Math.hypot(x,y);
    for (let j = 0; j <= sides; j++) {
      const a = j * tau / sides;
      const u = cos(a) / r, v = sin(a) / r;
      const n = [-y*u-x*z*v, x*u-y*z*v, r*r*v];
      vertices.push(...c, ...n, t, a);
      if (i && j) {
        const b = i*(sides+1)+j, p = b-sides-1;
        indices.push(p-1,p,b, p-1,b,b-1);
      }
    }
  }
  return { vertices: new Float32Array(vertices), indices: new Uint16Array(indices) };
}

const vertex = `
precision mediump float;
attribute vec3 center, normal;
attribute vec2 uv;
uniform vec3 angle;
uniform float phase;
varying vec3 N, P;
varying vec2 V;
mat2 rotate(float a) {
  float c=cos(a), s=sin(a);
  return mat2(c,s,-s,c);
}
vec3 world(vec3 v) {
  v.xy=rotate(angle.z)*v.xy;
  v.yz=rotate(angle.x)*v.yz;
  v.xz=rotate(angle.y)*v.xz;
  return v;
}
void main() {
  V=uv;
  N=world(normal);
  float radius=.395+.065*sin(3.*uv.x+phase);
  P=world(center)+radius*N;
  gl_Position=vec4(P.xy*.421,-P.z*.28,1.-P.z*.085);
}`;

const fragment = `
precision mediump float;
varying vec3 N, P;
varying vec2 V;
uniform float phase;
void main(){
  vec3 n=normalize(N);
  vec3 eye=normalize(vec3(0.,0.,11.76)-P);
  vec3 r=reflect(-eye,n);
  float rim=pow(1.-clamp(dot(n,eye),0.,1.),2.);
  float stripe=sin(V.x*96.+V.y*2.);
  float h=r.y+.24*r.x+.16*sin(4.*r.z+phase)+.018*stripe;
  vec3 blue=vec3(.11,.28,.96);
  vec3 mint=vec3(.16,1.,.84);
  vec3 violet=vec3(.75,.38,1.);
  vec3 tint=mix(blue,mint,.5+.5*sin(V.x*3.+phase+r.z));
  tint=mix(tint,violet,smoothstep(.15,.95,-r.x));
  vec3 col=vec3(.026,.036,.085)+tint*(.16+.38*max(0.,h));
  col+=tint*.78*exp(-9.*abs(h+.42));
  col+=vec3(.88,.97,1.)*smoothstep(.72,.995,cos(6.*h-2.8));
  col+=mint*.8*exp(-52.*abs(h+.72));
  col+=vec3(1.)*.85*exp(-38.*abs(r.x-.65));
  col*=.77+.23*smoothstep(-1.,-.45,stripe);
  col+=rim*(tint+.3);
  gl_FragColor=vec4(col,1.);
}`;

export function renderer(canvas) {
  const gl = canvas.getContext("webgl", { alpha:true, antialias:true });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  gl.useProgram(program);
  const { vertices, indices } = knot();
  const buffers = [gl.ARRAY_BUFFER, gl.ELEMENT_ARRAY_BUFFER].map((target,i) => {
    const buffer = gl.createBuffer();
    gl.bindBuffer(target, buffer);
    gl.bufferData(target, i ? indices : vertices, gl.STATIC_DRAW);
    return buffer;
  });
  for (const [name,size,offset] of [["center",3,0],["normal",3,12],["uv",2,24]]) {
    const loc = gl.getAttribLocation(program,name);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc,size,gl.FLOAT,false,32,offset);
  }
  const angle = gl.getUniformLocation(program,"angle");
  const phase = gl.getUniformLocation(program,"phase");
  gl.enable(gl.DEPTH_TEST);
  return {
    draw(x,y,z,p) {
      gl.viewport(0,0,canvas.width,canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform3f(angle,x,y,z);
      gl.uniform1f(phase,p);
      gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);
    },
    dispose() {
      buffers.forEach(buffer => gl.deleteBuffer(buffer));
      gl.useProgram(null);
      gl.deleteProgram(program);
    },
  };
}
