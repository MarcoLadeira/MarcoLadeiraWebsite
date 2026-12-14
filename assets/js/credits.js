import { ease, reduced, watch } from "./director.js?v=7";

const hero = document.querySelector(".hero");
const root = document.documentElement;
const cut = hero.querySelector(".title-cut");
const photo = hero.querySelector(".hero__portrait img");

// Start with four ordinary links. On touch, make the first tap an explicit
// preview button. On a desktop each link remains one click from the case.
const cinema = document.querySelector(".cinema");
const reel = cinema.querySelector("video");
const play = hero.querySelector(".reel-link");
if (cinema.showModal) {
  function stop() {
    reel.pause();
    if (cinema.open) cinema.close();
  }
  play.addEventListener("click", event => {
    if (event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
    event.preventDefault();
    finish();
    cinema.showModal();
    if (!reel.src) reel.src = play.href;
    reel.play().catch(() => { /* Keep native controls if playback requires another tap. */ });
  });
  cinema.addEventListener("close", () => reel.pause());
  cinema.querySelector("a").addEventListener("click", stop);
  reel.addEventListener("error", () => {
    cinema.querySelector("a").hidden = false;
    reel.hidden = true;
  });
  document.addEventListener("visibilitychange", () => { if (document.hidden) reel.pause(); });
  window.addEventListener("pagehide", stop);
}

let active;
function dismiss(restore = false) {
  if (!active) return;
  const { trigger, print } = active;
  if (restore) trigger.focus({ preventScroll:true });
  print.hidden = true;
  trigger.setAttribute("aria-expanded", "false");
  active = null;
}
const entries = [...hero.querySelectorAll(".frames li")].map(item => {
  const link = item.querySelector(".cover");
  const print = item.querySelector(".proof");
  const button = document.createElement("button");
  button.type = "button";
  button.className = "cover";
  button.setAttribute("aria-label", "Preview " + link.textContent.trim());
  const entry = { trigger:link, print };
  function reveal() {
    finish();
    if (active === entry) return;
    print.style.setProperty("--from", active && (active.print.compareDocumentPosition(print) & Node.DOCUMENT_POSITION_PRECEDING) ? "-1" : "1");
    dismiss();
    entry.trigger.setAttribute("aria-expanded", "true");
    print.hidden = false;
    active = entry;
  }
  for (const control of [button, link]) {
    control.setAttribute("aria-controls", print.id);
    control.setAttribute("aria-expanded", "false");
  }
  link.addEventListener("pointerenter", e => {
    if (e.pointerType === "mouse" && !active?.print.contains(document.activeElement)) reveal();
  });
  link.addEventListener("focus", reveal);
  button.addEventListener("click", () => {
    if (active === entry) return dismiss();
    reveal();
    print.scrollIntoView({ block:"nearest", behavior:"instant" });
  });
  print.querySelector("button").addEventListener("click", () => dismiss(true));
  item.addEventListener("focusout", e => {
    if (active === entry && !item.contains(e.relatedTarget)) dismiss();
  });
  return touch => {
    const next = touch ? button : link;
    if (next === entry.trigger) return;
    next.replaceChildren(...entry.trigger.childNodes);
    entry.trigger.replaceWith(next);
    entry.trigger = next;
  };
});
const touch = matchMedia("(hover:none), (pointer:coarse)");
function adapt() {
  dismiss();
  entries.forEach(change => change(touch.matches));
}
adapt();
touch.addEventListener("change", adapt);
hero.addEventListener("pointerleave", () => {
  if (!touch.matches && !active?.print.contains(document.activeElement)) dismiss();
});
document.addEventListener("pointerdown", e => {
  if (!e.target.closest(".frames li")) dismiss();
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    finish();
    dismiss(active?.print.contains(document.activeElement));
  }
});
// The head script starts the CSS sequence before paint. All paths out of it
// (including a cancelled animation or a background tab) yield the same page.
let safety;
function finish() {
  clearTimeout(safety);
  root.removeAttribute("data-opening");
  cut.textContent = "Replay intro";
  cut.hidden = reduced.matches || photo.hidden;
}
function start() {
  if (scrollY > 8 || reduced.matches || photo.hidden) return finish();
  dismiss();
  cut.hidden = false;
  cut.textContent = "Skip intro";
  root.setAttribute("data-opening", "");
  safety = setTimeout(finish, 2000);
}
function opening() {
  return root.hasAttribute("data-opening");
}
cut.addEventListener("click", () => {
  if (opening()) return finish();
  if (scrollY) window.scrollTo({ top:0, behavior:"instant" });
  start();
});
hero.addEventListener("animationend", e => {
  if (e.animationName === "dolly") finish();
});
hero.addEventListener("focusin", e => {
  if (e.target !== cut && opening()) finish();
});
// Let the work stand in for the portrait if the image is delayed or
// unavailable. These are the same four frames, with no second download.
function standIn() {
  if (photo.naturalWidth) return;
  photo.hidden = true;
  hero.setAttribute("data-stand-in", "");
  finish();
}
photo.addEventListener("error", standIn);
photo.addEventListener("load", () => {
  if (!photo.hidden) return;
  photo.hidden = false;
  hero.removeAttribute("data-stand-in");
  finish();
});
if (photo.complete) standIn();
else setTimeout(standIn, 2050);
reduced.addEventListener("change", finish);
window.addEventListener("pagehide", finish);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) finish();
});
if (opening()) start();
else finish();

// Register the aperture with the live timeline, including changes in font
// size and the maximum-width wrapper. Native scroll is the only playhead.
const rail = document.querySelector(".fen__teams");
const index = hero.querySelector(".hero__index");
const art = hero.querySelector(".exposure-frame");
const stacked = matchMedia("(max-width:959px)");
if (window.IntersectionObserver && window.ResizeObserver) {
  function measure() {
    const box = hero.getBoundingClientRect();
    const target = rail.getBoundingClientRect();
    const narrow = stacked.matches;
    const axis = narrow ? hero.querySelector(".hero__scroll").getBoundingClientRect().left + 7 : target.left + 4;
    const end = narrow ? document.querySelector(".fen__head").getBoundingClientRect().top - 14 :
      target.top + parseFloat(getComputedStyle(rail, "::before").top);
    hero.style.setProperty("--axis", Math.round(axis - box.left) + "px");
    hero.style.setProperty("--bridge", Math.max(0, end - box.bottom + (narrow ? 0 : index.offsetHeight)) + "px");
  }
  const metrics = new ResizeObserver(measure);
  for (const element of [hero, rail, index, rail.closest(".fen")]) metrics.observe(element);
  watch(art, (rect, x, y) => {
    art.style.setProperty("--yaw", x.toFixed(3));
    art.style.setProperty("--tilt", y.toFixed(3));
    const travel = -rect.top / rect.height;
    hero.toggleAttribute("data-leaving", travel > 0);
    if (travel <= 0) hero.style.setProperty("--crop","0");
    hero.style.setProperty("--crop", ease(travel / .89));
    hero.style.setProperty("--trace", ease((travel - .13) / .55));
  }, {camera:true});
}
window.addEventListener("scroll", () => {
  if (opening() && scrollY > 8) finish();
}, { passive:true });
