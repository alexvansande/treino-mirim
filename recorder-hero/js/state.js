// Recorder Hero: Helpers and saved progress (localStorage).
'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const rnd=Math.random, pick=a=>a[Math.floor(rnd()*a.length)];

/* ---------- saved state ---------- */
const LS='recorderHero.v1';
let S={bank:0,best:{},wear:'',found:[],names:true,foundDone:false,lang:'pt',german:false,taps:false,rhythm:false,rhy:{},fast:false,last:'',streak:0};
try{Object.assign(S,JSON.parse(localStorage.getItem(LS)||'{}'))}catch(e){}
// Rhythm is a per-song switch; S.rhythm is only the default for a song never touched.
const rhyOn=L=>L&&(L.id in S.rhy)?S.rhy[L.id]:S.rhythm;
const save=()=>{try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}};
