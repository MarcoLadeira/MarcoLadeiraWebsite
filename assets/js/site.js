// Progressive enhancement for every page. The site is fully usable without this file:
// content is visible by default, links are real links and the menu is reachable.
const root = document.documentElement;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

/* ---------- Masthead: a hairline once the page has scrolled ---------- */
function initMasthead() {
  const head = document.querySelector("[data-masthead]");
  if (!head || !("IntersectionObserver" in window)) return;
  for(const link of document.querySelectorAll(".nav__link,.show__go,.next__link,.hero__actions a,.epic")) {
    link.addEventListener("pointerenter",event=>{
      if(reduceMotion.matches || event.pointerType!=="mouse") return;
      const rect=link.getBoundingClientRect();
      link.style.setProperty("--origin",event.clientX<rect.left+rect.width/2 ? "left" : "right");
    });
    const arrow=link.querySelector(".icon");
    if(!arrow) continue;
    link.addEventListener("pointermove",event=>{
      if(reduceMotion.matches || event.pointerType!=="mouse") return;
      const rect=link.getBoundingClientRect();
      arrow.style.translate=(6*(event.clientX-rect.left)/rect.width-3)+"px "+(5*(event.clientY-rect.top)/rect.height-2.5)+"px";
    },{passive:true});
    link.addEventListener("pointerleave",()=>arrow.style.removeProperty("translate"));
  }
  const sentinel = document.createElement("div");
  sentinel.setAttribute("aria-hidden", "true");
  sentinel.style.cssText = "position:absolute;top:0;height:8px;width:1px;pointer-events:none";
  document.body.prepend(sentinel);
  new IntersectionObserver(([e]) => head.toggleAttribute("data-scrolled", !e.isIntersecting)).observe(sentinel);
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
    menu.querySelector("a")?.focus({ preventScroll: true });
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
    if (restoreFocus) toggle.focus({ preventScroll: true });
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
  document.querySelectorAll('[data-reveal="list"]').forEach((list) => [...list.children].forEach((c, i) => c.style.setProperty("--i", String(Math.min(i, 8)))));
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
        btn.classList.remove("is-copied");
        label.textContent = "Couldn't copy";
        if (status) status.textContent = "Copy failed. Select the email address to copy it.";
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
  if (!vids.length) return;
  // One Play/Pause button replaces the native controls (five tab stops, drawn over the recording).
  vids.forEach((v) => {
    const fig = v.closest(".clip");
    const btn = fig?.querySelector("[data-clip-toggle]");
    if (!btn) return;
    const label = btn.querySelector(".clip__label");
    const sync = () => {
      const playing = !v.paused;
      label.textContent = playing ? "Pause" : "Play";
      btn.setAttribute("aria-label", `${playing ? "Pause" : "Play"} the recording`);
      fig.toggleAttribute("data-playing", playing);
    };
    const toggle = () => {
      if (v.paused) {
        delete v.dataset.userPaused;
        v.preload = "auto";
        v.play().catch(() => {});
      } else {
        v.dataset.userPaused = "1";
        v.pause();
      }
    };
    v.removeAttribute("controls");
    btn.hidden = false;
    btn.addEventListener("click", toggle);
    v.addEventListener("click", toggle);
    v.addEventListener("play", sync);
    v.addEventListener("pause", sync);
    sync();
  });
  // Muted autoplay only while mostly visible (60 %, or 35 % for a case study's opening, which starts partly below the fold
  // on laptop screens), never under reduced motion; a viewer's pause sticks.
  if (!("IntersectionObserver" in window)) return;
  vids.forEach(v => {
    const fig = v.closest(".clip");
    const threshold = v.closest(".case__stage") ? .35 : .6;
    let visible = false;
    function update() {
      if (!visible || fig.inert || document.hidden) {
        v.pause();
      } else if (!reduceMotion.matches && !v.dataset.userPaused && v.paused) {
        v.preload = "auto";
        v.play().catch(() => {});
      }
    }
    new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= threshold;
      update();
    }, { threshold: [0, threshold] }).observe(v);
    // A masked recording can still intersect the viewport behind the plate.
    new MutationObserver(update).observe(fig, { attributes: true, attributeFilter: ["inert"] });
    document.addEventListener("visibilitychange", update);
    reduceMotion.addEventListener("change", () => reduceMotion.matches ? v.pause() : update());
  });
}

/* ---------- Case-study contents: mark the section being read ---------- */
function initToc() {
  const links = [...document.querySelectorAll(".toc a")];
  if (!links.length) return;
  const items = links.map((a) => [document.getElementById(a.getAttribute("href").slice(1)), a]).filter(([el]) => el);
  let current = null;
  let queued = false;
  // The section being read is the last one whose top has passed 35 % of the viewport. Above the first, nothing is marked.
  const update = () => {
    queued = false;
    const line = innerHeight * 0.35;
    let next = null;
    for (const [el, a] of items) if (el.getBoundingClientRect().top <= line) next = a;
    if (next === current) return;
    current?.removeAttribute("aria-current");
    next?.setAttribute("aria-current", "true");
    current = next;
  };
  addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener("resize", update, { passive: true });
  update();
}

/* ---------- View transitions: morph the picture the reader actually clicked from ---------- */
function initTransitions() {
  const named = [];
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    return r.bottom > 0 && r.top < innerHeight && r.width > 0;
  };
  // Leaving for a case study: name the first on-screen picture and title of that project (a cover line or its showcase),
  // so they become the case study's opening. Anything off screen stays unnamed and simply cross-fades.
  function connect(transition, entry) {
    if (!transition || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const slug = (entry?.url || "").match(/\/work\/([a-z]+)\/?(?:[?#].*)?$/)?.[1];
    if (!slug) return;
    const pic = [...document.querySelectorAll(`[data-vt="${slug}"]`)].find(visible);
    const title = [...document.querySelectorAll(`[data-vt-title="${slug}"]`)].find(visible);
    for (const [el, name] of [[pic && (pic.querySelector(".clip__frame") || pic), `vt-${slug}`], [title, `vt-${slug}-title`]]) {
      if (!el) continue;
      el.style.viewTransitionName = name;
      named.push(el);
    }
    const shared = named.splice(0);
    const clear = () => shared.forEach(el=>el.style.removeProperty("view-transition-name"));
    transition.finished.then(clear,clear);
  }
  addEventListener("pageswap",e=>connect(e.viewTransition,e.activation?.entry));
  addEventListener("pagereveal",e=>{
    if (window.navigation?.activation?.navigationType==="traverse") {
      connect(e.viewTransition,window.navigation.activation.from);
    }
  });
}

// Each feature is independent: one failing must not take the others, or the content, down with it.
let failed = false;
for (const init of [initReveals, initMasthead, initMenu, initCopy, initClips, initToc, initTransitions]) {
  try {
    init();
  } catch (err) {
    failed = true;
    console.warn(`[site] ${init.name} failed`, err);
  }
}
if (failed) {
  document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-in"));
}
root.setAttribute("data-ready", "");
