// Recorder Hero: Microphone, pitch detection and the little synth.
'use strict';
/* ---------- audio: microphone + pitch ---------- */
let AC,analyser,buf,bbuf,micOK=false,listening=true,sim=null,nsdf=new Float32Array(256),micLevel=0,micPeak=0,micErr='';
async function ensureAudio(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state!=='running')await AC.resume()}catch(e){}}
const RAW={echoCancellation:false,noiseSuppression:false,autoGainControl:false};
let micMode='';
async function openMic(raw){
 const st=await navigator.mediaDevices.getUserMedia({audio:raw?RAW:true});
 if(micSrc)try{micSrc.disconnect()}catch(e){}
 if(micStream)micStream.getTracks().forEach(k=>k.stop());
 micStream=st;micSrc=AC.createMediaStreamSource(st);micSrc.connect(analyser);micMode=raw?'raw':'default'}
function rawPeak(){            // loudest sample right now, straight from the microphone
 if(!analyser)return 0;
 if(analyser.getFloatTimeDomainData)analyser.getFloatTimeDomainData(buf);else{analyser.getByteTimeDomainData(bbuf);for(let i=0;i<2048;i++)buf[i]=(bbuf[i]-128)/128}
 let p=0;for(let i=0;i<2048;i++){const v=Math.abs(buf[i]);if(v>p)p=v}return p}
async function ensureMic(){
 await ensureAudio(); if(micOK||!AC) return micOK;
 try{
  analyser=AC.createAnalyser();analyser.fftSize=2048;analyser.smoothingTimeConstant=0;buf=new Float32Array(2048);bbuf=new Uint8Array(2048);
  // Safari only pulls audio through nodes that reach the speakers, so route the analyser to a silent gain.
  const mute=AC.createGain();mute.gain.value=0;analyser.connect(mute);mute.connect(AC.destination);
  await openMic(true);micOK=true;
  if(AC.state!=='running')await AC.resume();   // the permission prompt can leave the context interrupted on iPad
  // Some iPads hand back pure silence when voice processing is switched off: if so, reopen with the default settings.
  let seen=0,n=0;const iv=setInterval(async()=>{seen=Math.max(seen,rawPeak());if(++n<8)return;clearInterval(iv);
   if(seen<1e-5&&micMode==='raw'){try{await openMic(false)}catch(e){micErr=String(e&&e.name||e)}}},150)}
 catch(e){micOK=false;micErr=String(e&&e.name||e);toast(t('noMic'))}
 try{navigator.wakeLock&&navigator.wakeLock.request('screen').catch(()=>{})}catch(e){}
 return micOK}
function detect(x,sr){               // normalized autocorrelation over the last 1024 samples; recorder range only
 const Nw=1024,o=x.length-Nw;let e=0,dc=0;for(let i=0;i<Nw;i++)dc+=x[o+i];dc/=Nw;for(let i=0;i<Nw;i++){const v=x[o+i]-=dc;e+=v*v}
 const rms=Math.sqrt(e/Nw);micLevel=rms;if(rms>micPeak)micPeak=rms;if(rms<.0003)return null;   // iPad mics are much quieter than iPhone ones
 const lo=Math.floor(sr/2100),hi=Math.min(255,Math.ceil(sr/480));let mx=0;
 for(let k=lo;k<=hi;k++){let a=0,q=0;for(let i=0,n=Nw-k;i<n;i++){const u=x[o+i],v=x[o+i+k];a+=u*v;q+=u*u+v*v}nsdf[k]=q?2*a/q:0;if(nsdf[k]>mx)mx=nsdf[k]}
 if(mx<.45)return null;   /* .45 to .72 is a faint guess: drawn as feedback, never scored */ let p=-1;
 for(let k=lo+1;k<hi;k++)if(nsdf[k]>nsdf[k-1]&&nsdf[k]>=nsdf[k+1]&&nsdf[k]>=.9*mx){p=k;break}
 if(p<0)return null;const a=nsdf[p-1],b=nsdf[p],c=nsdf[p+1],sh=(a-c)/(2*(a-2*b+c)||1),f=sr/(p+sh),mf=69+12*Math.log2(f/440),m=Math.round(mf);
 if(mf<70.6||m>98)return null;      // below the recorder's lowest note it is a voice, not the flute
 return {m,c:(mf-m)*100,rms,q:mx,weak:mx<.72}}
// 0 = barely there, 1 = clear and strong (tone clarity first, loudness second)
const strength=r=>Math.max(0,Math.min(1,.65*(r.q-.45)/.5+.35*(Math.log10(r.rms)+3.5)/2.5));
function readPitch(now){
 if(sim){if(now<sim.until)return {m:sim.m,c:0,rms:.2,q:1};sim=null}
 if(!micOK||!listening){micLevel=0;return null}
 rawPeak();return detect(buf,AC.sampleRate)}
let micStream,micSrc;
const wake=()=>{if(AC&&AC.state!=='running')AC.resume().catch(()=>{})};
document.addEventListener('pointerdown',wake,true);document.addEventListener('touchend',wake,true);
function tone(m,dur,at){if(!AC)return;at=at||AC.currentTime;dur=Math.max(.14,dur);const o=AC.createOscillator(),g=AC.createGain();
 o.type='triangle';o.frequency.value=440*Math.pow(2,(m-69)/12);g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(.22,at+.03);
 g.gain.setValueAtTime(.22,at+dur-.06);g.gain.linearRampToValueAtTime(0,at+dur);o.connect(g).connect(AC.destination);o.start(at);o.stop(at+dur+.03)}
function fanfare(){if(!AC)return;[79,83,86,91].forEach((m,i)=>tone(m,i===3?.5:.14,AC.currentTime+.05+i*.13))}
let cand=null,candT=0,lastSound=0;
function track(r,now){if(r){lastSound=now;if(r.m!==cand){cand=r.m;candT=now}}else if(now-lastSound>70)cand=null}
