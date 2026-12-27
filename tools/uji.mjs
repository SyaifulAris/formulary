// node tools/uji.mjs  - ujian formula, data dan carian (tanpa pelayar)
import {readFileSync as baca} from 'node:fs';import {createRequire} from 'node:module';import assert from 'node:assert/strict';
const r=createRequire(import.meta.url),b=new URL('../site/',import.meta.url),K=(0,eval)('var module={};'+baca(new URL('js/kira.js',b),'utf8')+';module.exports'),C=(0,eval)('var module={};'+baca(new URL('js/cari.js',b),'utf8')+';module.exports');
globalThis.window={};(0,eval)(baca(new URL('data/ubat.js',b),'utf8'));const U=window.DATA.ubat;C.bina(U);
const dekat=(a,b,e=.01)=>assert.ok(Math.abs(a-b)<=e,`${a} != ${b}`);let n=0;const uji=(t,f)=>{f();n++;console.log('lulus',t)};
uji('dos 15 mg/kg, 10 kg, 120mg/5ml',()=>{const x=K.berat({kg:10,mgkg:15,asas:'dos',n:4,maks:0,kuat:120,isi:5});dekat(x.dos,150);dekat(x.ml,6.25);dekat(x.hari,600)});
uji('dos harian dibahagi dan had',()=>{dekat(K.berat({kg:20,mgkg:50,asas:'hari',n:2}).dos,500);const x=K.berat({kg:80,mgkg:15,asas:'dos',n:4,maks:1000});dekat(x.dos,1000);assert.ok(x.had)});
uji('infusi noradrenalin 0.1 mcg/kg/min 70kg 4mg/50ml',()=>dekat(K.infusi({kadar:.1,unit:'mcgkgmin',kg:70,mg:4,ml:50}).mlj,5.25));
uji('CrCl',()=>{dekat(K.crcl({umur:60,kg:70,cr:100,p:false}),68.88);dekat(K.crcl({umur:60,kg:70,cr:100,p:true}),58.24)});
uji('eGFR CKD-EPI 2021',()=>{dekat(K.egfr({umur:50,cr:88.4,p:false}),92,1);dekat(K.egfr({umur:50,cr:88.4,p:true}),69,1)});
uji('BSA, BMI, IBW',()=>{const x=K.badan({kg:70,cm:170,p:false});dekat(x.bsa,1.818);dekat(x.bmi,24.22);dekat(x.ibw,65.94,.05)});
uji('titisan',()=>dekat(K.titis({ml:1000,jam:8,set:20}).titis,41.67));
uji('minggu epid',()=>{const f=(y,m,d)=>{const x=K.me(new Date(y,m-1,d));return x.me+'/'+x.tahun};assert.equal(f(2026,12,27),'52/2026');assert.equal(f(2027,1,2),'52/2026');assert.equal(f(2027,1,3),'1/2027');assert.equal(f(2026,1,3),'53/2025');assert.equal(f(2024,12,29),'1/2025')});
uji('data: id unik, tiada HPJB/MSF',()=>{assert.equal(new Set(U.map(u=>u.id)).size,U.length);assert.ok(U.length>1400);for(const u of U)for(const e of u.e){assert.ok(['HDOK','HRPB','HTAA'].includes(e.h));assert.ok(!/undefined|�/.test(JSON.stringify(e)))}});
uji('atenolol tiada dos ADHD',()=>assert.ok(!U.filter(u=>/^Atenolol/.test(u.n)).some(u=>/hyperactiv/i.test(JSON.stringify(u)))));
uji('suntikan tiada jenama tablet',()=>assert.ok(!U.filter(u=>u.b==='suntikan').some(u=>(u.j||[]).some(j=>/\btablets?\b|\bcapsules?\b|suppositor|\bcream\b/i.test(j[1])&&!/inject|infus|vial|\biv\b|syringe|ampoule|vaccine/i.test(j[1])))));
const atas=(q,t)=>C.cari(q,t)[0]?.u.n||'';
uji('carian',()=>{assert.match(atas('pcm'),/^Paracetamol/);assert.match(atas('metformin 500'),/^Metformin HCl 500/);assert.match(atas('norvasc'),/^Amlodipine/);assert.match(atas('gtn'),/^Glyceryl/);assert.ok(C.cari('darah tinggi').length>20);assert.ok(C.cari('kencing manis').length>5);assert.ok(C.cari('amlodipine',{h:'HTAA'}).every(x=>x.u.e.some(e=>e.h==='HTAA')));assert.ok(C.cadang('amlodipne').includes('amlodipine'));assert.equal(C.cari('zzzz').length,0)});
console.log(n,'ujian lulus');
