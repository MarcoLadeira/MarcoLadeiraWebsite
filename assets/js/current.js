import { reduced, clamp, ease, request, cancel } from "./director.js";

// The last Vesta plate and first ONE board share a lens. Coordinates are in
// viewport heights so that a circular meniscus stays circular on a phone.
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
uniform sampler2D fromImage, toImage;
uniform vec4 plate, phone;
uniform float time, aspect;

mat2 turn(float a) { return mat2(cos(a),sin(a),-sin(a),cos(a)); }
float box(vec2 p,vec2 size,float r){
  vec2 q=abs(p)-size+r;
  return length(max(q,0.))+min(max(q.x,q.y),0.)-r;
}
vec3 surface(sampler2D art,vec2 ray,vec4 rect,float scale,float angle,float curve,vec3 room){
  vec2 d = turn(angle)*(ray-rect.xy);
  d /= max(.35,1.+d.x*angle*.6);
  vec2 size = rect.zw*scale;
  vec2 st = d/size+.5;
  float edge = box(d,size*.5,curve*size.x);
  float aa = max(.001,fwidth(edge));
  float bevel = smoothstep(-.002,.001,edge)*(1.-smoothstep(.002,.006,edge));
  vec3 pixel = texture(art,clamp(st,.002,.998)).rgb;
  vec3 frame = vec3(.08,.1,.13)+bevel*vec3(.69,.74,.78)*(.35+.56*abs(sin(st.x*9.+st.y*3.)));
  pixel = mix(pixel,frame,smoothstep(-aa,aa,edge));
  room *= 1.-.33*exp(-abs(edge-.027)*13.);
  return mix(pixel,room,smoothstep(.007-aa,.007+aa,edge));
}

