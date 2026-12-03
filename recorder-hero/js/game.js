// Recorder Hero: Scales and songs: the note highway on the staff, hits, scoring.
'use strict';
/* ---------- game ---------- */
const hw=$('#hw'),hc=hw.getContext('2d');const G={seq:[],idx:0,running:false},TOL=.75;
function sizeHW(){hw.width=hw.clientWidth*dpr;hw.height=hw.clientHeight*dpr}
const say=(id,s)=>{$(id).textContent=s};
function hop(el){el.firstChild&&el.animate([{transform:'translateY(0) scale(1)'},{transform:'translateY(-18px) scale(1.08,.94)'},{transform:'translateY(0) scale(1)'}],{duration:320,easing:'ease-out'})}
function openLevel(L){
 G.L=L;G.seq=(L.rand?surprise():L.n).map(n=>({m:n[0],d:n[1],st:0}));G.running=false;G.idx=0;G.scroll=0;
 show('game');$('#gTitle').textContent=L.t[S.lang];$('#rTitle').textContent=L.t[S.lang];$('#rHint').textContent=t(S.rhythm?'hintRhythm':'hintOrder');
 $('#result').classList.remove('on');$('#ready').classList.add('on');buildTaps($('#gTaps'),G.seq.map(n=>n.m));setTarget();say('#gSay',t('start'));$('#gCombo').style.visibility='hidden'}
function begin(demo){
 G.demo=demo;G.rhythm=demo||S.rhythm;G.beat=60/(S.fast&&S.rhythm?96:63);let b=0;G.seq.forEach(n=>{n.st=0;n.t=b*G.beat;b+=n.d});
 Object.assign(G,{idx:0,scroll:0,wrong:0,combo:0,hits:0,armed:true,lastHit:null,gap:true,latch:null,running:true,t0:performance.now()/1000+(G.rhythm?4*G.beat:0)});
 listening=!demo;cand=null;$('#ready').classList.remove('on');setTarget();say('#gSay',t('start'))}
function setTarget(){const n=G.seq[G.idx],e=$('#gName');setFing($('#game .rec'),n?n.m:null);
 e.textContent=n?nm(n.m):'';e.style.background=n?col(n.m):'transparent';$('#gProg').textContent=Math.min(G.idx,G.seq.length)+'/'+G.seq.length}
function hwGeom(){const W=hw.clientWidth,H=hw.clientHeight,sh=H/15;return {W,H,sh,hx:Math.max(128,W*.22),y:s=>H*.8-s*sh,sp:Math.max(92,W*.17),R:Math.min(sh*1.45,34)}}
function hit(n,now,r){
 n.st=1;G.hits++;G.combo++;G.idx++;G.lastHit={m:n.m,t:now,peak:r?r.rms:.1,dip:false,min:1};G.armed=false;G.gap=false;G.latch=null;
 const g=hwGeom(),b=hw.getBoundingClientRect();burst(b.left+g.hx,b.top+g.y(stepI(n.m)),col(n.m));hop($('#gBird'));setTarget();
 if(!G.demo){const c=$('#gCombo');c.style.visibility=G.combo>=3?'visible':'hidden';c.textContent=t('combo')(G.combo);if(G.combo%5===0)say('#gSay',pick(t('praise')))}
 if(!G.rhythm&&G.idx>=G.seq.length)setTimeout(finish,450)}
