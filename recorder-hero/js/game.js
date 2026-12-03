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
function hwGeom(){const W=hw.clientWidth,H=hw.clientHeight,sh=H/15;return {W,H,sh,hx:Math.max(128,W*.22),y:s=>H*.8-s*sh,sp:Math.max(112,W*.2),R:Math.min(sh*1.45,34)}}
function hit(n,now,r){
 n.st=1;G.hits++;G.combo++;G.idx++;G.lastHit={m:n.m,t:now,peak:r?r.rms:.1,dip:false,min:1};G.armed=false;G.gap=false;G.latch=null;
 const g=hwGeom(),b=hw.getBoundingClientRect();(G.fly=G.fly||[]).push({m:n.m,x:g.hx,y:g.y(stepI(n.m)),t:now});burst(b.left+g.hx,b.top+g.y(stepI(n.m)),col(n.m));hop($('#gBird'));setTarget();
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
function drawBird(c,x,y,R,m,awake,now,i,flying){
 const ink='#2a2356',cl=col(m),flap=Math.sin(now*(flying?30:13)+i*2);
 c.save();c.translate(x,y+(awake&&!flying?Math.sin(now*5+i)*1.5:0));c.lineJoin='round';c.lineCap='round';
 const wing=(rot,alpha)=>{c.save();c.translate(-R*.15,-R*.25);c.rotate(rot);c.globalAlpha*=alpha;c.fillStyle=cl;c.strokeStyle=ink;c.lineWidth=3;c.beginPath();c.ellipse(-R*.1,-R*.62,R*.34,R*.72,0,0,7);c.fill();c.stroke();c.fillStyle='#00000022';c.fill();c.restore()};
 if(awake)wing(-.9+flap*.7,1);                                                      // far wing, behind the body
 c.fillStyle=cl;c.strokeStyle=ink;c.lineWidth=3;c.beginPath();c.moveTo(-R*.7,-R*.1);c.lineTo(-R*1.55,-R*.38);c.lineTo(-R*1.5,R*.3);c.lineTo(-R*.7,R*.35);c.closePath();c.fill();c.stroke();   // tail
 c.fillStyle='#f08a24';c.beginPath();c.moveTo(R*.9,-R*.32);c.lineTo(R*1.5,-R*.1);c.lineTo(R*.9,R*.1);c.closePath();c.fill();c.stroke();                                              // beak
 c.fillStyle=cl;c.beginPath();c.ellipse(0,0,R*1.08,R*.94,0,0,7);c.fill();c.stroke();
 c.fillStyle='#ffffffb8';c.beginPath();c.ellipse(R*.08,R*.3,R*.66,R*.5,0,0,7);c.fill();
 if(awake){wing(.5+flap*.9,1);c.fillStyle='#fff';c.beginPath();c.arc(R*.5,-R*.36,R*.24,0,7);c.fill();c.stroke();c.fillStyle=ink;c.beginPath();c.arc(R*.56,-R*.36,R*.12,0,7);c.fill()}
 else{c.fillStyle='#00000022';c.strokeStyle=ink;c.beginPath();c.ellipse(-R*.42,-R*.02,R*.42,R*.3,.5,0,7);c.fill();c.stroke();                                                          // folded wing
  c.beginPath();c.arc(R*.5,-R*.4,R*.17,.15*Math.PI,.85*Math.PI);c.stroke();                                                                                                       // closed eye
  const z=(now*.7+i*.37)%1;c.globalAlpha*=1-z;c.fillStyle=ink;c.font=`800 ${R*.5}px "Baloo 2",system-ui`;c.fillText('z',R*1.05+z*R*.5,-R*1-z*R*.8);c.globalAlpha/=1-z||1}
 if(S.names&&!flying){c.fillStyle=ink;c.font=`800 ${R*.6}px "Baloo 2",system-ui`;c.textAlign='center';c.textBaseline='middle';c.fillText(nm(m),R*.08,R*.34)}
 c.restore()}
function drawHW(now,raw){
 const g=hwGeom(),c=hc;c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,g.W,g.H);
 // The staff is five power lines strung to a pole; the notes are birds.
 const px=g.W-26;c.fillStyle='#9a7653';c.fillRect(px,g.y(10)-16,10,g.H);c.fillRect(px-12,g.y(10)-8,34,7);
 c.strokeStyle='#2a2356b0';c.lineWidth=2.5;for(const s of[2,4,6,8,10]){c.beginPath();c.moveTo(14,g.y(s));c.lineTo(px+5,g.y(s));c.stroke();c.fillStyle='#2a2356';c.fillRect(px-2,g.y(s)-4,14,8)}
 c.fillStyle='#2a2356';c.textAlign='center';c.textBaseline='alphabetic';c.font=`${g.sh*7.4}px "Apple Symbols","Noto Music","Segoe UI Symbol",serif`;c.fillText('\u{1D11E}',46,g.y(2)+g.sh*.2);
 c.fillStyle='#7a5cff14';c.fillRect(g.hx-g.R-8,8,2*g.R+16,g.H-16);
 const tt=now-G.t0,pps=g.sp/(G.beat||1);G.scroll+=(G.idx-G.scroll)*.2;
 c.textAlign='center';c.textBaseline='middle';c.lineCap='butt';
 for(let i=G.seq.length-1;i>=0;i--){const n=G.seq[i];if(n.st===1)continue;
  const x=G.running&&G.rhythm?g.hx+(n.t-tt)*pps:g.hx+(i-G.scroll)*g.sp;if(x<-60||x>g.W+60)continue;
  const s=stepI(n.m),y=g.y(s);c.globalAlpha=n.st===2?.25:1;
  if(G.running&&G.rhythm&&n.d>1){c.fillStyle=col(n.m)+'66';c.fillRect(x,y-g.R*.45,n.d*G.beat*pps-g.R,g.R*.9)}
  if(s===0){c.strokeStyle='#2a235660';c.beginPath();c.moveTo(x-g.R-10,y);c.lineTo(x+g.R+10,y);c.stroke()}
  // A bird on a line is asleep on the wire; a bird in a space is awake and flapping between the wires.
  const cur=i===G.idx,R=g.R*(cur?1+.06*Math.sin(now*6):1),awake=s%2===1;
  drawBird(c,x,y,R,n.m,awake,now,i,false);
  if(!awake){c.strokeStyle='#2a235690';c.lineWidth=2.5;c.beginPath();c.moveTo(x-R*1.25,y);c.lineTo(x+R*1.25,y);c.stroke()}}
 // birds that were shooed fly up and away
 G.fly=(G.fly||[]).filter(f=>now-f.t<1.1);
 for(const f of G.fly){const a=now-f.t;c.globalAlpha=1-a/1.1;drawBird(c,f.x+a*90+a*a*260,f.y-a*330-Math.sin(a*9)*8,g.R*(1-a*.3),f.m,true,now,0,true)}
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
