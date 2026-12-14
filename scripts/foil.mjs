// Trace a polished strip with two changes of curvature. Bake the two planes
// independently so the live particle field can occupy the space between them.
import {chromium} from "playwright";
import {writeFile} from "node:fs/promises";
function fold(front) {
  const stops=[[0,[11,25,76]],[.05,[74,114,198]],[.17,[221,236,255]],[.23,[250,254,255]],[.31,[111,159,237]],[.43,[43,85,195]],[.54,[9,38,151]],[.63,[30,55,147]],[.72,[59,128,231]],[.83,[232,248,255]],[.9,[237,246,252]],[.96,[60,100,203]],[1,[20,52,174]]];
  let html='<svg width="2880" height="1680" viewBox="0 0 1440 840" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><defs>';
  for(let i=0;i<100;i++){
  const id=(front?'f':'b')+i;
  const k=i/99;
  const a=stops.findIndex(([v])=>v>=k)||1;
  const [start,col]=stops[a-1], [end,to]=stops[a];
  const rgb=col.map((v,j)=>Math.round(v+(to[j]-v)*(k-start)/(end-start)));
  const base='rgb('+rgb.join(',')+')';
  html+='<linearGradient id="'+id+'" x2="1" y2=".24"><stop stop-color="#f8fcff"/><stop offset=".18" stop-color="'+base+'"/><stop offset=".42" stop-color="'+base+'"/><stop offset=".68" stop-color="#fafdff" stop-opacity=".85"/><stop offset=".86" stop-color="'+base+'"/><stop offset="1" stop-color="#123390"/></linearGradient>';
}
  html+='</defs>';
  function line(k) {
  return front ? `M${430+k*240} 920 C${820-70*k} ${410+90*k},${923+220*k} ${840-105*k},${1367-14*k} ${490-172*k} S${1680+30*k} ${-104+260*k},1700 0` : `M${696-235*k} -145 C${995-215*k} ${85+200*k},${502+230*k} ${465-64*k},${855+120*k} ${600-40*k} S${1520+30*k} ${101-215*k},1610 ${100+321*k}`;
  }
  for(let i=0;i<100;i++){
  const k=i/99;
  html+='<path d="'+line(k)+'" fill="none" stroke="url(#'+(front?'f':'b')+i+')" stroke-width="3.6" opacity=".8"/>';
  }
  for(let i=0;i<=28;i++)html+='<path d="'+line(i/28)+'" fill="none" stroke="white" opacity=".5" stroke-width=".66"/>';
  return html+'</svg>';
  }
const browser=await chromium.launch();
try {
  const page=await browser.newPage();
  for (const [name,front] of [["far",false],["near",true]]) {
    const data=await page.evaluate(async svg=>{
      const plate=new Image();
      plate.src=URL.createObjectURL(new Blob([svg],{type:"image/svg+xml"}));
      await plate.decode();
      const c=document.createElement("canvas");
      c.width=plate.width;
      c.height=plate.height;
      c.getContext("2d").drawImage(plate,0,0);
      return c.toDataURL("image/webp",.96).split(",")[1];
    },fold(front));
    await writeFile("assets/img/marco/foil-"+name+".webp",Buffer.from(data,"base64"));
  }
} finally {
  await browser.close();
}
