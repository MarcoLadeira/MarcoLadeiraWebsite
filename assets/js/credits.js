import { ease, reduced, watch } from "./director.js?v=7";

const hero = document.querySelector(".hero");
const root = document.documentElement;
const cut = hero.querySelector(".title-cut");
const photo = hero.querySelector(".hero__portrait img");

// Start with four ordinary links. On touch, make the first tap an explicit
// preview button. On a desktop each link remains one click from the case.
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
  button.addEventListener("click", () => active === entry ? dismiss() : reveal());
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
hero.querySelector(".hero__intro").addEventListener("pointerenter", () => {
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
function failed() {
  photo.hidden = true;
  finish();
}
photo.addEventListener("error", failed);
if (photo.complete && !photo.naturalWidth) failed();
function finish() {
  root.removeAttribute("data-opening");
}
finish();
