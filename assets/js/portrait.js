// The image is both the accessible fallback and the texture. A regular print
// screen preserves fine features; the lower edge breaks into individual grains.
const vertex = `#version 300 es
uniform sampler2D photo;
uniform int side;
uniform float time;
uniform vec2 focus;
uniform float force;
out vec4 ink;

vec2 noise2(vec2 p) {
  vec3 q = fract(p.xyx * vec3(.1031, .1030, .0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.xx + q.yz) * q.zy);
}

void main() {
  vec2 cell = vec2(gl_VertexID % side, gl_VertexID / side);
  vec2 uv = (cell + .5) / float(side);
  vec2 seed = noise2(cell);
  vec2 wind = noise2(cell + 17.) - .5;
  float tone = dot(texture(photo, uv * vec2(1., .8)).rgb, vec3(.213,.715,.072));
  float depth = seed.x * .65 + tone * .35;
  float fringe = smoothstep(.69, 1.13, uv.y + .24 * uv.x + .047 * sin(uv.x * 7.));
  float grain = fringe * fringe * seed.y;
  vec2 p = uv + wind * (.16 / float(side));
  p += vec2(.17 + wind.x * .22, -.09 + wind.y * .17) * grain;

  // A diagonal front resolves the eyes first. Strands follow arcs, not straight rays.
  float delay = .34 * uv.y + .16 * (1. - uv.x) + .28 * seed.y;
  float loose = 1. - smoothstep(delay, delay + .87, time);
  float curve = sin(uv.y * 8. + loose * 3. + depth);
  p += loose * vec2(-.28 + curve * .24 + wind.x * .8, .14 + wind.y * .62);

  vec2 delta = uv - focus;
  float radius = length(delta);
  float lift = (1. - smoothstep(.015, .235, radius)) * force;
  p += lift * (.049 * delta / max(.048, radius) + .093 * wind + .047 * vec2(-delta.y,delta.x));
  gl_Position = vec4((p - .5) * vec2(2./1.2, -2./1.12), 0., 1.);
  gl_PointSize = max(1., 2. * (1.36 - .45 * loose - .36 * grain + .45 * lift * depth));
  float value = clamp((tone - .045) * 1.12 + .04 * (seed.y - .5), .025, 1.);
  ink = vec4(value * vec3(1., .984, .954), (1. - .82 * loose) * (1. - .9 * grain) * (1. - smoothstep(.91, 1.02, uv.y)));
}`;
const fragment = `#version 300 es
precision mediump float;
in vec4 ink;
out vec4 color;
void main() {
  float r = length(gl_PointCoord - .5);
  color = vec4(ink.rgb, ink.a * (1. - smoothstep(.35, .54, r)));
}`;

function createPrinter(canvas, image) {
  const gl = canvas.getContext("webgl2", { antialias: false, depth: false, powerPreference: "low-power" });
  if (!gl) return;
  const program = gl.createProgram();
  const texture = gl.createTexture();
  function dispose() {
    gl.useProgram(null);
    gl.deleteTexture(texture);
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
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  if (gl.getError() !== gl.NO_ERROR) return dispose();
  gl.enable(gl.BLEND);
  gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const uniform = name => gl.getUniformLocation(program, name);
  const time = uniform("time"), focus = uniform("focus"), force = uniform("force");
  const side = uniform("side");
  const modest = navigator.hardwareConcurrency <= 4 || navigator.deviceMemory <= 4;
  let count;
  function size(width) {
    // Two pixels per cell and even margins avoid a beat pattern on the face.
    count = Math.min(modest ? 156 : 288, Math.round(width * Math.min(devicePixelRatio, 2) * .85));
    canvas.width = Math.round(count * 1.2) * 2;
    canvas.height = Math.round(count * 1.12) * 2;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform1i(side, count);
  }
  function draw(seconds, x, y, pressure) {
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(time, seconds);
    gl.uniform2f(focus, x, y);
    gl.uniform1f(force, pressure);
    gl.drawArrays(gl.POINTS, 0, count * count);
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
    await photo.decode();
    if (signal.aborted) return;
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    const printer = createPrinter(canvas, photo);
    if (!printer) return stop();
    let visible = false, frame = 0, last = 0, width = 0;
    let x = .5, y = .5, pressure = 0, speed = 0, target = 0;
    const begin = performance.now();
    // Never replay the entrance over an already visible photo on a slow load.
    const intro = begin < 750 && !location.hash && !document.hidden;
    function request() {
      if (visible && !document.hidden && width && !frame) frame = requestAnimationFrame(render);
    }
    function render(now) {
      frame = 0;
      if (signal.aborted || !visible || document.hidden || !width) return;
      const seconds = intro ? (now - begin) / 1000 : 2;
      const dt = Math.min(.032, (now - last) / 1000);
      last = now;
      speed += ((target - pressure) * 210 - speed * 22) * dt;
      pressure += speed * dt;
      const moving = Math.abs(speed) + Math.abs(target - pressure) > .002;
      if (!moving) { pressure = target; speed = 0; }
      printer.draw(seconds, x, y, pressure);
      if (!canvas.isConnected) figure.append(canvas);
      if (seconds < 1.7 || moving) request();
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
      x = (event.clientX - box.left) / box.width;
      y = (event.clientY - box.top) / box.height;
      if (event.type === "pointerdown") speed = 16;
      target = event.buttons ? 1.25 : .76;
      request();
    }
    function release() { target = 0; request(); }
    const passive = { passive: true, signal };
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
    if (!signal.aborted) stop(); // A decoding or GPU failure must leave the original photograph in place.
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
