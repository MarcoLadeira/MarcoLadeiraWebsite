// An invented relief for the exhibition. These curves never encode EirGrid data.
import { writeFile } from "node:fs/promises";
const {sin,cos,exp,round}=Math;
for (const layer of [0,1]) {
  const paths=[];
  for(let row=0; row<=52; row++){
    const z=row/52;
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
    paths.push(`<path opacity="1" stroke-opacity="${(.96-.72*z).toFixed(2)}" d="M0 ${points[0]}l${line}V600H0Z"/>`);
  }
  await writeFile(new URL(`../assets/img/savetheplanet/range-${layer}.svg`,import.meta.url),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 600" preserveAspectRatio="none">
<defs><linearGradient id="l"><stop stop-color="#128778"/><stop offset=".23" stop-color="#c1ffbd"/><stop offset=".55" stop-color="#249583"/><stop offset=".86" stop-color="#a1ffd2"/><stop offset="1" stop-color="#288f93"/></linearGradient></defs>
<g fill="${layer ? "#052720":"#083931"}" stroke="url(#l)" stroke-width="1.15">${paths.join("\n")}</g></svg>\n`);
}
