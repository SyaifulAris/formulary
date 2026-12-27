(function(){'use strict';
const D=window.DATA,U=D.ubat,Pet=new Map(U.map(u=>[u.id,u]));Cari.bina(U);
const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)];
const E=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let S={bahasa:'ms',tema:'',suka:[],baru:[],nota:{},lok:0};try{S=Object.assign(S,JSON.parse(localStorage.getItem('fk')||'{}'))}catch(e){}
const jaga=()=>{try{localStorage.setItem('fk',JSON.stringify(S))}catch(e){}};
S.suka=S.suka.filter(x=>Pet.has(x));S.baru=S.baru.filter(x=>Pet.has(x));
const L=(m,e)=>S.bahasa==='en'?e:m;
const HOSP={HDOK:['Hospital Duchess of Kent','Sandakan'],HRPB:['Hospital Raja Permaisuri Bainun','Ipoh'],HTAA:['Hospital Tengku Ampuan Afzan','Kuantan']},TH=D.meta.tahun;
const KAT=[['A*','A1','Pakar bagi indikasi tertentu sahaja','Consultant/specialist, specific indications only'],['A','A','Pakar','Consultant/specialist'],['A/KK','AKK','Pakar dan pakar perubatan keluarga','Consultant/specialist and family medicine specialist'],['B','B','Pegawai perubatan','Medical officer'],['C','C','Paramedik','Paramedical staff'],['C+','CP','Paramedik yang menjalankan perbidanan','Paramedical staff doing midwifery']];
const SIS={A:['Pencernaan dan metabolik','Digestive and metabolic'],B:['Darah','Blood'],C:['Jantung dan salur darah','Heart and vessels'],D:['Kulit','Skin'],G:['Genitourinari dan hormon seks','Genitourinary'],H:['Hormon sistemik','Systemic hormones'],J:['Jangkitan','Infections'],L:['Kanser dan imun','Cancer and immune'],M:['Otot dan sendi','Muscle and joint'],N:['Saraf dan mental','Nervous system'],P:['Parasit','Parasites'],R:['Pernafasan','Respiratory'],S:['Mata dan telinga','Eye and ear'],V:['Pelbagai','Various']};
const BTK={tablet:['Tablet','Tablet'],kapsul:['Kapsul','Capsule'],suntikan:['Suntikan dan infusi','Injection and infusion'],cecair:['Cecair oral','Oral liquid'],larutan:['Larutan','Solution'],luaran:['Sapuan luar','Topical'],mata:['Mata','Eye'],telinga:['Telinga','Ear'],hidung:['Hidung','Nasal'],inhaler:['Sedutan','Inhaled'],supositori:['Rektal, vagina dan rahim','Rectal, vaginal, uterine'],tampalan:['Tampalan','Patch'],serbuk:['Serbuk','Powder'],'gula-gula':['Gula-gula getah','Gum'],lain:['Lain-lain','Other']};
const LOK=[['Segamat',2.515,102.816],['Johor Bahru',1.493,103.741],['Kuala Lumpur',3.139,101.687],['Shah Alam',3.073,101.518],['Seremban',2.726,101.938],['Melaka',2.19,102.25],['Ipoh',4.597,101.09],['George Town',5.414,100.329],['Alor Setar',6.121,100.36],['Kangar',6.441,100.198],['Kota Bharu',6.125,102.238],['Kuala Terengganu',5.33,103.14],['Kuantan',3.808,103.326],['Kuching',1.553,110.359],['Miri',4.399,113.991],['Kota Kinabalu',5.98,116.073],['Sandakan',5.84,118.118],['Labuan',5.28,115.24]];
const HIJ=['Muharam','Safar','Rabiulawal','Rabiulakhir','Jamadilawal','Jamadilakhir','Rejab','Syaaban','Ramadan','Syawal','Zulkaedah','Zulhijah'];
const g=Ikon.garis,isi=$('#isi');let jamT=0;
const kat=k=>{const x=KAT.find(y=>y[0]===k);return`<span class="kat k-${x[1]}" title="${E(L(x[2],x[3]))}">${E(k)}</span>`};
const semuaKat=u=>KAT.map(k=>k[0]).filter(k=>u.e.some(e=>(e.k||[]).includes(k)));
const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2200)};
const no=(n,d=1)=>Number(n).toLocaleString('en-MY',{maximumFractionDigits:d});

function nav(r){const A=[['','utama',L('Utama','Home')],['cari','cari',L('Cari','Search')],['kira','kira',L('Kira','Calculate')],['simpan','simpan',L('Simpanan','Saved')],['panduan','panduan',L('Panduan','Guide')]];
 $('#nav').innerHTML=A.map(a=>`<a href="#/${a[0]}" ${r===a[0]||(r==='ubat'&&a[0]==='cari')?'aria-current="page"':''}>${g(a[1])}<span>${a[2]}</span></a>`).join('')}
const tanda=(t,q)=>{t=E(t);const w=Cari.norm(q||'').split(' ').filter(x=>x.length>1&&/^[a-z0-9]+$/.test(x));return w.length?t.replace(new RegExp('('+w.join('|')+')(?![^&]{0,6};)','gi'),'<mark>$1</mark>'):t};
function baris(u,q){const w=Cari.norm(q||''),jen=w&&!Cari.norm(u.n).includes(w.split(' ')[0])?(u.j||[]).find(j=>j[0]<2&&Cari.norm(j[1]).includes(w)):null,i=u.e.find(e=>e.i)?.i||'';
 return`<li><a href="#/ubat/${u.id}">${Ikon.bentuk(u.b)}<span class="tn"><b>${tanda(u.n,q)}</b><span>${jen?L('Jenama: ','Brand: ')+tanda(jen[1],q):tanda(i,q)}</span></span><span class="kats">${semuaKat(u).slice(0,2).map(kat).join('')}</span></a></li>`}
