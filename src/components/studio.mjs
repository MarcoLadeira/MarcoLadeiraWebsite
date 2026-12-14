import { html } from "../lib/html.mjs";

// A miniature box office. Both the event and tool examples use the same local seats.
export function studio(){
  return html`<section class="studio" aria-label="Engineering examples" hidden>
    <div class="wrap studio__grid">
      <div class="studio__copy">
        <p class="studio__note">Independent demos · Fictional cinema, no Fenergo systems or data</p>
        <div class="modes" role="group" aria-label="Engineering examples">
          <button type="button" aria-pressed="true">Events</button>
          <button type="button" aria-pressed="false">AI tools</button>
          <button type="button" aria-pressed="false">Delivery</button>
        </div>
        <div class="lesson">
          <h3>From a click <br>to a seat.</h3>
          <p>Book a seat. Each change adds an event. Replay the history to see how the read model gets its count.</p>
          <div class="commands">
            <button type="button" data-book>Book a seat</button>
            <button type="button" data-return>Return a seat</button>
          </div>
          <label class="rewind">Replay events <output></output>
            <input type="range" min="0" max="0" value="0" aria-label="Replay events">
          </label>
        </div>
        <div class="lesson" hidden>
          <h3>A tool needs <br>permission.</h3>
          <p>Simulated assistant. A local rule selects a tool and checks permission before it can change a booking.</p>
          <div class="commands">
            <button type="button" data-count>Check seats</button>
            <button type="button" data-ask>Request a seat</button>
          </div>
          <div class="commands" data-approval hidden>
            <button type="button" data-allow>Approve booking</button>
            <button type="button" data-deny>Decline</button>
          </div>
        </div>
        <div class="lesson" hidden>
          <h3>Shipping a <br>booking flow.</h3>
          <p>Two people want the last seat. Follow one design decision from the API to a production check.</p>
          <div class="commands"><button type="button" data-next>Next step →</button></div>
        </div>
        <div class="studio__log" role="status" aria-atomic="true"></div>
      </div>
      <div class="cutaway" aria-hidden="true">
        <div class="cutaway__count"><span>Seats available</span><strong>12</strong></div>
        <svg viewBox="0 0 640 580" fill="none">
          <defs>
            <linearGradient id="wafer" x1="0" y1="0" x2="1" y2=".6">
              <stop stop-color="#f8fcff"/><stop offset=".54" stop-color="#afc7f7"/><stop offset="1" stop-color="#f7fcff"/>
            </linearGradient>
            <linearGradient id="edge">
              <stop stop-color="#12389c"/><stop offset=".49" stop-color="#759afd"/><stop offset=".5" stop-color="#112867"/><stop offset="1" stop-color="#577ee6"/>
            </linearGradient>
            <g id="wafer-plate">
              <path d="M56 0 320 109 584 0V12L320 125 56 12Z" fill="url(#edge)"/>
              <path d="M56 0 320 -112 584 0 320 112Z" fill="url(#wafer)" stroke="white" stroke-width="2"/>
              ${Array.from({length:11},(_,i)=>html`<path d="M${78+i*22} ${-9-i*9.34}l264 112M${562-i*22} ${-9-i*9.34}l-264 112" stroke="#31519c" opacity=".23"/>`)}
            </g>
            <g id="seat">
              <path d="M-26 0 0 -11 26 0 0 11Z" fill="currentColor" stroke="white"/>
              <path d="M-26 0 0 11 26 0V7L0 18 -26 7Z" fill="url(#edge)"/>
            </g>
          </defs>
          <g class="layer" transform="translate(0 408)">
            <use href="#wafer-plate"/>
            ${Array.from({length:12},(_,i)=>html`<use class="seat" href="#seat" x="${320+(i%4-1.5)*56+(Math.floor(i/4)-1)*56}" y="${(Math.floor(i/4)-1)*24-(i%4-1.5)*24}"/>`)}
          </g>
          <g class="layer" transform="translate(0 271)">
            <use href="#wafer-plate"/>
            ${Array.from({length:12},(_,i)=>html`<path class="pulse" d="M${161+i*13} ${12-i*5.5} l68 29 60 -25 52 22 60 -25" stroke="#244ecf" stroke-width="2"/>`)}
          </g>
          <g class="layer" transform="translate(0 134)">
            <use href="#wafer-plate"/>
            <g transform="translate(320 0) scale(1 .425)">
              ${Array.from({length:7},(_,i)=>html`<circle r="${52+i*12}" stroke="#345ee5" opacity="${1-i*.11}"/>`)}
              <circle r="42" fill="#2044d7"/><circle r="30" fill="#7ea2ff"/>
            </g>
          </g>
          <path d="M320 135V411" stroke="#173ed0" stroke-dasharray="4 5"/>
          <circle class="packet" cx="320" cy="134" r="10" fill="#113dd4" stroke="white" stroke-width="3"/>
        </svg>
        <ol><li>Command</li><li>Event stream</li><li>Read model</li></ol>
      </div>
    </div>
  </section>`;
}
