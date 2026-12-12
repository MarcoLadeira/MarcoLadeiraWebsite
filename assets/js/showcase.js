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

// Bounds measured on the 720 × 456 running capture. Absolute crops share
// one responsive image resource and register exactly at zero displacement.
const parts = [
  // left, top, width, height, travel X/Y (% of crop), magnification
  [539, 109, 176, 90, -7, -34, 1.48],
  [165, 160, 349, 156, -31, -8, 1.27],
  [165, 356, 352, 88, 8, 16, 1.21],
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
      left: x / 7.2 + "%", top: y / 4.56 + "%", width: w / 7.2 + "%", height: h / 4.56 + "%",
    });
    const copy = photo.cloneNode();
    copy.alt = "";
    Object.assign(copy.style, {
      width: 72000 / w + "%", height: 45600 / h + "%", left: -100 * x / w + "%", top: -100 * y / h + "%",
    });
    cut.appendChild(document.createElement("span")).append(copy);
    plate.append(cut);
    return cut;
  });

  let selected = -1;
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
      schedule();
    });
    label.replaceWith(button);
    return button;
  });

  function fit() {
    scene.toggleAttribute("data-hold", stage.offsetHeight < innerHeight - 80);
  }
  new ResizeObserver(fit).observe(stage);
  window.addEventListener("resize", fit);
  fit();
  const schedule = watch(scene, rect => {
    const travel = (innerHeight - rect.top) / (innerHeight + rect.height);
    const open = selected >= 0 ? 1 : reduced.matches ? 0 :
      ease((travel - .18) / .26) * ease((.78 - travel) / .24);
    const tilt = reduced.matches || selected >= 0 ? 0 : open;
    plate.style.transform = "scale(" + (1 - .21 * open) + ") rotateX(" + 8 * tilt + "deg) rotateY(" + -11 * tilt + "deg)";
    photo.style.opacity = 1 - .77 * open;
    layers.forEach((layer, i) => {
      const [x, y, w, h, travelX, travelY, scale] = parts[i];
      // Isolating a layer also levels and enlarges it, especially useful on phones.
      const dx = selected === i ? (360 - x) * 100 / w - 50 : travelX;
      const dy = selected === i ? (228 - y) * 100 / h - 50 : travelY;
      const zoom = selected === i ? 810 / w : scale;
      const lift = selected >= 0 ? Number(selected === i) : ease(open * 1.35 - i * .17);
      layer.style.setProperty("--lift", lift);
      layer.style.opacity = clamp(lift * 6);
      layer.style.transform = `translate3d(${dx * lift}%, ${dy * lift}%, ${40 * lift * tilt}px) scale(${1 + (zoom - 1) * lift})`;
      layer.style.boxShadow = `0 0 0 1px rgba(189,206,244,${.42 * lift}), 0 24px 48px rgba(0,0,0,${.65 * lift})`;
    });
  }, { interactive: true });
}

// Only the two device planes respond to the pointer. Relative scroll supplies
// the same separation on touch devices without taking over a gesture.
function devices(scene) {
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
