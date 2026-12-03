// Recorder Hero: Sparkles and confetti on the full-screen canvas.
'use strict';
/* ---------- sparkles ---------- */
const fx=$('#fx'),fc=fx.getContext('2d');let P=[],dpr=Math.min(2,window.devicePixelRatio||1);
function starPath(c,x,y,r,rot){c.beginPath();for(let i=0;i<10;i++){const a=rot+i*Math.PI/5,q=i%2?r*.45:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.closePath()}
function burst(x,y,c,n=16){for(let i=0;i<n;i++){const a=rnd()*6.28,s=2+rnd()*6;P.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-2,g:.18,life:1,d:.02+rnd()*.02,c:rnd()<.3?'#ffd23f':c,z:5+rnd()*7,s:rnd()<.5,r:rnd()*6})}}
function confetti(){for(let i=0;i<140;i++)P.push({x:rnd()*innerWidth,y:-20-rnd()*innerHeight*.5,vx:(rnd()-.5)*2,vy:2+rnd()*4,g:.02,life:1,d:.003+rnd()*.003,c:pick(COL),z:6+rnd()*8,s:rnd()<.4,r:rnd()*6})}
function drawFx(){fc.setTransform(dpr,0,0,dpr,0,0);fc.clearRect(0,0,innerWidth,innerHeight);if(!P.length)return;
 P=P.filter(p=>p.life>0&&p.y<innerHeight+30);for(const p of P){p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.life-=p.d;p.r+=.1;fc.globalAlpha=Math.max(0,Math.min(1,p.life*1.6));fc.fillStyle=p.c;
  if(p.s){starPath(fc,p.x,p.y,p.z,p.r);fc.fill()}else{fc.beginPath();fc.arc(p.x,p.y,p.z*.6,0,7);fc.fill()}}fc.globalAlpha=1}
