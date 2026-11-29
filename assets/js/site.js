// Progressive enhancement for every page. The site is fully usable without this file:
// content is visible by default, links are real links and the menu is reachable.
const root = document.documentElement;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

/* ---------- Masthead: a hairline once the page has scrolled ---------- */
function initMasthead() {
  const head = document.querySelector("[data-masthead]");
  if (!head || !("IntersectionObserver" in window)) return;
  const sentinel = document.createElement("div");
  sentinel.setAttribute("aria-hidden", "true");
  sentinel.style.cssText = "position:absolute;top:0;height:8px;width:1px;pointer-events:none";
  document.body.prepend(sentinel);
  new IntersectionObserver(([e]) => head.toggleAttribute("data-scrolled", !e.isIntersecting)).observe(sentinel);
}

/* ---------- Homepage: the masthead wordmark appears once the big name has scrolled away ---------- */
function initHeroHandoff() {
  const name = document.querySelector(".hero__name");
  if (!name || !("IntersectionObserver" in window)) return document.body.setAttribute("data-past-hero", "");
  new IntersectionObserver(([e]) => document.body.toggleAttribute("data-past-hero", !e.isIntersecting), {
    rootMargin: "-64px 0px 0px 0px",
  }).observe(name);
}

/* ---------- Mobile menu: disclosure with Escape, focus return and no trap ---------- */
function initMenu() {
  const toggle = document.querySelector("[data-menu-toggle]");
  const menu = document.querySelector("[data-menu]");
  if (!toggle || !menu) return;
  const label = toggle.querySelector(".nav__toggle-label");
  const isOpen = () => toggle.getAttribute("aria-expanded") === "true";
  let closing;
  const open = () => {
    clearTimeout(closing);
    menu.hidden = false;
    menu.removeAttribute("data-closing");
    menu.setAttribute("data-open", "");
    toggle.setAttribute("aria-expanded", "true");
    label.textContent = "Close";
    document.body.style.overflow = "hidden";
    menu.querySelector("a")?.focus();
  };
  const close = ({ restoreFocus = true } = {}) => {
    if (!isOpen()) return;
    toggle.setAttribute("aria-expanded", "false");
    label.textContent = "Menu";
    document.body.style.overflow = "";
    menu.removeAttribute("data-open");
    const done = () => {
      menu.hidden = true;
      menu.removeAttribute("data-closing");
    };
    if (reduceMotion.matches) done();
    else {
      menu.setAttribute("data-closing", "");
      closing = setTimeout(done, 200);
    }
    if (restoreFocus) toggle.focus();
  };
  toggle.addEventListener("click", () => (isOpen() ? close() : open()));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen()) close();
  });
  // Keyboard focus leaving the menu (and the toggle) closes it rather than trapping it.
  menu.addEventListener("focusout", (e) => {
    if (isOpen() && e.relatedTarget && !menu.contains(e.relatedTarget) && e.relatedTarget !== toggle) close({ restoreFocus: false });
  });
  menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) close({ restoreFocus: false });
  });
  window.matchMedia("(min-width: 761px)").addEventListener?.("change", (e) => e.matches && close({ restoreFocus: false }));
}

/* ---------- Reveals: once, only below the fold, never hiding content without JS ---------- */
function initReveals() {
  const items = [...document.querySelectorAll("[data-reveal]")];
  const showAll = () => items.forEach((el) => el.classList.add("is-in"));
  if (!("IntersectionObserver" in window) || reduceMotion.matches) return showAll();
  let batch = 0;
  let batchTimer;
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.style.setProperty("--delay", `${Math.min(batch, 3) * 60}ms`);
        batch += 1;
        el.classList.add("is-in");
        io.unobserve(el);
      });
      clearTimeout(batchTimer);
      batchTimer = setTimeout(() => (batch = 0), 120);
    },
    { rootMargin: "0px 0px -6% 0px", threshold: 0.06 }
  );
  items.forEach((el) => io.observe(el));
  window.addEventListener("beforeprint", showAll);
  // Safety net for anything already on screen (odd viewports, background tabs, deep links).
  setTimeout(() => {
    items.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) el.classList.add("is-in");
    });
  }, 1200);
}

/* ---------- Copy email ---------- */
function initCopy() {
  if (!navigator.clipboard || !window.isSecureContext) return;
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.hidden = false;
    const label = btn.querySelector(".email__copy-label");
    const status = btn.parentElement.querySelector("[data-copy-status]");
    let timer;
    btn.addEventListener("click", async () => {
      clearTimeout(timer);
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        label.textContent = "Copied";
        btn.classList.add("is-copied");
        if (status) status.textContent = "Email address copied";
      } catch {
        label.textContent = "Couldn't copy";
      }
      timer = setTimeout(() => {
        label.textContent = "Copy";
        btn.classList.remove("is-copied");
        if (status) status.textContent = "";
      }, 2200);
    });
  });
}

/* ---------- Clips: muted, play while visible, a viewer's pause sticks, never with reduced motion ---------- */
function initClips() {
  const vids = document.querySelectorAll("video[data-clip]");
  if (!vids.length || reduceMotion.matches || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        const v = e.target;
        if (v.dataset.userPaused) return;
        if (e.isIntersecting) {
          v.preload = "auto";
          v.dataset.auto = "1";
          v.play().catch(() => {});
        } else if (!v.paused) {
          v.dataset.auto = "";
          v.pause();
        }
      }),
    { threshold: 0.6 }
  );
  vids.forEach((v) => {
    v.addEventListener("pause", () => {
      const r = v.getBoundingClientRect();
      if (r.bottom > 0 && r.top < window.innerHeight && !document.hidden) v.dataset.userPaused = "1";
    });
    io.observe(v);
  });
}

/* ---------- Case-study contents: mark the section being read ---------- */
function initToc() {
  const links = [...document.querySelectorAll(".toc a")];
  if (!links.length || !("IntersectionObserver" in window)) return;
  const map = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((a) => a.removeAttribute("aria-current"));
        map.get(e.target.id)?.setAttribute("aria-current", "true");
      });
    },
    { rootMargin: "-25% 0px -65% 0px" }
  );
  map.forEach((_, id) => {
    const el = document.getElementById(id);
    if (el) io.observe(el);
  });
}

// Each feature is independent: one failing must not take the others, or the content, down with it.
let failed = false;
for (const init of [initReveals, initMasthead, initHeroHandoff, initMenu, initCopy, initClips, initToc]) {
  try {
    init();
  } catch (err) {
    failed = true;
    console.warn(`[site] ${init.name} failed`, err);
  }
}
if (failed) {
  document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-in"));
  document.body.setAttribute("data-past-hero", "");
}
root.setAttribute("data-ready", "");
