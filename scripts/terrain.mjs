// An invented relief for the exhibition. These curves never encode EirGrid data.
import { writeFile } from "node:fs/promises";
const {sin,cos,exp,round}=Math;
for (const layer of [0,1]) {
  const paths=[], lighting=[];
  for(let row=0; row<=31; row++){
    const z=row/31;
    const points=[];
    for(let i=0;i<=160;i++){
      const x=i/160;
      const s=x+z*.08*sin(4*x+layer);
      const ridge=(c,w)=>exp(-(((s-c)/w)**2));
      const peaks=layer
        ? 141*ridge(.04,.19)+102*ridge(.815,.15)+76*ridge(.61,.14)
        : 195*ridge(.23,.135)+106*ridge(.44,.16)+224*ridge(.9,.22);
      const fold=10*sin(58*s+7*z)+4*cos(122*s-5*z)+18*sin(28*s-6*z)+3*cos(183*s+9*z);
      const y=287+layer*108+z*168-(peaks+fold)*(1-z*.78)+24*sin(9*x+4*z+layer*6);
      points.push(round(y));
    }
    const line=points.slice(1).map((y,i)=>y-points[i]).map(d=>"10 "+d).join(" ");
    // Raking light across each paper edge, with a deeper shadow on the near ridge.
    const stops=[];
    for (let i=0;i<points.length;i+=3) {
      const slope=(points[Math.min(160,i+3)]-points[Math.max(0,i-3)])/60;
      const light=round(84-16*layer-16*z-22*Math.tanh(2*slope));
      stops.push(`<stop offset="${i/160}" stop-color="hsl(${149+layer*11},18%,${light}%)"/>`);
    }
    lighting.push(`<linearGradient id="l${row}">${stops.join("")}</linearGradient>`);
    paths.push(`<path fill="url(#l${row})" d="M0 ${points[0]}l${line}V600H0Z"/>`);
  }
  await writeFile(new URL(`../assets/img/savetheplanet/range-${layer}.svg`,import.meta.url),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 600" preserveAspectRatio="none">
<defs>${lighting.join("")}</defs>
<g stroke="#f6fff1" stroke-opacity=".72" stroke-width="1.55">${paths.join("\n")}</g></svg>\n`);
}
