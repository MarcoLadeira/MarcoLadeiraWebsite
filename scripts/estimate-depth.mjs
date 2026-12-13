// Optional offline calibration for the seated portrait. Pass the photograph,
// Depth Anything V2 Small (Apache-2.0) ONNX weights and the ONNX Runtime
// Web package directory. Only the 259 x 259 relative depth buffer is retained.
import { readFile,writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { chromium } from "playwright";
const [, ,input,weights,runtime]=process.argv;
const ort=createRequire(import.meta.url)(resolve(runtime));
ort.env.wasm.numThreads=1;
const side=518, area=side*side;
const browser=await chromium.launch();
const pixels=await (await browser.newPage()).evaluate(async ({src,side})=>{
  const image=new Image();
  image.src=src;
  await image.decode();
  const canvas=document.createElement("canvas");
  canvas.width=canvas.height=side;
  const c=canvas.getContext("2d");
  c.drawImage(image,660,16,570,570,0,0,side,side);
  const bytes=c.getImageData(0,0,side,side).data;
  let s="";
  for(let i=0;i<bytes.length;i+=8192) s+=String.fromCharCode(...bytes.subarray(i,i+8192));
  return btoa(s);
},{src:"data:image/webp;base64,"+(await readFile(input)).toString("base64"),side});
await browser.close();
const raw=Buffer.from(pixels,"base64"), values=new Float32Array(3*area);
for(let c=0;c<3;c++){
  for(let i=0;i<area;i++) values[area*c+i]=(raw[i*4+c]/255-[.485,.456,.406][c])/[.229,.224,.225][c];
}
const model=await ort.InferenceSession.create(await readFile(weights),{executionProviders:["wasm"]});
const result=await model.run({[model.inputNames[0]]:new ort.Tensor("float32",values,[1,3,side,side])});
const depth=result[model.outputNames[0]].data;
const min=depth.reduce((a,b)=>Math.min(a,b)), max=depth.reduce((a,b)=>Math.max(a,b));
const map=Buffer.alloc(area/4);
for(let y=0;y<side;y+=2) for(let x=0;x<side;x+=2){
  const i=y*side+x;
  const z=(depth[i]+depth[i+1]+depth[i+side]+depth[i+side+1])/4;
  map[i/4+x/4]=Math.round(255*(z-min)/(max-min));
}
await writeFile(new URL("seated.depth",import.meta.url),map);
