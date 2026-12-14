import { reduced } from "./director.js?v=7";

const host = document.querySelector("[data-studio]");
const studio = document.querySelector("#studio-template").content.firstElementChild.cloneNode(true);
const find = selector => studio.querySelector(selector);
const all = selector => [...studio.querySelectorAll(selector)];
const track = find(".rewind input");
const log = find(".studio__log");
const approval = find("[data-approval]");
const stream = [];
const capacity = 12;
const shipping = [
  ["Define the failure", "Two devices see one free seat. Only one booking should succeed."],
  ["Design the API", "Send the last event number with each booking. Reject a stale number and return the latest count."],
  ["Test the race", "Issue two bookings against the same version. Expect one success, one conflict and zero seats left."],
  ["Review the change", "Check that a retry with the same request ID returns the first receipt."],
  ["Release and observe", "Watch for duplicate receipts and check whether people recover after a conflict."],
];
let mode = 0, step = 0, pending = false;
function state(version = stream.length) {
  return stream.slice(0, version).reduce((n, delta) => n + delta, capacity);
}
function report(label, detail) {
  const title = document.createElement("strong");
  title.textContent = label;
  log.replaceChildren(title,document.createTextNode(detail));
}
function draw(version=stream.length) {
  const free = state(version);
  find("[data-free]").textContent=free;
  find("[data-version]").textContent="· "+version;
  track.max = stream.length;
  track.value = version;
  track.disabled = !stream.length;
  find(".rewind output").textContent = version + " / " + stream.length;
  find(".cutaway__count strong").textContent = free;
  all(".seat").forEach((seat,i)=>seat.classList.toggle("taken", i>=free));
  find("[data-book]").disabled = !state();
  find("[data-return]").disabled = state()===capacity;
  if (mode===0) {
    const event = stream[version-1] === -1 ? "Seat booked" : "Seat returned";
    report(version ? "Event "+version+" · "+event : "Opening state",
      free+" of "+capacity+" seats free."+(version<stream.length ? " New bookings use the latest count." : ""));
  }
}
function travel() {
  if (mode!==0 || reduced.matches || !studio.animate) return;
  for (const [i,el] of all(".layer, .packet").entries()) {
    el.getAnimations().forEach(a=>a.cancel());
    if (i===3) el.animate([{translate:"0 0"},{translate:"0 274px",opacity:.15}],{duration:790,easing:"ease-in-out"});
    else el.animate([{translate:"0 0"},{translate:"0 12px"},{translate:"0 0"}],{duration:440,delay:(2-i)*240});
  }
}
function change(delta) {
  const next = state()+delta;
  if (next<0 || next>capacity) return false;
  stream.push(delta);
  draw();
  travel();
  return true;
}
function confirm(active) {
  pending=active;
  approval.hidden=!pending;
  find("[data-ask]").setAttribute("aria-expanded",String(pending));
}
function route(path, label) {
  find(".routing").dataset.path=path;
  find("[data-stage]").textContent=label;
}
// Illustrate the design scenario separately from the interactive booking ledger.
const proofs=[
  ["Problem","1 seat","Device A · available","Device B · available"],
  ["Integration","v11","Request A · v11","Request B · v11"],
  ["Race test","0 left","A · 201 Created","B · 409 Conflict"],
  ["Review","1 receipt","Original · #12","Retry · #12"],
  ["Release","1 goal","No duplicate sales","Monitor retries"]
];
function showStep() {
  const [phase,proof,left,right]=proofs[step];
  find("[data-phase]").textContent=(step+1)+" / 5 · "+phase;
  find("[data-proof]").textContent=proof;
  find("[data-left]").textContent=left;
  find("[data-right]").textContent=right;
  const ticket=find(".ticket");
  if (!reduced.matches && ticket.animate) {
    ticket.getAnimations().forEach(a=>a.cancel());
    ticket.animate([{transform:"translateY(12%) rotate(4deg)",clipPath:"inset(0 0 75%)"},{transform:"none",clipPath:"inset(0)"}],{duration:480,easing:"cubic-bezier(.16,.83,.21,1)"});
  }
  report(...shipping[step]);
  find("[data-next]").textContent = step===shipping.length-1 ? "Start again" : "Next step →";
}
all(".modes button").forEach((button,index)=>button.addEventListener("click",()=>{
  mode=index;
  confirm(false);
  all(".modes button").forEach((b,i)=>b.setAttribute("aria-pressed",String(index===i)));
  all(".lesson").forEach((p,i)=>p.hidden=index!==i);
  studio.dataset.mode=index;
  route("idle","Permission gate");
  draw();
  if (mode===1) report("Waiting for a request","Checking availability only reads the event history.");
  if (mode===2) showStep();
  travel();
}));
track.addEventListener("input",()=>draw(track.valueAsNumber));
find("[data-book]").onclick=()=>change(-1);
find("[data-return]").onclick=()=>change(1);
find("[data-count]").onclick=()=>{
  confirm(false);
  route("read","No write needed");
  report("Check seats → readAvailability()", "Read allowed. "+state()+" seats free. No event added.");
  travel();
};
find("[data-ask]").onclick=()=>{
  confirm(state()>0);
  route("ask",pending ? "Awaiting approval" : "Sold out");
  if (!pending) return report("Booking blocked","No seats left. Return a seat in Events and try again.");
  report("Request → bookSeat()", "This tool writes to the stream. Approve one seat?");
  find("[data-allow]").focus({preventScroll:true});
};
function resolve(accepted) {
  if (!pending) return;
  confirm(false);
  route(accepted ? "allow" : "deny",accepted ? "Approved" : "Declined");
  if (accepted && change(-1)) report("Approved → bookSeat()","Event "+stream.length+" recorded. "+state()+" seats free.");
  else report("Declined → tool skipped","The booking history has not changed.");
  find("[data-ask]").focus({preventScroll:true});
}
find("[data-allow]").onclick=()=>resolve(true);
find("[data-deny]").onclick=()=>resolve(false);
find("[data-next]").onclick=()=>{
  step=(step+1)%shipping.length;
  showStep();
  travel();
};
draw();
studio.hidden=false;
host.replaceWith(studio);
