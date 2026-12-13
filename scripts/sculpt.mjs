// Bake a view-dependent point set from the seated portrait. Run with
// node scripts/sculpt.mjs <original.webp> when the relief or sampling changes.
import { createHash } from "node:crypto";
import { chromium } from "playwright";
import { readFile, writeFile } from "node:fs/promises";
const root = new URL("../assets/img/marco/", import.meta.url);
// Keep the full sitting outside the published site. Coordinates below are in
// the supplied 1536 x 1024 WebP. Only the derived points ship.
if (!process.argv[2]) throw Error("Usage: node scripts/sculpt.mjs <original seated portrait.webp>");
const input = await readFile(process.argv[2]);
if (createHash("sha256").update(input).digest("hex") !== "da8ccf16f87c824e43ba60bc584199646c885703cf74d8f52c3ec2384151bf52")
  throw Error("This contour requires Marco’s original seated portrait.");
const depth = await readFile(new URL("seated.depth",import.meta.url));
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  const { data, still } = await page.evaluate(async ([src,map]) => {
    const photo = new Image();
    photo.src = src;
    await photo.decode();
    const canvas = document.createElement("canvas");
    const W = canvas.width = 1536;
    canvas.height = 1024;
    const c = canvas.getContext("2d", { willReadFrequently: true });
    c.drawImage(photo, 0, 0);
    const pixels = c.getImageData(0, 0, W, 1024).data;
    const gray = (x,y) => {
      const i = 4*(Math.floor(x) + W*Math.floor(y));
      return (.3*pixels[i] + .6*pixels[i+1] + .1*pixels[i+2])/255;
    };
    // Trace the jaw, ears and collar. Around the fringe use the actual dark
    // strands to key out the wall, including the cast shadow behind the head.
    const outline = new Path2D(`M 884 156 Q 890 45 986 43 Q 1120 49 1100 179 L 1064 212
      L 1058 228 Q 1048 253 1040 244 L 1030 277 L 1048 312 L 1172 352
      Q 1200 362 1217 392 L 1290 540 L 1290 620 H 635 L 700 410
      Q 735 346 767 336 L 890 302 L 904 273 L 909 270 L 910 249 L 905 222
      Q 896 218 902 196 L 905 177 Z`);
    const neck = new Path2D("M 904 268 L 934 157 L 1045 200 L 1027 293 Q 1010 332 948 372 Q 902 343 904 268");
    const clamp = t => Math.max(0,Math.min(1,t));
    const smooth = t => clamp(t)**2*(3-2*clamp(t));
    let state = 81973;
    const random = () => (state = Math.imul(1664525,state)+1013904223 >>> 0) / 4294967296;
    const points = [];
    // Bilinear sampling in the same 570 px crop as estimate-depth.mjs.
    function sample(u,v) {
      const x=Math.min(257.99,Math.max(0,259*u-.5)), y=Math.min(257.99,Math.max(0,259*v-.5));
      const i=Math.floor(x)+259*Math.floor(y), a=x%1, b=y%1;
      return (map[i]*(1-a)+map[i+1]*a)*(1-b)+(map[i+259]*(1-a)+map[i+260]*a)*b;
    }
    // Variable-radius dart throwing. Keep samples independent of pixel rows.
    const cells = new Map();
    function accept(x,y,r) {
      const cell = Math.floor(x/4)+512*Math.floor(y/4);
      for (let j=-512; j<=512; j+=512) for (let i=-1; i<=1; i++) {
        const near = cells.get(cell+j+i);
        if (near) for (const [a,b,d] of near)
          if ((x-a)**2+(y-b)**2 < .25*(r+d)**2) return false;
      }
      if (!cells.has(cell)) cells.set(cell,[]);
      cells.get(cell).push([x,y,r]);
      return true;
    }
    for (let n=0; n<1450000; n++) {
      const face = n%3 === 0;
      const x = face ? 887+random()*196 : 660+random()*570;
      const y = face ? 108+random()*257 : 16+random()*555;
      const l = gray(x,y);
      const inside = c.isPointInPath(outline,x,y);
      const strand = x>878 && x<1117 && y<210 && l<.29;
      if (!inside && !strand || y<153 && l>.53 && (x<940 || x>1020 || y<92)) continue;
      const hair = strand && (y<155 || x>1043 || x<922);
      const cloth = y>270 && !c.isPointInPath(neck,x,y);
      if (cloth && l<.76) continue;
      const detail = !hair && !cloth ? smooth((310-y-.12*(x-966))/54) : 0;
      const eye = detail ? smooth((42-Math.abs(y-172-.16*(x-974)))/25) : 0;
      const local = (gray(x-3,y)+gray(x+3,y)+gray(x,y+3)+gray(x,y-3))*.25;
      const edge = Math.abs(l-local);
      const wave = Math.sin(.035*x+Math.sin(.04*y)) + .6*Math.sin(.056*y+.017*x);
      const u = (x-660)/570, v = (y-16)/570;
      const roll = smooth((y-310+51*wave+90*Math.abs(u-.56))/238);
      const veil = smooth((u-.04)/.28)*smooth((.99-u)/.15)*smooth((.98-v)/.24);
      const density = cloth ? veil*(1-.86*roll) : 1;
      if (random()>density || !accept(x,y,hair ? 1.04 : cloth ? 1.36 + roll*1.55 : 1.29-.50*detail-.23*eye)) continue;

      // Use the source depth slopes for a grazing light across the curls and collar.
      const axis = x-990+.19*(y-120);
      const dome = Math.sqrt(clamp(1-(axis/112)**2-((y-160)/145)**2));
      const height=sample(u,v);
      const slope=sample(u+.009,v+.006)-sample(u-.009,v-.006);
      const plane=Math.max(22, (height-79)*1.48) + (cloth ? 0 : 11*dome);
      let z = plane + (random()-.5)*(cloth ? 22 : hair ? 14 : 4);
      // Graphite accumulates on the shadow side of each change in slope.
      const contour = !c.isPointInPath(outline,x-4,y-4) || !c.isPointInPath(outline,x+4,y+2);
      const rim = !cloth && contour;
      const crease = Math.tanh(-slope/6);
      let value = clamp((.79-l)*1.58+(local-l)*.87+.09+.085*crease);
      if (hair) value = clamp(.97-l*1.52-.08*wave-.15*(1-dome));
      if (cloth) value = clamp(.15+(.96-l)*3.95+edge+.10*wave+.15*crease+.22*Number(contour))*(1-.66*roll);
      if (!hair && !cloth) value=Math.max(.12,value);
      if (rim) value = Math.max(value,.57);
      // A few detached grains ride a curling crest away from the contour.
      const mist = random() < (hair ? .075 : cloth ? .16 : rim ? .18 : .003);
      const drift = mist ? random()**2*(cloth ? 74 : hair ? 38 : 14) : cloth ? roll*32*random() : 0;
      const a = x + drift*(x<970 ? -1 : 1);
      const b = y + drift*(.65*Math.sin(a*.024+y*.012) - .46 + random()*.5);
      z += drift*(random()-.5)*2;
      if (mist) value = .31+.69*random();
      const exposure = smooth((a-660)/96)*smooth((1230-a)/79)*smooth((570-b)/100)*smooth((b-16)/25);
      value *= (detail ? .94+.17*random() : .76+.49*random())*exposure;
      const radius = (hair ? .69 : cloth ? .86 : .74-.19*detail-.16*eye)*(.61+.51*value)*(detail ? .76+.48*random() : .59+.76*random())*(mist ? .87 : 1);
      if (value>.042) points.push([(a-660)*460/570,(b-16)*460/570,Math.max(1,z*.96),clamp(value),Math.min(1,radius)]);
    }
    // Lift a sparse second skin from the actual contour. Avoid any new
    // silhouette or uniform halo. A few grains sit very close to the camera.
    const count=points.length;
    for(let i=0;i<count;i++){
      const [x,y,z,light]=points[i];
      if (random()>.135 || (y<245 && x>186 && x<309 && y>100)) continue;
      const distance=3+random()**3*37;
      const a=x+distance*((x-255)/125+.75*Math.sin(.06*y+.015*z));
      const b=y+distance*(Math.sin(.067*x+.023*y)-.7);
      if (a<8 || a>452 || b<10 || b>451) continue;
      const tone=(.13+light*.57)*smooth((460-a)/50)*smooth((460-b)/81);
      points.push([a,b,Math.max(3,Math.min(220,z+distance*(2*random()-.6))),tone,.3+.58*random()]);
    }
    points.sort((a,b)=>a[2]-b[2]);
    // 8 bytes per vertex. A transparent high-resolution still uses the same points.
    const bytes = new Uint8Array(points.length * 8);
    const packed = new DataView(bytes.buffer);
    canvas.width = canvas.height = 1150;
    c.scale(2.5,2.5);
    points.forEach(([x,y,z,t,r], i) => {
      packed.setUint16(i*8, Math.round(x*128), true);
      packed.setUint16(i*8+2, Math.round(y*128), true);
      packed.setUint16(i*8+4, Math.round(z*256), true);
      bytes[i*8+6] = Math.round(t*255);
      bytes[i*8+7] = Math.round(r*255);
      c.fillStyle = 'rgb('+[12,17,26].map(k=>Math.round(k+146*(1-t)**2)).join(',')+')';
      c.beginPath(); c.arc(x,y,r,0,Math.PI*2); c.fill();
    });
    let binary = "";
    for (let i=0; i<bytes.length; i+=8192) binary += String.fromCharCode(...bytes.subarray(i,i+8192));
    return { data: btoa(binary), still: canvas.toDataURL("image/webp",.84).split(",")[1] };
  }, ["data:image/webp;base64," + input.toString("base64"), Array.from(depth)]);
  for (const [file, contents] of [["relief.bin",data],["relief.webp",still]]) {
    const bytes = Buffer.from(contents, "base64");
    await writeFile(new URL(file, root), bytes);
    console.log(file, bytes.length);
  }
} finally {
  await browser.close();
}
