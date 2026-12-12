// A shared, scroll-addressed field. Each join is a slice of the same stream.
// The page stays in normal flow and never has to wait for a simulation.
const vs = `#version 300 es
out vec2 uv;
void main(){
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  uv = vec2(p.x,1.-p.y);
  gl_Position = vec4(p*2.-1.,0.,1.);
}`;
const fs = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 color;
uniform vec3 upper, lower, mineral;
uniform float phase, direction, aspect, intensity;
uniform sampler2D plate;

// Opposing eddies shear the same sheet. Integrating backwards from each
// fragment keeps the detail attached to the fold through a scroll reversal.
vec2 roll(vec2 p, vec2 at, float spin, float width) {
  vec2 d = p-at;
  float angle = spin*exp(-dot(d,d)*width);
  float c = cos(angle), s = sin(angle);
  return at+mat2(c,s,-s,c)*d;
}
void main() {
  float t = phase*2.-1.;
  float x = .5+(uv.x-.5)*direction;
  vec2 p = vec2((x-.5)*aspect, uv.y-.5);
  float k = 1.-t*t;
  vec2 q = p;
  q.y += .058*q.x+.091*sin(q.x*3.2+t*3.)+.044*cos(q.x*5.-t*4.)+.06*t;
  q = roll(q,vec2(.18*aspect-.26*t,.052), 5.79*k, 10.);
  q = roll(q,vec2(-.23*aspect+.22*t,-.05),-2.7*k,20.);
  q = roll(q,vec2(.03*aspect,-.1+.08*t), 3.2*k,42.);
  for(int i=1;i<=4;i++) {
    float a = float(i);
    q += .064/a * sin(q.yx*(5.+a*4.)+vec2(a*2.,a)+t*2.);
    q.y += .03/a*cos(q.x*a*9.+a+t*3.);
  }
  float h = mix(q.y,p.y,smoothstep(.22,.47,abs(p.y)));
  float band = exp(-abs(h)*10.);
  float lines = .5+.5*sin(90.*h+3.*sin(24.*h+q.x*3.));
  float edge = h + .032*lines + .034*sin(q.x*13.+h*31.);
  float ink = .68*smoothstep(-.025,.018,edge)
    + .22*smoothstep(-.075,-.068,h+.027*cos(12.*q.x))
    + .10*smoothstep(.072,.075,h+.035*sin(8.*q.x));
  vec3 tone = mix(upper,lower,ink);
  float vein = pow(lines,5.);
  float frost = pow(.5+.5*cos(h*335.+q.x*4.),9.);
  tone = mix(tone,mineral,band*(.36+.51*vein+.12*frost));
  vec2 lens = vec2(uv.x, .95-uv.y)+.65*(q-p);
  vec3 reflection = texture(plate, lens, .8).rgb;
  tone += intensity*reflection*band*(.93-.54*ink);
  tone += (.19*vein+.14*frost)*band*vec3(.91,.9,.86);
  float alpha = 1.-smoothstep(.31,.498,abs(p.y));
  color = vec4(tone*alpha,alpha);
}`;

const seams = [
  [".show--oddlings", "07090e","f8efd9","c69555", 1, ".run__screen > img"],
];
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const rgb = hex => hex.match(/../g).map(n => parseInt(n,16)/255);
const main = document.querySelector("main");
let controller;

function mount() {
  if (controller || reduced.matches || !window.IntersectionObserver || !window.ResizeObserver) return;
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden","true");
  canvas.className = "current";
  const gl = canvas.getContext("webgl2",{antialias:false,depth:false,powerPreference:"low-power"});
  if (!gl) return;
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader,source);
    gl.compileShader(shader);
    gl.attachShader(program,shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program,gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return;
  }
  gl.useProgram(program);
  const u = Object.fromEntries(["upper","lower","mineral","phase","aspect","direction","intensity"]
    .map(name => [name,gl.getUniformLocation(program,name)]));
  const map = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D,map);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
  for (const axis of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D,axis,gl.MIRRORED_REPEAT);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));

  controller = new AbortController();
  const {signal} = controller;
  const joins = seams.map(([selector,a,b,c,dir,photo]) => ({
    el:main.querySelector(selector), a:rgb(a), b:rgb(b), c:rgb(c), dir,
    img:photo && main.querySelector(photo),
  }));
  let frame = 0, uploaded, height, width;
  function paint() {
    frame = 0;
    if (document.hidden) return;
    let nearest, distance = Infinity;
    for (const join of joins) {
      const y = join.el.getBoundingClientRect().top;
      if (Math.abs(y-innerHeight/2)<Math.abs(distance-innerHeight/2)) {
        nearest = join;
        distance = y;
      }
    }
    canvas.hidden = distance < -height/2 || distance > innerHeight + height/2;
    if (canvas.hidden) return;
    const {a,b,c,dir,img} = nearest;
    canvas.style.top = (distance-main.getBoundingClientRect().top-height/2)+"px";
    if (img?.naturalWidth && uploaded !== img.currentSrc) {
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
      gl.generateMipmap(gl.TEXTURE_2D);
      uploaded = img.currentSrc;
    }
    gl.uniform1f(u.intensity,img && uploaded === img.currentSrc ? 1 : 0);
    gl.uniform1f(u.phase,Math.max(0,Math.min(1,1-distance/innerHeight)));
    gl.uniform1f(u.direction,dir);
    gl.uniform1f(u.aspect,width/height);
    gl.uniform3fv(u.upper,a);
    gl.uniform3fv(u.lower,b);
    gl.uniform3fv(u.mineral,c);
    gl.drawArrays(gl.TRIANGLES,0,3);
  }
  function schedule() {
    if (!frame && !document.hidden) frame = requestAnimationFrame(paint);
  }
  function resize() {
    width = main.clientWidth;
    height = Math.round(Math.max(240,Math.min(innerHeight*.54,width*.42)));
    const ratio = Math.min(1.45,devicePixelRatio,(width<700 ? 680 : 1600)/width);
    canvas.style.height = height+"px";
    canvas.width = Math.round(width*ratio);
    canvas.height = Math.round(height*ratio);
    gl.viewport(0,0,canvas.width,canvas.height);
    schedule();
  }
  canvas.hidden = true;
  main.append(canvas);
  main.setAttribute("data-current","");
  resize();
  const observer = new ResizeObserver(schedule);
  observer.observe(main);
  for (const {el,img} of joins) {
    observer.observe(el);
    img?.addEventListener("load",schedule,{signal});
  }
  window.addEventListener("resize",resize,{signal});
  window.addEventListener("scroll",schedule,{signal,passive:true});
  document.addEventListener("visibilitychange",schedule,{signal});
  canvas.addEventListener("webglcontextlost",stop,{signal});
  signal.addEventListener("abort",()=>{
    observer.disconnect();
    cancelAnimationFrame(frame);
    gl.deleteTexture(map);
    gl.deleteProgram(program);
    canvas.remove();
    main.removeAttribute("data-current");
  });
}
function stop() {
  controller?.abort();
  controller = null;
}
reduced.addEventListener("change",()=>reduced.matches ? stop() : mount());
window.addEventListener("pagehide",stop);
window.addEventListener("pageshow",mount);
mount();
