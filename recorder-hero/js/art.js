// Recorder Hero: SVG drawings: Piu the bird, the pet, the recorder.
'use strict';
/* ---------- drawings ---------- */
const birdSVG=()=>`<svg viewBox="0 0 200 200"><path d="M80 172v14m-8 0h14M120 172v14m-8 0h14" stroke="#f08a24" stroke-width="5" stroke-linecap="round" fill="none"/>
<ellipse class="wl" cx="40" cy="120" rx="17" ry="30" fill="#ffb21e"/><ellipse class="wr" cx="160" cy="120" rx="17" ry="30" fill="#ffb21e"/>
<path d="M92 60q-6-22 6-30q0 14 6 22q4-16 16-18q-6 14-4 28z" fill="#ffb21e"/>
<ellipse cx="100" cy="116" rx="62" ry="60" fill="#ffd23f"/><ellipse cx="100" cy="138" rx="38" ry="31" fill="#fff4bf"/>
<g class="eyes"><circle cx="77" cy="96" r="11" fill="#2a2356"/><circle cx="123" cy="96" r="11" fill="#2a2356"/><circle cx="81" cy="92" r="4" fill="#fff"/><circle cx="127" cy="92" r="4" fill="#fff"/></g>
<circle cx="58" cy="114" r="9" fill="#ff8fb1" opacity=".7"/><circle cx="142" cy="114" r="9" fill="#ff8fb1" opacity=".7"/><path d="M88 108h24l-12 14z" fill="#f08a24"/>
<g class="acc acc-bow"><path d="M140 52l-26-14v28zM140 52l26-14v28z" fill="#ff6b9a"/><circle cx="140" cy="52" r="8" fill="#e84a80"/></g>
<g class="acc acc-flower"><g fill="#ff8fb1"><circle cx="60" cy="44" r="9"/><circle cx="72" cy="54" r="9"/><circle cx="67" cy="68" r="9"/><circle cx="52" cy="68" r="9"/><circle cx="47" cy="54" r="9"/></g><circle cx="60" cy="58" r="8" fill="#fff"/></g>
<g class="acc acc-hat"><path d="M100 4l25 58H75z" fill="#7a5cff"/><path d="M90 28l19-5M83 45l32-8" stroke="#ffd23f" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="7" r="8" fill="#ff6b9a"/></g>
<g class="acc acc-shades"><rect x="58" y="84" width="36" height="25" rx="10" fill="#2a2356"/><rect x="106" y="84" width="36" height="25" rx="10" fill="#2a2356"/><path d="M92 93h16" stroke="#2a2356" stroke-width="5"/><path d="M65 91l8-3M113 91l8-3" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/></g>
<g class="acc acc-phones"><path d="M40 104q0-64 60-64t60 64" fill="none" stroke="#3ecfb2" stroke-width="9"/><rect x="27" y="92" width="23" height="38" rx="10" fill="#22a58d"/><rect x="150" y="92" width="23" height="38" rx="10" fill="#22a58d"/></g>
<g class="acc acc-crown"><path d="M70 62l-6-36 20 17 16-25 16 25 20-17-6 36z" fill="#ffc21a" stroke="#e09b00" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="50" r="5" fill="#ff6b9a"/></g></svg>`;
const crack='M26 66l10 8 8-10 10 10 9-9 9 9 10-8 12 6';
const blob=(wings)=>`${wings?'<path d="M30 60q-22-8-18 14 12 4 20-4zM90 60q22-8 18 14-12 4-20-4z" fill="#b9a6ff"/><path d="M60 26V12" stroke="#2a2356" stroke-width="3"/><use href="#star" x="50" y="0" width="20" height="20" class="star"/>':''}
<path d="M40 38l-5-18 17 9zM80 38l5-18-17 9z" fill="#5fcfae"/><circle cx="60" cy="56" r="29" fill="#8be0c5"/><circle cx="50" cy="52" r="5" fill="#2a2356"/><circle cx="70" cy="52" r="5" fill="#2a2356"/><circle cx="52" cy="50" r="1.8" fill="#fff"/><circle cx="72" cy="50" r="1.8" fill="#fff"/><path d="M54 63q6 6 12 0" fill="none" stroke="#2a2356" stroke-width="3" stroke-linecap="round"/><circle cx="42" cy="61" r="4" fill="#ff8fb1" opacity=".7"/><circle cx="78" cy="61" r="4" fill="#ff8fb1" opacity=".7"/>`;
const egg=`<ellipse cx="60" cy="68" rx="33" ry="42" fill="#fff" stroke="#d9cfff" stroke-width="3"/><circle cx="47" cy="50" r="7" fill="#b9a6ff"/><circle cx="74" cy="80" r="9" fill="#ffb3cb"/><circle cx="48" cy="92" r="5" fill="#8be0c5"/>`;
const petSVG=s=>`<svg viewBox="0 0 120 120">${
 s===0?egg:s===1?egg+`<path d="${crack}" stroke="#2a2356" stroke-width="3" fill="none" stroke-linejoin="round"/>`:
 s===2?blob(0)+`<path d="${crack}q-2 40-34 40T26 66z" fill="#fff" stroke="#d9cfff" stroke-width="3" stroke-linejoin="round"/>`:
 `<g transform="translate(0 24)">${blob(1)}</g>`}</svg>`;
