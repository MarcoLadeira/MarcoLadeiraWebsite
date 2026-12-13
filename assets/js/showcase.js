// No scroll interception. Only scenes in view get a frame, and the static
// markup is the complete reading order even if enhancement never starts.
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const clamp = x => Math.min(1, Math.max(0, x));
function ease(x) {
  const t = clamp(x);
  return t * t * (3 - 2 * t);
}

function watch(scene, paint, { interactive = false, camera = false } = {}) {
  let frame = 0, visible = false, pointer = null, x = 0, y = 0, last = 0;
  if (camera) {
    scene.addEventListener("pointermove", e => {
      if (e.pointerType !== "mouse" || reduced.matches) return;
      pointer = e;
      schedule();
    });
    scene.addEventListener("pointerleave", () => { pointer = null; schedule(); });
  }
  function schedule() {
    if (reduced.matches && !interactive) return;
    if (!frame && visible && !document.hidden) {
      frame = requestAnimationFrame(now => {
        frame = 0;
        const rect = scene.getBoundingClientRect();
        const active = pointer && !reduced.matches;
        const px = active ? 2*clamp((pointer.clientX-rect.left)/rect.width)-1 : 0;
        const py = active ? 2*clamp(pointer.clientY/innerHeight)-1 : 0;
        const blend = 1-Math.exp(-Math.min(now-last,32)/85);
        last = now;
        x += (px-x)*blend;
        y += (py-y)*blend;
        paint(rect, x, y);
        if (Math.abs(x-px)+Math.abs(y-py) > .002) schedule();
      });
    }
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) {
      window.addEventListener("scroll", schedule, { passive: true });
      schedule();
    } else {
      window.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
      frame = x = y = 0;
      pointer = null;
    }
  }).observe(scene);
  new ResizeObserver(schedule).observe(scene);
  window.addEventListener("resize", schedule);
  document.addEventListener("visibilitychange", schedule);
  reduced.addEventListener("change", schedule);
  return schedule;
}

// Pixel bounds from vesta/running, then elevation as a percentage of the screen width.
const parts = [
  [892, 64, 302, 252, 19],
  [276, 277, 586, 248, 30],
  [274, 592, 589, 149, 14],
];

function runDiagram(scene) {
  const stage = scene.querySelector(".run__stage");
  const plate = scene.querySelector(".run__screen");
  const photo = plate.querySelector("img");
  const labels = [...scene.querySelectorAll("strong")];
  const layers = parts.map(([x, y, w, h], i) => {
    const cut = document.createElement("div");
    cut.className = "run__cut";
    cut.dataset.index = String(i + 1).padStart(2, "0");
    cut.setAttribute("aria-hidden", "true");
    Object.assign(cut.style, {
      left: x / 12 + "%", top: y / 7.6 + "%", width: w / 12 + "%", height: h / 7.6 + "%",
    });
    if (i === 2) cut.style.setProperty("--r", "2.3cqw");
    const socket = cut.cloneNode();
    socket.className = "run__socket";
    for (const left of ["4%", "96%"]) {
      const pin = document.createElement("i");
      pin.className = "run__guide";
      pin.style.left = left;
      pin.style.bottom = "6%";
      socket.append(pin);
    }
    const copy = photo.cloneNode();
    copy.alt = "";
    Object.assign(copy.style, {
      width: 120000 / w + "%", height: 76000 / h + "%", left: -100 * x / w + "%", top: -100 * y / h + "%",
    });
    cut.appendChild(document.createElement("span")).append(copy);
    plate.append(socket, cut);
    return cut;
  });

  let selected = -1, settle;
  const buttons = labels.map((label, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label.textContent;
    button.setAttribute("aria-label", label.textContent);
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => {
      selected = selected === i ? -1 : i;
      buttons.forEach((b, n) => b.setAttribute("aria-pressed", String(n === selected)));
      scene.toggleAttribute("data-focus", selected !== -1);
      scene.setAttribute("data-inspecting", "");
      clearTimeout(settle);
      settle = setTimeout(() => scene.removeAttribute("data-inspecting"), 520);
      schedule();
    });
    label.replaceWith(button);
    return button;
  });

  function fit() {
    scene.toggleAttribute("data-hold", stage.offsetHeight <= innerHeight - 72);
  }
  new ResizeObserver(fit).observe(stage);
  window.addEventListener("resize", fit);
  fit();
  const schedule = watch(scene, (rect, pan, pitch) => {
    const travel = (innerHeight - rect.top) / (innerHeight + rect.height);
    // Where the whole assembly fits, let it seat before the camera starts its orbit.
    const hold = scene.hasAttribute("data-hold");
    const approach = ease((travel - (hold ? .27 : .14)) / (hold ? .19 : .31));
    const retreat = ease(((hold ? .69 : .84) - travel) / (hold ? .17 : .3));
    const open = reduced.matches ? 1 : approach * retreat;
    // Allow inspection to finish at either end of the sticky stage.
    if (selected >= 0 && !reduced.matches && (travel > .79 || travel < .13)) {
      buttons[selected].setAttribute("aria-pressed", "false");
      scene.removeAttribute("data-focus");
      selected = -1;
    }
    const tilt = selected >= 0 ? 0 : ease(open * 1.18);
    const yaw = reduced.matches ? -17 : -17 + 38 * (travel - .5) + pan*4;
    const elevation = reduced.matches ? 35 : 35 + pitch*3.5 + (travel-.5)*18;
    plate.style.setProperty("--chassis",1-.27*tilt);
    stage.style.setProperty("--light", (50+pan*11)+"%");
    plate.style.transform = `perspective(195cqw) translate3d(${-4*tilt}%,${tilt*3}%,0) scale(${1-.18*tilt}) rotateX(${tilt*elevation}deg) rotateY(${tilt*yaw}deg) rotateZ(${tilt*-7}deg)`;
    layers.forEach((layer, i) => {
      const [x,y,w,h,depth] = parts[i];
      const focus = selected === i;
      const lift = selected >= 0 ? Number(focus) : ease(open * 1.7 - .19 - i * .25);
      const shift = [-1.4,-3.6,2][i] * tilt;
      layer.style.setProperty("--shade", focus ? 1 : .87 + .13*lift);
      layer.style.setProperty("--lift", lift);
      const socket = layer.previousElementSibling;
      socket.style.setProperty("--lift", lift);
      for (const pin of socket.children) pin.style.height = lift*depth + "cqw";
      layer.style.opacity = clamp(lift * 9);
      const zoom = Math.min(1080/w, 610/h);
      layer.style.transform = focus ?
        `translate3d(${(600-x-w/2)*100/w}%, ${(380-y-h/2)*100/h}%, 1px) scale(${zoom})` :
        `translate3d(${shift}cqw,0,${lift*depth}cqw) rotateY(${tilt*shift*.85}deg)`;
    });
  }, { interactive: true, camera: true });
}

