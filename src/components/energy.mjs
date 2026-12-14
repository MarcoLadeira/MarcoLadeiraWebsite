import { html } from "../lib/html.mjs";

// A cutaway of a possible charging site. Nothing in this illustration encodes
// measurements. The two traces under it are where the historical data begins.
export function windFarm() {
  const towers=[[450,262,.55,32],[584,291,.47,80],[257,164,1.12,-29]];
  return html`<svg class="farm" viewBox="0 0 1600 600" aria-hidden="true">
    <defs>
      <linearGradient id="porcelain">
        <stop stop-color="#98aba2"/><stop offset=".18" stop-color="#fafcf3"/>
        <stop offset=".42" stop-color="#fff"/><stop offset=".86" stop-color="#a1b7ae"/><stop offset="1" stop-color="#6b8879"/>
      </linearGradient>
      <linearGradient id="enamel" x2=".28" y2="1">
        <stop stop-color="#fff"/><stop offset=".44" stop-color="#f9fcf6"/><stop offset=".55" stop-color="#b3c9c1"/>
        <stop offset=".78" stop-color="#e6efe7"/><stop offset="1" stop-color="#748d7e"/>
      </linearGradient>
      <path id="vane" d="M-3 0L-6 -36Q-7 -50 2 -141Q5 -149 5 -103L4 0Z" fill="url(#porcelain)" stroke="#819b91" stroke-width=".6"/>
      <g id="mast" stroke="#54796b" fill="none" stroke-width="2.3" stroke-linejoin="round">
        <path d="M-22 0L-7 -64H7L22 0L-11 -46H11L-22 0M-16 -23H16L-7 -64V-90L-26 -73H28L7 -90V-64M-32 -54H32L0 -66Z"/>
        <path d="M-25 -73v11m50 -11v11m-54 8v12m58 -12v12"/>
      </g>
    </defs>
    ${towers.map(([x,y,s,a])=>html`<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-11 249L-5 0H5L11 249Q0 255 -11 249" fill="url(#porcelain)"/>
      <path d="M-7 121H7M-9 187H9" stroke="#8ba497" opacity=".58"/>
      <rect x="-7" y="-10" width="31" height="19" rx="4" fill="url(#enamel)"/>
      <g transform="rotate(${a}) scale(.89 1)">
        <g class="rotor">${[0,120,240].map(angle=>html`<use href="#vane" transform="rotate(${angle})"/>`)}</g>
      </g>
      <circle r="10" fill="url(#enamel)"/>
    </g>`)}
    <g class="grid-line">
      <path d="M562 379Q700 447 863 352Q951 409 1039 329Q1126 386 1208 365M562 361Q700 429 863 332Q951 389 1039 309Q1126 366 1208 345" stroke="#668577" stroke-width="1.6" fill="none"/>
      <use href="#mast" transform="translate(888 394)"/><use href="#mast" transform="translate(1064 371)"/>
    </g>
    <path d="M254 428C407 374 540 513 714 439S1020 390 1208 411" fill="none" stroke="#16563a" stroke-width="8" opacity=".25"/>
    <path class="transmit" pathLength="1" d="M254 428C407 374 540 513 714 439S1020 390 1208 411" fill="none" stroke="#f8ffae" stroke-width="5" stroke-linecap="round"/>
    <g class="station" transform="translate(1200 428)">
      <ellipse cx="70" cy="12" rx="190" ry="15" fill="#163a3055"/>
      <path d="M-16 6V-67Q-16 -73 -11 -73H11Q16 -73 16 -67V6Z" fill="url(#porcelain)"/>
      <rect x="-9" y="-62" width="19" height="23" rx="4" fill="#26483d"/>
      <path d="M2 -58L-6 -50H0L-2 -43L6 -52H0Z" fill="#d6ff91"/>
      <path d="M12 -49C37 -54 7 28 56 -26" stroke="#1b4033" stroke-width="4" fill="none"/>
      <g transform="translate(44)">
        <path d="M0 -3V-26L10 -43L56 -49Q79 -78 148 -63L193 -43L206 -37L210 -7L182 0Z" fill="url(#enamel)" stroke="#758f80"/>
        <path d="M61 -47Q95 -75 148 -58L177 -42L111 -42V-63L106 -42Z" fill="#234439"/>
        <path d="M0 -25L23 -32L4 -35M77 -33H87M124 -33H134" stroke="#fbfff6" stroke-width="3"/>
        ${[42,166].map(x=>html`<circle cx="${x}" r="19" fill="#203c35"/><circle cx="${x}" r="12" fill="url(#porcelain)"/><circle cx="${x}" r="5" fill="#496056"/>`)}
      </g>
    </g>
  </svg>`;
}
// The foreground rotor has its own bearing. Keep its silhouette separate
// from the network and the two traces that flatten into the forecast.
export function turbine() {
  return html`<svg class="turbine" viewBox="-320 -320 640 860" aria-hidden="true">
    <defs>
      <linearGradient id="column">
        <stop stop-color="#42605e"/><stop offset=".17" stop-color="#7e9990"/>
        <stop offset=".52" stop-color="#b6c8b9"/><stop offset=".85" stop-color="#fff5da"/><stop offset="1" stop-color="#fff"/>
      </linearGradient>
      <linearGradient id="aerofoil" x2="1" y2=".08">
        <stop stop-color="#57766e"/><stop offset=".27" stop-color="#9bb3a8"/>
        <stop offset=".56" stop-color="#e4ebdf"/><stop offset=".94" stop-color="#fffff8"/><stop offset="1" stop-color="#b6ccc5"/>
      </linearGradient>
      <radialGradient id="hub" cx=".78" cy=".29" r=".7">
        <stop stop-color="#fffef0"/><stop offset=".45" stop-color="#e3e7dd"/>
        <stop offset=".78" stop-color="#a1b6ae"/><stop offset="1" stop-color="#658682"/>
      </radialGradient>
      <g id="blade">
        <path d="M-7 0V-33Q-9 -44 -15 -63C-18 -79 -3 -276 5 -313Q9 -319 9 -313L7 -32V0Z" fill="url(#aerofoil)"/>
        <path d="M-6 -27Q4 -42 4 -78L8 -310L7 -21Z" fill="#ffffec" opacity=".8"/>
        <path d="M1 -282L9 -279M-1 -265L9 -263" stroke="#ea7536" stroke-width="8"/>
        <path d="M-7 -26H7M-7 -23H7" stroke="#657775"/>
      </g>
    </defs>
    <path d="M17 8L-11 506H68L41 6Z" fill="url(#column)"/>
    <path d="M17 8L41 6L43 62L14 76Z" fill="#294942" opacity=".2"/>
    <path d="M10 128L48 125M4 248L54 245" fill="none" stroke="#728980" opacity=".64"/>
    <path d="M3 -16L40 -23L70 -19L71 9L46 16L1 14Z" fill="url(#enamel)"/>
    <path d="M3 -16L40 -23L70 -19L27 -11Z" fill="#fffdf2"/>
    <path d="M49 -7V3M53 -8V2M57 -9V1M61 -10V0M65 -11V-1" stroke="#34554f"/>
    <path d="M34 -23V-32H48V-22M59 -20V-38M56 -34H62" stroke="#476362" fill="none"/>
    <g transform="skewY(-7) scale(.91 1)">
      <g class="turbine__rotor">${[0,120,240].map(angle=>html`<use href="#blade" transform="rotate(${angle})"/>`)}</g>
    </g>
    <circle r="23" fill="url(#hub)"/>
    <ellipse cx="-5" rx="16" ry="20" stroke="#6b857c" opacity=".52" fill="none"/>
    <ellipse cx="-10" rx="9" ry="14" fill="url(#hub)"/>
  </svg>`;
}