function gameTick(now,r,st,ms,raw){
 if(G.running){
  if(G.rhythm){const tt=now-G.t0;let n=G.seq[G.idx];
   if(n){const late=Math.max(.45*G.beat,n.d*G.beat*.7);
    if(G.demo){if(tt>=n.t){tone(n.m,n.d*G.beat*.92);hit(n,now,null)}}
    else if(tt>n.t+late){n.st=2;G.combo=0;G.idx++;setTarget();$('#gCombo').style.visibility='hidden'}
    else if(tt>=n.t-.3*G.beat&&st===n.m&&ms>=.045)hit(n,now,r)}
   else{const l=G.seq[G.seq.length-1];if(tt>l.t+l.d*G.beat+.5)finish()}
  }else{const n=G.seq[G.idx],lh=G.lastHit;
   if(n){if(st===null&&now-lastSound/1000>.05)G.gap=true;
    // The same note twice needs a new breath: silence, or the sound dropping and coming back. A note that is just fading out must not count again.
    if(lh&&r&&!G.gap&&st===lh.m){if(!lh.dip)lh.peak=Math.max(lh.peak,r.rms);if(r.rms<lh.peak*.35){lh.dip=true;lh.min=Math.min(lh.min,r.rms)}}
    if(!G.armed&&(!lh||G.gap||(st!==null&&st!==lh.m&&ms>=.045)||(lh.dip&&r&&r.rms>Math.max(lh.min*2.5,lh.peak*.45))||(n.m===lh.m&&now-lh.t>2.2)))G.armed=true;
    if(G.armed){const strong=!lh||n.m!==lh.m||!r||r.rms>=lh.peak*.3;
     if(st===n.m&&ms>=.045&&strong)hit(n,now,r);
     else if(st!==null&&ms>=.3&&st!==G.latch&&(!lh||st!==lh.m||G.gap)){G.latch=st;G.wrong++;G.combo=0;$('#gCombo').style.visibility='hidden';
      say('#gSay',st===n.m+12?t('soft'):t('wrong')(nm(st),nm(n.m)))}
     if(st===null)G.latch=null}}}
 }
 drawHW(now,raw)}
function drawHW(now,raw){
 const g=hwGeom(),c=hc;c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,g.W,g.H);
 c.strokeStyle='#2a235670';c.lineWidth=2;for(const s of[2,4,6,8,10]){c.beginPath();c.moveTo(14,g.y(s));c.lineTo(g.W-14,g.y(s));c.stroke()}
 c.fillStyle='#2a2356';c.textAlign='center';c.textBaseline='alphabetic';c.font=`${g.sh*7.4}px "Apple Symbols","Noto Music","Segoe UI Symbol",serif`;c.fillText('\u{1D11E}',46,g.y(2)+g.sh*.2);
 c.fillStyle='#7a5cff14';c.fillRect(g.hx-g.R-8,8,2*g.R+16,g.H-16);
 const tt=now-G.t0,pps=g.sp/(G.beat||1);G.scroll+=(G.idx-G.scroll)*.2;
 c.textAlign='center';c.textBaseline='middle';c.lineCap='butt';
 for(let i=G.seq.length-1;i>=0;i--){const n=G.seq[i];if(n.st===1)continue;
  const x=G.running&&G.rhythm?g.hx+(n.t-tt)*pps:g.hx+(i-G.scroll)*g.sp;if(x<-60||x>g.W+60)continue;
  const s=stepI(n.m),y=g.y(s);c.globalAlpha=n.st===2?.25:1;
  if(G.running&&G.rhythm&&n.d>1){c.fillStyle=col(n.m)+'66';c.fillRect(x,y-g.R*.45,n.d*G.beat*pps-g.R,g.R*.9)}
  if(s===0){c.strokeStyle='#2a235660';c.beginPath();c.moveTo(x-g.R-10,y);c.lineTo(x+g.R+10,y);c.stroke()}
  const cur=i===G.idx,R=g.R*(cur?1+.07*Math.sin(now*6):1);
  const up=s<6,sx=x+(up?R*.92:-R*.92);c.strokeStyle='#2a2356';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(sx,y);c.lineTo(sx,y+(up?-1:1)*g.sh*4.6);
  if(n.d<1)c.quadraticCurveTo(sx+g.sh*2.2,y+(up?-1:1)*g.sh*3.4,sx+g.sh*1.2,y+(up?-1:1)*g.sh*2.2);c.stroke();
  c.fillStyle=n.d>=2?'#fff':col(n.m);c.beginPath();c.ellipse(x,y,R*1.12,R*.94,-.3,0,7);c.fill();c.lineWidth=n.d>=2?7:3;c.strokeStyle=n.d>=2?col(n.m):'#2a2356';c.stroke();
  if(n.d>=2){c.lineWidth=2;c.strokeStyle='#2a2356';c.beginPath();c.ellipse(x,y,R*1.12+4,R*.94+4,-.3,0,7);c.stroke()}
  if(S.names){c.fillStyle='#2a2356';c.font=`800 ${R*.74}px "Baloo 2",system-ui`;c.fillText(nm(n.m),x,y+R*.06)}}
 c.globalAlpha=1;const n=G.seq[G.idx];
 if(n){c.strokeStyle='#7a5cff';c.lineWidth=5;c.setLineDash([9,7]);c.lineDashOffset=-now*30;c.beginPath();c.arc(g.hx,g.y(stepI(n.m)),g.R+9,0,7);c.stroke();c.setLineDash([])}
 // Live feedback ring: height = the pitch being heard; a faint sound is a big pale ring, a clear strong note a small sharp one.
 const fb=G.fb||(G.fb={y:0,s:0,a:0,m:72});
 if(raw&&!G.demo){const s=strength(raw),y=Math.max(12,Math.min(g.H-12,g.y(stepOf(raw.m+raw.c/100))));fb.y=fb.a<.05?y:fb.y+(y-fb.y)*.4;fb.s=fb.a<.05?s:fb.s+(s-fb.s)*.3;fb.a=1;fb.m=raw.m}else fb.a*=.86;
 if(fb.a>.03){const rad=g.R*(2.4-1.8*fb.s),al=fb.a*(.2+.8*fb.s),lw=2+5*fb.s;c.beginPath();c.arc(g.hx,fb.y,rad,0,7);
  c.globalAlpha=al*.9;c.strokeStyle='#fff';c.lineWidth=lw+4;c.stroke();c.globalAlpha=al;c.strokeStyle=col(fb.m);c.lineWidth=lw;c.stroke();c.globalAlpha=1}
 if(G.running&&G.rhythm&&tt<0){c.fillStyle='#7a5cff';c.font='800 96px "Baloo 2",system-ui';c.fillText(Math.ceil(-tt/G.beat),g.W*.6,g.H*.45)}}
