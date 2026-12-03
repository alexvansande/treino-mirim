// Recorder Hero: Note names, colours, staff positions, fingerings, levels and prizes. Add new songs to LV.songs.
'use strict';
/* ---------- notes ---------- */
const N12={pt:['Dó','Dó♯','Ré','Mi♭','Mi','Fá','Fá♯','Sol','Sol♯','Lá','Si♭','Si'],en:['C','C♯','D','E♭','E','F','F♯','G','G♯','A','B♭','B']};
const COL=['#ff5d73','#ff5d73','#ff9f43','#ff9f43','#ffd23f','#5fd38d','#5fd38d','#2ec4c6','#2ec4c6','#5b8def','#b77bff','#b77bff'];
const pc=m=>((m%12)+12)%12, nm=m=>N12[S.lang][pc(m)], col=m=>COL[pc(m)];
const ST=[0,.5,1,1.5,2,3,3.5,4,4.5,5,5.5,6];
const stepI=m=>ST[pc(m)]+7*(Math.floor(m/12)-6);          // staff step, low C of the recorder = 0
const stepOf=m=>{const f=Math.floor(m);return stepI(f)+(stepI(f+1)-stepI(f))*(m-f)};
const NAT=[72,74,76,77,79,81,83,84,86];
// fingering: [thumb,1,2,3,4,5,6,7]  1 closed, 0 open, .5 half
const FING={72:[1,1,1,1,1,1,1,1],74:[1,1,1,1,1,1,1,0],76:[1,1,1,1,1,1,0,0],77:[1,1,1,1,1,0,1,1],78:[1,1,1,1,0,1,1,0],79:[1,1,1,1,0,0,0,0],
 81:[1,1,1,0,0,0,0,0],82:[1,1,0,1,1,0,0,0],83:[1,1,0,0,0,0,0,0],84:[1,0,1,0,0,0,0,0],85:[0,1,1,0,0,0,0,0],86:[0,0,1,0,0,0,0,0],
 88:[.5,1,1,1,1,1,0,0],89:[.5,1,1,1,1,0,1,0],91:[.5,1,1,1,0,0,0,0],93:[.5,1,1,0,0,0,0,0]};
const fing=m=>(m===77&&S.german)?[1,1,1,1,1,0,0,0]:FING[m];

/* ---------- levels (add new songs to LV.songs) ---------- */
const B=83,C=84,D=86,A=81,Gn=79,d=74;
const ode1=[[B,1],[B,1],[C,1],[D,1],[D,1],[C,1],[B,1],[A,1],[Gn,1],[Gn,1],[A,1],[B,1],[B,1.5],[A,.5],[A,2]];
const ode2=[[B,1],[B,1],[C,1],[D,1],[D,1],[C,1],[B,1],[A,1],[Gn,1],[Gn,1],[A,1],[B,1],[A,1.5],[Gn,.5],[Gn,2]];
const ode3=[[A,1],[A,1],[B,1],[Gn,1],[A,1],[B,.5],[C,.5],[B,1],[Gn,1],[A,1],[B,.5],[C,.5],[B,1],[A,1],[Gn,1],[A,1],[d,2]];
const sc=a=>a.map(m=>[m,1]);
const LV={
 scales:[
  {id:'s1',t:{pt:'Sol, Lá, Si',en:'G, A, B'},n:sc([79,81,83,81,79,81,83,83,81,81,79])},
  {id:'s2',t:{pt:'Até o Ré agudo',en:'Up to high D'},n:sc([79,81,83,84,86,84,83,81,79])},
  {id:'s3',t:{pt:'Pulinhos',en:'Little jumps'},n:sc([79,83,81,84,83,86,84,81,83,79])},
  {id:'s4',t:{pt:'Notas graves',en:'Low notes'},n:sc([72,74,76,77,79,77,76,74,72])},
  {id:'s5',t:{pt:'Escala de Dó inteira',en:'Whole C scale'},n:sc([72,74,76,77,79,81,83,84,83,81,79,77,76,74,72])},
  {id:'s6',t:{pt:'Pula-pula',en:'Jumping scale'},n:sc([72,76,74,77,76,79,77,81,79,83,81,84,83,81,79,77,76,74,72])},
  {id:'s7',t:{pt:'Surpresa',en:'Surprise'},rand:true,n:sc([79,81,83,84,86])}
 ],
 songs:[
  {id:'ode1',t:{pt:'Ode à Alegria: começo',en:'Ode to Joy: beginning'},n:ode1.concat(ode2)},
  {id:'ode2',t:{pt:'Ode à Alegria: meio',en:'Ode to Joy: middle'},n:ode3},
  {id:'ode3',t:{pt:'Ode à Alegria inteira',en:'Ode to Joy, whole song'},n:ode1.concat(ode2,ode3,ode2)}
 ]};
function surprise(){const pool=[79,81,83,84,86];let i=Math.floor(rnd()*5),o=[];for(let k=0;k<12;k++){o.push(pool[i]);i=Math.max(0,Math.min(4,i+pick([-2,-1,-1,1,1,2])))}return sc(o)}

/* ---------- prizes ---------- */
const PRIZES=[{id:'bow',at:3},{id:'egg1',at:6,pet:1},{id:'flower',at:10},{id:'egg2',at:15,pet:1},{id:'hat',at:22},{id:'shades',at:30},{id:'phones',at:40},{id:'pet3',at:55,pet:1},{id:'crown',at:75}];
const petStage=(b=S.bank)=>PRIZES.filter(p=>p.pet&&p.at<=b).length;