void main(){
  float t=time;
  float lens = smoothstep(.08,.47,t)*(1.-smoothstep(.52,.92,t));
  vec2 extent = vec2(aspect,1.);
  vec2 p=uv*extent;
  vec2 eye = vec2(mix(.71,.46,t),.57-.16*t)*extent;
  vec2 d=p-eye;
  float a=atan(d.y,d.x);
  float reach=length(d);
  float wave = .097*sin(3.*a+5.*t)+.048*sin(5.*a-3.*t+.9*sin(2.*a));
  float radius = mix(-.14,length(extent)*.89,smoothstep(.28,.82,t));
  float edge=reach*(1.+wave)-radius;
  float band = exp(-abs(edge)*7.)*lens;
  float fold = lens*.43*exp(-reach*1.65)+band*.46;
  vec2 flow=turn(fold)*(d*(1.-.32*band));
  vec2 ray=eye+flow+band*.055*vec2(sin(a*4.+t),cos(a*3.));
  vec4 outRect=plate;
  vec4 inRect=phone;
  inRect.z=phone.w*390./844.;
  outRect.xy=mix(plate.xy,extent*vec2(.50,.54),smoothstep(.055,.327,t));
  inRect.xy=mix(extent*vec2(.51,.52),phone.xy,smoothstep(.57,.89,t));
  vec3 dark=vec3(.027,.035,.055)+vec3(.054,.09,.13)*lens*exp(-reach*2.);
  vec3 paper=mix(vec3(.94,.877,.76),vec3(1.,.992,.944),1.-smoothstep(.06,1.3,reach));
  vec3 old=surface(fromImage,ray,outRect,1.+.95*lens*smoothstep(.19,.37,t),.27*lens,.017,dark);
  vec3 next=surface(toImage,eye+(ray-eye)*(.99+.12*band),inRect,1.+1.58*lens*(1.-smoothstep(.54,.77,t)),-.36*lens,.124,paper);
  float blend = 1.-smoothstep(-.014,.012,edge);
  vec3 pigment=mix(old,next,blend);
  // A single refracting rim, with a bright key and a shadow on the far side.
  float key=pow(.5+.5*cos(a+2.2),3.);
  pigment += band*(.09+.78*key)*vec3(.87,.93,1.)*exp(-abs(edge)*59.);
  pigment += band*.12*vec3(.57,.74,.86);
  pigment *= 1.-.23*band*(1.-key);
  color=vec4(pigment,1.);
}`;

const main = document.querySelector("main");
const target = main.querySelector(".show--oddlings");
const source = main.querySelector(".show--vesta");
const plate = source.querySelector(".run__screen > img");
const phone = target.querySelector(".handset > img");
let controller;

function mount() {
  if (controller || reduced.matches || !window.ResizeObserver) return;
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden","true");
  canvas.className = "current";
  const gl = canvas.getContext("webgl2",{alpha:false, antialias:false,depth:false,powerPreference:"low-power"});
  if (!gl) return stop();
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
    return stop();
  }
  gl.useProgram(program);
  const u = Object.fromEntries(["plate","phone","time","aspect","fromImage","toImage"]
    .map(name => [name,gl.getUniformLocation(program,name)]));
  const images = [plate,phone];
  const maps = images.map((img,i) => {
    const texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0+i);
    gl.bindTexture(gl.TEXTURE_2D,texture);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
    for (const axis of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D,axis,gl.CLAMP_TO_EDGE);
    return texture;
  });
  gl.uniform1i(u.fromImage,0);
  gl.uniform1i(u.toImage,1);
  controller = new AbortController();
  const {signal} = controller;
  let width, height;
  // Prepare each plate as it approaches. Keep the high-resolution DOM image
  // for inspection, but cap the texture used behind moving glass.
  const uploaded = [], pending = [];
  async function prepare(img,i) {
    const src = img.currentSrc;
    if (!img.complete || !img.naturalWidth || !src || pending[i]===src || uploaded[i]===src) return;
    pending[i]=src;
    const limit = i ? 480 : 1440;
    let bitmap;
    try {
      bitmap = await createImageBitmap(img);
      if (bitmap.width>limit) {
        const small = await createImageBitmap(bitmap,{resizeWidth:limit,resizeQuality:"high"});
        bitmap.close();
        bitmap=small;
      }
    } catch {
      // Some engines only support the HTML image upload path.
    }
    try {
      if (signal.aborted || pending[i]!==src || img.currentSrc!==src) return;
      gl.activeTexture(gl.TEXTURE0+i);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,bitmap || img);
      gl.generateMipmap(gl.TEXTURE_2D);
      uploaded[i]=src;
      schedule();
    } finally {
      bitmap?.close();
      if (pending[i]===src) pending[i]=null;
    }
  }
  function rect(el) {
    const b=el.getBoundingClientRect();
    return [(b.x+b.width/2)/height,(b.y+b.height/2)/height,b.width/height,b.height/height];
  }
  function release(){
    canvas.hidden=true;
    source.style.removeProperty("--plate");
    source.style.removeProperty("--exit");
    target.style.removeProperty("--arrival");
    target.style.removeProperty("--lens");
    target.style.removeProperty("--cover");
    target.removeAttribute("data-entering");
  }
  function paint() {
    if(document.hidden) return;
    const top=target.getBoundingClientRect().top;
    const t=clamp((1.28-top/height)/1.56);
    if(t===0 || t>=.97 || images.some((img,i)=>!uploaded[i] || uploaded[i]!==img.currentSrc)){
      if(!canvas.hidden) release();
      return;
    }
    const alpha=ease(t/.10)*ease((.91-t)/.06);
    target.style.setProperty("--lens", ease((.97-t)/.07));
    target.style.setProperty("--cover", ease((.86-t)/.025));
    if (!target.hasAttribute("data-entering")) target.setAttribute("data-entering","");
    source.style.setProperty("--plate", 1-ease(t/.1));
    source.style.setProperty("--exit",ease((t-.05)/.135));
    target.style.setProperty("--arrival", ease((t-.67)/.21));
    gl.uniform4fv(u.plate,rect(plate));
    gl.uniform4fv(u.phone,rect(phone));
    gl.uniform1f(u.time,t);
    gl.uniform1f(u.aspect,width/height);
    gl.drawArrays(gl.TRIANGLES,0,3);
    canvas.style.opacity=alpha;
    canvas.hidden=false;
  }
  function schedule() {
    request(paint);
  }
  function resize() {
    width=main.clientWidth;
    height=innerHeight;
    const ratio = Math.min(1.35,devicePixelRatio,Math.sqrt(1050000/(width*height)));
    canvas.width=Math.round(width*ratio);
    canvas.height=Math.round(height*ratio);
    gl.viewport(0,0,canvas.width,canvas.height);
    schedule();
  }
  canvas.hidden=true;
  main.append(canvas);
  main.setAttribute("data-current","");
  const observer=new ResizeObserver(schedule);
  observer.observe(main);
  for (const [i,img] of images.entries()) {
    img.addEventListener("load",()=>prepare(img,i),{signal});
    img.loading="eager";
    prepare(img,i);
  }
  window.addEventListener("resize",resize,{signal});
  window.addEventListener("scroll",schedule,{signal,passive:true});
  document.addEventListener("visibilitychange",schedule,{signal});
  canvas.addEventListener("webglcontextlost",stop,{signal});
  signal.addEventListener("abort",()=>{
    observer.disconnect();
    cancel(paint);
    release();
    for(const map of maps) gl.deleteTexture(map);
    gl.deleteProgram(program);
    canvas.remove();
    main.removeAttribute("data-current");
  });
  resize();
}
function stop() {
  main.removeAttribute("data-current");
  controller?.abort();
  controller=null;
}
if (window.IntersectionObserver) {
  if (!reduced.matches) main.setAttribute("data-current","");
  const approach = new IntersectionObserver(([entry])=>{
    if (entry.isIntersecting) mount();
  },{rootMargin:"110% 0px"});
  approach.observe(source);
}
reduced.addEventListener("change",()=>reduced.matches ? stop() : mount());
window.addEventListener("pagehide",stop);
window.addEventListener("pageshow",e=>{ if(e.persisted) mount(); });
