import { request as enqueue, cancel, ease, clamp } from "./director.js?v=7";

// The still and the vertex buffer come from the same sitting (scripts/sculpt.mjs).
// Unproject the sampled surface so a level camera exactly reproduces the still.
const vertex = `#version 300 es
layout(location=0) in vec3 position;
layout(location=1) in vec2 ink;
uniform float time, scale, force, departure, corridor;
uniform vec2 focus, impulse;
uniform vec3 milestones;
out vec4 tint;
out float defocus;

mat2 turn(float t) {
  return mat2(cos(t), sin(t), -sin(t), cos(t));
}
void main() {
  vec3 point = position / vec3(128.,128.,256.);
  vec2 uv = point.xy / 460.;
  vec3 seed = fract(vec3(float(gl_VertexID)) * vec3(.1031,.11369,.13787));
  seed += dot(seed, seed.yzx + 33.33);
  seed = fract((seed.xxy + seed.yzz) * seed.zyx);
  vec2 origin = vec2(252.,138.);
  float focal = 670.;
  vec3 p = vec3((point.xy - origin) * (1.-point.z/focal), point.z - 100.);

  // A tilted sheet of light unfolds out of the picture plane. The front
  // resolves first. On departure the same grains converge on a single curve.
  float delay=length((uv-vec2(.55,.29))*vec2(.96,.85))+.13*seed.z;
  float loose=1.-smoothstep(delay,delay+.95,time);
  float peel=smoothstep(.01+.24*(1.-uv.y)+seed.y*.09,.72,departure);
  float curl=sin(uv.y*8.+loose*4.+point.z*.018);
  float azimuth=loose*(.92+.19*seed.y)+force*(focus.x-.55)*.63-.36*peel;
  p.xz=turn(azimuth)*p.xz;
  p.yz=turn(force*(focus.y-.34)*.35+.19*loose)*p.yz;
  p.xy=turn(-.23*loose)*p.xy;
  // Track back from the near fold through a quarter turn.
  p+=loose*vec3(69.*curl-65.,45.*curl+24.*(seed.z-.5),103.+45.*sin(uv.x*6.+curl));
  // The grains retain their original ordering on the path into the rail.
  float lane=floor(seed.y*3.);
  float u=uv.y*.74+seed.x*.26;
  float settle=smoothstep(.10,.48,departure);
  p.z+=52.*sin(peel*3.);
  // The opening filament expands out of the same sampled vertices.
  float wind=seed.x*6.283+uv.y*4.+time*2.;
  float ribbon=1.-smoothstep(.06,.68+seed.z*.19,time);
  float width=exp(-19.*pow(abs(uv.x-.53),2.));
  float s=uv.x-.56;
  vec3 crease=vec3(s*460.,44.-185.*s+22.*sin(wind)*width+36.*sin(uv.x*8.),89.*cos(wind)+40.);
  p=mix(p,crease,ribbon);

  vec2 d = uv - focus;
  float radius = length(d);
  float push = force * (1.-smoothstep(.0,.104,radius));
  p.xy += push * (turn(push*1.78)*d/max(radius,.045)*10. + (seed.xy-.5)*12.);
  p.z += push*(20.+46.*seed.z);
  float reach=force*exp(-radius*9.);
  p.xy += reach*(impulse*24.-d*37.);
  p.z += reach*12.;

  float projection = focal / (focal - 100. - p.z);
  vec2 screen = origin + p.xy * projection;
  // Interpolate after projection so the last point lands on the DOM marker
  // even when a disclosure changes the spacing between assignments.
  float angle=6.283*seed.x;
  vec2 node=vec2(230.,lane<1. ? milestones.x : lane<2. ? milestones.y : milestones.z);
  vec2 strand=vec2(230.,mix(milestones.x,milestones.z,u));
  float bead=step(.73,seed.z);
  vec2 end=mix(strand,node+vec2(cos(angle),sin(angle))*(3.+seed.z*3.),bead);

  // Three narrow paths thread between the two editorial columns.
  float stream=smoothstep(.04,.44,departure);
  float tr=seed.x;
  vec2 rail=vec2(230.+(lane-1.)*7.,mix(milestones.x,milestones.z,tr));
  float wave=sin(tr*6.28-4.*departure+lane*.43);
  rail.x=230.+corridor*(rail.x-230.+wave*(32.+18.*cos(lane+tr*4.))+(seed.z-.5)*8.);
  vec2 path=mix(rail,end,smoothstep(.43,.76,departure));
  screen=mix(screen,path,stream);
  gl_Position = vec4((screen/460. - .5) * vec2(2.,-2.), -p.z/420., 1.);
  float rim=exp(-abs(time*1.03-uv.x-uv.y*.8-.35)*15.);
  float key=clamp(.65+point.z*.0034+force*.23*(focus.x-uv.x),.68,1.22);
  float grazing=smoothstep(.09,.235,abs(uv.x-.55+.18*(uv.y-.22)));
  float glint=step(.974,seed.x)*(rim+.12+.42*grazing+push);
  float halo=exp(-abs(radius-.108)*43.)*force;
  gl_PointSize=max(1.25,2.18*ink.y*scale*projection*(1.-point.z/focal)*(.91+.19*seed.z+push*.26+glint*1.15+halo*.17));
  // Pull the focal plane back through the relief. Defocused grains
  // spread their light locally and sharpen in order of camera depth.
  defocus=(1.-smoothstep(.24,1.24,time))*smoothstep(10.,160.,abs(p.z-210.*(1.-smoothstep(.12,1.19,time))));
  gl_PointSize*=(1.-.45*settle)*(1.+.8*defocus);
  // The press lifts grains into a blue caustic along the moving contact ring.
  float graphite=pow(1.-ink.x,2.)*.61;
  vec3 lit=vec3(.039,.052,.079)+graphite*key;
  lit=mix(lit,vec3(.095,.255,.89),clamp(halo*.88+push*.43+peel*.75,0.,1.));
  float slit=exp(-abs(uv.x+.23*uv.y-time*.88+.57)*13.);
  lit=mix(lit,vec3(.07,.22,.85),slit*(.25+.64*ink.x));
  lit+=vec3(.68,.77,.94)*glint*.65;
  float lower=mix(1.-smoothstep(382.,438.,screen.y),1.,peel);
  tint=vec4(lit, lower*smoothstep(0.,.062,min(1.-uv.y,1.-uv.x))*(1.-.77*loose)*(1.-.93*settle)*(1.-smoothstep(.78,.97,departure)));
}`;
const fragment = `#version 300 es
precision mediump float;
in vec4 tint;
in float defocus;
out vec4 color;
void main() {
  vec2 d = gl_PointCoord-.5;
  float r = length(d);
  float shine = max(0.,1. - length(d+vec2(.1,.13))*2.7);
  if(r>.5) discard;
  vec3 ink=tint.rgb*(.92+.48*shine-.19*(d.x+d.y));
  float falloff=1.-smoothstep(.33-.41*defocus,.51,r);
  color=vec4((ink-.5)*1.3+.5,tint.a*falloff*(1.-.41*defocus));
}`;

