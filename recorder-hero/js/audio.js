// Recorder Hero: Microphone, pitch detection and the little synth.
'use strict';
/* ---------- audio: microphone + pitch ---------- */
let AC,analyser,buf,micOK=false,listening=true,sim=null,nsdf=new Float32Array(256);
async function ensureAudio(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state!=='running')await AC.resume()}catch(e){}}
async function ensureMic(){
 await ensureAudio(); if(micOK||!AC) return micOK;
 try{const st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});
  analyser=AC.createAnalyser();analyser.fftSize=2048;AC.createMediaStreamSource(st).connect(analyser);buf=new Float32Array(2048);micOK=true}
 catch(e){micOK=false;toast(t('noMic'))}
 try{navigator.wakeLock&&navigator.wakeLock.request('screen').catch(()=>{})}catch(e){}
 return micOK}
function detect(x,sr){               // normalized autocorrelation over the last 1024 samples; recorder range only
 const Nw=1024,o=x.length-Nw;let e=0;for(let i=0;i<Nw;i++)e+=x[o+i]*x[o+i];const rms=Math.sqrt(e/Nw);if(rms<.006)return null;
 const lo=Math.floor(sr/2100),hi=Math.min(255,Math.ceil(sr/400));let mx=0;
 for(let k=lo;k<=hi;k++){let a=0,q=0;for(let i=0,n=Nw-k;i<n;i++){const u=x[o+i],v=x[o+i+k];a+=u*v;q+=u*u+v*v}nsdf[k]=q?2*a/q:0;if(nsdf[k]>mx)mx=nsdf[k]}
 if(mx<.85)return null;let p=-1;
 for(let k=lo+1;k<hi;k++)if(nsdf[k]>nsdf[k-1]&&nsdf[k]>=nsdf[k+1]&&nsdf[k]>=.92*mx){p=k;break}
 if(p<0)return null;const a=nsdf[p-1],b=nsdf[p],c=nsdf[p+1],sh=(a-c)/(2*(a-2*b+c)||1),f=sr/(p+sh),mf=69+12*Math.log2(f/440),m=Math.round(mf);
 return {m,c:(mf-m)*100,rms}}
function readPitch(now){
 if(sim){if(now<sim.until)return {m:sim.m,c:0,rms:.2};sim=null}
 if(!micOK||!listening)return null;analyser.getFloatTimeDomainData(buf);return detect(buf,AC.sampleRate)}
function tone(m,dur,at){if(!AC)return;at=at||AC.currentTime;dur=Math.max(.14,dur);const o=AC.createOscillator(),g=AC.createGain();
 o.type='triangle';o.frequency.value=440*Math.pow(2,(m-69)/12);g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(.22,at+.03);
 g.gain.setValueAtTime(.22,at+dur-.06);g.gain.linearRampToValueAtTime(0,at+dur);o.connect(g).connect(AC.destination);o.start(at);o.stop(at+dur+.03)}
function fanfare(){if(!AC)return;[79,83,86,91].forEach((m,i)=>tone(m,i===3?.5:.14,AC.currentTime+.05+i*.13))}
let cand=null,candT=0,lastSound=0;
function track(r,now){if(r){lastSound=now;if(r.m!==cand){cand=r.m;candT=now}}else if(now-lastSound>70)cand=null}
