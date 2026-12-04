// Recorder Hero: Scales and songs: the note highway on the staff, hits, scoring.
'use strict';
/* ---------- game ---------- */
const hw=$('#hw'),hc=hw.getContext('2d');const G={seq:[],idx:0,running:false},TOL=.75;
function sizeHW(){hw.width=hw.clientWidth*dpr;hw.height=hw.clientHeight*dpr}
const say=(id,s)=>{$(id).textContent=s};
function hop(el){el.firstChild&&el.animate([{transform:'translateY(0) scale(1)'},{transform:'translateY(-18px) scale(1.08,.94)'},{transform:'translateY(0) scale(1)'}],{duration:320,easing:'ease-out'})}
function openLevel(L){
 G.L=L;G.seq=(L.rand?surprise():L.n).map(n=>({m:n[0],d:n[1],sp:n[2],r:n[3]||0,st:0}));G.idx=0;G.scroll=0;
 show('game');$('#gTitle').textContent=L.t[S.lang];
 $('#result').classList.remove('on');buildTaps($('#gTaps'),G.seq.map(n=>n.m));$('#gCombo').style.visibility='hidden';
 begin(false)}                                       // no "ready?" gate: the song is live as soon as it opens
function begin(demo){
 // Each song carries its own speed; Fast plays it as written, Slow takes it down to two thirds.
 // r is the rest after a note: it holds the song's silences, which is what the band plays over.
 G.demo=demo;G.rhythm=demo||rhyOn(G.L);G.beat=60/((G.L.bpm||96)*(S.fast&&G.rhythm?1:.656));
 let b=0;G.seq.forEach(n=>{n.st=0;n.t=b*G.beat;b+=n.d+n.r});
 Object.assign(G,{idx:0,scroll:0,wrong:0,combo:0,hits:0,armed:true,lastHit:null,gap:true,latch:null,fly:[],running:true,t0:performance.now()/1000+(G.rhythm?4*G.beat:0)});
 bandStop();if(G.rhythm&&G.L.band)bandStart(G.L.band);
 listening=!demo;cand=null;setTarget();setDemoBtn();setRhyBtn();say('#gSay',t(demo?'listen2':'start'))}
// The second round button by the title: play this song in rhythm, with the band if it has one.
function setRhyBtn(){const b=$('#rhyBtn');if(!b)return;const on=rhyOn(G.L);
 b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);
 b.setAttribute('aria-label',t(on?'rhythmOff':'rhythmOn'))}
function toggleRhy(){S.rhy[G.L.id]=!rhyOn(G.L);save();begin(false);refresh()}
// The round button by the title: a triangle to hear the song, a square to stop it again.
function setDemoBtn(){const b=$('#demoBtn');if(!b)return;b.classList.toggle('on',!!G.demo);
 $('#demoIcon').setAttribute('d',G.demo?'M6 6h12v12H6z':'M8 5v14l11-7z');b.setAttribute('aria-label',t(G.demo?'stopListen':'listen2'))}
function toggleDemo(){G.demo?begin(false):begin(true)}
function setTarget(){const n=G.seq[G.idx],e=$('#gName');setFing($('#game .rec'),n?n.m:null);
 e.textContent=n?spell(n).name:'';e.style.background=n?col(n.m):'transparent';$('#gProg').textContent=Math.min(G.idx,G.seq.length)+'/'+G.seq.length}
function capsule(c,x,y,w,h){const r=Math.min(h,w)/2;c.beginPath();
 if(c.roundRect)return c.roundRect(x,y,w,h,r);
 c.moveTo(x+r,y);c.lineTo(x+w-r,y);c.arc(x+w-r,y+r,r,-Math.PI/2,Math.PI/2);c.lineTo(x+r,y+h);c.arc(x+r,y+r,r,Math.PI/2,-Math.PI/2);c.closePath()}
