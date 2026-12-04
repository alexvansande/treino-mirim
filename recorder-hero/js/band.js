// Recorder Hero: the rest of the band, from the song's own recording.
// Plays only in rhythm mode, and only for a song that carries one. Everything is counted in
// sixteenths of a beat, so the band follows the song's tempo and the slow/fast switch by itself.
'use strict';
const BAND={t:null,bus:null,noise:null};
function bandBus(){if(!BAND.bus){BAND.bus=AC.createGain();BAND.bus.gain.value=.45;BAND.bus.connect(AC.destination)}return BAND.bus}
function bandNoise(){if(!BAND.noise){const n=AC.sampleRate*.5,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);
 for(let i=0;i<n;i++)d[i]=Math.random()*2-1;BAND.noise=b}return BAND.noise}
const bhz=m=>440*Math.pow(2,(m-69)/12);
function pluck(m,at,dur,amp,type){const o=AC.createOscillator(),g=AC.createGain(),f=AC.createBiquadFilter();
 o.type=type;o.frequency.value=bhz(m);f.type='lowpass';f.frequency.setValueAtTime(2600,at);f.frequency.exponentialRampToValueAtTime(700,at+dur);
 g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(amp,at+.012);g.gain.exponentialRampToValueAtTime(.0001,at+dur);
 o.connect(f).connect(g).connect(bandBus());o.start(at);o.stop(at+dur+.03)}
function thump(m,at,dur){const o=AC.createOscillator(),g=AC.createGain();
 o.type='sine';o.frequency.value=bhz(m);
 g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(.3,at+.02);g.gain.exponentialRampToValueAtTime(.0001,at+dur);
 o.connect(g).connect(bandBus());o.start(at);o.stop(at+dur+.03)}
// 0 bumbo, 1 caixa, 2 chimbau, 3 chocalho
function drum(k,at){
 if(k===0)return thump(29,at,.16);
 const s=AC.createBufferSource(),g=AC.createGain(),f=AC.createBiquadFilter();
 s.buffer=bandNoise();f.type=k===1?'bandpass':'highpass';f.frequency.value=k===1?1900:k===2?7000:9500;
 const amp=k===1?.17:k===2?.07:.035,dur=k===1?.13:k===2?.05:.03;
 g.gain.setValueAtTime(amp,at);g.gain.exponentialRampToValueAtTime(.0001,at+dur);
 s.connect(f).connect(g).connect(bandBus());s.start(at);s.stop(at+dur+.02)}
// Look ahead a little and schedule; the song may be stopped at any moment.
function bandStart(id){
 const B=(typeof BANDS!=='undefined')&&BANDS[id];if(!AC||!B)return;
 bandStop();
 const base=AC.currentTime+(G.t0-performance.now()/1000),s16=G.beat/4,at=e=>base+e[0]*s16;
 const i={bs:0,gt:0,dr:0};
 const tick=()=>{
  if(!G.running)return bandStop();
  const until=AC.currentTime+1.4;let left=0;
  for(const k of ['bs','gt','dr']){const a=B[k];
   while(i[k]<a.length){const e=a[i[k]],w=at(e);if(w>until)break;i[k]++;
    if(w<AC.currentTime)continue;
    if(k==='bs')thump(e[1],w,s16*5);
    else if(k==='gt')for(let j=1;j<e.length;j++)pluck(e[j],w,s16*6,.075,'sawtooth');
    else drum(e[1],w)}
   left+=a.length-i[k]}
  if(!left)bandStop()};
 tick();BAND.t=setInterval(tick,320)}
function bandStop(){if(BAND.t){clearInterval(BAND.t);BAND.t=null}}
