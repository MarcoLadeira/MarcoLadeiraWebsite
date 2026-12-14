import { reduced, clamp, ease, request, cancel } from "./director.js?v=7";

// Vesta and ONE share a scroll-driven, two-texture pigment field.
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
#ifdef LAB
// Pointer height, elastic deflection and indentation. The scroll edition
// has no interactive uniforms and keeps its original camera and front.
uniform vec3 touch;
#endif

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
  room *= 1.-.19*exp(-abs(edge-.022)*21.);
  return mix(pixel,room,smoothstep(.007-aa,.007+aa,edge));
}

// Advect a diagonal pigment front through two shear regions. The field is
// indexed by the scroll playhead, so reversing retraces exactly the same folds.
vec2 shear(vec2 p,vec2 origin,float power,float falloff) {
  vec2 q=p-origin;
  float weight=exp(-dot(q,q)*falloff);
  return origin+turn(power*weight)*q;
}
float front(vec2 p,float t,float strength) {
  vec2 q=p-vec2(.5,.5);
  q.x*=min(aspect,1.35);
  q=shear(q,vec2(.11-.54*(t-.5),-.11),2.52*strength,17.);
  q=shear(q,vec2(-.28,.22-.75*(t-.5)),-1.89*strength,20.);
  return dot(q,vec2(.64,.76)) + .12*strength*sin(5.3*q.x-2.7*q.y+6.*t)
    + mix(-1.04,1.04,smoothstep(.15,.83,t));
}
void main(){
  float t=time;
  float wet=smoothstep(.09,.44,t)*(1.-smoothstep(.53,.87,t));
  vec2 extent=vec2(aspect,1.);
  vec2 p=uv*extent;
#ifdef LAB
  wet=smoothstep(0.,.26,t)*(1.-smoothstep(.74,1.,t));
  float y=uv.y-touch.x;
  float pressure=exp(-19.*y*y);
  float sweep=front(uv,t,wet)-mix(-1.04,1.04,smoothstep(.15,.83,t));
  float wave=.105*sin(6.7*uv.y-1.6+t*3.)+.044*sin(12.*uv.y+t*9.)-.245*sweep;
  // Follow the finger at its point of contact. The two shoulders lag behind.
  float bend=wave*(1.-pressure*touch.z)+touch.y*(1.-pressure);
  float edge=(t-uv.x)*aspect+wet*bend*min(aspect,1.4);
#else
  float edge=front(uv,t,wet);
#endif
  float aa=max(.0006,fwidth(edge));
  vec2 normal=normalize(vec2(dFdx(edge),dFdy(edge))+vec2(.000001));
  float seam=abs(edge)/max(1.,aa*430.);
  float band=wet*exp(-seam*13.);
  vec2 drift=vec2(.08,.14)*wet*sin(uv.y*3.+uv.x*2.+t*4.);
  // Refract across the lip while carrying pigment along its tangent.
  vec2 tangent=vec2(-normal.y,normal.x);
  float curl=sin(9.*uv.y+6.*uv.x-8.*t);
  vec2 ray=p+drift+band*(normal*.033+tangent*.042*curl+vec2(.028,.073));
  // Back surface of the fold is offset in the tangent direction. Its
  // refracted highlight thins as the front straightens at either end.
  float lens=edge-.051*wet*(1.+.42*curl);
  float caustic=exp(-abs(lens)*64.)*wet;
  float lip=wet*exp(-abs(edge+.014)*190.);
  ray+=normal*(.019*caustic-.011*lip)+tangent*caustic*.023*curl;
  vec4 a=plate,b=phone;
  b.z=phone.w*390./844.;
  a.xy=mix(a.xy,extent*vec2(.48,.52),smoothstep(.01,.226,t));
  a.xy-=extent*vec2(.23,.15)*smoothstep(.30,.66,t);
  b.xy=mix(extent*vec2(.68,.57),phone.xy,smoothstep(.57,.837,t));
  b.x-=extent.x*.15*smoothstep(.5,.71,t)*(1.-smoothstep(.71,.837,t));
  vec3 porcelain=mix(vec3(.86,.89,.92),vec3(.98,.985,.99),uv.y);
  porcelain-=band*vec3(.26,.17,.025);
  vec3 paper=mix(vec3(.94,.878,.764),vec3(1.,.992,.944),1.-smoothstep(.05,1.,length(uv-.59)));
#ifdef LAB
  // A second curved surface behind the first one, offset along its normal.
  float radius=(.12+.043*sin(uv.y*8.+t*7.)+.068*pressure*touch.z)*min(1.,aspect*.84);
  float distanceToLip=edge/max(.5,length(vec2(dFdx(edge),dFdy(edge)))/fwidth(uv.y));
  float q=distanceToLip/radius;
  float glass=wet*exp(-q*q);
  float ridge=exp(-abs(q-.51)*14.)*wet;
  float back=exp(-abs(q+.67)*9.)*wet;
  normal.y=-normal.y;
  tangent=vec2(-normal.y,normal.x);
  ray=p+glass*(normal*(q*.31+.063)+tangent*(.113*curl+touch.y*.66))
        +normal*(ridge*.12-back*.07)+.055*wet*(uv-.5);
  float portrait=1.-smoothstep(.8,1.6,aspect);
  a.xy=vec2(aspect*(.5+.22*wet),.51+.055*wet);
  b.xy=vec2(aspect*(.5-.218*wet),.5-.042*wet);
  a.z=min(aspect*(.81+.38*portrait*wet),1.46);
  a.w=a.z*760./1200.;
  b.w=min(.91,aspect*(1.46-.18*wet));
  b.z=b.w*390./844.;
  porcelain=mix(vec3(.30,.46,.85),vec3(.93,.96,1.),smoothstep(-.4,.85,uv.x-.4*uv.y));
  paper=mix(vec3(1.,.79,.49),vec3(1.,.973,.901),smoothstep(.0,.82,uv.y+uv.x*.54));
  vec3 old=surface(fromImage,ray,a,1.+.04*wet,.22*wet,.017,porcelain);
  vec3 next=surface(toImage,ray,b,1.+.18*wet,-.27*wet,.124,paper);
#else
  vec3 old=surface(fromImage,ray,a,1.+.38*wet,.17*wet,.017,porcelain);
  vec3 next=surface(toImage,ray-drift*1.25,b,1.+.64*wet,-.25*wet,.124,paper);
#endif
  float mixIn=smoothstep(-aa*1.4,aa*1.4,edge);
  vec3 ink=mix(old,next,mixIn);
  // Translucent meniscus, lit only on the edge facing the key.
  float key=clamp(dot(normal,vec2(.8,.6)),0.,1.);
  ink=mix(ink,vec3(.12,.22,.33),band*(.34-.18*key));
  ink+=band*vec3(.38,.51,.64)*(.25+.74*key)*exp(-seam*145.);
  ink+=vec3(.09,.08,.063)*band*mixIn*key;
  ink+=caustic*(vec3(.18,.19,.23)*key-vec3(.079,.067,.041));
  ink=mix(ink,vec3(.83,.94,1.),lip*.42*key);
#ifdef LAB
  // Stylised Fresnel falloff and thin spectral reflections, not a fluid solver.
  float grazing=pow(1.-sqrt(max(0.,1.-min(1.,glass*glass))),2.);
  vec3 sky=mix(vec3(.095,.20,.53),vec3(.76,.93,1.),.5+.5*normal.y);
  ink=mix(ink,sky,.33*glass+.31*back);
  ink+=ridge*vec3(.65,.83,1.)+grazing*vec3(1.,.97,.92)*.49;
  ink+=glass*(.5+.5*cos(q*19.+uv.y*5.+vec3(.1,2.1,4.2)))*.21;
  ink+=wet*exp(-abs(q+.29)*56.)*vec3(.92,.97,1.);
#endif
  color=vec4(ink,1.);
}`;

const main = document.querySelector("main");
const target = main.querySelector(".show--oddlings");
const source = main.querySelector(".show--vesta");
const plate = source.querySelector(".run__screen > img");
const phone = target.querySelector(".handset > img");
let controller;

function surface(canvas, lab=false) {
  const gl = canvas.getContext("webgl2",{alpha:false, antialias:false,depth:false,powerPreference:"low-power"});
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader,lab && type===gl.FRAGMENT_SHADER ?
      source.replace("#version 300 es","#version 300 es\n#define LAB") : source);
    gl.compileShader(shader);
    gl.attachShader(program,shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program,gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  gl.useProgram(program);
  const u = Object.fromEntries(["plate","phone","time","aspect","fromImage","toImage"]
    .map(name => [name,gl.getUniformLocation(program,name)]));
  if(lab) u.touch=gl.getUniformLocation(program,"touch");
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
  return {gl,program,u,images,maps};
}

function mount() {
  if (controller || reduced.matches || !window.ResizeObserver) return;
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden","true");
  canvas.className = "current";
  const art = surface(canvas);
  if (!art) return stop();
  const {gl,program,u,images,maps} = art;
  controller = new AbortController();
  const {signal} = controller;
  let width, height, lastPaint=0, slow=0, limited=false;
  // Only reduce the in-flight surface after sustained slow frames. A gap
  // while reading or the first draw after an upload is not a timing sample.
  function sample(now) {
    const gap=now-lastPaint;
    lastPaint=now;
    if (limited) return;
    if (gap<=0 || gap>84) slow=0;
    else slow=Math.max(0,slow+(gap>21 ? 1 : -1));
    if (slow<5) return;
    limited=true;
    allocate();
  }
  // Prepare each plate as it approaches. Keep the high-resolution DOM image
  // for inspection, but cap the texture used behind moving glass.
  const uploaded = [], pending = [];
  async function prepare(img,i) {
    const src = img.currentSrc;
    if (!img.complete || !img.naturalWidth || !src || pending[i]===src || uploaded[i]===src) return;
    pending[i]=src;
    const limit = i ? 480 : (innerWidth<700 ? 960 : 1440);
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
  function paint(now) {
    if(document.hidden) return;
    const top=target.getBoundingClientRect().top;
    const t=clamp((1.28-top/height)/1.56);
    if(t===0 || t>=.97 || images.some((img,i)=>!uploaded[i] || uploaded[i]!==img.currentSrc)){
      if(!canvas.hidden) release();
      return;
    }
    sample(now);
    const alpha=ease(t/.10)*ease((.91-t)/.06);
    target.style.setProperty("--lens", ease((.97-t)/.07));
    target.style.setProperty("--cover", t<.836 ? 1 : 0);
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
  function allocate() {
    const budget = limited ? (width<700 ? 316000 : 610000) : 1050000;
    const ratio = Math.min(1.35,devicePixelRatio,Math.sqrt(budget/(width*height)));
    const w=Math.round(width*ratio), h=Math.round(height*ratio);
    if(canvas.width===w && canvas.height===h) return;
    canvas.width=w;
    canvas.height=h;
    gl.viewport(0,0,w,h);
  }
  function resize() {
    width=main.clientWidth;
    height=innerHeight;
    allocate();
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

// The last print uses the same shader, textures and timeline as the project handoff.
// Allocate on approach and stop drawing when the last gesture settles.
function installation(scene) {
  const panel = scene.querySelector(".emulsion");
  const input = scene.querySelector("input");
  const note = scene.querySelector("p");
  const initial = note.textContent;
  let visible = false, art, failed = false;
  let start=null;
  let heightAtTouch=.5, pressure=0, lag=0, speed=0, held=false, last=0;
  function relax(){
    start=null;
    held=false;
    request(paint);
  }
  function dispose() {
    held=false;
    pressure=lag=speed=last=0;
    cancel(paint);
    if (!art) return;
    const {gl,maps,program} = art;
    art = null;
    gl.canvas.removeEventListener("webglcontextlost",fallback);
    gl.canvas.remove();
    for (const map of maps) gl.deleteTexture(map);
    gl.deleteProgram(program);
    note.textContent = initial;
  }
  function fallback() {
    failed = true;
    dispose();
    note.textContent = "Drag to compare the original images with a straight cut.";
  }
  function paint(now=performance.now()) {
    if (!visible || failed || !art || document.hidden) return;
    const dt=Math.min(.032,Math.max(0,(now-last)/1000));
    last=now;
    // Damped spring in seconds. No idle animation or offscreen simulation.
    speed+=(-180*lag-18*speed)*dt;
    lag+=speed*dt;
    pressure+=((held?1:0)-pressure)*(1-Math.exp(-dt*17));
    if (Math.abs(lag)+Math.abs(speed)+Math.abs(pressure-Number(held))>.001) request(paint);
    else { lag=speed=0; pressure=Number(held); }
    const {gl,u} = art;
    const canvas = gl.canvas;
    const aspect = panel.clientWidth / Math.max(1,panel.clientHeight);
    const ratio = Math.min(1.6,devicePixelRatio,1800/panel.clientWidth,1200/panel.clientHeight);
    const width = Math.round(panel.clientWidth*ratio);
    const height = Math.round(panel.clientHeight*ratio);
    if (canvas.width!==width || canvas.height!==height) {
      canvas.width=width;
      canvas.height=height;
      gl.viewport(0,0,width,height);
    }
    gl.uniform3f(u.touch,heightAtTouch,lag,pressure);
    gl.uniform1f(u.time,input.valueAsNumber/100);
    gl.uniform1f(u.aspect,aspect);
    gl.drawArrays(gl.TRIANGLES,0,3);
  }
  function prepare() {
    if (!visible || failed || art || reduced.matches || document.hidden) return;
    if (![plate,phone].every(img=>img.complete && img.naturalWidth)) return;
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden","true");
    art = surface(canvas,true);
    if (!art) return fallback();
    const {gl} = art;
    canvas.addEventListener("webglcontextlost",fallback,{once:true});
    try {
      [plate,phone].forEach((img,i)=>{
        gl.activeTexture(gl.TEXTURE0+i);
        gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
        gl.generateMipmap(gl.TEXTURE_2D);
      });
      paint();
    } catch { return fallback(); }
    panel.append(canvas);
    note.textContent="Drag the glass. The shader behind the Vesta to Oddlings transition bends two images around your touch to imitate refraction.";
  }
  function update() {
    panel.style.setProperty("--cut",input.value+"%");
    scene.style.setProperty("--cut",input.value+"%");
    input.setAttribute("aria-valuetext",input.value+"% toward ONE Oddlings");
    request(paint);
  }
  function drag(e) {
    const rect=panel.getBoundingClientRect();
    const next=clamp((e.clientX-rect.x)/rect.width);
    heightAtTouch=clamp((e.clientY-rect.y)/rect.height);
    if(art) lag=Math.max(-.32,Math.min(.32,lag+(input.valueAsNumber/100-next)*1.5));
    input.value=Math.round(100*next);
    update();
  }
  // Let vertical touch gestures scroll without snapping the boundary.
  panel.addEventListener("pointerdown",e=>{
    if (!e.isPrimary || e.button!==0) return;
    input.focus({preventScroll:true});
    panel.setPointerCapture(e.pointerId);
    start=e.pointerType==="touch" ? {x:e.clientX,y:e.clientY} : null;
    if (!start) { held=true; drag(e); }
  });
  panel.addEventListener("pointermove",e=>{
    if (!panel.hasPointerCapture(e.pointerId)) return;
    if(start && Math.abs(e.clientX-start.x)<Math.max(6,Math.abs(e.clientY-start.y))) return;
    start=null;
    held=true;
    drag(e);
  });
  panel.addEventListener("pointerup",e=>{
    if(start && panel.hasPointerCapture(e.pointerId) && Math.abs(e.clientY-start.y)<6) drag(e);
    start=null;
  });
  panel.addEventListener("lostpointercapture",relax);
  panel.addEventListener("pointercancel",relax);
  input.addEventListener("input",update);
  input.parentElement.hidden=false;
  update();
  if (!window.IntersectionObserver || !window.ResizeObserver) return;
  for (const img of [plate,phone]) {
    img.addEventListener("load",prepare);
    img.addEventListener("error",fallback);
  }
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    if (!visible) return dispose();
    plate.loading=phone.loading="eager";
    prepare();
  },{rootMargin:"140px"}).observe(panel);
  new ResizeObserver(()=>request(paint)).observe(panel);
  reduced.addEventListener("change",()=>reduced.matches?dispose():prepare());
  window.addEventListener("pagehide",dispose);
  window.addEventListener("pageshow",prepare);
  document.addEventListener("visibilitychange",()=>{ if(!document.hidden){prepare();request(paint);} });
}
installation(document.querySelector(".mechanism"));
