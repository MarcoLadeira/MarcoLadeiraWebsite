// The still and the vertex buffer come from the same sitting (scripts/sculpt.mjs).
// Unproject the sampled surface so a level camera exactly reproduces the still.
const vertex = `#version 300 es
layout(location=0) in vec3 position;
layout(location=1) in vec2 ink;
uniform float time, scale, force, departure;
uniform vec2 focus;
out vec4 tint;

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
  vec3 p = vec3((point.xy - origin) * (1.-point.z/focal), point.z - 62.);

  // The gaze resolves first. The shoulder comes into register from a lower orbit.
  float delay = length((uv-vec2(.55,.28))*vec2(.7,.82)) + .19*seed.z;
  float loose = 1. - smoothstep(delay,delay+.93,time);
  float curl = sin(uv.x*9. + point.z*.04);
  float sweep = sin(uv.y*8. + loose*3. + seed.y*.28 + curl*.47);
  float peel = smoothstep(.08+.27*(1.-uv.y)+seed.y*.14,.97,departure);
  float stream = sin(7.*uv.x+3.*peel+point.z*.05);
  p.xy += peel * vec2(-74. + 78.*stream + 41.*curl, 146.+48.*stream+seed.z*90.);
  p.z -= peel*(155.+80.*seed.x);
  p.xz = turn(loose * (.4 + seed.x*.35) + force*(focus.x-.54)*.35) * p.xz;
  p.yz = turn(force*(focus.y-.34)*.21) * p.yz;
  p += loose * vec3(-45.+78.*sweep,66.*(seed.z-.6)+29.*sweep,-170.*seed.x);

  vec2 d = uv - focus;
  float radius = length(d);
  float push = force * (1.-smoothstep(.0,.135,radius));
  p.xy += push * (turn(push*1.14)*d/max(radius,.045)*14. + (seed.xy-.5)*15.);
  p.z += push*(10.+26.*seed.z);

  float projection = focal / (focal - 62. - p.z);
  vec2 screen = origin + p.xy * projection;
  gl_Position = vec4((screen/460. - .5) * vec2(2.,-2.), 0., 1.);
  gl_PointSize = max(1.35,2.14*ink.y*scale*projection*(1.-point.z/focal)*(1.+push*.17));
  tint = vec4(vec3(1.,.973,.93)*ink.x*(1.+push*.16),(1.-.8*loose)*(1.-peel));
}`;
const fragment = `#version 300 es
precision mediump float;
in vec4 tint;
out vec4 color;
void main() {
  vec2 d = gl_PointCoord-.5;
  float r = length(d);
  float shine = max(0.,1. - length(d+vec2(.1,.13))*2.7);
  color = vec4(tint.rgb*(.94+.34*shine), tint.a*(1.-smoothstep(.33,.51,r)));
}`;

function createPrinter(canvas, data) {
  const gl = canvas.getContext("webgl2", { antialias: false, depth: false, powerPreference: "low-power" });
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
  const departure = uniform("departure");
  function draw(seconds, x, y, pressure, scroll) {
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(time, seconds);
    gl.uniform1f(departure, scroll);
    gl.uniform2f(focus, x, y);
    gl.uniform1f(force, pressure);
    gl.drawArrays(gl.POINTS, 0, length / 8);
  }
  return { size, draw, dispose };
}

const figure = document.querySelector(".hero__portrait");
const photo = figure.querySelector("img");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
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
    const begin = performance.now();
    // Never replay the entrance over an already visible photo on a slow load.
    const intro = begin < 800 && !location.hash && !document.hidden;
    const lead = Math.max(0,begin-250)*.0015;
    function request() {
      if (visible && !document.hidden && width && !frame) frame = requestAnimationFrame(render);
    }
    function render(now) {
      frame = 0;
      if (signal.aborted || !visible || document.hidden || !width) return;
      const seconds = intro ? (now - begin) / 1000 + lead : 2;
      const dt = Math.min(.032, (now - last) / 1000);
      last = now;
      speed += ((target - pressure) * 210 - speed * 22) * dt;
      pressure += speed * dt;
      const follow = 1 - Math.exp(-dt * 22);
      x += (px - x)*follow;
      y += (py - y)*follow;
      const moving = Math.abs(px - x) + Math.abs(py - y) + Math.abs(speed) + Math.abs(target - pressure) > .002;
      if (!moving) { pressure = target; speed = 0; }
      printer.draw(seconds, x, y, pressure, Math.min(1, window.scrollY / innerHeight));
      if (!canvas.isConnected) figure.append(canvas);
      if (seconds < 1.91 || moving) request();
    }
    function pause() {
      cancelAnimationFrame(frame);
      frame = pressure = speed = target = 0;
    }
    const io = new IntersectionObserver(([entry]) => {
      if (signal.aborted) return;
      visible = entry.isIntersecting;
      if (visible) request();
      else pause();
    });
    const resize = new ResizeObserver(([entry]) => {
      if (signal.aborted) return;
      width = entry.contentRect.width;
      if (width) printer.size(width);
      request();
    });
    io.observe(figure);
    resize.observe(figure);
    document.addEventListener("visibilitychange", () => document.hidden ? pause() : request(), { signal });
    function point(event) {
      const box = figure.getBoundingClientRect();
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
      resize.disconnect();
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
