// Recorder Hero: Free play: tuner and note collection.
'use strict';
/* ---------- free play ---------- */
let fS=0,fShown=-1,fC=0,fHold=0,fPuff=0;
function freeTick(now,r,st,ms,raw){
 const ring=$('#fRing');if(raw){const s=strength(raw);fS+=(s-fS)*.3;ring.style.opacity=.2+.8*fS;ring.style.transform=`scale(${1.9-.85*fS})`;ring.style.borderColor=col(raw.m);ring.style.borderWidth=2+5*fS+'px'}else{fS*=.8;ring.style.opacity=0}
 const live=st!==null&&ms>=.09;
 if(live){fC+=((r?r.c:0)-fC)*.25;$('#needle').style.transform=`rotate(${Math.max(-50,Math.min(50,fC))*1.5}deg)`;
  const z=Math.abs(fC)<25?'inTune':fC<0?'flat':'sharp';
  if(st!==fShown||z!==$('#fMsg').dataset.z){fShown=st;fHold=now;$('#fName').textContent=nm(st);$('#fSub').textContent=st>=84?t('high'):'';
   $('#fDisc').style.background=col(st);$('#fDisc').classList.add('live');setFing($('#free .rec'),FING[st]?st:null);
   const e=$('#fMsg');e.dataset.z=z;e.textContent=t(z);e.style.color=z==='inTune'?'#1e9e5a':'#2a2356';$('#fBird').classList.add('sing')}
  if(now-fPuff>.25){fPuff=now;const b=$('#fDisc').getBoundingClientRect();burst(b.left+b.width/2,b.top+b.height/2,col(st),Math.abs(fC)<25?6:2)}
  if(now-fHold>.3&&NAT.includes(st)&&!S.found.includes(st)){S.found.push(st);hop($('#fBird'));renderFound();
   if(S.found.length===NAT.length&&!S.foundDone){S.foundDone=true;S.bank+=3;dayMark();confetti();say('#fSay',t('foundAll'));refresh()}save()}
 }else if(fShown!==-1&&now-lastSound/1000>.25){fShown=-1;$('#fDisc').classList.remove('live');$('#fDisc').style.background='';$('#fName').textContent='♪';$('#fSub').textContent='';
  const e=$('#fMsg');e.dataset.z='';e.textContent=t('freeIdle');e.style.color='';$('#fBird').classList.remove('sing');$('#needle').style.transform=''}}