function createPrinter(canvas, data) {
  const gl = canvas.getContext("webgl2", { antialias: false, depth: true, powerPreference: "low-power" });
  if (!gl) return;
  const program = gl.createProgram();
  const buffer = gl.createBuffer();
  function dispose() {
    gl.useProgram(null);
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
    canvas.remove();
  }
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return dispose();
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  // Compact the packed stream in depth order on smaller displays. Preserve
  // every facial sample, but trade a third of the outer grains for larger ones.
  const compact = matchMedia("(max-width: 700px)").matches || navigator.deviceMemory <= 4;
  let length = data.byteLength;
  if (compact) {
    const bytes = new Uint8Array(data);
    const view = new DataView(data);
    length = 0;
    for (let i=0; i<data.byteLength; i+=8) {
      const x = view.getUint16(i,true) / 128;
      const y = view.getUint16(i+2,true) / 128;
      const outer = x < 188 || x > 330 || y < 99 || y > 221;
      if (outer && i%24 === 0) continue;
      if (outer) bytes[i+7] = Math.min(255,Math.round(bytes[i+7]*1.18));
      if (length !== i) bytes.copyWithin(length,i,i+8);
      length += 8;
    }
  }
  gl.bufferData(gl.ARRAY_BUFFER, new Uint8Array(data,0,length), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.enableVertexAttribArray(1);
  gl.vertexAttribPointer(0, 3, gl.UNSIGNED_SHORT, false, 8, 0);
  gl.vertexAttribPointer(1, 2, gl.UNSIGNED_BYTE, true, 8, 6);
  if (gl.getError() !== gl.NO_ERROR) return dispose();
  gl.enable(gl.DEPTH_TEST);
  gl.depthFunc(gl.LEQUAL);
  gl.enable(gl.BLEND);
  gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const uniform = name => gl.getUniformLocation(program, name);
  const time = uniform("time"), focus = uniform("focus"), force = uniform("force"), scale = uniform("scale");
  function size(width) {
    const modest = navigator.hardwareConcurrency <= 4 || navigator.deviceMemory <= 4;
    const pixels = Math.min(modest || compact ? 1150 : 1536,
      Math.max(compact ? 880 : 1150, Math.round(width * Math.min(2, Math.max(1.5,devicePixelRatio)))));
    canvas.width = canvas.height = pixels;
    gl.viewport(0, 0, pixels, pixels);
    gl.uniform1f(scale, pixels / 460);
  }
  const impulse=uniform("impulse"), corridor=uniform("corridor");
  const departure = uniform("departure"), markers=uniform("milestones");
  function draw(seconds, x, y, pressure, scroll, vx, vy, nodes) {
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform1f(time, seconds);
    gl.uniform1f(departure, scroll);
    gl.uniform1f(corridor, innerWidth<960 ? .125 : 1);
    gl.uniform3fv(markers,nodes);
    gl.uniform2f(focus, x, y);
    gl.uniform2f(impulse,vx,vy);
    gl.uniform1f(force, pressure);
    gl.drawArrays(gl.POINTS, 0, length / 8);
  }
  return { size, draw, dispose };
}

const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const figure = document.querySelector(".hero__portrait");
const photo = figure.querySelector("img");
const rail = document.querySelector(".fen__teams");
let active;

async function start() {
  if (active || reduced.matches || !window.IntersectionObserver || !window.ResizeObserver) return;
  const controller = active = new AbortController();
  const { signal } = controller;
  try {
    const response = await fetch(new URL("relief.bin", photo.src), { signal });
    if (!response.ok) return stop();
    const data = await response.arrayBuffer();
    if (!data.byteLength || data.byteLength % 8) return stop();
    if (signal.aborted) return;
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    const printer = createPrinter(canvas, data);
    if (!printer) return stop();
    let visible = false, frame = 0, last = 0, width = 0;
    let x = .5, y = .5, px = .5, py = .5, pressure = 0, speed = 0, target = 0;
    let vx=0, vy=0, previous=0;
    // Keyboard and tap equivalent of a sustained drag across the relief.
    const sweep=document.createElement("button");
    sweep.className="portrait-sweep";
    sweep.type="button";
    sweep.textContent="Sweep the portrait";
    let launched=null;
    sweep.addEventListener("click",()=>{
      finish();
      launched=performance.now();
      request();
    },{signal});
    figure.after(sweep);
    const root=document.documentElement;
    const cover=figure.closest(".hero");
    const cut=document.querySelector(".title-cut");
    cut.hidden=false;
    let begin=0;
    function finish() {
      root.removeAttribute("data-opening");
      cut.textContent="Replay intro";
      request();
    }
    function title() {
      root.setAttribute("data-opening","");
      cut.textContent="Skip intro";
      request();
    }
    if (root.hasAttribute("data-opening") && performance.now()<740 && !scrollY) title();
    else finish();
    cut.addEventListener("click",()=>{
      if (root.hasAttribute("data-opening")) return finish();
      begin=performance.now();
      title();
    },{signal});
    document.addEventListener("keydown",event=>{
      if(event.key==="Escape" && root.hasAttribute("data-opening")) finish();
    },{signal});
    window.addEventListener("scroll",()=>{
      if(scrollY>18 && root.hasAttribute("data-opening")) finish();
    },{passive:true,signal});
    const nodes=new Float32Array(3);
    let fromX=0,fromY=0,endY=0;
    function align() {
      const start=figure.getBoundingClientRect(), end=rail.getBoundingClientRect();
      if (!start.width) return;
      const rem=parseFloat(getComputedStyle(root).fontSize);
      const positions=Array.from(rail.children,el=>el.offsetTop+(innerWidth>=960 ? 1.95 : 1.5)*rem+4.5);
      const centre=(positions[0]+positions[2])/2;
      positions.forEach((v,i)=>nodes[i]=230+(v-centre)*460/start.width);
      fromX=end.left+4.5-start.left-start.width/2;
      fromY=end.top+centre-start.top-start.width/2;
      endY=end.top+scrollY+positions[0]-innerHeight*.09;
    }
    function request() {
      if (visible && !document.hidden && width && !frame) { frame=1; enqueue(render); }
    }
    function render(now) {
      frame = 0;
      if (signal.aborted || !visible || document.hidden || !width) return;
      const seconds = root.hasAttribute("data-opening") ? (now-begin)/1000 : 2;
      if (seconds>=1.88 && cut.textContent==="Skip intro") finish();
      const dt = Math.min(.032, (now - last) / 1000);
      last = now;
      if (launched!==null) {
        const u=Math.min(1,(now-launched)/1080);
        px=.29+.5*u;
        py=.46-.16*Math.sin(u*3.14);
        target=1.15*Math.sin(u*3.14);
        if(u===1) launched=null;
      }
      speed += ((target - pressure) * 210 - speed * 22) * dt;
      pressure += speed * dt;
      const follow = 1 - Math.exp(-dt * 22);
      x += (px - x)*follow;
      y += (py - y)*follow;
      vx*=Math.exp(-dt*12);
      vy*=Math.exp(-dt*12);
      const moving = Math.abs(vx)+Math.abs(vy)+Math.abs(px - x) + Math.abs(py - y) + Math.abs(speed) + Math.abs(target - pressure) > .002;
      if (!moving) { pressure = target; speed = 0; }
      const scroll=clamp(scrollY/Math.max(1,endY));
      cover.style.setProperty("--tilt", ((x-.5)*pressure*56)+"px");
      cover.style.setProperty("--lift", (-scroll*165+(y-.34)*pressure*42)+"px");
      cover.style.setProperty("--foil-opacity",1-ease(scroll/.48));
      const narrow=innerWidth<960;
      const travel=ease(scroll/(narrow ? .22 : .59));
      const lift=ease(scroll/.82);
      // On phones the words and the portrait occupy the same narrow column.
      // Compress to the gutter before lifting the rail past the second name.
      const departure=narrow ? Math.min(scroll*2.35,.61)+.39*ease((scroll-.26)/.74) : scroll;
      figure.classList.toggle("in-flight",scroll>(narrow ? .20 : .12));
      const gutter=narrow ? 15*ease(scroll/.21)*(1-ease((scroll-.50)/.22)) : 0;
      canvas.style.translate=scroll ? (fromX*travel-gutter)+"px "+fromY*lift+"px" : "";
      printer.draw(seconds,x,y,pressure,departure,vx,vy,nodes);
      if (canvas.parentElement!==figure) figure.append(canvas);
      if (seconds < 1.91 || moving || launched!==null) request();
    }
    function pause() {
      cancel(render);
      launched=null;
      frame = pressure = speed = target = 0;
    }
    // A single GPU buffer travels between the two ends of the page. A jump
    // link can cross both observers within one frame, so check the live
    // destination bounds before moving the canvas.
    const bookend=document.querySelector(".closer__portrait");
    const closing=bookend.closest(".closer");
    const lastRail=new Float32Array([96,230,364]);
    function reconstruct(){
      if(signal.aborted || document.hidden) return;
      const rect=closing.getBoundingClientRect();
      if(rect.top>=innerHeight || rect.bottom<=0) return;
      const progress=ease((innerHeight-rect.top)/(.86*innerHeight));
      canvas.style.translate="";
      if(canvas.parentElement!==bookend) bookend.append(canvas);
      printer.draw(.96+progress*1.04,.5,.5,0,.72*(1-progress),0,0,lastRail);
    }
    function queueFinale(){ enqueue(reconstruct); }
    const lastScene=new IntersectionObserver(([entry])=>{
      if(signal.aborted) return;
      if(entry.isIntersecting){
        window.addEventListener("scroll",queueFinale,passive);
        window.addEventListener("resize",queueFinale,passive);
        document.addEventListener("visibilitychange",queueFinale,passive);
        queueFinale();
      } else {
        window.removeEventListener("scroll",queueFinale);
        window.removeEventListener("resize",queueFinale);
        document.removeEventListener("visibilitychange",queueFinale);
        cancel(reconstruct);
      }
    });
    lastScene.observe(closing);
    const io = new IntersectionObserver(([entry]) => {
      if (signal.aborted) return;
      visible = entry.isIntersecting;
      if (visible) request();
      else pause();
    },{rootMargin:"110% 0px 0px 0px"});
    const resize = new ResizeObserver(() => {
      if (signal.aborted) return;
      const next=figure.clientWidth;
      if (next && next!==width) { width=next; printer.size(width); }
      align();
      request();
    });
    resize.observe(rail);
    resize.observe(figure.closest(".hero"));
    io.observe(figure);
    resize.observe(figure);
    document.addEventListener("visibilitychange", () => document.hidden ? pause() : request(), { signal });
    function point(event) {
      launched=null;
      if(event.type==="pointerdown") finish();
      const box = figure.getBoundingClientRect();
      const dt=event.timeStamp-previous;
      if (dt>0 && dt<75) {
        const velocity=delta=>Math.tanh(delta*130/dt);
        vx=velocity((event.clientX-box.left)/box.width-px);
        vy=velocity((event.clientY-box.top)/box.height-py);
      }
      previous=event.timeStamp;
      px = (event.clientX - box.left) / box.width;
      py = (event.clientY - box.top) / box.height;
      if (!pressure) { x = px; y = py; }
      if (event.type === "pointerdown") speed = 16;
      target = event.buttons ? 1.04 : .52;
      request();
    }
    function release() { target = 0; request(); }
    const passive = { passive: true, signal };
    window.addEventListener("scroll", request, passive);
    for (const type of ["pointerdown", "pointermove"]) figure.addEventListener(type, point, passive);
    for (const type of ["pointerleave", "pointerup", "pointercancel"]) figure.addEventListener(type, release, passive);
    canvas.addEventListener("webglcontextlost", stop, { signal });
    signal.addEventListener("abort", () => {
      pause();
      io.disconnect();
      lastScene.disconnect();
      cancel(reconstruct);
      resize.disconnect();
      figure.classList.remove("in-flight");
      cut.hidden=true;
      root.removeAttribute("data-opening");
      sweep.remove();
      printer.dispose();
    });
  } catch {
    if (!signal.aborted) stop(); // A decoding or GPU failure must leave the static portrait in place.
  }
}
function stop() {
  active?.abort();
  active = null;
}
reduced.addEventListener("change", () => reduced.matches ? stop() : start());
window.addEventListener("pagehide", stop);
window.addEventListener("pageshow", event => { if (event.persisted) start(); });
start();