const senarai=(a,q)=>`<ul class="senarai">${a.map(u=>baris(u,q)).join('')}</ul>`;

/* ---------- Utama ---------- */
function hijrah(d){try{const p=Object.fromEntries(new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn',{day:'numeric',month:'numeric',year:'numeric'}).formatToParts(d).map(x=>[x.type,x.value]));return`${parseInt(p.day)} ${HIJ[p.month-1]} ${parseInt(p.year)}H`}catch(e){return'–'}}
function detik(){const d=new Date(),j=$('#jam');if(!j){clearInterval(jamT);return}
 const h=d.getHours(),m=d.getMinutes(),pad=x=>String(x).padStart(2,'0');
 j.innerHTML=`${pad(h)}:${pad(m)}<small>${pad(d.getSeconds())}</small>`;
 const k=d.toDateString()+h+':'+m+S.bahasa;if(detik.k===k&&$('#blister').childElementCount)return;detik.k=k;
 $('#salam').textContent=h<12?L('Selamat pagi','Good morning'):h<14?L('Selamat tengah hari','Good afternoon'):h<19?L('Selamat petang','Good afternoon'):L('Selamat malam','Good evening');
 $('#tarikh').textContent=d.toLocaleDateString(L('ms-MY','en-MY'),{weekday:'long',day:'numeric',month:'long',year:'numeric'});
 const me=Kira.me(d);$('#hij').textContent=hijrah(d);$('#me').textContent=`ME ${me.me}/${me.tahun}`;$('#hari').textContent=`${Kira.hariTahun(d)} / ${Kira.hariTahun(new Date(d.getFullYear(),11,31))}`;
 $('#blister').innerHTML=Array.from({length:24},(_,x)=>`<i class="${x<h?'lepas':x===h?'kini':''}" ${x===h?`style="--p:${m/60*360}deg"`:''}></i>`).join('');
 $('#blk').textContent=L(`${23-h} jam penuh berbaki hari ini`,`${23-h} full hours left today`)}
const CU=c=>c===0?L('cerah','clear'):c<4?L('berawan','cloudy'):c<50?L('berkabus','foggy'):c<70?L('hujan','rain'):c<80?L('sejuk','cold'):c<90?L('hujan lebat','showers'):L('ribut petir','thunderstorm');
async function cuaca(){const l=LOK[S.lok]||LOK[0],e=$('#cuaca');if(!e)return;e.textContent=l[0];
 try{let c=cuaca.c;if(!c||c.l!==S.lok||Date.now()-c.t>9e5){const r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${l[1]}&longitude=${l[2]}&current=temperature_2m,weather_code&timezone=auto`);if(!r.ok)throw 0;const j=await r.json();c=cuaca.c={l:S.lok,t:Date.now(),s:Math.round(j.current.temperature_2m),k:j.current.weather_code}}
 if($('#cuaca')&&c.l===S.lok)$('#cuaca').textContent=`${l[0]} ${c.s}°C, ${CU(c.k)}`}catch(x){}}
function hariIni(){const c=U.filter(u=>u.e.length===3&&u.a&&u.e.every(e=>!e.f&&e.i&&e.d)),d=new Date();return c[(d.getFullYear()*366+Kira.hariTahun(d))*7919%c.length]}
function utama(){const jk=KAT.map(k=>[k,U.filter(u=>semuaKat(u).includes(k[0])).length]),mx=Math.max(...jk.map(x=>x[1])),h=hariIni();
 const cs=Object.keys(SIS).map(s=>[s,U.filter(u=>u.a===s).length]);
 isi.innerHTML=`<div class="hero"><div class="atas"><div class="jenama"><img src="icons/ikon.svg" alt="">FormulariKu</div><div class="tbl"><button id="bh" aria-label="${L('Switch to English','Tukar ke Bahasa Melayu')}">${L('EN','BM')}</button><button id="tm" aria-label="${L('Tukar tema','Change theme')}">${g(gelap()?'mentari':'bulan')}</button></div></div>
 <h1 class="salam" id="salam" style="font-size:1.15rem;font-weight:500;letter-spacing:0"></h1><div class="jam" id="jam" role="timer" aria-live="off"></div><p class="tarikh" id="tarikh"></p>
 <dl class="fakta"><div><dt>Hijrah (±1 ${L('hari','day')})</dt><dd id="hij"></dd></div><div><dt>${L('Minggu epidemiologi','Epidemiological week')}</dt><dd id="me"></dd></div><div><dt>${L('Hari dalam tahun','Day of year')}</dt><dd id="hari"></dd></div><div><dt>${L('Cuaca','Weather')}</dt><dd><button id="cuaca" aria-label="${L('Tukar lokasi cuaca','Change weather location')}"></button></dd></div></dl>
 <div class="blister" id="blister" aria-hidden="true"></div><div class="bl"><span>${L('Satu biji, satu jam','One pill, one hour')}</span><span id="blk"></span></div></div>
 <form class="kotakb" id="fc" role="search" style="margin-top:18px"><label class="kotak">${g('cari')}<input type="search" id="q0" placeholder="${L('Cari ubat, jenama atau penyakit','Search drug, brand or condition')}" autocomplete="off" enterkeyhint="search" aria-label="${L('Cari ubat','Search drugs')}"></label></form>
 ${S.baru.length?`<section><h2>${L('Baru dibuka','Recently opened')}</h2>${senarai(S.baru.slice(0,3).map(x=>Pet.get(x)))}</section>`:''}
 <section><h2>${L('Cari mengikut sistem badan','Browse by body system')}</h2><div class="sistem">${cs.map(([s,n])=>`<a href="#/cari?a=${s}">${Ikon.sistem(s)}<span>${L(...SIS[s])}</span><small>${n}</small></a>`).join('')}</div></section>
 <div class="dua-lajur"><section><h2>${L('Siapa boleh preskripsi','Who can prescribe')}</h2><div class="jalur">${jk.map(([k,n])=>`<a href="#/cari?k=${encodeURIComponent(k[0])}">${kat(k[0])}<span class="k-${k[1]}"><span class="nm" style="display:block">${L(k[2],k[3])}</span><span class="bar" style="display:block"><i style="width:${n/mx*100}%"></i></span></span><b>${n}</b></a>`).join('')}</div></section>
 <div><section><h2>${L('Ubat hari ini','Drug of the day')}</h2><a class="hari" href="#/ubat/${h.id}">${Ikon.bentuk(h.b)}<span style="display:block"><b>${E(h.n)}</b><span>${E(h.e[0].i)}</span></span></a></section>
 <section><h2>${L('Formulari dalam aplikasi','Formularies in this app')}</h2><ul class="senarai">${Object.keys(HOSP).map(x=>`<li><a href="#/cari?h=${x}"><span class="tn"><b>${HOSP[x][0]}</b><span>${HOSP[x][1]}, ${L('edisi','edition')} ${TH[x]}</span></span><b>${no(U.filter(u=>u.e.some(e=>e.h===x)).length)}</b></a></li>`).join('')}</ul></section></div></div>
 <p class="nota">${L('Bantuan rujukan sahaja. Sahkan dos, status pendaftaran dan stok dengan formulari hospital anda atau ahli farmasi sebelum preskripsi.','Reference aid only. Verify dose, registration status and stock with your hospital formulary or pharmacist before prescribing.')} <a href="#/panduan">${L('Had data ini','Limits of this data')}</a></p>`;
 $('#fc').onsubmit=e=>{e.preventDefault();location.hash='#/cari?q='+encodeURIComponent($('#q0').value.trim())};
 $('#q0').oninput=e=>{if(e.target.value.trim().length>1){fokus=true;location.hash='#/cari?q='+encodeURIComponent(e.target.value)}};
 $('#bh').onclick=()=>{S.bahasa=L('en','ms');jaga();laluan()};$('#tm').onclick=()=>{S.tema=gelap()?'terang':'gelap';jaga();tema();$('#tm').innerHTML=g(gelap()?'mentari':'bulan')};
 $('#cuaca').onclick=pilihLok;detik.k='';detik();clearInterval(jamT);jamT=setInterval(detik,1000);cuaca()}
const gelap=()=>S.tema?S.tema==='gelap':matchMedia('(prefers-color-scheme:dark)').matches;
const tema=()=>{if(S.tema)document.documentElement.dataset.tema=S.tema};
function pilihLok(){const d=document.createElement('dialog');d.innerHTML=`<form method="dialog"><h2>${L('Lokasi cuaca','Weather location')}</h2><select aria-label="${L('Lokasi','Location')}">${LOK.map((l,i)=>`<option value="${i}" ${i===S.lok?'selected':''}>${l[0]}</option>`).join('')}</select><button class="btn">${L('Guna lokasi ini','Use this location')}</button></form>`;document.body.append(d);d.onclose=()=>{if(d.returnValue!=='x'){S.lok=+$('select',d).value;jaga();cuaca()}d.remove()};d.oncancel=()=>{d.returnValue='x'};d.showModal()}

/* ---------- Cari ---------- */
let fokus=false,had=40;
function halCari(p){const t={h:p.get('h')||'',k:p.get('k')||'',b:p.get('b')||'',a:p.get('a')||''},q0=p.get('q')||'';had=40;
 const pil=(n,lbl,o)=>`<select data-t="${n}" class="${t[n]?'on':''}" aria-label="${lbl}"><option value="">${lbl}</option>${o.map(x=>`<option value="${E(x[0])}" ${t[n]===x[0]?'selected':''}>${E(x[1])}</option>`).join('')}</select>`;
 isi.innerHTML=`<div class="kepala"><h1 style="margin-bottom:12px">${L('Cari ubat','Search drugs')}</h1><div class="kotak">${g('cari')}<input type="search" id="q" value="${E(q0)}" placeholder="${L('Nama, jenama, singkatan atau penyakit','Name, brand, abbreviation or condition')}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${L('Cari ubat','Search drugs')}"><button id="x" aria-label="${L('Padam carian','Clear search')}" ${q0?'':'hidden'}>${g('tutup')}</button></div>
 <div class="tapis">${pil('h',L('Semua hospital','All hospitals'),Object.keys(HOSP).map(h=>[h,h+', '+HOSP[h][1]]))}${pil('k',L('Semua kategori','All categories'),KAT.map(k=>[k[0],k[0]+' – '+L(k[2],k[3])]))}${pil('a',L('Semua sistem','All systems'),Object.keys(SIS).map(s=>[s,L(...SIS[s])]))}${pil('b',L('Semua bentuk','All forms'),Object.keys(BTK).map(b=>[b,L(...BTK[b])]))}</div><p class="kecil" id="bil" role="status"></p></div><div id="has"></div>`;
 const q=$('#q');const lukis=()=>{const v=q.value.trim(),r=Cari.cari(v,t);$('#x').hidden=!q.value;
  const ada=v||t.h||t.k||t.a||t.b;$('#bil').innerHTML=r.length?`${no(r.length)} ${L('ubat','drugs')}${t.h||t.k||t.a||t.b?` <button class="balik" id="rs" style="padding:0 8px;min-height:32px">${L('Buang tapisan','Clear filters')}</button>`:''}`:'';
  if($('#rs'))$('#rs').onclick=()=>{location.hash='#/cari?q='+encodeURIComponent(v)};
  if(r.length)$('#has').innerHTML=senarai(r.slice(0,had).map(x=>x.u),v)+(r.length>had?`<button class="btn dua lagi" id="lg">${L('Tunjuk lagi','Show more')} (${no(r.length-had)})</button>`:'');
  else{const c=Cari.cadang(v),tp=t.h||t.k||t.a||t.b;$('#has').innerHTML=`<div class="kosong"><h2>${L('Tiada padanan untuk','No match for')} “${E(v)}”</h2><p>${tp?L('Tapisan sedang aktif. Buang tapisan atau semak ejaan.','Filters are active. Clear them or check the spelling.'):L('Semak ejaan, atau cari dengan nama generik. Ubat itu mungkin tiada dalam tiga formulari ini.','Check the spelling or try the generic name. It may not be in these three formularies.')}</p>${c.length?`<p>${L('Maksud anda:','Did you mean:')}</p>`:''}<div class="cip">${c.map(x=>`<a href="#/cari?q=${x}">${x}</a>`).join('')}${tp?`<a href="#/cari?q=${encodeURIComponent(v)}">${L('Buang tapisan','Clear filters')}</a>`:''}</div></div>`}
  if($('#lg'))$('#lg').onclick=()=>{had+=40;lukis()}};
 const url=()=>{const n=new URLSearchParams();if(q.value.trim())n.set('q',q.value);for(const k in t)if(t[k])n.set(k,t[k]);history.replaceState(null,'','#/cari'+(String(n)?'?'+n:''))};
 let tm;q.oninput=()=>{clearTimeout(tm);tm=setTimeout(()=>{had=40;lukis();url()},90)};$('#x').onclick=()=>{q.value='';lukis();url();q.focus()};
 $$('[data-t]').forEach(s=>s.onchange=()=>{t[s.dataset.t]=s.value;s.classList.toggle('on',!!s.value);had=40;lukis();url()});lukis();
 if(fokus||(!q0&&!Object.values(t).some(Boolean)&&matchMedia('(pointer:fine)').matches)){q.focus();q.setSelectionRange(q.value.length,q.value.length)}fokus=false}

/* ---------- Butiran ubat ---------- */
function teks(t){ // pecahkan pada penomboran dan kumpulan umur; perkataan tidak diubah
 const b=t.replace(/(^|[^&,/(]\s|\.)(?=(?:i{1,3}|iv|v|vi{1,3}|ix|x)[).]\s?(?!&|and\b|,))/g,(m,a)=>/\b(and|or|to|indication|indikasi)\s$/i.test(a)?m:a+'\n').replace(/([.;)]\s)(?=(?:ADULTS?|CHILD(?:REN)?|ELDERLY|INFANTS?|NEONATES?|Adults?|Child(?:ren)?|Maintenance|Initial|Max(?:imum)?)\b[^.]{0,30}:)/g,'$1\n').split('\n').map(x=>x.trim()).filter(Boolean);
 return b.map(x=>`<p class="${/^(i{1,3}|iv|v|vi{1,3}|ix|x)[).]/.test(x)?'en':''}">${E(x)}</p>`).join('')}
const BENDERA={potong:['m','Teks ini terputus dalam data sumber. Rujuk formulari asal.','This text is cut off in the source data. Check the original formulary.'],indikasi:['m','Indikasi dalam data sumber adalah untuk ubat lain dan telah dibuang. Rujuk entri hospital lain.','The source listed another drug’s indication here, so it was removed. See the other hospitals’ entries.'],beza:['','Kandungan entri ini jauh berbeza daripada hospital lain. Banding sebelum guna.','This entry differs markedly from the other hospitals. Compare before use.'],kategori:['','Kategori preskriber tiada dalam data sumber.','Prescriber category is missing from the source data.']};
function rekod(u,e,i){const b=(t,v,c='')=>v?`<dt>${t}</dt><dd class="${c}">${teks(v)}</dd>`:'';
 return`<article class="rekod" id="r${i}" ${i?'hidden':''} aria-label="${e.h}"><header><h2>${HOSP[e.h][0]}</h2><p>${HOSP[e.h][1]}, ${L('formulari','formulary')} ${TH[e.h]}</p></header>
 ${(e.k||[]).map(k=>{const x=KAT.find(y=>y[0]===k);return`<div class="ks">${kat(k)}<span>${L(x[2],x[3])}</span></div>`}).join('')}
 ${(e.f||[]).filter(f=>BENDERA[f]&&!(f==='kategori'&&e.s?.startsWith('Tidak ber'))).map(f=>`<div class="amar ${BENDERA[f][0]}">${g('amaran')}<span>${L(BENDERA[f][1],BENDERA[f][2])}</span></div>`).join('')}
 <dl>${e.n?`<dt>${L('Nama dalam formulari','Name in formulary')}</dt><dd>${E(e.n)}</dd>`:''}${b(L('Indikasi','Indications'),e.i)}${b(L('Dos','Dosage'),e.d||L('Tiada dalam data sumber.','Not in the source data.'),'dos')}${b(L('Sekatan preskripsi','Prescribing restrictions'),e.s)}${b(L('Catatan tambahan hospital','Additional hospital note'),e.t)}${b(L('Kod atau catatan bekalan','Supply code or remark'),e.r)}${e.m?`<dt>${L('Kod MDC','MDC code')}</dt><dd>${E(e.m)}</dd>`:''}</dl></article>`}
function salin(u){return u.n+'\n\n'+u.e.map(e=>`${e.h} ${TH[e.h]} | ${L('Kategori','Category')}: ${(e.k||['–']).join(', ')}\n${L('Indikasi','Indications')}: ${e.i||'–'}\n${L('Dos','Dosage')}: ${e.d||'–'}${e.s?`\n${L('Sekatan','Restrictions')}: ${e.s}`:''}${(e.f||[]).filter(f=>BENDERA[f]).map(f=>'\n! '+L(BENDERA[f][1],BENDERA[f][2])).join('')}`).join('\n\n')+'\n\n'+L('Rujukan sahaja. Sahkan sebelum preskripsi.','Reference only. Verify before prescribing.')}
function ubat(id){const u=Pet.get(id);if(!u){isi.innerHTML=`<div class="kepala"><h1>${L('Ubat tidak ditemui','Drug not found')}</h1></div><div class="kosong"><p>${L('Pautan ini mungkin lama.','This link may be old.')}</p><div class="cip"><a href="#/cari">${L('Cari ubat','Search drugs')}</a></div></div>`;return}
 S.baru=[id,...S.baru.filter(x=>x!==id)].slice(0,12);jaga();
 const lain=U.filter(x=>x!==u&&x.g.toLowerCase()===u.g.toLowerCase()),J=[0,1,2].map(n=>(u.j||[]).filter(j=>j[0]===n)),JT=[L('Kekuatan sepadan','Matching strength'),L('Bentuk tidak dinyatakan','Form not stated'),L('Kekuatan lain','Other strengths')];
 isi.innerHTML=`<div class="kepala"><button class="balik" id="bk">${g('balik')}${L('Kembali','Back')}</button><div class="tajuk">${Ikon.bentuk(u.b)}<div><h1>${E(u.n)}</h1><p class="kecil">${L(...BTK[u.b])}${u.a?', '+L(...SIS[u.a]).toLowerCase():''}</p></div></div>
 <div class="aksi"><button id="sk" aria-pressed="${S.suka.includes(id)}">${g('simpan')}<span>${S.suka.includes(id)?L('Disimpan','Saved'):L('Simpan','Save')}</span></button><a href="#/kira/berat">${g('kira')}${L('Kira dos','Calculate dose')}</a><button id="sl">${g('salin')}${L('Salin','Copy')}</button>${navigator.share?`<button id="kg">${g('kongsi')}${L('Kongsi','Share')}</button>`:''}</div></div>
 ${u.e.length>1?`<div class="tab" role="tablist" aria-label="${L('Hospital','Hospital')}">${u.e.map((e,i)=>`<button role="tab" aria-selected="${!i}" aria-controls="r${i}">${e.h}<small>${HOSP[e.h][1]}</small></button>`).join('')}</div>`:''}
 <div class="hosp">${u.e.map((e,i)=>rekod(u,e,i)).join('')}</div>
 ${u.j?`<details><summary>${L('Jenama','Brands')} (${u.j.length})</summary><div><p class="kecil">${L('Dipadankan secara automatik daripada data sumber. Semak pendaftaran semasa di','Matched automatically from the source data. Check current registration at')} <a href="https://quest3plus.bpfk.gov.my/" target="_blank" rel="noopener">NPRA QUEST</a>.</p>${J.map((a,n)=>a.length?`<h3 style="margin-top:14px">${JT[n]}</h3><ul class="brg">${a.map(j=>`<li>${E(j[1])}</li>`).join('')}</ul>`:'').join('')}</div></details>`:''}
 <details ${S.nota[id]?'open':''}><summary>${L('Nota saya','My note')}</summary><div><textarea id="nt" aria-label="${L('Nota saya','My note')}" placeholder="${L('Contoh: stok ada di farmasi klinik pakar','Example: stocked at specialist clinic pharmacy')}">${E(S.nota[id]||'')}</textarea><p class="kecil">${L('Kekal dalam peranti ini sahaja. Jangan tulis maklumat pesakit.','Stays on this device only. Do not enter patient details.')}</p></div></details>
 ${lain.length?`<section><h2>${L('Kekuatan dan bentuk lain','Other strengths and forms')}</h2>${senarai(lain)}</section>`:''}`;
 $('#bk').onclick=()=>history.length>1?history.back():location.hash='#/cari';
 $('#sk').onclick=e=>{const on=!S.suka.includes(id);S.suka=on?[id,...S.suka]:S.suka.filter(x=>x!==id);jaga();const b=e.currentTarget;b.setAttribute('aria-pressed',on);$('span',b).textContent=on?L('Disimpan','Saved'):L('Simpan','Save')};
 $('#sl').onclick=async()=>{try{await navigator.clipboard.writeText(salin(u));toast(L('Disalin','Copied'))}catch(e){toast(L('Peranti tidak benarkan salinan','Copy is blocked on this device'))}};
 if($('#kg'))$('#kg').onclick=()=>navigator.share({title:u.n,text:salin(u)}).catch(()=>{});
 $('#nt').oninput=e=>{const v=e.target.value;if(v.trim())S.nota[id]=v;else delete S.nota[id];jaga()};
 $$('.tab button').forEach((b,i)=>b.onclick=()=>{$$('.tab button').forEach((x,j)=>x.setAttribute('aria-selected',i===j));$$('.rekod').forEach((r,j)=>r.hidden=i!==j)})}

/* ---------- Kalkulator ---------- */
const JAN=()=>['p',L('Jantina','Sex'),'',[['l',L('Lelaki','Male')],['p',L('Perempuan','Female')]]];
const M=(k,l,s,a,b)=>[k,l,s,null,a,b];
const KIRA={
 berat:{t:['Dos ikut berat','Weight-based dose'],s:['mg/kg kepada mg dan ml, dengan had maksimum','mg/kg to mg and ml, with a maximum cap'],
  m:()=>[M('kg',L('Berat','Weight'),'kg',.3,300),M('mgkg',L('Dos','Dose'),'mg/kg',.0001,1000),['asas',L('Dos itu ialah','The dose is'),'',[['dos',L('setiap kali beri','per dose')],['hari',L('jumlah sehari','total per day')]]],M('n',L('Kali sehari','Times a day'),'',1,24),M('maks?',L('Maksimum setiap dos','Maximum per dose'),L('mg, jika ada','mg, if any'),.001,1e5),['-'],M('kuat?',L('Kekuatan','Strength'),L('mg, contoh 120','mg, e.g. 120'),.001,1e5),M('isi?',L('dalam isi padu','in volume'),L('ml, contoh 5','ml, e.g. 5'),.01,5000)],
  k:v=>{const r=Kira.berat(v);return[`${no(r.dos,2)} <small>mg ${L('setiap dos','per dose')}</small>`,(r.ml?`<p><b>${no(r.ml,2)} ml</b> ${L('setiap dos','per dose')}</p>`:'')+`<p>${no(r.hari,2)} mg ${L('sehari, dalam','a day, in')} ${v.n} ${L('dos','dose(s)')}</p>`+(r.had?`<p class="w">${L('Dos dihadkan kepada maksimum yang anda masukkan.','Dose capped at the maximum you entered.')}</p>`:''),L('Dos = berat × mg/kg. Isi padu = dos ÷ kepekatan.','Dose = weight × mg/kg. Volume = dose ÷ concentration.')]}},
 infusi:{t:['Kadar infusi','Infusion rate'],s:['mcg/kg/min dan unit lain kepada ml/jam','mcg/kg/min and other units to ml/h'],
  m:()=>[M('kadar',L('Kadar dos','Dose rate'),'',.0001,1e5),['unit','Unit','',[['mcgkgmin','mcg/kg/min'],['mcgmin','mcg/min'],['mgkgj',L('mg/kg/jam','mg/kg/h')],['mgj',L('mg/jam','mg/h')]]],M('kg',L('Berat','Weight'),'kg',.3,300),['-'],M('mg',L('Jumlah ubat','Drug amount'),'mg',.001,1e5),M('ml',L('dalam isi padu','in volume'),'ml',1,5000)],
  k:v=>{const r=Kira.infusi(v);return[`${no(r.mlj,2)} <small>ml/${L('jam','h')}</small>`,`<p>${no(r.mgj,3)} mg/${L('jam','h')}, ${L('kepekatan','concentration')} ${no(r.kepekatan,3)} mg/ml</p>`,L('ml/jam = mg/jam ÷ kepekatan (mg/ml). Berat hanya digunakan bagi unit per kg.','ml/h = mg/h ÷ concentration (mg/ml). Weight is only used for per-kg units.')]}},
 titis:{t:['Kiraan titisan','Drip rate'],s:['Titisan seminit bagi set biasa dan mikro','Drops per minute for macro and micro sets'],
  m:()=>[M('ml',L('Isi padu','Volume'),'ml',1,10000),M('jam',L('Tempoh','Duration'),L('jam','hours'),.05,72),['set',L('Set infusi','Giving set'),'',[['20',L('20 titis/ml (biasa)','20 drops/ml (standard)')],['15','15 '+L('titis','drops')+'/ml'],['60',L('60 titis/ml (mikro)','60 drops/ml (micro)')]]]],
  k:v=>{const r=Kira.titis({...v,set:+v.set});return[`${no(r.titis,0)} <small>${L('titis/min','drops/min')}</small>`,`<p>${no(r.mlj,1)} ml/${L('jam','h')}</p>`,L('Titis/min = isi padu × faktor titis ÷ minit.','Drops/min = volume × drop factor ÷ minutes.')]}},
 buah:{t:['Pelepasan kreatinin','Creatinine clearance'],s:['Cockcroft-Gault, bagi pelarasan dos renal','Cockcroft-Gault, for renal dose adjustment'],
  m:()=>[M('umur',L('Umur','Age'),L('tahun','years'),18,120),JAN(),M('kg',L('Berat','Weight'),'kg',25,300),M('cr',L('Kreatinin serum','Serum creatinine'),'µmol/L',10,3000)],
  k:v=>[`${no(Kira.crcl({...v,p:v.p==='p'}),0)} <small>ml/min</small>`,`<p>${L('Guna berat yang disyorkan oleh rujukan ubat itu (sebenar, unggul atau dilaras).','Use the weight your drug reference recommends (actual, ideal or adjusted).')}</p>`,'(140 − '+L('umur','age')+') × kg × 1.23 ('+L('lelaki','male')+') / 1.04 ('+L('perempuan','female')+') ÷ '+L('kreatinin. Tidak sah jika fungsi renal sedang berubah.','creatinine. Not valid when renal function is changing.')]},
 egfr:{t:['eGFR','eGFR'],s:['CKD-EPI 2021, bagi peringkat CKD dewasa','CKD-EPI 2021, for staging CKD in adults'],
  m:()=>[M('umur',L('Umur','Age'),L('tahun','years'),18,120),JAN(),M('cr',L('Kreatinin serum','Serum creatinine'),'µmol/L',10,3000)],
  k:v=>{const e=Kira.egfr({...v,p:v.p==='p'}),z=e>=90?'G1':e>=60?'G2':e>=45?'G3a':e>=30?'G3b':e>=15?'G4':'G5';return[`${no(e,0)} <small>ml/min/1.73 m²</small>`,`<p>${L('Julat','Range')} ${z}. ${L('CKD memerlukan bukti sekurang-kurangnya 3 bulan.','CKD needs evidence over at least 3 months.')}</p>`,L('Persamaan CKD-EPI 2021 tanpa pekali kaum.','CKD-EPI 2021 equation without race coefficient.')]}},
 badan:{t:['BSA, BMI dan berat unggul','BSA, BMI and ideal weight'],s:['Mosteller dan Devine','Mosteller and Devine'],
  m:()=>[M('kg',L('Berat','Weight'),'kg',1,300),M('cm',L('Tinggi','Height'),'cm',40,230),JAN()],
  k:v=>{const r=Kira.badan({...v,p:v.p==='p'});return[`${no(r.bsa,2)} <small>m² BSA</small>`,`<p>BMI ${no(r.bmi,1)} kg/m²</p><p>${r.ibw?`${L('Berat unggul dewasa','Adult ideal weight')} ${no(r.ibw,1)} kg`:L('Berat unggul tidak dikira bagi tinggi bawah 152.4 cm.','Ideal weight is not calculated below 152.4 cm.')}</p>`,'BSA = √(cm × kg ÷ 3600).']}}
};
function kira(k){const c=KIRA[k];
 if(!c){isi.innerHTML=`<div class="kepala"><h1>${L('Kalkulator klinikal','Clinical calculators')}</h1></div><div class="alat">${Object.entries(KIRA).map(([k,c])=>`<a href="#/kira/${k}">${Ikon.kira(k)}<span><b>${L(...c.t)}</b><span>${L(...c.s)}</span></span></a>`).join('')}</div><p class="nota">${L('Semak semula setiap kiraan secara bebas sebelum memberi ubat.','Double-check every calculation independently before giving a drug.')}</p>`;return}
 const f=c.m();isi.innerHTML=`<div class="kepala"><button class="balik" id="bk">${g('balik')}${L('Kembali','Back')}</button><div class="tajuk">${Ikon.kira(k)}<div><h1>${L(...c.t)}</h1><p class="kecil">${L(...c.s)}</p></div></div></div>
 <form class="borang" id="br" onsubmit="return false">${f.map(m=>m[0]==='-'?'<span></span>':`<label class="medan"><span>${m[1]} <small>${m[2]}</small></span>${m[3]?`<select name="${m[0]}">${m[3].map(o=>`<option value="${o[0]}">${o[1]}</option>`).join('')}</select>`:`<input name="${m[0]}" inputmode="decimal" autocomplete="off">`}</label>`).join('')}</form><div class="hasil" id="hs" role="status"></div>`;
 $('#bk').onclick=()=>location.hash='#/kira';
 const lk=()=>{const v={},kr=[],sl=[];for(const m of f){if(m[0]==='-')continue;const e=$(`[name="${m[0]}"]`),pil=m[0].endsWith('?'),n=m[0].replace('?','');if(m[3]){v[n]=e.value;continue}
   const s=e.value.trim().replace(',','.');e.removeAttribute('aria-invalid');if(!s){const tk=k==='infusi'&&n==='kg'&&!/kg/.test($('[name=unit]').value);if(!pil&&!tk)kr.push(m[1]);v[n]=0;continue}
   const x=/^\d*\.?\d+$/.test(s)?+s:NaN;if(!(x>=m[4]&&x<=m[5])||(n==='n'&&x%1)){e.setAttribute('aria-invalid',true);sl.push(`${m[1]}: ${m[4]}–${m[5]} ${m[2].split(',')[0]}`)}v[n]=x}
  const h=$('#hs');if(sl.length){h.innerHTML=`<p><b>${L('Semak julat','Check the range')}</b></p>${sl.map(x=>`<p>${x}</p>`).join('')}`;return}
  if(k==='berat'&&!!v.kuat!==!!v.isi){h.innerHTML=`<p>${L('Isi kekuatan dan isi padu bersama untuk mendapat jawapan dalam ml.','Fill in both strength and volume to get an answer in ml.')}</p>`;return}
  if(kr.length){h.innerHTML=`<p>${L('Isi','Enter')} ${kr.join(', ').toLowerCase()} ${L('untuk lihat hasil.','to see the result.')}</p>`;return}
  const r=c.k(v);h.innerHTML=`<p class="n">${r[0]}</p>${r[1]}<p class="f">${r[2]}</p>`};
 $('#br').oninput=lk;lk()}

/* ---------- Simpanan & Panduan ---------- */
function simpan(){const n=Object.keys(S.nota).filter(x=>Pet.has(x)&&!S.suka.includes(x));
 isi.innerHTML=`<div class="kepala"><h1>${L('Simpanan','Saved')}</h1></div>${S.suka.length?senarai(S.suka.map(x=>Pet.get(x))):`<div class="kosong"><h2>${L('Belum ada ubat disimpan','No saved drugs yet')}</h2><p>${L('Buka mana-mana ubat dan tekan Simpan. Senarai ini boleh dibuka tanpa internet.','Open any drug and press Save. This list works offline.')}</p><div class="cip"><a href="#/cari">${L('Cari ubat','Search drugs')}</a></div></div>`}
 ${n.length?`<section><h2>${L('Ada nota','With notes')}</h2>${senarai(n.map(x=>Pet.get(x)))}</section>`:''}${S.baru.length?`<section><h2>${L('Baru dibuka','Recently opened')}</h2>${senarai(S.baru.map(x=>Pet.get(x)))}<button class="btn dua lagi" id="pd">${L('Padam sejarah','Clear history')}</button></section>`:''}`;
 if($('#pd'))$('#pd').onclick=()=>{S.baru=[];jaga();simpan()}}
function panduan(){const l=D.meta.lap;isi.innerHTML=`<div class="kepala"><h1>${L('Panduan dan sumber data','Guide and data sources')}</h1></div><div class="isi">
 <div class="amar">${g('amaran')}<span>${L('Aplikasi ini bukan formulari rasmi KKM. Data disalin daripada edisi 2023 hingga 2025 dan mungkin sudah berubah.','This is not an official MOH formulary. Data comes from the 2023 to 2025 editions and may have changed.')}</span></div>
 <h2>${L('Kategori preskriber','Prescriber categories')}</h2><table class="jad">${KAT.map(k=>`<tr><td>${kat(k[0])}</td><td>${L(k[2],k[3])}</td></tr>`).join('')}</table>
 <h2>${L('Kod bekalan','Supply codes')}</h2><p>${L('SRQ, UKK dan C/S dipaparkan seperti dalam formulari hospital masing-masing. Tanya farmasi hospital berkenaan untuk prosedurnya.','SRQ, UKK and C/S are shown as written in each hospital’s formulary. Ask that hospital’s pharmacy for the procedure.')}</p>
 <h2>${L('Apa yang dibetulkan daripada data asal','What was corrected from the original data')}</h2><ul>
 <li>${L(`${l.tinggal_HPJB} entri Hospital Permai (HPJB) tidak dimasukkan kerana dos beberapa ubat bercampur dalam satu entri.`,`${l.tinggal_HPJB} Hospital Permai (HPJB) entries were left out because doses of several drugs were mixed within single entries.`)}</li>
 <li>${L(`${l.tinggal_MSF} entri MSF tidak dimasukkan kerana teksnya hak cipta MSF. Baca terus di`,`${l.tinggal_MSF} MSF entries were left out because the text is MSF copyright. Read it at`)} <a href="https://medicalguidelines.msf.org/en" target="_blank" rel="noopener">medicalguidelines.msf.org</a>.</li>
 <li>${L(`${no(l.jenama_dibuang)} padanan jenama dibuang kerana bentuk dos tidak sama, contohnya tablet pada entri suntikan.`,`${no(l.jenama_dibuang)} brand matches were removed because the dosage form differed, such as tablets on an injection entry.`)}</li>
 <li>${L('Satu entri HTAA bernama Atenolol 100 mg yang membawa dos atomoxetine telah dibuang.','One HTAA entry named Atenolol 100 mg that carried atomoxetine dosing was removed.')}</li>
 <li>${L(`${l.baris_dicantum} entri yang terbelah antara muka surat telah dicantum semula.`,`${l.baris_dicantum} entries split across pages were rejoined.`)}</li></ul>
 <p>${L('Semakan ini automatik. Ralat lain mungkin masih ada, jadi banding entri antara hospital dan rujuk sumber asal.','These checks were automated. Other errors may remain, so compare hospitals and check the original source.')}</p>
 <h2>${L('Pasang pada peranti','Install on your device')}</h2><ul><li>iPhone: Safari, ${L('butang Kongsi','Share button')}, <b>Add to Home Screen</b></li><li>Android: Chrome, menu, <b>Install app</b></li><li>Windows: Edge ${L('atau','or')} Chrome, ${L('ikon pasang pada bar alamat','install icon in the address bar')}</li></ul>
 <h2>${L('Privasi','Privacy')}</h2><p>${L('Simpanan dan nota kekal dalam peranti. Hanya lokasi bandar yang anda pilih dihantar ke Open-Meteo untuk cuaca.','Saved drugs and notes stay on your device. Only the town you choose is sent to Open-Meteo for weather.')}</p>
 <h2>${L('Sumber dan kredit','Sources and credits')}</h2><p>${L('Data asal dan idea:','Original data and idea:')} <a href="${D.meta.sumber}" target="_blank" rel="noopener">ihsanmyhealth-art/formulary</a>. ${L('Cuaca:','Weather:')} <a href="https://open-meteo.com" target="_blank" rel="noopener">Open-Meteo</a> (CC BY 4.0). ${L('Fon:','Font:')} Atkinson Hyperlegible Next (OFL).</p></div>`}

/* ---------- Laluan ---------- */
const skrol={};let dulu='';
function laluan(){const h=location.hash.replace(/^#\/?/,''),[p,q]=h.split('?'),[r,x]=p.split('/');if(dulu)skrol[dulu]=scrollY;
 document.documentElement.lang=S.bahasa;nav(r);if(r!=='')clearInterval(jamT);
 ({'':utama,cari:()=>halCari(new URLSearchParams(q||'')),ubat:()=>ubat(decodeURIComponent(x||'')),kira:()=>kira(x),simpan,panduan}[r]||utama)();
 const tj=$('h1')?.textContent;document.title=(r&&tj?tj+' | ':'')+'FormulariKu';
 scrollTo(0,laluan.balik?skrol[h]||0:0);laluan.balik=false;dulu=h}
addEventListener('popstate',()=>{laluan.balik=true});addEventListener('hashchange',laluan);
if('scrollRestoration'in history)history.scrollRestoration='manual';
tema();laluan();
if('serviceWorker'in navigator&&location.protocol==='https:'){const ada=navigator.serviceWorker.controller;navigator.serviceWorker.register('sw.js');navigator.serviceWorker.addEventListener('controllerchange',()=>{if(ada)toast(L('Versi baharu sedia. Buka semula aplikasi.','New version ready. Reopen the app.'))})}
})();
