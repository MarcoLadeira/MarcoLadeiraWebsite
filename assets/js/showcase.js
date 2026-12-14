import { check } from "./verifier.js";
import { reduced, clamp, ease, watch, request } from "./director.js?v=7";

// Pixel bounds from vesta/running, then elevation as a percentage of the screen width.
const parts = [
  [892, 64, 302, 252, 19],
  [276, 277, 586, 248, 30],
  [274, 592, 589, 149, 14],
];

// Match the recording to the flat inspection plate before the first part lifts.
// Read the untransformed parent boxes so reversing does not accumulate error.
// Land on the observed action in the recording. The media clock drives the
// progress rule, including native seeks, looping and user-initiated pauses.
function taskCues(film) {
  const video=film.querySelector("video");
  const rail=document.createElement("div");
  rail.className="cue";
  rail.setAttribute("role","group");
  rail.setAttribute("aria-label","Inspect the recorded task");
  const cues=[[6.9,"Request"],[10.5,"File read"],[13.6,"Edit"],[16.3,"Work log"],[19.3,"Stopped"]];
  // WebKit can report the requested time before the decoder has finished
  // seeking. While a frame is in flight only keep the latest selection.
  let pending=null;
  function seek(){
    if (pending===null || video.readyState<1 || video.seeking) return;
    const time=pending;
    pending=null;
    video.currentTime=time;
    sync();
  }
  video.addEventListener("loadedmetadata",seek);
  video.addEventListener("seeked",seek);
  video.addEventListener("play",()=>{ if (!video.paused) pending=null; });
  const buttons=cues.map(([time,label])=>{
    const button=document.createElement("button");
    button.type="button";
    button.textContent=label;
    button.addEventListener("click",()=>{
      video.dataset.userPaused="1";
      video.pause();
      pending=time;
      video.preload="auto";
      seek();
    });
    rail.append(button);
    return button;
  });
  function sync(){
    const t=pending ?? video.currentTime;
    buttons.forEach((button,i)=>{
      const start=i ? cues[i][0]-.6 : 0;
      const end=i+1<cues.length ? cues[i+1][0]-.6 : video.duration;
      button.setAttribute("aria-pressed", String(t>=start && (i===buttons.length-1 || t<end)));
      button.style.setProperty("--trace",clamp((t-start)/(end-start))||0);
    });
  }
  video.addEventListener("timeupdate",sync);
  film.append(rail);
  sync();
}