function hwGeom(){const W=hw.clientWidth,H=hw.clientHeight,sh=H/12.6;return {W,H,sh,hx:Math.max(sh*4.3,W*.22),y:s=>H*.87-s*sh,sp:Math.max(112,W*.2),R:Math.min(sh*.8,40)}}
function hit(n,now,r){
 n.st=1;G.hits++;G.combo++;G.idx++;G.lastHit={m:n.m,t:now,peak:r?r.rms:.1,dip:false,min:1};G.armed=false;G.gap=false;G.latch=null;
 const g=hwGeom(),b=hw.getBoundingClientRect();(G.fly=G.fly||[]).push({m:n.m,x:g.hx,y:g.y(spell(n).s),t:now});burst(b.left+g.hx,b.top+g.y(spell(n).s),col(n.m));hop($('#gBird'));setTarget();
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
      say('#gSay',st===n.m+12?t('soft'):t('wrong')(nm(st),spell(n).name))}
     if(st===null)G.latch=null}}}
 }
 drawHW(now,raw)}
function drawBird(c,x,y,R,m,awake,now,i,flying,sh,label){
 // Front-facing bird, same family as Piu. Asleep = hugging the wire that runs through it. Awake = standing on the wire below, legs showing.
 const ink='#2a2356',cl=col(m),rx=R*1.08,ry=R*.92,f=Math.sin(now*(flying?30:6)+i*2),PI=Math.PI;
 c.save();c.translate(x,y);c.lineJoin=c.lineCap='round';c.strokeStyle=ink;c.lineWidth=3;
 if(awake&&!flying){c.strokeStyle='#f08a24';c.lineWidth=4;for(const dx of[-R*.34,R*.34]){c.beginPath();c.moveTo(dx,ry-5);c.lineTo(dx,sh-1);c.moveTo(dx-6,sh-1);c.lineTo(dx+6,sh-1);c.stroke()}c.strokeStyle=ink;c.lineWidth=3}
 const wings=()=>{for(const g of[-1,1]){c.save();c.translate(g*rx*.84,flying?-ry*.15:ry*.02);c.rotate(g*(flying?-1.1+f*.9:awake?-.3-f*.1:-.55));
  c.fillStyle=cl;c.beginPath();c.ellipse(g*R*.1,R*.12,R*.28,R*.5,0,0,7);c.fill();c.stroke();c.fillStyle='#00000026';c.fill();c.restore()}};
 if(awake||flying)wings();
 c.fillStyle=cl;c.beginPath();c.moveTo(-R*.14,-ry*.9);c.quadraticCurveTo(-R*.3,-ry*1.42,0,-ry*1.26);c.quadraticCurveTo(R*.05,-ry*1.58,R*.32,-ry*1.42);c.quadraticCurveTo(R*.12,-ry*1.2,R*.16,-ry*.88);c.closePath();c.fill();c.stroke();   // tuft
 c.beginPath();c.ellipse(0,0,rx,ry,0,0,7);c.fill();c.stroke();
 c.fillStyle='#ffffffc4';c.beginPath();c.ellipse(0,ry*.42,rx*.62,ry*.46,0,0,7);c.fill();
 if(!awake&&!flying){c.strokeStyle='#2a2356b0';c.lineWidth=2.5;c.beginPath();c.moveTo(-rx*1.35,0);c.lineTo(rx*1.35,0);c.stroke();c.strokeStyle=ink;c.lineWidth=3;wings()}   // the wire, then the wings folded over it
 c.fillStyle='#ff8fb1c0';for(const g of[-1,1]){c.beginPath();c.arc(g*rx*.6,-ry*.02,R*.13,0,7);c.fill()}
 for(const g of[-1,1]){const ex=g*rx*.36,ey=-ry*.34;
  if(awake||flying){c.fillStyle=ink;c.beginPath();c.arc(ex,ey,R*.17,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(ex+R*.06,ey-R*.06,R*.065,0,7);c.fill()}
  else{c.beginPath();c.arc(ex,ey-R*.06,R*.15,.12*PI,.88*PI);c.stroke()}}
 c.fillStyle='#f08a24';c.beginPath();c.moveTo(-R*.15,-ry*.16);c.lineTo(R*.15,-ry*.16);c.lineTo(0,ry*.08);c.closePath();c.fill();c.lineWidth=2;c.stroke();
 if(!awake&&!flying){const z=(now*.7+i*.37)%1;c.globalAlpha*=1-z;c.fillStyle=ink;c.font=`800 ${R*.5}px "Baloo 2",system-ui`;c.fillText('z',rx*.95+z*R*.5,-ry*1.05-z*R*.8)}
 c.restore();
 if(S.names&&!flying){c.fillStyle=ink;c.font=`800 ${R*.5}px "Baloo 2",system-ui`;c.textAlign='center';c.textBaseline='middle';c.fillText(label||nm(m),x,y+ry*.48)}}
function drawHW(now,raw){
 const g=hwGeom(),c=hc;c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,g.W,g.H);
 // The staff is five power lines strung to a pole; the notes are birds.
 const px=g.W-26;c.fillStyle='#9a7653';c.fillRect(px,g.y(10)-16,10,g.H);c.fillRect(px-12,g.y(10)-8,34,7);
 c.strokeStyle='#2a2356b0';c.lineWidth=2.5;for(const s of[2,4,6,8,10]){c.beginPath();c.moveTo(14,g.y(s));c.lineTo(px+5,g.y(s));c.stroke();c.fillStyle='#2a2356';c.fillRect(px-2,g.y(s)-4,14,8)}
 c.fillStyle='#2a2356';c.textAlign='center';c.textBaseline='alphabetic';c.font=`${g.sh*7.4}px "Apple Symbols","Noto Music","Segoe UI Symbol",serif`;c.fillText('\u{1D11E}',g.sh*1.55,g.y(2)+g.sh*.2);
 c.fillStyle='#7a5cff14';c.fillRect(g.hx-g.R-8,8,2*g.R+16,g.H-16);
 const tt=now-G.t0,pps=g.sp/(G.beat||1);G.scroll+=(G.idx-G.scroll)*.2;
 c.textAlign='center';c.textBaseline='middle';c.lineCap='butt';
 for(let i=G.seq.length-1;i>=0;i--){const n=G.seq[i];if(n.st===1)continue;
  const x=G.running&&G.rhythm?g.hx+(n.t-tt)*pps:g.hx+(i-G.scroll)*g.sp;if(x<-60||x>g.W+60)continue;
  const w=spell(n),s=w.s,y=g.y(s);c.globalAlpha=n.st===2?.25:1;
  if(G.running&&G.rhythm&&n.d>1){c.fillStyle=col(n.m)+'66';c.fillRect(x,y-g.R*.45,n.d*G.beat*pps-g.R,g.R*.9)}
  // A bird on a line is asleep on the wire; a bird in a space is awake and flapping between the wires.
  const cur=i===G.idx,R=g.R*(cur?1+.06*Math.sin(now*6):1),awake=((s%2)+2)%2===1;
  drawBird(c,x,y,R,n.m,awake,now,i,false,g.sh,w.name);
  // Health bar: how long to hold the note. Only the bird you play next and the one after it carry one.
  if(i===G.idx||i===G.idx+1){const bw=R*(.8+n.d*.85),bh=R*.26,bx=x-bw/2,by=y-R*2.05,a=c.globalAlpha;
   c.globalAlpha=a*(cur?1:.45);
   capsule(c,bx,by,bw,bh);c.fillStyle='#2a235620';c.fill();
   let fr=1;if(G.running&&G.rhythm&&cur)fr=Math.max(0,Math.min(1,1-(tt-n.t)/(n.d*G.beat)));
   if(fr>0){capsule(c,bx,by,bw*fr,bh);c.fillStyle=col(n.m);c.fill()}
   capsule(c,bx,by,bw,bh);c.strokeStyle='#2a235660';c.lineWidth=1.5;c.stroke();c.globalAlpha=a}
  if(w.acc){c.fillStyle='#2a2356';c.font=`800 ${R*1.15}px "Baloo 2",system-ui`;c.textAlign='center';c.textBaseline='middle';c.fillText(w.acc,x-R*1.75,y)}}
 // birds that were shooed fly up and away
 G.fly=(G.fly||[]).filter(f=>now-f.t<1.1);
 for(const f of G.fly){const a=now-f.t;c.globalAlpha=1-a/1.1;drawBird(c,f.x+a*90+a*a*260,f.y-a*330-Math.sin(a*9)*8,g.R*(1-a*.3),f.m,true,now,0,true,g.sh)}
 c.globalAlpha=1;const n=G.seq[G.idx];
 if(n){c.strokeStyle='#7a5cff';c.lineWidth=5;c.setLineDash([9,7]);c.lineDashOffset=-now*30;c.beginPath();c.arc(g.hx,g.y(spell(n).s),g.R+9,0,7);c.stroke();c.setLineDash([])}
 // Live feedback ring: height = the pitch being heard; a faint sound is a big pale ring, a clear strong note a small sharp one.
 const fb=G.fb||(G.fb={y:0,s:0,a:0,m:72});
 if(raw&&!G.demo){const s=strength(raw),y=Math.max(12,Math.min(g.H-12,g.y(stepOf(raw.m+raw.c/100))));fb.y=fb.a<.05?y:fb.y+(y-fb.y)*.4;fb.s=fb.a<.05?s:fb.s+(s-fb.s)*.3;fb.a=1;fb.m=raw.m}else fb.a*=.86;
 if(fb.a>.03){const rad=g.R*(2.4-1.8*fb.s),al=fb.a*(.2+.8*fb.s),lw=2+5*fb.s;c.beginPath();c.arc(g.hx,fb.y,rad,0,7);
  c.globalAlpha=al*.9;c.strokeStyle='#fff';c.lineWidth=lw+4;c.stroke();c.globalAlpha=al;c.strokeStyle=col(fb.m);c.lineWidth=lw;c.stroke();c.globalAlpha=1}
 if(G.running&&G.rhythm&&tt<0){c.fillStyle='#7a5cff';c.font='800 96px "Baloo 2",system-ui';c.fillText(Math.ceil(-tt/G.beat),g.W*.6,g.H*.45)}}
