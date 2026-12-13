// Single frame clock for the active chapters. Finish geometry reads before
// applying transforms. The lens takes its measurements after the camera moves.
export const reduced = matchMedia("(prefers-reduced-motion: reduce)");
export const clamp = x => Math.min(1, Math.max(0, x));
export function ease(x) {
  const t = clamp(x);
  return t*t*(3-2*t);
}
const pending = new Set();
let frame, previous = 0, scroll = scrollY;

function flush(now) {
  frame = 0;
  if (document.hidden) return;
  const dt = Math.max(1,now-previous);
  const velocity = Math.max(-1,Math.min(1,(scrollY-scroll)/(dt*3)));
  previous = now;
  scroll = scrollY;
  const tasks = [...pending];
  pending.clear();
  const views = tasks.map(fn=>fn.scene?.getBoundingClientRect());
  tasks.forEach((fn,i)=>{ if (fn.scene) fn(views[i],now,velocity); });
  tasks.forEach(fn=>{ if (!fn.scene) fn(now); });
}

export function request(task) {
  pending.add(task);
  if (!frame && !document.hidden) frame=requestAnimationFrame(flush);
}
export function cancel(task) {
  pending.delete(task);
}

export function watch(scene, paint, { interactive=false, camera=false }={}) {
  let visible=false, pointer=null, x=0, y=0, last=0;
  function schedule() {
    if (visible && (!reduced.matches || interactive)) request(update);
  }
  function update(rect,now,velocity) {
    const active=pointer && !reduced.matches;
    const px=active ? 2*clamp((pointer.clientX-rect.left)/rect.width)-1 : 0;
    const py=active ? 2*clamp(pointer.clientY/innerHeight)-1 : 0;
    const blend=1-Math.exp(-Math.min(now-last,32)/85);
    last=now;
    x+=(px-x)*blend;
    y+=(py-y)*blend;
    const local=clamp((innerHeight-rect.top)/(innerHeight+rect.height));
    paint(rect,x,y,velocity,local);
    if(Math.abs(x-px)+Math.abs(y-py)>.002) schedule();
  }
  update.scene=scene;
  if (camera) {
    scene.addEventListener("pointermove",e=>{
      if (e.pointerType!=="mouse" || reduced.matches) return;
      pointer=e;
      schedule();
    });
    scene.addEventListener("pointerleave",()=>{pointer=null; schedule();});
  }
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    if (visible) {
      window.addEventListener("scroll",schedule,{passive:true});
      schedule();
    } else {
      window.removeEventListener("scroll",schedule);
      cancel(update);
      pointer=null;
      x=y=0;
    }
  }).observe(scene);
  new ResizeObserver(schedule).observe(scene);
  window.addEventListener("resize",schedule);
  document.addEventListener("visibilitychange",schedule);
  reduced.addEventListener("change",schedule);
  return schedule;
}

document.addEventListener("visibilitychange",()=>{
  cancelAnimationFrame(frame);
  frame=0;
  if (!document.hidden && pending.size) frame=requestAnimationFrame(flush);
});
