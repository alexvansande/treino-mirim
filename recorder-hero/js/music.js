// Recorder Hero: Note names, colours, staff positions, fingerings, levels and prizes. Add new songs to LV.songs.
'use strict';
/* ---------- notes ---------- */
const N12={pt:['Dó','Dó♯','Ré','Mi♭','Mi','Fá','Fá♯','Sol','Sol♯','Lá','Si♭','Si'],en:['C','C♯','D','E♭','E','F','F♯','G','G♯','A','B♭','B']};
const COL=['#ff5d73','#ff5d73','#ff9f43','#ff9f43','#ffd23f','#5fd38d','#5fd38d','#2ec4c6','#2ec4c6','#5b8def','#b77bff','#b77bff'];
const pc=m=>((m%12)+12)%12, nm=m=>N12[S.lang][pc(m)], col=m=>COL[pc(m)];
const ST=[0,0,1,2,2,3,3,4,4,5,6,6],ACC=['','♯','','♭','','','♯','','♯','','♭',''];   // black keys sit on their letter's line or space, with a ♯ or ♭ beside them
const stepI=m=>ST[pc(m)]+7*(Math.floor(m/12)-6);          // staff step, low C of the recorder = 0
const stepOf=m=>{const f=Math.floor(m);return stepI(f)+(stepI(f+1)-stepI(f))*(m-f)};
// How to write one note of a song: staff step, name and accidental (sp = spell it as a sharp, e.g. Ré♯ not Mi♭)
const spell=n=>n.sp?{s:stepI(n.m-1),name:nm(n.m-1)+'♯',acc:'♯'}:{s:stepI(n.m),name:nm(n.m),acc:ACC[pc(n.m)]};
const NAT=[72,74,76,77,79,81,83,84,86];
// fingering: [thumb,1,2,3,4,5,6,7]  1 closed, 0 open, .5 half
const FING={72:[1,1,1,1,1,1,1,1],74:[1,1,1,1,1,1,1,0],76:[1,1,1,1,1,1,0,0],77:[1,1,1,1,1,0,1,1],78:[1,1,1,1,0,1,1,0],80:[1,1,1,0,1,1,.5,0],79:[1,1,1,1,0,0,0,0],
 81:[1,1,1,0,0,0,0,0],82:[1,1,0,1,1,0,0,0],83:[1,1,0,0,0,0,0,0],84:[1,0,1,0,0,0,0,0],85:[0,1,1,0,0,0,0,0],86:[0,0,1,0,0,0,0,0],87:[0,0,1,1,1,1,1,0],
 88:[.5,1,1,1,1,1,0,0],89:[.5,1,1,1,1,0,1,0],91:[.5,1,1,1,0,0,0,0],93:[.5,1,1,0,0,0,0,0]};
const fing=m=>(m===77&&S.german)?[1,1,1,1,1,0,0,0]:FING[m];

/* ---------- levels (add new songs to LV.songs) ---------- */
const B=83,C=84,D=86,A=81,Gn=79,d=74;
const ode1=[[B,1],[B,1],[C,1],[D,1],[D,1],[C,1],[B,1],[A,1],[Gn,1],[Gn,1],[A,1],[B,1],[B,1.5],[A,.5],[A,2]];
const ode2=[[B,1],[B,1],[C,1],[D,1],[D,1],[C,1],[B,1],[A,1],[Gn,1],[Gn,1],[A,1],[B,1],[A,1.5],[Gn,.5],[Gn,2]];
const ode3=[[A,1],[A,1],[B,1],[Gn,1],[A,1],[B,.5],[C,.5],[B,1],[Gn,1],[A,1],[B,.5],[C,.5],[B,1],[A,1],[Gn,1],[A,1],[d,2]];
const sc=a=>a.map(m=>[m,1]);
// Song notes are [pitch, beats] (add a third value 1 to spell a black-key note as a sharp instead of a flat).
// Pitches are how the recorder sounds: written C (lowest note) = 72, D 74, E 76, F 77, G 79, A 81, B 83, high C 84, high D 86, high E 88.
// A "-:beats" token is a rest: it is stored as waiting time on the note before it (index 3).
const tune=(str)=>{const o=[];str.trim().split(/\s+/).forEach(k=>{const [a,b]=k.split(':');
 if(a==='-'){if(o.length)o[o.length-1][3]=(o[o.length-1][3]||0)+(+b||1);return}
 o.push(a.endsWith('#')?[TN[a.slice(0,-1)]+1,+b||1,1]:[TN[a],+b||1])});return o};
