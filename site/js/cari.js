/* Carian: nama, jenama, singkatan, indikasi dan kod MDC, dengan cadangan ejaan. */
(function(g){
const SINONIM={pcm:'paracetamol',acetaminophen:'paracetamol',panadol:'paracetamol',gtn:'glyceryl trinitrate',nitroglycerin:'glyceryl trinitrate',epinephrine:'adrenaline',norepinephrine:'noradrenaline',albuterol:'salbutamol',ventolin:'salbutamol',lidocaine:'lignocaine',acyclovir:'aciclovir',aciclovir:'acyclovir',mtx:'methotrexate',aspirin:'acetylsalicylic',asa:'acetylsalicylic',hctz:'hydrochlorothiazide',furosemide:'frusemide',frusemide:'furosemide',hcq:'hydroxychloroquine',ors:'oral rehydration',augmentin:'clavulanate',bactrim:'trimethoprim',cotrimoxazole:'trimethoprim',nacl:'sodium chloride',kcl:'potassium chloride',mgso4:'magnesium sulphate',txa:'tranexamic',cpz:'chlorpromazine',cpg:'clopidogrel',isdn:'isosorbide dinitrate',ptu:'propylthiouracil',vit:'vitamin'};
const SAKIT={demam:'pyrexia',sakit:'pain','kencing-manis':'diabetes','darah-tinggi':'hypertension','buah-pinggang':'renal','batuk-kering':'tuberculosis',kepala:'headache',lelah:'asthma',asma:'asthma',batuk:'cough',muntah:'vomiting',cirit:'diarrhoea',sembelit:'constipation',sawan:'epilepsy',gastrik:'ulcer',gatal:'pruritus',alahan:'allergic',kanser:'carcinoma',jantung:'heart',kulit:'skin',malaria:'malaria',tibi:'tuberculosis',buasir:'haemorrhoids',kudis:'scabies',cacing:'worm',kemurungan:'depression'};
const norm=t=>(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/(\d)\s+(mg|mcg|g|ml|iu|%)(?![a-z])/g,'$1$2').replace(/[^a-z0-9.%*+/]+/g,' ').trim();
let I=[],KATA=[];
function bina(U){
 const k=new Set();
 I=U.map(u=>{u.g.toLowerCase().match(/[a-z]{5,}/g)?.forEach(x=>k.add(x));
  return{u,n:norm(u.n),j:norm((u.j||[]).filter(x=>x[0]<2).map(x=>x[1]).join(' ; ')),i:norm(u.e.map(e=>e.i).join(' ')),m:u.e.map(e=>(e.m||'').toLowerCase()).join(' ')}});
 KATA=[...k];
}
const jarak=(a,b)=>{if(Math.abs(a.length-b.length)>2)return 9;let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=c}return p[b.length]};
const mula=(t,w)=>t.startsWith(w)||t.includes(' '+w);
function skor(x,w){
 const v=[w]; if(SINONIM[w])v.push(SINONIM[w]); let s=0;
 for(const q of v){
  if(x.n.startsWith(q))s=Math.max(s,100); else if(mula(x.n,q))s=Math.max(s,80);
  else if(q.length>3&&x.n.includes(q))s=Math.max(s,50);
  if(mula(x.j,q))s=Math.max(s,q===w?60:20);
 }
 if(!s&&w.length>3&&x.m.startsWith(w))s=70;
 if(!s&&w.length>2&&(mula(x.i,w)||(SAKIT[w]&&x.i.includes(SAKIT[w]))))s=25;
 return s;
}
function cari(q,t={}){
 const W=norm(q).replace(/\b(kencing manis|darah tinggi|buah pinggang|batuk kering)\b/g,m=>m.replace(' ','~')).split(' ').filter(Boolean).map(w=>w.replace('~','-')),o=[];
 for(const x of I){
  const u=x.u;
  if(t.h&&!u.e.some(e=>e.h===t.h))continue;
  if(t.b&&u.b!==t.b)continue; if(t.a&&u.a!==t.a)continue;
  if(t.k&&!u.e.some(e=>(!t.h||e.h===t.h)&&(e.k||[]).includes(t.k)))continue;
  let s=0,ok=true; for(const w of W){const z=skor(x,w);if(!z){ok=false;break}s+=z}
  if(ok)o.push({u,s:s/(W.length||1)});
 }
 o.sort((a,b)=>b.s-a.s||a.u.n.localeCompare(b.u.n,'en',{numeric:true}));
 return o;
}
function cadang(q){
 const w=norm(q).split(' ').filter(x=>x.length>3)[0]; if(!w)return[];
 return KATA.map(k=>[Math.min(jarak(w,k),k.length>w.length?jarak(w,k.slice(0,w.length)):9),k]).filter(x=>x[0]<=(w.length>6?2:1)).sort((a,b)=>a[0]-b[0]).slice(0,4).map(x=>x[1]);
}
g.Cari={bina,cari,cadang,norm}; if(typeof module!=='undefined')module.exports=g.Cari;
})(typeof window!=='undefined'?window:globalThis);
