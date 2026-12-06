// Recorder Hero: Main loop, button handling and start-up.
'use strict';
/* ---------- main loop ---------- */
function loop(ms){requestAnimationFrame(loop);const now=ms/1000;
 if(cur==='game'||cur==='free'){const raw=readPitch(ms),r=raw&&!raw.weak?raw:null;   // raw includes faint guesses, r only confident notes
  // Be kind to out-of-tune playing: anything within 3/4 of a semitone of the wanted note counts as that note.
  if(r&&cur==='game'){const n=G.seq[G.idx];if(n){const d=r.m+r.c/100-n.m;if(Math.abs(d)<=TOL){r.m=n.m;r.c=d*100}}}
  track(r,ms);const st=cand,dur=cand!==null?(ms-candT)/1000:0;
  if(cur==='game')gameTick(now,r,st,dur,raw);else freeTick(now,r,st,dur,raw);
  const w=Math.min(100,Math.sqrt(micLevel)*420)+'%';$$('#'+cur+' .mic i').forEach(e=>e.style.width=w);
  const asleep=micOK&&AC.state!=='running';if(asleep!==loop.asleep){loop.asleep=asleep;$$('.mic').forEach(e=>e.classList.toggle('asleep',asleep));if(asleep)toast(t('tapWake'))}}
 drawFx()}

/* ---------- buttons ---------- */
document.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.go){G.running=false;bandStop();listening=true;show(b.dataset.go)}
 else if(b.dataset.mode){await ensureMic();const m=b.dataset.mode;
  if(m==='free'){show('free');buildTaps($('#fTaps'),NAT);$('#fMsg').textContent=t('freeIdle');say('#fSay',t('freeSay'))}
  else{listKind=m;show('list')}}
 else if(b.classList.contains('lv')){if(b.classList.contains('lock'))return;await ensureMic();openLevel(LV[listKind][+b.dataset.i])}
 else if(b.id==='rhythmSw'){S.rhythm=!S.rhythm;save();refresh()}
 else if(b.id==='rhyBtn'){toggleRhy()}
 else if(b.dataset.fast){S.fast=b.dataset.fast==='1';save();refresh()}
 else if(b.id==='demoBtn'){await ensureAudio();toggleDemo()}
 else if(b.id==='gameBack'||b.id==='resHome'){G.running=false;bandStop();listening=true;$('#gBird').classList.remove('dance');show(b.id==='resHome'?'home':'list')}
 else if(b.id==='againBtn'){$('#gBird').classList.remove('dance');openLevel(G.L)}
 else if(b.id==='nextBtn'){$('#gBird').classList.remove('dance');const l=LV[listKind];openLevel(l[l.indexOf(G.L)+1])}
 else if(b.classList.contains('pz')){if(b.classList.contains('lock')||b.dataset.pet)return;S.wear=S.wear===b.dataset.id?'':b.dataset.id;save();refresh()}
 else if(b.id==='setBtn'){$('#settings').classList.add('on');diag()}
 else if(b.id==='micTest'){await ensureMic();testPeak=0;clearInterval(testIv);let n=0;testIv=setInterval(()=>{testPeak=Math.max(testPeak,rawPeak());diag();if(++n>40)clearInterval(testIv)},100)}
 else if(b.id==='setClose'){$('#settings').classList.remove('on');$('#resetBtn').dataset.arm=''}
 else if(b.dataset.lang){S.lang=b.dataset.lang;save();refresh()}
 else if(b.dataset.g){S.german=b.dataset.g==='1';save();refresh()}
 else if(b.id==='nameSw'){S.names=!S.names;save();refresh()}
 else if(b.id==='tapSw'){S.taps=!S.taps;save();refresh()}
 else if(b.id==='resetBtn'){if(b.dataset.arm){try{localStorage.removeItem(LS)}catch(e){}location.reload()}else{b.dataset.arm=1;b.textContent=t('reset2')}}
});
addEventListener('resize',()=>{fx.width=innerWidth*dpr;fx.height=innerHeight*dpr;if(cur==='game')sizeHW()});
document.addEventListener('visibilitychange',()=>{if(AC&&!document.hidden)AC.resume().catch(()=>{})});

let testPeak=0,testIv;
function diag(){const k=micStream&&micStream.getAudioTracks()[0];const v=(navigator.userAgent.match(/OS (\d+[_\d]*)/)||[])[1]||'';
 $('#diag').textContent=`mic ${micOK?'ok':'off'}${micErr?' ('+micErr+')':''} · audio ${AC?AC.state+' '+AC.sampleRate:'-'} · ${micMode} · track ${k?k.readyState+(k.muted?' MUTED':'')+' '+k.label:'-'} · peak ${testPeak.toFixed(5)} · OS ${v.replace(/_/g,'.')}`}
/* ---------- start ---------- */
fx.width=innerWidth*dpr;fx.height=innerHeight*dpr;
$('#homeSay').dataset.i=Math.floor(rnd()*3);
refresh();requestAnimationFrame(loop);
// Easter egg: five quick taps on Piu at home open the 3D power line (poc3d/).
{let n=0,last=0;$('#homeBird').addEventListener('click',()=>{const now=performance.now();n=now-last<600?n+1:1;last=now;hop($('#homeBird'));if(n>=5)location.href='poc3d/'})}