// The swap is an actual first-board solve from the ONE preview, slowed for legibility.
function swap(scene) {
  const film = scene.querySelector(".handset__swap");
  const button = scene.querySelector(".swap-control");
  if (!film || !button || !film.canPlayType("video/mp4")) return;
  film.controls = false;
  let seen = false;
  function reset() {
    film.pause();
    scene.removeAttribute("data-swap");
    button.textContent = "Watch the swap";
  }
  function play() {
    seen = true;
    film.currentTime = 0;
    film.play().catch(reset);
  }
  film.addEventListener("playing", () => {
    scene.setAttribute("data-swap","");
    button.textContent = "Stop replay";
  });
  film.addEventListener("ended",reset);
  film.addEventListener("error",()=>{reset(); button.hidden = true;});
  button.hidden = false;
  button.addEventListener("click", () => film.paused ? play() : reset());
  reduced.addEventListener("change",reset);
  document.addEventListener("visibilitychange",()=>{ if (document.hidden) reset(); });
  new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) reset();
    else if (!seen && !document.hidden && !reduced.matches && entry.intersectionRatio >= .84 && !scene.closest("[data-current]")) play();
  },{threshold:[0,.84]}).observe(scene.querySelector(".show__desk"));
}

function devices(scene) {
  swap(scene);
  watch(scene, (rect,x,y) => {
    const scroll = 2 * ease((innerHeight - rect.top) / (innerHeight + rect.height)) - 1;
    scene.style.setProperty("--sweep", scroll.toFixed(3));
    scene.style.setProperty("--lean", x.toFixed(3));
    scene.style.setProperty("--pitch", y.toFixed(3));
  }, {camera:true});
}

function chapters() {
  const sections = [...document.querySelectorAll(".hero,.fen,.show,.caps-section,.closer")];
  const header = document.querySelector(".masthead__inner");
  const picker = document.createElement("select");
  picker.className = "chapters";
  picker.setAttribute("aria-label","Jump to chapter");
  const targets = sections.map((section,i) => {
    const title = document.getElementById(section.getAttribute("aria-labelledby"));
    const name = section.classList.contains("show") ? title.innerText : {
      "hero-name":"Intro","fen-title":"Fenergo","caps-title":"Skills","contact-title":"Contact",
    }[title.id];
    picker.add(new Option(String(i).padStart(2,"0")+"  "+name, title.id));
    return title;
  });
  const control = document.createElement("span");
  control.className = "chapter-control";
  const label = document.createElement("span");
  label.setAttribute("aria-hidden","true");
  control.append(label,picker);
  header.querySelector(".masthead__brand").after(control);
  picker.addEventListener("change",()=>{
    const target = targets[picker.selectedIndex];
    location.hash = target.id;
    target.setAttribute("tabindex","-1");
    target.focus({preventScroll:true});
  });
  let frame = 0;
  function refresh() {
    frame = 0;
    const index = Math.max(0,sections.findLastIndex(el => el.getBoundingClientRect().top <= innerHeight*.42));
    if (document.activeElement !== picker && picker.selectedIndex !== index) picker.selectedIndex = index;
    const number = String(index).padStart(2,"0");
    if (label.textContent !== number) label.textContent = number;
    header.parentElement.style.setProperty("--progress",clamp(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)));
  }
  function queue() { if (!frame) frame = requestAnimationFrame(refresh); }
  refresh();
  window.addEventListener("scroll",queue,{passive:true});
  picker.addEventListener("blur",queue);
  new ResizeObserver(queue).observe(document.querySelector("main"));
}

function landscape(scene) {
  watch(scene,(box,x,y)=>{
    const progress = 2*ease((innerHeight-box.top)/(innerHeight+box.height))-1;
    scene.style.setProperty("--pass",progress.toFixed(3));
    scene.style.setProperty("--camera",x.toFixed(3));
    scene.style.setProperty("--look",y.toFixed(3));
  },{camera:true});
}

if (window.IntersectionObserver && window.ResizeObserver) {
  document.querySelectorAll(".show--oddlings .show__media").forEach(devices);
  document.querySelectorAll(".show--nasa .show__media,.forecast").forEach(landscape);
  document.querySelectorAll(".fen__teams").forEach(teams=>{
    watch(teams,rect=>teams.style.setProperty("--read",clamp((innerHeight*.76-rect.top)/rect.height)));
  });
  document.querySelectorAll(".run").forEach(runDiagram);
  chapters();
}
