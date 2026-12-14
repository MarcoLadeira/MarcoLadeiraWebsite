import { request, clamp } from "./director.js?v=7";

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

/* One scroll clock, one header. Compression changes its paint, never the document height. */
function initMenu() {
  const head = document.querySelector("[data-masthead]");
  const menu = head.querySelector("[data-menu]");
  const toggle = head.querySelector("[data-menu-toggle]");
  const label = toggle.querySelector(".nav__toggle-label");
  const list = head.querySelector(".nav__list");
  const links = [...list.querySelectorAll("a")];
  const article = document.querySelector(".case");
  const screens = [...menu.querySelectorAll(".spread")];
  const rows = [...menu.querySelectorAll(".collection li")];
  const rest = [...document.querySelectorAll("main, .footer, .skip")];
  const bar = document.createElement("i");
  bar.className = "traveller";
  bar.setAttribute("aria-hidden", "true");
  list.after(bar);
  if (article) {
    const title = document.createElement("span");
    title.className = "reading-title";
    title.textContent = article.querySelector("h1").textContent;
    head.querySelector(".masthead__brand").after(title);
  }
  let pivot = 0;
  function paint() {
    const y = Math.max(0,scrollY);
    const total = document.documentElement.scrollHeight - innerHeight;
    if (menu.hidden && (y < 50 || y - pivot > 26 || y - pivot < -32)) {
      head.dataset.size = y < 50 ? "full" : y > pivot ? "small" : "return";
      pivot = y;
    }
    head.style.setProperty("--progress",clamp(y/Math.max(1,total)));
  }
  function queue() { request(paint); }
  paint();
  addEventListener("scroll",queue,{passive:true});
  addEventListener("resize",queue);
  addEventListener("pageshow",queue);
  if (window.ResizeObserver) new ResizeObserver(queue).observe(document.body);

  function slide(link) {
    if (!link) return bar.style.opacity = "0";
    bar.style.width = link.firstElementChild.offsetWidth + "px";
    bar.style.transform = "translateX(" + (link.offsetLeft + link.firstElementChild.offsetLeft) + "px)";
    bar.style.opacity = "1";
  }
  for (const link of links) {
    link.dataset.label = link.textContent;
    const mask = document.createElement("span");
    const text = document.createElement("span");
    text.textContent = link.dataset.label;
    const twin = text.cloneNode(true);
    twin.setAttribute("aria-hidden","true");
    mask.append(text,twin);
    link.replaceChildren(mask);
    link.addEventListener("pointerenter",()=>slide(link));
    link.addEventListener("focus",()=>slide(link));
    link.addEventListener("pointermove",e=>{
      if (e.pointerType !== "mouse" || reduceMotion.matches) return;
      const r = link.getBoundingClientRect();
      mask.style.translate = (e.clientX-r.left-r.width/2)*.08+"px 0";
    });
    link.addEventListener("pointerleave",()=>mask.style.removeProperty("translate"));
  }
  list.addEventListener("pointerleave",()=>slide(null));
  list.addEventListener("focusout",()=>slide(null));

  let selected = -1;
  function preview(i) {
    if (selected === i) return;
    menu.style.setProperty("--side",i < selected ? "-1" : "1");
    selected = i;
    const screen = screens[i];
    const picture = screen.querySelector("img");
    if (!picture.hasAttribute("src")) {
      picture.addEventListener("error",()=>{picture.hidden=true;screen.setAttribute("data-missing","");});
      picture.src = picture.dataset.src;
    }
    screens.forEach((s,j)=>{
      s.hidden = i!==j;
      rows[j].toggleAttribute("data-active",i===j);
      rows[j].querySelector("button").setAttribute("aria-pressed",String(i===j));
    });
    menu.dataset.theme = screen.dataset.scene;
  }
  rows.forEach((row,i)=>{
    row.addEventListener("pointerenter",e=>{ if (e.pointerType==="mouse") preview(i); });
    row.addEventListener("focusin",()=>preview(i));
    row.addEventListener("click",()=>preview(i));
  });
  const current = list.querySelector("[aria-current]");
  for (const link of menu.querySelectorAll(".menu__link")) {
    if (link.href === current?.href) link.setAttribute("aria-current","page");
  }
  // Start reversals at the current edge, even if the previous sweep is unfinished.
  let sweep, fade;
  function reveal(open, animate) {
    const button = toggle.getBoundingClientRect();
    const x = button.left + button.width/2;
    const origin = " at " + x + "px 0px)";
    const folded = "circle(0px" + origin;
    const full = "circle(" + Math.ceil(Math.hypot(innerWidth,innerHeight)) + "px" + origin;
    const from = sweep ? getComputedStyle(menu).clipPath : open ? folded : full;
    sweep?.cancel();
    sweep = null;
    menu.removeAttribute("data-folding");
    fade?.cancel();
    menu.inert = !open;
    menu.hidden = !open;
    if (!animate || reduceMotion.matches || !menu.animate) return;
    if (!open) {
      menu.setAttribute("data-folding","");
      fade = menu.firstElementChild.animate([{opacity:1},{opacity:0,translate:"0 -12px"}],{
        duration:155,easing:"ease-in",fill:"forwards"
      });
    }
    const motion = sweep = menu.animate([{clipPath:from},{clipPath:open ? full : folded}],{
      duration:open ? 540 : 320, easing:open ? "cubic-bezier(.16,.83,.21,1)" : "cubic-bezier(.53,.04,.32,1)"
    });
    motion.onfinish = ()=>{
      if (motion !== sweep) return;
      menu.removeAttribute("data-folding");
      fade?.cancel();
      sweep = null;
    };
  }
  function change(open,restore=true) {
    if (menu.hidden === !open) return;
    toggle.setAttribute("aria-expanded",String(open));
    label.textContent = open ? "Close" : "Menu";
    head.toggleAttribute("data-exploring",open);
    root.toggleAttribute("data-menu-open",open);
    reveal(open,restore);
    for (const el of rest) el.inert = open;
    if (open) {
      head.setAttribute("role","dialog");
      head.setAttribute("aria-modal","true");
      head.setAttribute("aria-label","Site and project navigation");
      const i = screens.findIndex(s=>s.dataset.scene===head.dataset.theme);
      preview(Math.max(i,0));
      menu.scrollTop = 0;
      menu.querySelector(".menu__link").focus({preventScroll:true});
    } else {
      for (const a of ["role","aria-modal","aria-label"]) head.removeAttribute(a);
      if (restore) toggle.focus({preventScroll:true});
    }
  }
  function adapt() {
    toggle.setAttribute("aria-label",menu.hidden ? "Menu" : "Close menu");
  }
  adapt();
  head.addEventListener("change",event=>{
    if (!menu.hidden && event.target.matches(".chapters")) {
      change(false,false);
      adapt();
    }
  },true);
  toggle.addEventListener("click",()=>{ change(menu.hidden);adapt(); });
  head.addEventListener("keydown",event=>{
    if (menu.hidden) return;
    if (event.key==="Escape") { event.preventDefault();change(false);adapt(); }
    if (event.key!=="Tab") return;
    const focusable = [...head.querySelectorAll("button,a,select")].filter(el=>el.getClientRects().length);
    const edge = event.shiftKey ? focusable[0] : focusable.at(-1);
    if (document.activeElement===edge) {
      event.preventDefault();
      (event.shiftKey ? focusable.at(-1) : focusable[0]).focus();
    }
  });
  head.addEventListener("click",event=>{
    const a=event.target.closest("a");
    if (!a || menu.hidden || event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
    if (a.hasAttribute("download") || a.protocol==="mailto:" || a.href===location.href) {
      change(false);
      adapt();
    }
  });
  addEventListener("pageshow",()=>{change(false);adapt();});
  addEventListener("pagehide",()=>{change(false,false);adapt();});
  head.setAttribute("data-enhanced","");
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
    if (document.querySelector(".case--"+slug)) return;
    const scope = document.querySelector('.menu:not([hidden])') || document;
    const pic = [...scope.querySelectorAll(`[data-vt="${slug}"]`)].find(visible);
    const title = [...scope.querySelectorAll(`[data-vt-title="${slug}"]`)].find(visible);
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