function handoff(chapter) {
  const film = chapter.querySelector(".clip");
  taskCues(film);
  const shell = chapter.querySelector(".clip__frame");
  const view = chapter.querySelector(".run__view");
  const plate = view.querySelector(".run__screen");
  // Use the very same three regions as the hands-on diagram. Once the
  // plates land, the camera lines up with the live recording below.
  const table=chapter.querySelector(".bench");
  const machine=table.querySelector(".machine");
  const photo=machine.querySelector("img");
  for (const [x,y,w,h,z] of parts) {
    const part=document.createElement("div");
    const layer=photo.cloneNode();
    Object.assign(part.style,{left:x/12+"%",top:y/7.6+"%",width:w/12+"%",height:h/7.6+"%"});
    part.style.setProperty("--height",z*.35+"vw");
    Object.assign(layer.style,{width:120000/w+"%",height:76000/h+"%",left:-100*x/w+"%",top:-100*y/h+"%"});
    part.append(layer);
    machine.append(part);
  }
  watch(chapter,(_,x,y)=>{
    const rect=table.getBoundingClientRect();
    const wide=innerWidth>=960;
    const atRest=(innerHeight-rect.height)/2;
    const rise=(rect.top-atRest)/innerHeight;
    const arrive=ease((rise-.04)/.76);
    const frame=film.parentElement.getBoundingClientRect();
    const length=frame.top-rect.top+shell.offsetHeight/2-rect.height*.53;
    const close=wide ? ease((atRest-rect.top-16)/Math.max(1,length-16)) : ease((-rise-.06)/.66);
    const opening=1-close;
    table.style.setProperty("--open",opening);
    table.style.setProperty("--pitch",(47+20*arrive-3*y)*opening+"deg");
    table.style.setProperty("--roll",(-34-21*arrive+4*x)*opening+"deg");
    table.style.setProperty("--reflection",(63+24*x+52*close)+"%");
    const ratio=wide ? shell.offsetWidth/machine.offsetWidth : 1.16;
    table.style.setProperty("--zoom",1+.32*arrive+(ratio-1)*close);
    table.style.setProperty("--drift",(-14*close)+"vw");
    table.style.setProperty("--descent",(wide ? length*close : 0)+"px");
    if (wide) {
      table.style.setProperty("--reveal",1-ease((close-.95)/.05));
      film.style.setProperty("--convert",ease((close-.93)/.055));
    }
  },{camera:true});
  const update=watch(chapter,()=>{
    if (innerWidth<960 || reduced.matches) { film.inert=false; return; }
    const a=film.parentElement.getBoundingClientRect();
    const b=view.getBoundingClientRect();
    film.style.setProperty("--entry",ease((a.top/innerHeight-.18)/.55));
    // The receiving view is translated while the two frames meet. Reading
    // its transformed top here would feed the previous frame back into FLIP.
    const y=view.offsetParent.getBoundingClientRect().top + view.offsetTop + plate.offsetTop;
    const travel = clamp((innerHeight*.106-a.top)/Math.max(1,y-a.top));
    const t=ease(travel*1.6);
    const dx=b.left-a.left-film.offsetLeft, dy=y-a.top;
    const sx=b.width/film.offsetWidth, sy=plate.offsetHeight/shell.offsetHeight;
    const blend=chapter.querySelector(".run[data-focus]") ? 1 : ease((travel-.66)/.26);
    film.parentElement.style.setProperty("--flight", `translate3d(${dx*t}px,${dy*travel}px,0) scale(${1+(sx-1)*t},${1+(sy-1)*t})`);
    // Lock the plate to the same corners during a narrow reveal. This keeps
    // the two sets of interface text from ghosting through each other.
    film.style.setProperty("--wipe",blend ? `linear-gradient(90deg,black ${102-blend*106}%,transparent ${104-blend*106}%)` : "none");
    film.parentElement.style.setProperty("--caption", 1-ease((travel-.44)/.21));
    const covered=travel>.64 || blend===1;
    if (film.inert!==covered) film.inert=covered;
    view.style.setProperty("--dock", -dy*(1-travel)*ease((travel-.48)/.18)+"px");
    view.style.setProperty("--still", Number(travel>=.655 || blend===1));
  },{interactive:true});
  chapter.addEventListener("inspect",update);
}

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

  let selected = -1, settle, startY, manual;
  const slider = stage.querySelector(".assembly input");
  slider.parentElement.hidden=false;
  slider.addEventListener("input",()=>{
    if (selected>=0) buttons[selected].click();
    endInspectionMotion();
    manual=slider.valueAsNumber/100;
    startY=scrollY;
    schedule();
  });
  function endInspectionMotion() {
    clearTimeout(settle);
    scene.removeAttribute("data-inspecting");
  }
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
      startY=scrollY;
      scene.setAttribute("data-inspecting", "");
      scene.dispatchEvent(new Event("inspect",{bubbles:true}));
      clearTimeout(settle);
      settle = setTimeout(endInspectionMotion, 520);
      schedule();
    });
    // The projected control and its accessible label share one selection.
    const layer=layers[i];
    const preview=active=>{
      layer.toggleAttribute("data-lit",active);
      button.toggleAttribute("data-lit",active);
    };
    for(const node of [button,layer]){
      node.addEventListener("pointerenter",()=>preview(true));
      node.addEventListener("pointerleave",()=>preview(false));
    }
    button.addEventListener("focus",()=>preview(true));
    button.addEventListener("blur",()=>preview(false));
    layer.addEventListener("click",()=>{
      preview(false);
      button.focus({preventScroll:true});
      button.click();
    });
    label.replaceWith(button);
    return button;
  });

  function fit() {
    endInspectionMotion();
    scene.toggleAttribute("data-hold", stage.offsetHeight <= innerHeight - 72);
  }
  new ResizeObserver(fit).observe(stage);
  window.addEventListener("resize", fit);
  fit();
  const schedule = watch(scene, (rect, pan, pitch, velocity, travel) => {
    // When a scroll takes back control, the plate must track the recording
    // directly. Its selection transition would otherwise interpolate old bounds.
    if (scene.hasAttribute("data-inspecting") && Math.abs(scrollY-startY)>innerHeight*.09) endInspectionMotion();

    // Where the whole assembly fits, let it seat before the camera starts its orbit.
    const hold = scene.hasAttribute("data-hold");
    const approach = ease((travel - (hold ? .33 : .19)) / (hold ? .14 : .27));
    const retreat = ease(((hold ? .69 : .84) - travel) / (hold ? .17 : .3));
    const automatic = reduced.matches ? 1 : approach * retreat;
    // Keep a scrubbed pose while reading. Ease back onto the scroll path on exit.
    const delta=Math.abs(scrollY-startY)/innerHeight;
    if (delta>.32) manual=undefined;
    const open=manual===undefined ? automatic : manual+(automatic-manual)*ease((delta-.05)/.27);
    const percent=Math.round(open*100);
    if (slider.valueAsNumber!==percent) slider.valueAsNumber=percent;
    slider.setAttribute("aria-valuetext",percent===0 ? "Assembled" : percent+"% separated");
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
      const shift = [-1.4,-3.6,2][i] * lift;
      layer.toggleAttribute("data-raised",lift>.89);
      layer.toggleAttribute("data-inspected",focus);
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
  const full=film.src;
  const finish=new URL("one-solve.mp4",full).href;
  film.controls = false;
  const celebrate=resin(scene);
  const group=scene.querySelector(".pair");
  const board=["square","square","diamond","square","diamond","diamond","triangle","triangle","triangle"]
    .map(shape=>({shape}));
  const pair=board.map(({shape},i)=>{
    const el=document.createElement("button");
    el.type="button";
    el.style.left=4.5+30.4*(i%3)+"%";
    el.style.top=38+14.2*Math.floor(i/3)+"%";
    el.setAttribute("aria-label",`Select ${shape}, row ${1+Math.floor(i/3)}, column ${1+i%3}`);
    const sprite=scene.querySelector(".cast__piece--"+shape+" img").cloneNode();
    sprite.draggable=false;
    el.append(sprite);
    group.append(el);
    return el;
  });
  const status=scene.querySelector(".pair-status");
  const hint="Swap any two pieces to match each row.";
  let drag;
  function clearDrag() {
    drag?.ghost?.remove();
    drag=null;
    pair.forEach(el=>el.removeAttribute("data-target"));
  }
  // Drag with a mouse or pen. Touch keeps native vertical scrolling and
  // uses the same two taps as keyboard activation, in either order.
  pair.forEach((el,i)=>{
    function over(e) {
      const tile=document.elementFromPoint(e.clientX,e.clientY);
      return tile!==el && pair.includes(tile) ? tile : null;
    }
    el.addEventListener("pointerdown",e=>{
      if (e.pointerType==="touch" || e.button!==0 || !e.isPrimary || chosen) return;
      el.setPointerCapture(e.pointerId);
      drag={x:e.clientX,y:e.clientY,id:e.pointerId};
    });
    el.addEventListener("pointermove",e=>{
      if (e.pointerId!==drag?.id || !e.buttons) return;
      if (!drag.ghost) {
        if (Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6) return;
        const ghost=scene.querySelector(".cast__piece--"+board[i].shape+" img").cloneNode();
        ghost.className="carried";
        ghost.style.width=el.getBoundingClientRect().width+"px";
        document.body.append(ghost);
        drag.ghost=ghost;
      }
      drag.ghost.style.translate=`${e.clientX}px ${e.clientY}px`;
      const dest=over(e);
      pair.forEach(piece=>piece.toggleAttribute("data-target",piece===dest));
    });
    el.addEventListener("pointerup",e=>{
      if (drag?.id!==e.pointerId) return;
      const match=drag.ghost && over(e);
      clearDrag();
      if (match) {
        el.click();
        match.click();
      }
    });
    el.addEventListener("lostpointercapture",clearDrag);
  });
  let chosen=null, solved=false, attempt=0;
  let flight=[];
  function settle() {
    flight.forEach(a=>a.cancel());
    flight=[];
  }
  function bounce(i,j) {
    if(reduced.matches) return;
    const dx=(i%3-j%3)*30.4/26*100;
    const dy=(Math.floor(i/3)-Math.floor(j/3))*14.2/12*100;
    flight=[j,i].map((n,k)=>{
      const s=k ? -1 : 1;
      const across={transform:`translate(${s*dx}%,${s*dy}%) scale(1.05)`};
      const here={transform:"none"};
      return pair[n].firstChild.animate([here,{...across,offset:.36},{...across,offset:.65},here],
        {duration:720,easing:"ease-in-out"});
    });
  }
  function reset(){
    settle();
    clearDrag();
    attempt++;
    film.pause();
    chosen=null;
    solved=false;
    if(scene.hasAttribute("data-complete")) {
      const first=pair[2].firstChild;
      pair[2].append(pair[3].firstChild);
      pair[3].append(first);
      scene.removeAttribute("data-complete");
    }
    pair.forEach(el=>el.setAttribute("aria-pressed","false"));
    scene.removeAttribute("data-swap");
    scene.removeAttribute("data-playing");
    scene.removeAttribute("data-selecting");
    status.textContent=hint;
    button.textContent="Watch the swap";
  }
  function play(manual){
    scene.setAttribute("data-playing","");
    settle();
    const src=manual ? finish : full;
    if(film.src!==src) film.src=src;
    else film.currentTime=0;
    solved=manual;
    button.textContent="Stop replay";
    // Ignore a rejected play promise from a previous, interrupted attempt.
    const id=++attempt;
    film.play().catch(()=>{ if (attempt===id) unavailable(); });
  }
  pair.forEach((el,i)=>el.addEventListener("click",()=>{
    if (scene.hasAttribute("data-playing") || scene.hasAttribute("data-complete")) return;
    settle();
    if (chosen===el) return reset();
    el.setAttribute("aria-pressed","true");
    if (chosen) {
      const trial=board.slice();
      const j=pair.indexOf(chosen);
      [trial[i],trial[j]]=[trial[j],trial[i]];
      if (!check(trial,"rows")) {
        reset();
        bounce(i,j);
        status.textContent=board[i].shape===board[j].shape
          ? "Those shapes are identical. Try a different pair."
          : "Still mixed. Look for the odd shape in each of the first two rows.";
        return;
      }
      status.textContent="Swapping the two pieces…";
      button.focus({preventScroll:true});
      play(true);
    } else {
      chosen=el;
      scene.setAttribute("data-selecting","");
      status.textContent="Selected "+board[i].shape+". Choose its partner or tap again to cancel.";
    }
  }));
  film.addEventListener("playing",()=>{
    if (!film.paused && scene.hasAttribute("data-playing")) scene.setAttribute("data-swap","");
  });
  film.addEventListener("ended",()=>{
    if (!solved) return reset();
    celebrate();
    status.textContent="One fix. All three rows match.";
    button.textContent="Reset board";
  });
  // The verifier and board still work when the recording cannot be loaded.
  function unavailable(){
    const correct=solved;
    const source=pair[2].firstChild, dest=pair[3].firstChild;
    reset();
    if(correct){
      pair[2].append(dest);
      pair[3].append(source);
      scene.setAttribute("data-complete","");
      button.textContent="Reset board";
      status.textContent="One fix. All three rows match.";
      celebrate();
    } else {
      button.hidden=true;
      status.textContent="Recording unavailable. Try a swap.";
    }
  }
  film.addEventListener("error",()=>{ if (scene.hasAttribute("data-playing")) unavailable(); });
  group.hidden=button.hidden=false;
  reset();
  button.addEventListener("click",()=>scene.matches("[data-playing],[data-complete]") ? reset() : play(false));
  reduced.addEventListener("change",reset);
  document.addEventListener("visibilitychange",()=>{ if (document.hidden) reset(); });
  new IntersectionObserver(([entry])=>{
    if (!entry.isIntersecting && (chosen || scene.hasAttribute("data-playing"))) reset();
  }).observe(scene);
}

// A short damped impulse on the four outer pieces. Bound the offset by
// piece width so an interaction cannot throw a piece onto a playing square.
function resin(scene) {
  const pieces=Array.from(scene.querySelectorAll(".cast__piece"),el=>({el,x:0,y:0,vx:0,vy:0,dx:0,dy:0}));
  let last=0;
  function step(now) {
    const dt=Math.min(.028,(now-last)/1000);
    last=now;
    let moving=false;
    for(const a of pieces) {
      for(const axis of ["x","y"]) {
        const v="v"+axis;
        const distance=a["d"+axis]-a[axis];
        a[v]+=(distance*235-17*a[v])*dt;
        a[axis]+=a[v]*dt;
        if(Math.abs(distance)+Math.abs(a[v])>.04) moving=true;
      }
      a.el.style.translate=a.x+"% "+a.y+"%";
      a.el.style.rotate=(a.x*.58)+"deg";
    }
    if(moving && !reduced.matches && !document.hidden) request(step);
  }
  function spring(e) {
    if(reduced.matches || (e.type==="pointermove" && e.pointerType!=="mouse")) return;
    for(const a of pieces) {
      const box=a.el.getBoundingClientRect();
      const dx=(box.left+box.width/2-e.clientX)/box.width;
      const dy=(box.top+box.height/2-e.clientY)/box.height;
      const force=e.type==="pointerleave" ? 0 : 28*ease(1-Math.hypot(dx,dy)/1.54);
      a.dx=dx*force;
      a.dy=dy*force;
    }
    request(step);
  }
  scene.addEventListener("pointermove",spring,{passive:true});
  scene.addEventListener("pointerleave",spring);
  reduced.addEventListener("change",()=>{
    for(const a of pieces){
      a.x=a.y=a.vx=a.vy=a.dx=a.dy=0;
      a.el.style.translate=a.el.style.rotate="";
    }
  });
  return ()=>{
    if(reduced.matches) return;
    pieces.forEach((a,i)=>{a.vx=(i%2 ? 1 : -1)*220; a.vy=-350-i*70;});
    request(step);
  };
}

function devices(scene) {
  swap(scene);
  watch(scene, (rect,x,y,velocity,local) => {
    const scroll = 2*ease(local)-1;
    scene.style.setProperty("--sweep", scroll.toFixed(3));
    scene.style.setProperty("--drop",ease((innerHeight*.065-rect.top)/(rect.height*.74)));

    scene.style.setProperty("--lean", x.toFixed(3));
    scene.style.setProperty("--pitch", y.toFixed(3));
  }, {camera:true});
}

function chapters() {
  const sections = [...document.querySelectorAll(".hero,.fen,.show,.caps-section,.mechanism,.closer")];
  const header = document.querySelector(".masthead__inner");
  const picker = document.createElement("select");
  picker.className = "chapters";
  picker.setAttribute("aria-label","Jump to chapter");
  const targets = sections.map((section,i) => {
    const title = document.getElementById(section.getAttribute("aria-labelledby"));
    const name = section.classList.contains("show") ? title.textContent.trim().replace(/\s+/g," ").replace("NASA Space Explorer","NASA") : {
      "hero-name":"Intro","fen-title":"Fenergo","caps-title":"Skills","mechanism-title":"Under the hood","contact-title":"Contact",
    }[title.id];
    picker.add(new Option(String(i).padStart(2,"0")+"   /   "+name, title.id));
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
    // Frame the chapter, including any artwork above its heading. Keep the
    // real heading in the hash and focused for history and screen readers.
    const chapter=target.closest(".hero,.valley,.orbit,.closer,.caps-section,.mechanism,.show__top")
      || target.closest(".show--oddlings")?.querySelector(".show__media");
    if (chapter) chapter.scrollIntoView({block:"center",behavior:"instant"});
  });
  function refresh() {
    const index = Math.max(0,sections.findLastIndex(el => el.getBoundingClientRect().top <= innerHeight*.42));
    if (document.activeElement !== picker && picker.selectedIndex !== index) picker.selectedIndex = index;
    const number = String(index).padStart(2,"0");
    if (label.textContent !== number) {
      label.textContent = number;
      header.parentElement.dataset.chapter=number;
      const section = sections[index];
      const slug = targets[index].id.replace(/^show-/, "");
      header.parentElement.dataset.theme = section.matches(".fen") ? "fenergo" : slug;
      const mast = header.parentElement;
      if (!reduced.matches && scrollY > 0) {
        mast.removeAttribute("data-enter-tone");
        request(() => mast.setAttribute("data-enter-tone",""));
      }
      const active = section.matches(".fen") ? "Experience" : section.matches(".show") ? "Work" :
        section.matches(".closer") ? "Contact" : "";
      for(const link of header.querySelectorAll(".nav__link")) {
        link.toggleAttribute("data-here",link.dataset.label===active);
      }
    }
  }
  function queue() { request(refresh); }
  refresh();
  window.addEventListener("scroll",queue,{passive:true});
  picker.addEventListener("blur",queue);
  new ResizeObserver(queue).observe(document.querySelector("main"));
}

function compare(scene) {
  const button=scene.querySelector(".study");
  const hint=scene.querySelector(".insight");
  // Rounded probabilities printed above the seven pairs in the saved replay.
  const chances=[89,1,100,85,94,0,3];
  const week=scene.querySelector(".week");
  const input=week.querySelector("input");
  const mark=scene.querySelector(".day-mark");
  function scrub() {
    const day=input.valueAsNumber, i=day-25;
    const label=day+" Jan · "+chances[i]+"%";
    week.querySelector("output").value=label;
    input.setAttribute("aria-valuetext",label);
    // The chart is magnified around a fixed point. Translate the selected
    // pair under the same registration mark, stopping at the image edges.
    const x=(369+89.6*i)/1440;
    const shift=Math.min(.31*1.64,.5-.31-(x-.31)*2.64);
    scene.style.setProperty("--track",shift*100+"%");
    mark.style.left=(.31+(x-.31)*2.64+shift)*100+"%";
    hint.hidden=day!==27;
  }
  input.addEventListener("input",scrub);
  const plan=scene.querySelector(".plan");
  const charge=scene.querySelector(".charge");
  plan.hidden=button.hidden=false;
  function openPlan(open){
    scene.toggleAttribute("data-plan",open);
    plan.setAttribute("aria-pressed",String(open));
    charge.hidden=!open;
  }
  plan.addEventListener("click",()=>{
    if(scene.hasAttribute("data-comparing")) button.click();
    openPlan(charge.hidden);
  });
  button.addEventListener("click",()=>{
    openPlan(false);
    const active=scene.toggleAttribute("data-comparing");
    button.setAttribute("aria-pressed",String(active));
    button.textContent=active ? "Full forecast" : "Compare the bars";
    week.hidden=mark.hidden=hint.hidden=!active;
    if (active) scrub();
  });
}

function landscape(scene) {
  const traces=[...scene.querySelectorAll(".reading dl div")];
  if (traces.length) {
    compare(scene);
    reduced.addEventListener("change",()=>{
      if (reduced.matches) for (const row of traces) row.querySelector("svg").removeAttribute("style");
    });
  }
  watch(scene,(box,x,y,velocity,local)=>{
    const progress = 2*ease(local)-1;
    scene.style.setProperty("--pass",progress.toFixed(3));
    if (scene.classList.contains("valley")) {
      scene.style.setProperty("--energy",ease((.88*innerHeight-box.top)/innerHeight));
      scene.style.setProperty("--turn",local*375+"deg");
    }
    if (scene.classList.contains("orbit")) {
      scene.style.setProperty("--lift-off",ease((.97*innerHeight-box.top)/(.9*innerHeight)));
      scene.style.setProperty("--land",ease((box.top/innerHeight-.09)/.60));
    }
    if (traces.length && !reduced.matches) {
      // The mountain lines flatten onto the bottoms of the measured rows.
      if (box.top < innerHeight*.32) {
        for (const row of traces) row.querySelector("svg").removeAttribute("style");
      } else {
        drawContours(scene,traces,box);
      }
    }
    scene.style.setProperty("--camera",x.toFixed(3));
    scene.style.setProperty("--look",y.toFixed(3));
  },{camera:true});
}

function drawContours(scene,traces,box) {
  const terrain=scene.previousElementSibling.querySelector(".terrain").getBoundingClientRect();
  const bounds=traces.map(row=>row.getBoundingClientRect());
  bounds.forEach((rect,i)=>{
    const lift=1-ease((innerHeight*.86-box.top-i*14)/(.47*innerHeight));
    const width=rect.width*(i ? 1 : 4773/5921);
    const line=traces[i].querySelector("svg");
    const spread=ease(lift*1.3);
    line.style.width=width+(terrain.width*1.12-width)*spread+"px";
    line.style.height=Math.max(.15,terrain.height*lift)+"px";
    line.style.opacity=(1-.84*lift**3)*(1-.83*Math.sin(lift*Math.PI)**6);
    line.style.transform=`translate3d(${(terrain.left-.06*terrain.width-rect.left)*spread}px,${(terrain.top+(innerWidth>=960 ? .143 : .045)*terrain.height-rect.bottom)*lift}px,0)`;
  });
}

if (window.IntersectionObserver && window.ResizeObserver) {
  document.querySelectorAll(".show--oddlings .show__media").forEach(devices);
  document.querySelectorAll(".orbit,.mission,.valley,.fieldwork,.closer").forEach(landscape);
  document.querySelectorAll(".fen__teams").forEach(teams=>{
    const roles=[...teams.children];
    watch(teams,rect=>{
      const pos=innerHeight*.79-rect.top;
      teams.style.setProperty("--read",clamp((pos-28)/Math.max(1,rect.height-80)));
      teams.closest(".fen").style.setProperty("--progression",ease(pos/rect.height));
      const current=Math.max(0,roles.findLastIndex(row=>pos>=row.offsetTop+28));
      for(const row of roles){
        row.toggleAttribute("data-current-team",row===roles[current]);
        row.toggleAttribute("data-reached",pos>=row.offsetTop+28);
      }
    });
  });
  document.querySelectorAll(".run").forEach(runDiagram);
  document.querySelectorAll(".show--vesta").forEach(handoff);
  const copy=document.querySelector(".closer .email__copy");
  copy?.addEventListener("pointermove",e=>{
    if (reduced.matches || e.pointerType!=="mouse") return;
    const rect=copy.getBoundingClientRect();
    copy.style.setProperty("--pull-x",(e.clientX-rect.x-rect.width/2)*.12+"px");
    copy.style.setProperty("--pull-y",(e.clientY-rect.y-rect.height/2)*.14+"px");
  });
  copy?.addEventListener("pointerleave",()=>{
    copy.style.removeProperty("--pull-x");
    copy.style.removeProperty("--pull-y");
  });
  // Match the position of each physical print to the next chapter.
  const joins = [
    [".studio", ".show--vesta"],
    [".mission", ".caps-section"],
    [".caps-section", ".mechanism"],
    [".mechanism", ".closer"]
  ];
  for (const [from,to] of joins) {
    const outgoing=document.querySelector(from);
    const incoming=document.querySelector(to);
    if (!outgoing || !incoming) continue;
    watch(incoming,rect=>{
      const phase=ease((innerHeight-rect.top)/innerHeight).toFixed(3);
      outgoing.style.setProperty("--exit-print",phase);
      incoming.style.setProperty("--enter-print",phase);
    });
  }
  indexEvidence();
  inspectEarth();
  chapters();
  actionHints();
  const work=document.querySelector(".work-section__head");
  if(work) watch(work,rect=>{
    work.style.setProperty("--line",ease((innerHeight-rect.top)/(.62*innerHeight)));
  });
}
// Native modality owns focus and Escape. Travel between the two discs using
// their centres and diameters, independent of the current scroll position.
function inspectEarth() {
  const panel=document.querySelector(".exposure");
  const trigger=document.querySelector("[data-epic]");
  if (!panel?.showModal || !trigger) return;
  const disc=panel.querySelector(".exposure__disc");
  const globe=document.querySelector(".globe");
  const zoom=panel.querySelector(".magnify");
  globe.classList.add("inspectable");
  globe.addEventListener("click",()=>trigger.click());
  let flight, drag;
  const help=panel.querySelector(".pan-help");
  const photo=disc.querySelector("img");
  photo.draggable=false;
  // NASA EPIC /api/natural/date/2015-07-06. UTC comes from the date
  // field, which differs from the time-like digits in the file identifier.
  const exposures=[
    ["051132","05:01","Asia and Australia"],
    ["071133","07:01","the Indian Ocean and Asia"],
    ["111135","11:01","Africa, Europe and the Indian Ocean"],
    ["181138","18:01","North and South America"],
    ["191138","19:01","North America and the Pacific"]
  ];
  const time=panel.querySelector(".observation");
  const source=panel.querySelector("a");
  const dial=document.createElement("div");
  dial.className="observations";
  dial.setAttribute("role","group");
  dial.setAttribute("aria-label","Observation time in UTC");
  const original=photo.src;
  const remote=source.href;
  let revision=0;
  async function observe(index) {
    const id=++revision;
    const [file,utc,region]=exposures[index];
    const frame=new Image();
    frame.src=original.replace("111135.jpg",file+".jpg");
    try { await frame.decode(); }
    catch {
      if(id===revision) time.textContent="Image unavailable. Choose a different time.";
      return;
    }
    if(id!==revision) return;
    setDetail(false);
    photo.src=frame.src;
    photo.alt="Earth above "+region+", NASA EPIC aboard DSCOVR";
    time.textContent="6 July 2015 · "+utc+" UTC";
    source.href=remote.replace("111135.jpg",file+".jpg");
    slots.forEach((s,j)=>s.setAttribute("aria-pressed",String(index===j)));
    if(!reduced.matches && panel.open) photo.animate([{opacity:.64},{opacity:1}],{duration:280});
  }
  const slots=exposures.map((entry,i)=>{
    const button=document.createElement("button");
    button.type="button";
    button.textContent=entry[1];
    button.setAttribute("aria-pressed",String(i===2));
    button.onclick=()=>observe(i);
    button.onkeydown=e=>{
      const to={ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:4}[e.key];
      if(!slots[to]) return;
      e.preventDefault();
      slots[to].focus();
      observe(to);
    };
    dial.append(button);
    return button;
  });
  time.after(dial);
  // Constrain the crop to the observed disc. One EPIC image cannot show the far side.
  let tx=0, ty=0;
  function pan(x,y) {
    const k=Math.max(1,Math.hypot(x,y)/.37);
    tx=x/k;
    ty=y/k;
    photo.style.translate=tx*100/1.258+"% "+ty*100/1.258+"%";
  }
  disc.addEventListener("keydown",event=>{
    const d={ArrowLeft:[1,0],ArrowRight:[-1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[event.key];
    if (!d || help.hidden) return;
    event.preventDefault();
    pan(tx+d[0]*.08,ty+d[1]*.08);
  });
  disc.addEventListener("pointerdown",e=>{
    if (help.hidden || !e.isPrimary || e.button!==0) return;
    disc.setPointerCapture(e.pointerId);
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,tx,ty};
  });
  disc.addEventListener("pointermove",e=>{
    if (e.pointerId!==drag?.id) return;
    pan(drag.tx+(e.clientX-drag.x)/disc.clientWidth,drag.ty+(e.clientY-drag.y)/disc.clientHeight);
  });
  disc.addEventListener("lostpointercapture",()=>{drag=null;});
  function setDetail(active) {
    help.hidden=!active;
    disc.tabIndex=active ? 0 : -1;
    drag=null;
    pan(0,0);
    panel.toggleAttribute("data-detail",active);
    zoom.setAttribute("aria-pressed",String(active));
    zoom.textContent=active ? "Zoom out" : "Zoom in";
  }
  function close(event) {
    event.preventDefault();
    panel.classList.remove("in-orbit");
    setDetail(false);
    if (!flight || reduced.matches) return panel.close();
    if (flight.playbackRate<0 || flight.currentTime===0) return panel.close();
    flight.reverse();
    flight.onfinish=()=>panel.close();
  }
  zoom.addEventListener("click",()=>{
    setDetail(!panel.hasAttribute("data-detail"));
    if (!help.hidden) disc.focus({preventScroll:true});
  });
  panel.querySelector(".return-orbit").addEventListener("click",close);
  panel.addEventListener("cancel",close);
  panel.addEventListener("close",()=>{
    observe(2);
    flight?.cancel();
    flight=null;
    trigger.focus({preventScroll:true});
  });
  trigger.addEventListener("click",event=>{
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    const a=globe.getBoundingClientRect();
    const matrix=new DOMMatrix(getComputedStyle(globe).transform);
    const diameter=globe.offsetWidth*Math.hypot(matrix.a,matrix.b);
    panel.showModal();
    const b=disc.getBoundingClientRect();
    const dx=a.x-b.x+(a.width-b.width)/2, dy=a.y-b.y+(a.height-b.height)/2;
    panel.classList.add("in-orbit");
    if (reduced.matches || !disc.animate) return;
    flight=disc.animate([
      {transform:`translate(${dx}px,${dy}px) scale(${diameter/b.width})`,filter:"brightness(.84)"},
      {transform:"none",filter:"brightness(1)"}
    ],{duration:790,easing:"cubic-bezier(.58,.04,.22,1)",fill:"both"});
  });
}
// Leave all evidence and real case URLs in document order without JS.
function indexEvidence() {
  const index=document.querySelector(".cap");
  if (!index) return;
  const head=index.previousElementSibling;
  watch(head,rect=>{
    head.style.setProperty("--orbit-path",ease((innerHeight-rect.top)/(.63*innerHeight)));
  });
  const rows=[...index.querySelectorAll(".cap__row")];
  const panels=rows.map(row=>row.querySelector(".cap__panel"));
  let selected=1;
  function select(i) {
    index.style.setProperty("--direction",i<selected ? -1 : 1);
    selected=i;
    index.style.setProperty("--selected",i);
    buttons.forEach((button,j)=>{
      button.setAttribute("aria-expanded",String(i===j));
      panels[j].hidden=i!==j;
    });
  }
  const buttons=rows.map((row,i)=>{
    const title=row.querySelector(".cap__title");
    const button=document.createElement("button");
    button.type="button";
    button.textContent=title.textContent;
    button.setAttribute("aria-controls",panels[i].id);
    button.addEventListener("pointerenter",event=>{
      if(event.pointerType==="mouse" && innerWidth>=960 && !index.contains(document.activeElement)) select(i);
    });
    title.replaceChildren(button);
    button.addEventListener("click",()=>{
      select(i);
      if (button.getBoundingClientRect().top<80) {
        button.scrollIntoView({block:"start",behavior:"instant"});
      }
    });
    button.addEventListener("keydown",event=>{
      const to={ArrowDown:(i+1)%rows.length,ArrowUp:(i+rows.length-1)%rows.length,Home:0,End:rows.length-1}[event.key];
      if (!Number.isInteger(to)) return;
      event.preventDefault();
      select(to);
      buttons[to].focus();
    });
    return button;
  });
  index.setAttribute("data-ready","");
  select(selected);
}
// Only mark interactive image surfaces. Labels disappear on scroll or a key
// press, never replace the system cursor, and never capture pointer events.
function actionHints() {
  const fine=matchMedia("(hover:hover) and (pointer:fine)");
  const hint=document.createElement("span");
  hint.className="action-hint";
  hint.setAttribute("aria-hidden","true");
  hint.hidden=true;
  document.body.append(hint);
  const clear=()=>{hint.hidden=true;};
  for(const [selector,action] of [
    [".emulsion","Drag"],[".reel-link","Play"],[".globe.inspectable","Inspect"],[".evidence","View case"],
    [".show--vesta video","Play"],[".run__view","Inspect"]
  ]){
    document.querySelectorAll(selector).forEach(el=>{
      el.addEventListener("pointermove",e=>{
        if(e.pointerType!=="mouse" || !fine.matches || reduced.matches ||
          e.buttons || (el.matches(".run__view") && !e.target.closest(".run__cut[data-raised]"))) return clear();
        const label=el.matches("video") && !el.paused ? "Pause" : action;
        if(hint.textContent!==label) hint.textContent=label;
        hint.style.translate=Math.min(innerWidth-104,e.clientX+16)+"px "+Math.min(innerHeight-48,e.clientY+18)+"px";
        hint.hidden=false;
      },{passive:true});
      el.addEventListener("pointerleave",clear);
    });
  }
  for(const name of ["scroll","pointerdown","keydown","blur","pagehide"]) window.addEventListener(name,clear,{passive:true});
  reduced.addEventListener("change",clear);
}
