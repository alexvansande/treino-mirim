// Recorder Hero: Screens, lists, prizes and everything refresh() redraws.
'use strict';
/* ---------- screens ---------- */
let cur='home',listKind='easy',toastT;
function toast(s){let e=$('.toast');if(!e){e=document.createElement('div');e.className='toast';document.body.append(e)}e.textContent=s;e.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>e.hidden=true,3500)}
function show(id){cur=id;$$('.screen').forEach(s=>s.classList.toggle('on',s.id===id));refresh();if(id==='game')sizeHW()}
const starsHTML=(n,cls='')=>[0,1,2].map(i=>`<svg class="star ${i<n?cls:'off'}"><use href="#star"/></svg>`).join('');
function refresh(){
 document.documentElement.lang=S.lang==='pt'?'pt-BR':'en';
 $$('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));
 $$('.bank').forEach(e=>e.textContent=S.bank);
 $$('.bird.me').forEach(e=>{if(!e.firstChild)e.innerHTML=birdSVG();e.dataset.wear=S.wear||''});
 $$('.pet.me').forEach(e=>{const s=petStage();if(e.dataset.s!=s){e.dataset.s=s;e.innerHTML=petSVG(s)}});
 $$('.rec').forEach(e=>{if(!e.firstChild){e.innerHTML=recorderSVG();setFing(e,null)}});
 $$('.lbThumb').forEach(e=>e.textContent=t('thumb'));$$('.lbL').forEach(e=>e.textContent=t('left'));$$('.lbR').forEach(e=>e.textContent=t('right'));
 $('#gLow').textContent=t('low');$('#gHigh').textContent=t('hi');
 $$('.mode[data-mode]').forEach(e=>{const k=e.dataset.mode,lk=(k==='medium'||k==='hard')&&!openCount(k);
  e.classList.toggle('lock',lk);e.dataset.lockmsg=lk?t('lockCard'):''});
 $('#fTitle').textContent=t('free');
 const nx=PRIZES.find(p=>p.at>S.bank),pv=[...PRIZES].reverse().find(p=>p.at<=S.bank);
 $('#nextTxt').textContent=nx?t('nextPrize')(t('pz')[nx.id],nx.at-S.bank):t('allPrizes');
 $('#nextBar').style.width=nx?100*(S.bank-(pv?pv.at:0))/(nx.at-(pv?pv.at:0))+'%':'100%';
 const sk=$('#streak');sk.hidden=S.streak<2;sk.textContent=t('days')(S.streak);
 $('#rhythmSw').setAttribute('aria-pressed',S.rhythm);$('#tapSw').setAttribute('aria-pressed',S.taps);$('#nameSw').setAttribute('aria-pressed',S.names);
 $('#speedSeg').style.visibility=S.rhythm?'visible':'hidden';$('#rhythmHint').textContent=t(S.rhythm?'hintRhythm':'hintOrder');
 $$('#speedSeg button').forEach(b=>b.setAttribute('aria-pressed',(+b.dataset.fast===1)===S.fast));
 $$('#langSeg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===S.lang));
 $$('#recSeg button').forEach(b=>b.setAttribute('aria-pressed',(+b.dataset.g===1)===S.german));
 if(cur==='list')renderList();if(cur==='prizes')renderPrizes();if(cur==='free')renderFound();
 if(cur==='home')$('#homeSay').textContent=$('#homeSay').dataset.i?t('hello')[$('#homeSay').dataset.i]:t('hello')[0]}
function renderList(){
 $('#listTitle').textContent=t(listKind);
 const lockT=listKind==='hard'?'lockHard':'lockMed';
 $('#levels').innerHTML=LV[listKind].map((L,i)=>{const open=isOpen(listKind,i);
  return `<button class="lv ${open?'':'lock'}" data-i="${i}"><h3>${open?'':'🔒 '}${i+1}. ${L.t[S.lang]}</h3>${L.lv?`<small class="lvl l${L.lv}">${t('lvl')[L.lv-1]}</small>`:''}
  ${open?`<div class="dots">${L.rand?'<b style="color:var(--grape);font-size:20px">? ? ?</b>':L.n.slice(0,24).map(n=>`<i style="background:${col(n[0])}"></i>`).join('')}</div>
  <div class="st">${starsHTML(S.best[L.id]||0)}</div>`:`<small class="need">${needFor(listKind)?t(lockT)(needFor(listKind)):t('lockPrev')}</small>`}</button>`}).join('')
  +(listKind==='hard'?`<div class="soon">${t('soon')}</div>`:'')}
function renderPrizes(){
 $('#pzGrid').innerHTML=PRIZES.map(p=>{const got=S.bank>=p.at,ps=PRIZES.filter(q=>q.pet&&q.at<=p.at).length;
  return `<button class="pz ${got?'':'lock'} ${!p.pet&&S.wear===p.id?'sel':''}" data-id="${p.id}" ${p.pet?'data-pet="1"':''}>
   ${p.pet?`<div class="pet">${petSVG(ps)}</div>`:`<div class="bird" data-wear="${p.id}">${birdSVG()}</div>`}
   <span>${t('pz')[p.id]}</span><small><svg class="star"><use href="#star"/></svg>${p.at}</small></button>`}).join('')}
function renderFound(){$('#fFound').innerHTML=NAT.map(m=>{const on=S.found.includes(m);return `<i style="${on?`background:${col(m)};color:#2a2356`:''}">${nm(m)}</i>`}).join('')}
function buildTaps(host,ms){host.innerHTML=(S.taps||!micOK)?[...new Set(ms)].sort((a,b)=>a-b).map(m=>`<button data-m="${m}" style="background:${col(m)}">${nm(m)}</button>`).join(''):''}
document.addEventListener('pointerdown',e=>{const b=e.target.closest('.taps button');if(b&&!(cur==='game'&&G.demo)){sim={m:+b.dataset.m,until:performance.now()+320}}});