function finish(){
 if(!G.running)return;G.running=false;bandStop();if(G.demo){begin(false);return}
 const n=G.seq.length,q=G.rhythm?G.hits/n:1-G.wrong/n,stars=G.rhythm?(q>=.9?3:q>=.6?2:G.hits?1:0):(G.wrong/n<=.1?3:G.wrong/n<=.35?2:1);
 // Playing in rhythm with the band is the hard way to do it, so every star counts double.
 const bonus=G.rhythm&&G.L.band?stars:0;
 const old=S.bank;S.bank+=stars+bonus;S.best[G.L.id]=Math.max(S.best[G.L.id]||0,stars);dayMark();save();
 const np=PRIZES.filter(p=>p.at>old&&p.at<=S.bank);
 $('#res3').innerHTML=starsHTML(stars,'got');$('#resTitle').textContent=t('res')[stars];
 $('#resTxt').textContent=(G.rhythm?t('resRhythm')(G.hits,n):t('resOrder')(G.wrong))+(stars?`  +${stars+bonus} ★`+(bonus?' '+t('withBand'):''):'');
 const pe=$('#resPrize');pe.hidden=!np.length;if(np.length)pe.textContent=t('newPrize')(np.map(p=>t('pz')[p.id]).join(', '));
 const list=LV[listKind],i=list.indexOf(G.L);$('#nextBtn').hidden=i<0||i>=list.length-1||!isOpen(listKind,i+1);
 $('#result').classList.add('on');$('#gBird').classList.add('dance');refresh();
 if(stars){confetti();listening=false;fanfare();setTimeout(()=>listening=true,900)}}
function dayMark(){const d=new Date(),k=x=>x.getFullYear()+'-'+(x.getMonth()+1)+'-'+x.getDate(),td=k(d);if(S.last===td)return;
 const y=new Date(d);y.setDate(d.getDate()-1);S.streak=S.last===k(y)?S.streak+1:1;S.last=td}