function finish(){
 if(!G.running)return;G.running=false;if(G.demo){listening=true;$('#ready').classList.add('on');G.seq.forEach(n=>n.st=0);G.idx=0;G.scroll=0;setTarget();return}
 const n=G.seq.length,q=G.rhythm?G.hits/n:1-G.wrong/n,stars=G.rhythm?(q>=.9?3:q>=.6?2:G.hits?1:0):(G.wrong/n<=.1?3:G.wrong/n<=.35?2:1);
 const old=S.bank;S.bank+=stars;S.best[G.L.id]=Math.max(S.best[G.L.id]||0,stars);dayMark();save();
 const np=PRIZES.filter(p=>p.at>old&&p.at<=S.bank);
 $('#res3').innerHTML=starsHTML(stars,'got');$('#resTitle').textContent=t('res')[stars];
 $('#resTxt').textContent=(G.rhythm?t('resRhythm')(G.hits,n):t('resOrder')(G.wrong))+(stars?`  +${stars} ★`:'');
 const pe=$('#resPrize');pe.hidden=!np.length;if(np.length)pe.textContent=t('newPrize')(np.map(p=>t('pz')[p.id]).join(', '));
 const list=LV[listKind],i=list.indexOf(G.L);$('#nextBtn').hidden=i<0||i>=list.length-1;
 $('#result').classList.add('on');$('#gBird').classList.add('dance');refresh();
 if(stars){confetti();listening=false;fanfare();setTimeout(()=>listening=true,900)}}
function dayMark(){const d=new Date(),k=x=>x.getFullYear()+'-'+(x.getMonth()+1)+'-'+x.getDate(),td=k(d);if(S.last===td)return;
 const y=new Date(d);y.setDate(d.getDate()-1);S.streak=S.last===k(y)?S.streak+1:1;S.last=td}