const TN={c:72,d:74,e:76,f:77,g:79,a:81,bb:82,b:83,C:84,D:86,E:88};
const SONGS=[
 {id:'buns',lv:1,band:'buns',t:{pt:'Pãezinhos Quentes',en:'Hot Cross Buns'},n:tune('b a g:2 b a g:2 g:.5 g:.5 g:.5 g:.5 a:.5 a:.5 a:.5 a:.5 b a g:2')},
 {id:'mary',lv:1,band:'mary',t:{pt:'Maria Tinha um Carneirinho',en:'Mary Had a Little Lamb'},n:tune('b a g a b b b:2 a a a:2 b D D:2 b a g a b b b b a a b a g:4')},
 {id:'luar',lv:1,band:'luar',t:{pt:'Ao Luar (Au Clair de la Lune)',en:'Au Clair de la Lune'},n:tune('g g g a b:2 a:2 g b a a g:4 g g g a b:2 a:2 g b a a g:4')},
 {id:'ode1',lv:1,band:'ode1',t:{pt:'Ode à Alegria: começo',en:'Ode to Joy: beginning'},n:ode1.concat(ode2)},
 {id:'ode2',lv:2,band:'ode2',t:{pt:'Ode à Alegria: meio',en:'Ode to Joy: middle'},n:ode3},
 {id:'ode3',lv:2,band:'ode3',t:{pt:'Ode à Alegria inteira',en:'Ode to Joy, whole song'},n:ode1.concat(ode2,ode3,ode2)},
 {id:'sino',lv:2,band:'sino',t:{pt:'Bate o Sino (Jingle Bells)',en:'Jingle Bells'},n:tune('b b b:2 b b b:2 b D g:1.5 a:.5 b:4 C C C:1.5 C:.5 C b b b:.5 b:.5 b a a b a:2 D:2 b b b:2 b b b:2 b D g:1.5 a:.5 b:4 C C C:1.5 C:.5 C b b b:.5 b:.5 D D C a g:4')},
 {id:'balao',lv:2,band:'balao',t:{pt:'Cai, Cai, Balão',en:'Cai, Cai, Balão (Brazil)'},n:tune('g g f e:2 g g f e:2 g:.5 a:.5 g:.5 f:.5 e d:2 d:.5 e:.5 f d:.5 e:.5 f d:.5 e:.5 f g:.5 a:.5 g:.5 f:.5 e:.5 d:.5 c:2')},
 {id:'brilha',lv:2,band:'brilha',t:{pt:'Brilha, Brilha, Estrelinha',en:'Twinkle, Twinkle, Little Star'},n:tune('c c g g a a g:2 f f e e d d c:2 g g f f e e d:2 g g f f e e d:2 c c g g a a g:2 f f e e d d c:2')},
 {id:'parabens',lv:2,band:'parabens',t:{pt:'Parabéns pra Você',en:'Happy Birthday'},n:tune('c:.75 c:.25 d c f e:2 c:.75 c:.25 d c g f:2 c:.75 c:.25 C a f e d bb:.75 bb:.25 a f g f:2')},
 // Quem Me Ensinou a Nadar: so Do, Re, Mi e Fa, quatro dedilhados e nenhum acidente. Facil de dedo
 // e dificil de ar -- e justamente a regiao grave que pula de oitava quando se sopra forte, por isso
 // ela esta no nivel medio e num andamento mais calmo. Duas vezes a pergunta, e a resposta repetida
 // duas vezes. As alturas vieram de um metodo de flauta doce nivel 1; o ritmo da segunda metade foi
 // medido na gravacao do Alex cantando, onde as duas repeticoes batem ataque por ataque: os dois
 // "foi" valem o dobro das outras notas, e sao dois Do e dois Re, nao tres. A respiracao no fim de
 // cada resposta tambem esta na gravacao.
 {id:'nadar',lv:2,bpm:96,band:'nadar',t:{pt:'Quem Me Ensinou a Nadar',en:'Quem Me Ensinou a Nadar (Brazil)'},n:tune(`
  c:.5 c:.5 d:.5 d:.5 e:.5 e:1.5 c:.5 c:.5 d:.5 d:.5 e:.5 e:1.5
  f:1 f:1 e:.5 c:.5 c:.5 e:.5 e:.5 d:.5 d:.5 c:.5 c:1 -:1
  f:1 f:1 e:.5 c:.5 c:.5 e:.5 e:.5 d:.5 d:.5 c:.5 c:1 -:1`)},
 // STW: from a sheet in E major, moved to C major and folded into the recorder's easy octave,
 // so every note is a plain fingering and nothing needs a half-holed thumb. Two registers meet on F:
 // the verse rides high (F-C), the chorus answers underneath (C-F). Split in two so one part fits in
 // one sitting; the second half is the one that climbs to the top of the easy range.
 {id:'stw1',lv:3,hide:1,bpm:95,t:{pt:'STW: começo',en:'STW: beginning'},n:tune('g:.5 g:.5 g g a g:.5 g:.5 g g a C b a:.5 g:.5 f f:.5 f:.5 f f f f:.5 f:.5 f f g:.5 a:.5 a g a b b g a:.5 C:.5 g:.5 a:.5 a:2 g:.5 a:.5 g:.5 a:.5 f e e c:.5 f:.5 f:.5 e d:.5 d:.5 c c:.5 f e e c:.5 f:.5 f e c:2')},
 {id:'stw2',lv:3,hide:1,bpm:95,t:{pt:'STW: final',en:'STW: ending'},n:tune('f:.5 e d:.5 d:.5 d:.5 d d c a:.5 e:.5 g g:2 e:.5 e:.5 e f e e c:.5 f:.5 f e C:.5 g:.5 b b:2 g:.5 g:.5 g:.5 g:.5 f C:.5 D:.5 b:2 g g g g a:.5 b:.5 a:.5 f:.5 a b a:.5 a:.5 g a:.5 a:.5 g a:1.5 e:.5 g:2 e f e d e d c:2')},
 // MWOR: read off the piano right hand, which turned out to be the accompaniment and not the
 // tune, so this one is wrong at the root. Kept only as a record; hidden from the lists.
 {id:'mwor',lv:3,hide:1,bpm:115,t:{pt:'MWOR',en:'MWOR'},n:tune('D:2 g:2 D:2 g:2 C:2 g:2 b:2 g:2 C:.5 C:.5 C:.5 C:.5 C:.5 b:.5 b:.5 b:.5 b:.5 a:.5 a:.5 a:.5 a:.5 g:.5 g:.5 g:.5 g:.5 a:.5 a:.5 a:1 g:.5 C:.5 C:.5 C:.5 C:.5 C:1 b:.5 b:.5 b:1 a:1 a:1 g:.5 g:1 a:1 b:1 C:1 D:2 C:2 C:.5 D:1 D:.5 C:.5 a:.5 C:.5 D:.5 C:.5 D:.5 C:.5 D:.5 a:2 b:1 C:1 f:2 e:2 c:3')},
 // Stop The Wedding, from the Vocal Guide track of the song's own MIDI: the sung line, not the
 // piano part. E major moved to C major an octave up (+8), which lands every note between C5 and
 // B5 with no accidental and no half-holed thumb; one low phrase is lifted an octave to fit.
 // band:'stw' is the bass, guitar and drums that play along in rhythm mode.
 {id:'stw',lv:3,bpm:132,band:'stw',t:{pt:'Stop The Wedding',en:'Stop The Wedding'},n:tune(`
  f:1 e:1 e:1 c:0.5 f:1 e:1 d:0.5 c:0.5 c:1 c:0.5 f:1 e:1 e:1 c:0.5 f:1 e:0.5 d:0.5 d:1 d:0.5 d:0.5 d:1.5
  c:0.5 -:1 a:0.5 e:0.5 g:2.5 -:0.5 e:0.5 e:0.5 e:1.5 d:0.5 -:1 a:0.5 b:0.5 g:2.5 g:0.5 a:0.5 g:0.5 a:0.5 f:1
  e:1 e:1 c:0.5 f:1 e:0.5 d:0.5 d:0.5 c:0.5 c:0.5 c:0.5 c:0.5 f:1 e:1 e:1 c:0.5 f:1 e:0.5 d:0.5 d:1 d:0.5
  d:0.5 d:1.5 c:0.5 -:1 a:0.5 e:0.5 g:2.5 -:0.5 e:0.5 e:0.5 e:1.5 d:0.5 -:1 a:0.5 b:0.5 g:2.5 -:4.5 a:0.5
  e:0.5 g:3 -:4 a:0.5 b:0.5 g:2.5 -:4.5 a:0.5 e:0.5 g:2.5 -:2 e:2.5 f:0.5 e:0.5 d:3.5`)},
  // PXC, compassos 1 a 16, lidos da faixa "Flauta doce" do MIDI: a melodia mesmo, uma nota de cada
  // vez. Mi menor, 2/4, do jeito que estava escrita — toda ela cai entre o Dó 5 e o Ré 6, sem precisar
  // mudar de oitava, e só pede dois acidentes, Fá♯ e Si♭. A primeira nota entra no segundo tempo do
  // compasso, por isso a banda começa um tempo antes dela.
  {id:'pxc',lv:3,bpm:96,band:'pxc',t:{pt:'Carinhoso',en:'Carinhoso'},n:tune(`
    e:0.25 d:0.5 c:0.25 e:2.75 -:0.25 e:0.25 d:0.5 c:0.25 e:2.75 -:0.25 g:0.25
    f#:0.5 e:0.25 g:2.75 -:0.25 g:0.25 f#:0.5 e:0.25 b:2.25 -:0.75 b:0.25 bb:0.5
    b:0.25 D:0.75 C:0.25 b:0.25 a:0.5 D:0.25 a:0.75 g:0.25 a:0.25 g:0.5 C:0.25
    g:0.75 f:0.25 f:0.25 e:0.5 a:0.25 e:0.75 d:0.25 e:0.25 d:0.5 c:0.25 e:2.5
    -:0.5 d:0.25 c:0.5 d:0.25 c:2`)},
 // EXP: compassos 85 a 115 do arquivo, lidos da faixa "Flauta doce" -- melodia pura, uma nota por
 // ataque. A peca inteira tem 603 notas e 198 s, longa demais; essa secao e a que cabe na flauta:
 // Re5 a Mi6, nenhum acidente, e so cinco Si4 (um semitom abaixo do Do da flauta) que subiram uma
 // oitava -- todos na mesma figura, onde a dobra mantem o intervalo de seis semitons e nao cria
 // salto nenhum. A banda saiu da faixa de piano do proprio arquivo: Fa e Sol alternando de quatro
 // em quatro compassos, na sincope 3+3+2 que o piano toca.
 {id:'exp',lv:3,bpm:146,band:'exp',t:{pt:'Expectations',en:'Expectations'},n:tune(`
  a:1.5 b:0.5 a:1.5 b:0.5 a:0.5 b:0.5 a:0.5 b:0.5 a:1 g:1 E:1 D:1 C:1
  b:1 f:1 f:1 b:1 g:1.5 b:0.5 C:1.5 D:2 b:0.5 b:1 C:0.5 D:1.5 g:1.5
  b:0.5 C:1 D:1 g:1 E:1 D:1 C:1 b:1.5 b:0.5 C:1.5 D:2 b:1 C:0.5
  D:1 g:1.5 b:0.5 C:1 D:1 g:1 E:1 D:1 C:1 b:1 b:0.5 C:0.5 C:1
  D:2 b:1 C:0.5 D:1 g:1 b:0.5 C:1 D:1 g:1 E:1 D:1 C:1 b:1
  b:0.5 b:0.5 C:1.5 D:2 b:1 C:0.5 D:1 g:1 b:0.5 b:0.5 C:1 D:1 g:1
  E:1 D:1 C:1 b:1 b:1 a:1 g:0.5 f:0.5 e:0.5 d:0.5 d:1 e:0.5 d:0.5
  g:1 f:1.5 b:0.5 b:1 f:0.5 g:0.5 d:0.5 f:0.5 g:0.5 d:0.5 g:0.5 g:0.5 C:1
  b:1 a:0.5 a:1 b:0.5 a:1.5 b:0.5 a:0.5 b:0.5 a:0.5 b:0.5 a:1 g:1 a:1.5
  b:0.5 a:1.5 b:0.5 a:0.5 b:0.5 a:0.5 b:0.5 a:1 g:1 b:1 a:1 g:0.5 f:0.5
  e:0.5 d:0.5 d:1 e:0.5 d:0.5 g:1 f:1.5 b:0.5 b:0.5 b:0.5 f:0.5 g:0.5 d:0.5
  f:0.5`)},
 // ORMW: a peca inteira, lida da faixa "Flauta doce" -- 147 notas, uma por ataque. No arquivo ela
 // esta escrita do La3 ao Mi5, uma oitava abaixo da flauta, entao subi tudo 12 semitons: cai em La4
 // a Mi6 e so dois La4 (os dois mais graves, um deles a ultima nota) precisaram de outra oitava.
 // La menor, um unico acidente em toda a musica, o Do# do compasso 8. A banda saiu da faixa de
 // piano: Lam Do Rem La/Do# nos primeiros 16 compassos, Do por quatro, depois Fa Do Rem Lam.
 // O baixo e o do piano, nota por nota, com a pulsacao de colcheias que ele toca.
 {id:'ormw',lv:3,bpm:140,band:'ormw',t:{pt:'My Way',en:'My Way'},n:tune(`
  E:2 a:2 E:2 a:2 D:2 a:2 C:2 a:2 E:2 a:2 E:2 a:2 D:2
  a:2 C#:3 e:0.5 e:0.5 C:0.5 C:0.5 C:0.5 C:0.5 C:0.5 b:0.5 b:0.5 b:0.5 b:0.5
  a:0.5 a:0.5 a:0.5 a:0.5 g:0.5 g:0.5 g:0.5 g:0.5 a:0.5 a:0.5 a:0.5 -:1.5 g:0.5
  g:0.5 a:0.5 a:0.5 a:0.5 -:1 e:0.5 e:0.5 C:0.5 C:0.5 C:0.5 C:0.5 C:1 b:0.5
  b:0.5 b:1 a:1 a:1 g:0.5 g:0.5 g:0.5 a:0.5 a:0.5 a:0.5 -:2 g:0.5 a:0.5
  a:0.5 a:0.5 -:1.5 f:0.5 e:1.5 f:0.5 e:1 e:0.5 f:0.5 e:1 f:1 e:1 e:0.5
  f:0.5 e:1 f:1 e:1 e:0.5 f:0.5 e:1 f:1 e:0.5 f:0.5 e:0.5 f:0.5 -:1
  a:1 b:1 C:1 f:2 e:2 -:1 d:1 d:1.5 d:1 d:1 c:0.5 e:1 c:0.5
  a:0.5 -:1 a:1 b:1 C:1 f:2 e:2 d:0.5 e:0.5 d:0.5 c:0.5 d:1 -:1.5
  e:0.5 d:0.5 c:0.5 e:1 e:1 -:1 a:1 b:1 C:1 D:2 C:2 -:0.5 C:0.5
  D:1 D:0.5 C:0.5 a:0.5 C:0.5 D:0.5 C:0.5 D:0.5 C:0.5 E:0.5 a:0.5 -:2 a:1
  b:1 C:1 f:2 e:2 d:0.5 e:0.5 d:0.5 c:0.5 d:1 -:1.5 e:0.5 d:0.5 c:0.5
  e:1 e:1 a:4`)},
 {id:'primavera',lv:3,band:'primavera',t:{pt:'A Primavera (Vivaldi)',en:'Spring (Vivaldi)'},n:tune('c:.5 e:.5 e:.5 e:.5 d:.25 c:.25 g:1.5 g:.25 f:.25 e:.5 e:.5 e:.5 d:.25 c:.25 g:1.5 g:.25 f:.25 e:.5 f:.25 g:.25 f:.5 e:.5 d:2')},
 {id:'elise',lv:3,band:'elise',t:{pt:'Für Elise (Beethoven)',en:'Für Elise (Beethoven)'},n:tune('E:.5 D#:.5 E:.5 D#:.5 E:.5 b:.5 D:.5 C:.5 a:1.5 c:.5 e:.5 a:.5 b:1.5 e:.5 g#:.5 b:.5 C:1.5 e:.5 E:.5 D#:.5 E:.5 D#:.5 E:.5 b:.5 D:.5 C:.5 a:1.5 c:.5 e:.5 a:.5 b:1.5 e:.5 C:.5 b:.5 a:2')},
];

