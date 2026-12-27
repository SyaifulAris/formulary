/* Ikon dwi-nada: --a (warna utama) dan --b (warna kedua) ditetapkan melalui CSS. */
(function(){
const B={ // bentuk dos, 48x48
kapsul:'<g transform="rotate(-45 24 24)"><path class="a" d="M24 14H14a10 10 0 0 0 0 20h10z"/><path class="b" d="M24 14h10a10 10 0 0 1 0 20H24z"/><path class="k" d="M12 18.5h7M28 18.5h6"/></g>',
tablet:'<circle class="b" cx="30" cy="30" r="12"/><path class="g" d="M22 38.500 38.500 22"/><circle class="a" cx="18" cy="17" r="11"/><path class="k" d="M10 17h16"/>',
suntikan:'<g transform="rotate(45 24 24)"><path class="s" d="M24 36v9"/><rect class="b" x="18" y="13" width="12" height="23" rx="2.500"/><path class="a" d="M18 23h12v10.500a2.500 2.500 0 0 1-2.500 2.500h-7a2.500 2.500 0 0 1-2.500-2.500z"/><path class="s" d="M24 13V4M19 4h10M15 13h18"/></g>',
cecair:'<path class="b" d="M18 6h12v7l5 6v20a4 4 0 0 1-4 4H17a4 4 0 0 1-4-4V19l5-6z"/><path class="a" d="M13 26h22v13a4 4 0 0 1-4 4H17a4 4 0 0 1-4-4z"/><rect class="a" x="16.500" y="4" width="15" height="7" rx="2"/><path class="k" d="M18 32h12M18 37h7"/>',
larutan:'<path class="b" d="M19 5h10v13l10 19a4 4 0 0 1-3.500 6h-23A4 4 0 0 1 9 37l10-19z"/><path class="a" d="M14.200 27h19.600L39 37a4 4 0 0 1-3.500 6h-23A4 4 0 0 1 9 37z"/><path class="s" d="M16 5h16"/><circle class="w" cx="21" cy="34" r="2"/><circle class="w" cx="28" cy="37.500" r="1.500"/>',
luaran:'<path class="b" d="M14 12h20l3 26H11z"/><path class="a" d="M12.500 25h23L37 38H11z"/><rect class="a" x="18" y="4" width="12" height="8" rx="2"/><path class="s" d="M10 40h28"/>',
mata:'<path class="b" d="M4 28s7-12 20-12 20 12 20 12-7 12-20 12S4 28 4 28z"/><circle class="a" cx="24" cy="28" r="7.500"/><circle class="w" cx="21.500" cy="25.500" r="2"/><path class="a" d="M24 2c3 4 4 5.500 4 7.500a4 4 0 0 1-8 0C20 7.500 21 6 24 2z"/>',
telinga:'<path class="b" d="M14 20a11 11 0 0 1 22 0c0 8-7 9-8 15-.700 4.500-3 8-7 8s-6-3-6-6"/><path class="s" d="M19.500 20a5.500 5.500 0 0 1 11 0c0 4-4 4.500-4.500 8"/><path class="a" d="M8 24c2.500 3.500 3.500 5 3.500 6.500a3.500 3.500 0 0 1-7 0C4.500 29 5.500 27.500 8 24z"/>',
hidung:'<path class="b" d="M17 22h14v18a4 4 0 0 1-4 4h-6a4 4 0 0 1-4-4z"/><path class="a" d="M12 17h24v5H12zM21 6h6l1.500 11h-9z"/><path class="s" d="M32 6l3-2M33 10h4M16 6l-3-2M15 10h-4"/>',
inhaler:'<path class="b" d="M15 14h16v14h8a3 3 0 0 1 3 3v7a4 4 0 0 1-4 4H19a4 4 0 0 1-4-4z"/><rect class="a" x="17.500" y="4" width="11" height="14" rx="2.500"/><path class="k" d="M20 23h6"/><path class="s" d="M38 33v5"/>',
supositori:'<path class="a" d="M12 26C12 14 18 6 24 6s12 8 12 20z"/><path class="b" d="M12 26h24v13a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4z"/><path class="k" d="M19 15c.800-2 2-3.500 3.500-4.500"/>',
tampalan:'<rect class="b" x="6" y="6" width="36" height="36" rx="9"/><rect class="a" x="14" y="14" width="20" height="20" rx="4"/><path class="w" d="M20 20h1M27 20h1M20 28h1M27 28h1M23.500 24h1" style="stroke:#fff;stroke-width:3;stroke-linecap:round"/>',
serbuk:'<path class="b" d="M11 8h26v32H11z"/><path class="a" d="M11 8h26v9H11z"/><path class="s" d="M8 8h32M8 40h32"/><circle class="a" cx="19" cy="29" r="2"/><circle class="a" cx="25" cy="32" r="2"/><circle class="a" cx="29" cy="26" r="2"/>',
'gula-gula':'<path class="a" d="M4 15l10 5v8L4 33zM44 15l-10 5v8l10 5z"/><circle class="b" cx="24" cy="24" r="12"/><path class="g" d="M18 28c2-7 6-9 11-9"/>',
lain:'<path class="b" d="M9 24h30a15 15 0 0 1-10 14v4H19v-4A15 15 0 0 1 9 24z"/><rect class="a" x="6" y="20" width="36" height="6" rx="3"/><path class="s" d="M26 20 36 6"/>'};
B.gas=B.lain;
const S={ // sistem badan (ATC)
A:'<path class="b" d="M19 5v8c0 5-10 6-10 17 0 8 6 13 14 13 9 0 16-6 16-15 0-7-4-10-8-10-3 0-5 1.500-5 1.500V5z"/><path class="a" d="M10 27c5-3 9 3 14 1s9-4 15-2c.500 10-6 17-16 17-8 0-14-5-14-13 0-1 .400-2 1-3z"/>',
B:'<path class="b" d="M24 4c9 11 14 17 14 25a14 14 0 0 1-28 0c0-8 5-14 14-25z"/><path class="a" d="M10.500 26c5-3 9 2 14 1s8-4 13-2c3 11-4 18-13.500 18S9 36 10.500 26z"/>',
C:'<path class="b" d="M24 42C10 32 4 25 4 17A10.500 10.500 0 0 1 24 12a10.500 10.500 0 0 1 20 5c0 8-6 15-20 25z"/><path class="s" d="M4 24h10l4-7 6 14 4-7h16"/>',
D:'<path class="b" d="M6 18h36v24H6z"/><path class="a" d="M6 18c6-5 10 3 18 0s12-3 18 0v7c-6-3-10 3-18 1s-12-4-18-1z"/><path class="s" d="M16 14c0-5 3-5 3-10M30 14c0-5 3-5 3-10"/>',
G:'<circle class="b" cx="24" cy="17" r="13"/><circle class="w" cx="24" cy="17" r="6.500"/><path class="s" d="M24 30v14M17 37h14"/>',
H:'<path class="b" d="M22 24C22 10 14 6 9 8S4 30 11 38s11-4 11-14zM26 24c0-14 8-18 13-16s5 22-2 30-11-4-11-14z"/><rect class="a" x="19" y="20" width="10" height="9" rx="3"/>',
J:'<circle class="b" cx="24" cy="24" r="12"/><path class="s" d="M24 12V4M24 44v-8M12 24H4M44 24h-8M15.500 15.500 10 10M38 38l-5.500-5.500M32.500 15.500 38 10M10 38l5.500-5.500"/><circle class="a" cx="20.500" cy="21" r="3"/><circle class="a" cx="28" cy="27" r="3.500"/>',
L:'<path class="b" d="M24 4l17 6v13c0 10-7 17-17 21C14 40 7 33 7 23V10z"/><path class="a" d="M24 4v40C14 40 7 33 7 23V10z"/><circle class="w" cx="24" cy="23" r="5"/>',
M:'<path class="b" d="M12 5a6 6 0 0 1 6 6l19 19a6 6 0 1 1-4 9 6 6 0 0 1-3-4L11 16a6 6 0 1 1-4-8 6 6 0 0 1 5-3z"/><circle class="a" cx="12" cy="12" r="4"/><circle class="a" cx="36" cy="36" r="4"/>',
N:'<path class="b" d="M24 8c-4-4-12-2-12 4-6 1-8 8-4 12-4 5 0 12 5 12 1 6 9 7 11 2z"/><path class="a" d="M24 8c4-4 12-2 12 4 6 1 8 8 4 12 4 5 0 12-5 12-1 6-9 7-11 2z"/><path class="s" d="M24 8v30M15 20c4 0 5 3 5 5M33 20c-4 0-5 3-5 5"/>',
P:'<ellipse class="b" cx="24" cy="27" rx="11" ry="15"/><path class="s" d="M13 22 5 17M13 29H4M14 36l-8 5M35 22l8-5M35 29h9M34 36l8 5M19 12l-4-7M29 12l4-7"/><path class="a" d="M13.500 22a11 15 0 0 1 21 0z"/>',
R:'<path class="b" d="M21 18c-9 1-16 12-16 21 0 5 4 5 8 4s8-3 8-8zM27 18c9 1 16 12 16 21 0 5-4 5-8 4s-8-3-8-8z"/><path class="s" d="M24 4v15M24 19l-8 9M24 19l8 9"/>',
S:'<path class="b" d="M4 24s7-13 20-13 20 13 20 13-7 13-20 13S4 24 4 24z"/><circle class="a" cx="24" cy="24" r="8"/><circle class="w" cx="21.500" cy="21.500" r="2.300"/>',
V:'<rect class="b" x="7" y="7" width="34" height="34" rx="6"/><path class="a" d="M20 13h8v7h7v8h-7v7h-8v-7h-7v-8h7z"/>'};
const G={ // garis, 24x24
utama:'<path d="M3 11 12 4l9 7v9h-6v-6H9v6H3z"/>',cari:'<circle cx="10.500" cy="10.500" r="6.500"/><path d="m15.500 15.500 5 5"/>',kira:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8.500 7h7M8.500 12h.01M12 12h.01M15.500 12h.01M8.500 16.500h.01M12 16.500h.01M15.500 16.500h.01"/>',
simpan:'<path d="M6 3h12v18l-6-4.500L6 21z"/>',panduan:'<path d="M12 6c-2-1.500-5-2-9-2v14c4 0 7 .500 9 2 2-1.500 5-2 9-2V4c-4 0-7 .500-9 2zM12 6v14"/>',tutup:'<path d="M5 5l14 14M19 5 5 19"/>',balik:'<path d="M15 4 7 12l8 8"/>',
bulan:'<path d="M20 14A8.500 8.500 0 1 1 10 4a7 7 0 0 0 10 10z"/>',mentari:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M5 5l1.700 1.700M17.300 17.300 19 19M19 5l-1.700 1.700M6.700 17.300 5 19"/>',
salin:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/>',kongsi:'<path d="M12 15V3M8 7l4-4 4 4M5 12v8h14v-8"/>',amaran:'<path d="M12 3 2 20h20zM12 10v4M12 17h.01"/>',lokasi:'<path d="M12 21c5-6 7-9 7-12a7 7 0 0 0-14 0c0 3 2 6 7 12z"/><circle cx="12" cy="9" r="2.500"/>',pautan:'<path d="M14 4h6v6M20 4 10 14M18 14v6H4V6h6"/>',tapis:'<path d="M4 6h16M7 12h10M10 18h4"/>'};
const T={ // kalkulator, 48x48
berat:'<path class="b" d="M8 16h32l4 26H4z"/><circle class="w" cx="24" cy="29" r="8"/><path class="s" d="m24 29 4-5"/><path class="a" d="M16 16a8 8 0 0 1 16 0h-5a3 3 0 0 0-6 0z"/>',
infusi:'<path class="b" d="M14 6h20v20a8 8 0 0 1-8 7h-4a8 8 0 0 1-8-7z"/><path class="a" d="M14 17h20v9a8 8 0 0 1-8 7h-4a8 8 0 0 1-8-7z"/><path class="s" d="M24 2v4M24 33v11"/><circle class="a" cx="24" cy="42" r="3.500"/>',
buah:'<path class="b" d="M18 6C8 6 5 16 6 25s6 17 13 17 7-6 5-10-2-8 1-11 2-15-7-15z"/><path class="s" d="M24 26c7-1 8 5 8 18"/><path class="a" d="M22 20c-5 0-7 3-7 6s3 6 7 6c-1-3-1-8 2-11z"/>',
egfr:'<path class="b" d="M12 4h10v32a5 5 0 0 1-10 0zM28 4h10v32a5 5 0 0 1-10 0z"/><path class="a" d="M12 22h10v14a5 5 0 0 1-10 0zM28 14h10v22a5 5 0 0 1-10 0z"/><path class="s" d="M9 4h16M25 4h16"/>',
badan:'<circle class="a" cx="24" cy="9" r="6"/><path class="b" d="M13 19h22v13h-4v12H17V32h-4z"/><path class="s" d="M42 5v38M39 5h6M39 43h6"/>',
titis:'<path class="a" d="M24 4c5 7 8 11 8 16a8 8 0 0 1-16 0c0-5 3-9 8-16z"/><path class="b" d="M8 32c5-3 9 2 16 0s11-3 16 0v11H8z"/>'};
const svg=(d,c,v)=>`<svg class="${c}" viewBox="0 0 ${v} ${v}" aria-hidden="true">${d}</svg>`;
window.Ikon={bentuk:b=>svg(B[b]||B.lain,'duo',48),sistem:s=>svg(S[s]||S.V,'duo',48),kira:k=>svg(T[k],'duo',48),garis:g=>svg(G[g]||'','garis',24)};
})();