function recorderSVG(){
 const hy=[150,196,242,304,350,396,478];let h='';
 hy.forEach((y,i)=>{h+= i<5?`<circle class="h" data-i="${i+1}" cx="80" cy="${y}" r="13"/>`
   :`<g class="h" data-i="${i+1}"><circle cx="${i===5?72:76}" cy="${y}" r="8"/><circle cx="${i===5?90:94}" cy="${y}" r="8"/></g>`});
 return `<svg viewBox="0 0 150 548" preserveAspectRatio="xMidYMid meet" style="width:100%;height:100%">
 <defs><linearGradient id="rg" x1="0" x2="1"><stop offset="0" stop-color="#e3dcc8"/><stop offset=".35" stop-color="#fffef8"/><stop offset="1" stop-color="#d6cfba"/></linearGradient></defs>
 <g stroke="#b9b096" stroke-width="2" fill="url(#rg)">
 <path d="M80 6q13 0 15 16l4 70H61l3-66q2-20 16-20z"/><rect x="57" y="90" width="46" height="16" rx="7"/>
 <path d="M61 106h38l3 328H58z"/><rect x="55" y="432" width="50" height="14" rx="7"/><path d="M59 446h42l7 80q0 14-28 14t-28-14z"/></g>
 <rect x="71" y="60" width="18" height="12" rx="3" fill="#2a2356" opacity=".7"/>
 <path d="M36 142h24" stroke="#6a6399" stroke-width="2" stroke-dasharray="4 4"/><circle class="h" data-i="0" cx="24" cy="142" r="13"/>
 <text x="24" y="172" font-size="11" text-anchor="middle" fill="#6a6399" font-weight="800" class="lbThumb"></text>
 <path d="M118 140v112M118 296v190" stroke="#cfc8ee" stroke-width="4" stroke-linecap="round"/>
 <text transform="translate(136 196) rotate(90)" font-size="12" text-anchor="middle" fill="#6a6399" font-weight="800" class="lbL"></text>
 <text transform="translate(136 390) rotate(90)" font-size="12" text-anchor="middle" fill="#6a6399" font-weight="800" class="lbR"></text>${h}</svg>`}
function setFing(host,m){
 const f=m==null?null:fing(m), c=m==null?'':col(m);
 host.querySelectorAll('.h').forEach(e=>{const v=f?f[+e.dataset.i]:0;
  e.setAttribute('fill',v?c:'#4a447026');e.setAttribute('fill-opacity',v===.5?.45:1);
  e.setAttribute('stroke',v?'#2a2356':'#8d86b0');e.setAttribute('stroke-width',v?3:2);e.setAttribute('stroke-dasharray',v===.5?'5 4':'')})}
