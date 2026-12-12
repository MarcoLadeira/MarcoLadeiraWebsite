// No scroll interception. Only scenes in view get a frame, and the static
// markup is the complete reading order even if enhancement never starts.
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const clamp = x => Math.min(1, Math.max(0, x));
function ease(x) {
  const t = clamp(x);
  return t * t * (3 - 2 * t);
}

function watch(scene, paint, { interactive = false } = {}) {
  let frame = 0, visible = false;
  function schedule() {
    if (reduced.matches && !interactive) return;
    if (!frame && visible && !document.hidden) {
      frame = requestAnimationFrame(() => {
        frame = 0;
        paint(scene.getBoundingClientRect());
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
      frame = 0;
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
  const schedule = watch(scene, rect => {
    const travel = (innerHeight - rect.top) / (innerHeight + rect.height);
    // Where the whole assembly fits, let it seat before the camera starts its orbit.
    const hold = scene.hasAttribute("data-hold");
    const approach = ease((travel - (hold ? .27 : .14)) / (hold ? .19 : .31));
    const retreat = ease(((hold ? .69 : .84) - travel) / (hold ? .17 : .3));
    const open = reduced.matches ? 1 : approach * retreat;
    const tilt = selected >= 0 ? 0 : ease(open * 1.18);
    const yaw = reduced.matches ? -17 : -17 + 22 * (travel - .5);
    plate.style.transform = `perspective(195cqw) translate3d(${-4*tilt}%,${tilt*3}%,0) scale(${1-.18*tilt}) rotateX(${tilt*34}deg) rotateY(${tilt*yaw}deg) rotateZ(${tilt*-7}deg)`;
    layers.forEach((layer, i) => {
      const [x,y,w,h,depth] = parts[i];
      const focus = selected === i;
      const lift = selected >= 0 ? Number(focus) : ease(open * 1.7 - .19 - i * .25);
      layer.style.setProperty("--lift", lift);
      const socket = layer.previousElementSibling;
      socket.style.setProperty("--lift", lift);
      for (const pin of socket.children) pin.style.height = lift*depth + "cqw";
      layer.style.opacity = clamp(lift * 9);
      const zoom = Math.min(1080/w, 610/h);
      layer.style.transform = focus ?
        `translate3d(${(600-x-w/2)*100/w}%, ${(380-y-h/2)*100/h}%, 1px) scale(${zoom})` :
        `translateZ(${lift*depth}cqw)`;
    });
  }, { interactive: true });
}

// The handset and cast share the same camera. Touch supplies depth through scroll.
function swap(scene) {
  const film = scene.querySelector(".handset__swap");
  const button = scene.querySelector(".swap-control");
  if (!film || !button || !film.canPlayType("video/mp4")) return;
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
    else if (!seen && !document.hidden && !reduced.matches && entry.intersectionRatio >= .84) play();
  },{threshold:[0,.84]}).observe(scene.querySelector(".show__desk"));
}

function devices(scene) {
  swap(scene);
  let pointer = null;
  const schedule = watch(scene, rect => {
    const scroll = 2 * ease((innerHeight - rect.top) / (innerHeight + rect.height)) - 1;
    const x = pointer ? clamp((pointer.clientX - rect.left) / rect.width) * 2 - 1 : 0;
    const y = pointer ? clamp((pointer.clientY - rect.top) / rect.height) * 2 - 1 : 0;
    scene.style.setProperty("--sweep", scroll.toFixed(3));
    scene.style.setProperty("--lean", x.toFixed(3));
    scene.style.setProperty("--pitch", y.toFixed(3));
  });
  scene.addEventListener("pointermove", event => {
    if (reduced.matches || event.pointerType !== "mouse") return;
    pointer = event;
    schedule();
  });
  scene.addEventListener("pointerleave", () => { pointer = null; schedule(); });
}

if (window.IntersectionObserver && window.ResizeObserver) {
  document.querySelectorAll(".show--oddlings .show__media").forEach(devices);
  document.querySelectorAll(".show--nasa .show__screen").forEach(screen => {
    watch(screen, rect => {
      const approach = 1 - ease((innerHeight - rect.top) / (innerHeight * .5 + rect.height * .5));
      screen.style.setProperty("--approach", approach.toFixed(3));
    });
  });
  document.querySelectorAll(".run").forEach(runDiagram);
}
