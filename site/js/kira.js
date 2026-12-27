/* Formula sahaja, tanpa paparan. Diuji dalam tools/uji.mjs. */
(function(g){
const K={
 // dos: mg/kg, asas 'dos' (setiap dos) atau 'hari' (jumlah sehari dibahagi n)
 berat({kg,mgkg,asas,n,maks,kuat,isi}){
  let dos=kg*mgkg; if(asas==='hari')dos/=n;
  const had=maks>0&&dos>maks; if(had)dos=maks;
  return{dos,hari:dos*n,ml:kuat>0&&isi>0?dos/(kuat/isi):null,had};
 },
 // ml/jam bagi infusi; unit: mcgkgmin, mcgmin, mgkgj, mgj
 infusi({kadar,unit,kg,mg,ml}){
  const mgj={mcgkgmin:kadar*kg*60/1000,mcgmin:kadar*60/1000,mgkgj:kadar*kg,mgj:kadar}[unit];
  return{mgj,kepekatan:mg/ml,mlj:mgj/(mg/ml)};
 },
 // Cockcroft-Gault, kreatinin umol/L
 crcl({umur,kg,cr,p}){return(140-umur)*kg*(p?1.04:1.23)/cr},
 // CKD-EPI 2021 tanpa pekali kaum
 egfr({umur,cr,p}){const s=cr/88.4,k=p?.7:.9,a=p?-.241:-.302;return 142*Math.min(s/k,1)**a*Math.max(s/k,1)**-1.2*.9938**umur*(p?1.012:1)},
 badan({kg,cm,p}){return{bsa:Math.sqrt(kg*cm/3600),bmi:kg/(cm/100)**2,ibw:cm>=152.4?(p?45.5:50)+2.3*(cm/2.54-60):null}},
 titis({ml,jam,set}){return{mlj:ml/jam,titis:ml*set/(jam*60)}},
 // Minggu epidemiologi: Ahad hingga Sabtu; ME1 mengandungi sekurang-kurangnya 4 hari Januari
 me(d){
  const m=t=>{const j=new Date(Date.UTC(t,0,4));return j.getTime()-j.getUTCDay()*864e5};
  const h=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate());let t=d.getFullYear();
  if(h<m(t))t--;else if(h>=m(t+1))t++;
  return{me:Math.floor((h-m(t))/6048e5)+1,tahun:t};
 },
 hariTahun(d){return Math.round((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(d.getFullYear(),0,1))/864e5)+1}
};
g.Kira=K; if(typeof module!=='undefined')module.exports=K;
})(typeof window!=='undefined'?window:globalThis);