// Three tiers. Easy is always open; every two levels finished in a tier opens one more in the tier above.
const SCALES=[
  {id:'s1',t:{pt:'Sol, Lá, Si',en:'G, A, B'},n:sc([79,81,83,81,79,81,83,83,81,81,79])},
  {id:'s2',t:{pt:'Até o Ré agudo',en:'Up to high D'},n:sc([79,81,83,84,86,84,83,81,79])},
  {id:'s3',t:{pt:'Pulinhos',en:'Little jumps'},n:sc([79,83,81,84,83,86,84,81,83,79])},
  {id:'s4',t:{pt:'Notas graves',en:'Low notes'},n:sc([72,74,76,77,79,77,76,74,72])},
  {id:'s5',t:{pt:'Escala de Dó inteira',en:'Whole C scale'},n:sc([72,74,76,77,79,81,83,84,83,81,79,77,76,74,72])},
  {id:'s6',t:{pt:'Pula-pula',en:'Jumping scale'},n:sc([72,76,74,77,76,79,77,81,79,83,81,84,83,81,79,77,76,74,72])},
  {id:'s7',t:{pt:'Surpresa',en:'Surprise'},rand:true,n:sc([79,81,83,84,86])}
 ];
// hide:1 keeps a song in the file but out of the lists, while it is still being worked on.
const LIVE=SONGS.filter(L=>!L.hide);
const LV={easy:SCALES,medium:LIVE.filter(L=>L.lv<3),hard:LIVE.filter(L=>L.lv===3)};
const TIERS=['easy','medium','hard'];
const doneIn=k=>LV[k].filter(L=>S.best[L.id]).length;          // a level counts as done once it has earned a star
// Levels every tier starts with, before anything is earned.
const HEADSTART={easy:Infinity,medium:4,hard:0};
// Past the head start: two finished below opens the next level, and after that each one you finish
// opens the next, so a tier is never walled off by having fewer levels beneath it than above.
const openCount=k=>{if(k==='easy')return LV.easy.length;
 const below=doneIn(TIERS[TIERS.indexOf(k)-1]);
 const earned=below<2?0:Math.floor(below/2)+doneIn(k);
 return Math.min(LV[k].length,Math.max(HEADSTART[k],earned))};
const isOpen=(k,i)=>i<openCount(k);
const needFor=k=>Math.max(0,2-doneIn(TIERS[TIERS.indexOf(k)-1]));  // 0 = gate passed, just finish the ones already open
function surprise(){const pool=[79,81,83,84,86];let i=Math.floor(rnd()*5),o=[];for(let k=0;k<12;k++){o.push(pool[i]);i=Math.max(0,Math.min(4,i+pick([-2,-1,-1,1,1,2])))}return sc(o)}

/* ---------- prizes ---------- */
const PRIZES=[{id:'bow',at:3},{id:'egg1',at:6,pet:1},{id:'flower',at:10},{id:'egg2',at:15,pet:1},{id:'hat',at:22},{id:'shades',at:30},{id:'phones',at:40},{id:'pet3',at:55,pet:1},{id:'crown',at:75}];
const petStage=(b=S.bank)=>PRIZES.filter(p=>p.pet&&p.at<=b).length;
