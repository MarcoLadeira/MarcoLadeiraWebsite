// Bake a view-dependent point set from the repository portrait. Run with
// node scripts/sculpt.mjs when the source, relief or sampling changes.
import { chromium } from "playwright";
import { readFile, writeFile } from "node:fs/promises";
const root = new URL("../assets/img/marco/", import.meta.url);
const input = await readFile(new URL("portrait-460-1e0b1430f2.webp", root));
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  const { data, still } = await page.evaluate(async src => {
    const photo = new Image();
    photo.src = src;
    await photo.decode();
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 460;
    const c = canvas.getContext("2d", { willReadFrequently: true });
    c.drawImage(photo, 0, 0);
    const pixels = c.getImageData(0, 0, 460, 460).data;
    // The top of the original cuts through the hair. Continue the contour
    // above the crop and light just the rim of that volume.
    const outline = new Path2D(`M 0 90 Q 18 72 114 74 L 193 75 L 220 65
      Q 224 26 239 12 Q 233 1 248 -20 Q 253 -44 286 -50
      Q 322 -66 358 -57 Q 380 -61 411 -38 Q 450 -24 447 18
      Q 466 70 438 111 Q 426 128 393 125 L 410 140 L 384 131 L 374 136
      L 372 122 L 342 159 Q 376 186 380 205 L 393 276
      Q 405 326 410 380 L 0 380 Z`);
    c.clearRect(0, 0, 460, 460);
    c.translate(0, 80);
    c.fill(outline);
    const mask = c.getImageData(0, 0, 460, 460).data;
    const inside = (x, y) => x >= 0 && x < 460 && y >= -80 && y < 380 &&
      mask[4 * (Math.floor(x) + 460 * Math.floor(y + 80)) + 3] > 128;
    const light = (x, y) => {
      const i = 4 * (Math.floor(x) + Math.floor(Math.abs(y)) * 460);
      return (.25 * pixels[i] + .66 * pixels[i + 1] + .09 * pixels[i + 2]) / 255;
    };
    const clamp = t => Math.max(0, Math.min(1, t));
    const smooth = (a,b,t) => { const f = clamp((t-a)/(b-a)); return f*f*(3-2*f); };
    const bell = (x,y,w,h) => Math.exp(-x*x/(w*w) - y*y/(h*h));
    // Model in eye-aligned coordinates. Independent volumes keep a raised
    // hand in front of the cheek and the collar behind the jaw.
    function relief(x, y) {
      const u = .81*(x-326) + .586*(y-91);
      const v = -.586*(x-326) + .81*(y-91);
      const head = 88 * Math.sqrt(Math.max(0, 1 - ((u+9)/109)**2 - ((v+18)/141)**2));
      const features = 28*bell(u,v-32,14,18) + 11*bell(u,v-10,9,38)
        - 12*bell(Math.abs(u)-33,v,20,10) + 8*bell(Math.abs(u)-38,v+14,24,7)
        + 11*bell(Math.abs(u)-42,v-25,24,25);
      const hand = 118 - ((x-302-.36*(y-175))/6.9)**2 - ((y-184)/8.3)**2;
      const arm = 86 - ((x-336-.15*(y-243))/6.7)**2 - ((y-304)/14)**2;
      const shirt = 14 + 17 * bell(x-147,y-139,136,138) + 6*Math.sin(x/22+y/23);
      return Math.max(head + features, hand, arm, shirt);
    }
    let seed = 420;
    const random = () => (seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296;
    const points = [];
    // Staggered rows bent around the surface, with finer spacing near the gaze.
    for (let row = -70; row < 268; row++) {
      for (let col = -15; col < 312; col++) {
        const a = (col + (row & 1)*.5)*1.64, b = row*1.52;
        const z0 = relief(a,b);
        let x = a + .17*(random()-.5) + 4*Math.sin(b/44+a/63);
        let y = b + .17*(random()-.5) - 13*bell(a-317,b-40,94,83)
          + 6*Math.sin(a/32+b/57) + 7*Math.sin(a/59-b/25) + .082*z0;
        if (!inside(x,y)) continue;
        const z = relief(x,y);
        const lum = light(x,y);
        const key = (relief(x+1,y)-relief(x-1,y))*.25 + (relief(x,y+1)-relief(x,y-1))*.18;
        const hair = smooth(90,65,y-.6*(x-338)) * smooth(235,275,x);
        const edge = !inside(x-2.7,y-2) || !inside(x+2,y+2);
        const focus = smooth(192,139,y) * smooth(174,245,x);
        const fall = smooth(24,184,x) * smooth(364,207,y);
        const shirt = smooth(184,216,y) + (1-smooth(175,223,x)) * smooth(219,180,y);
        const flow = .52 + .48*Math.sin(x*.038 + y*.028 + Math.sin(y*.048)*1.6);
        let value = (.75*lum + .25*smooth(.28,.92,lum)) * (.89 + .42*key);
        value *= 1 - .57*shirt;
        value = Math.max(value, hair * (.08 + .21 * Math.abs(key)));
        if (edge) value = Math.max(value, y<0 ? .44 : .57);
        const fade = fall * (1 - .26*shirt*flow);
        if (random() > .06 + 1.34*fade || fade < .012) continue;
        const scatter = (1 - fade)**2;
        x -= scatter * (34*random()+18*flow);
        y += scatter * (random()-.5)*36;
        value = clamp((value + .018) * (.44+.73*fade));
        const radius = (.43 + .37*value + .10*focus) * (.78+.22*random());
        if (x>0 && value > .033) points.push([x,y+80,z,value,radius]);
      }
    }
    points.sort((a,b)=>a[2]-b[2]);
    // 8 bytes per vertex. A transparent high-resolution still uses the same points.
    const bytes = new Uint8Array(points.length * 8);
    const packed = new DataView(bytes.buffer);
    canvas.width = canvas.height = 1380;
    c.scale(3,3);
    points.forEach(([x,y,z,t,r], i) => {
      packed.setUint16(i*8, Math.round(x*128), true);
      packed.setUint16(i*8+2, Math.round(y*128), true);
      packed.setUint16(i*8+4, Math.round(z*256), true);
      bytes[i*8+6] = Math.round(t*255);
      bytes[i*8+7] = Math.round(r*255);
      c.fillStyle = 'rgb('+[255,247,233].map(k=>Math.round(k*t)).join(',')+')';
      c.beginPath(); c.arc(x,y,r,0,Math.PI*2); c.fill();
    });
    let binary = "";
    for (let i=0; i<bytes.length; i+=8192) binary += String.fromCharCode(...bytes.subarray(i,i+8192));
    return { data: btoa(binary), still: canvas.toDataURL("image/webp",.94).split(",")[1] };
  }, "data:image/webp;base64," + input.toString("base64"));
  for (const [file, contents] of [["relief.bin",data],["relief.webp",still]]) {
    const bytes = Buffer.from(contents, "base64");
    await writeFile(new URL(file, root), bytes);
    console.log(file, bytes.length);
  }
} finally {
  await browser.close();
}
