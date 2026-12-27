# FormulariKu

Rujukan formulari ubat hospital Malaysia untuk **iPhone, Android dan Windows**. Boleh digunakan tanpa internet.

**Buka aplikasi: <https://syaifularis.github.io/formulary/>**

> Bukan formulari rasmi KKM. Sahkan dos, status pendaftaran dan stok dengan formulari hospital anda atau ahli farmasi sebelum preskripsi.

## Ciri

| Bahagian | Apa yang ada |
|---|---|
| Muka depan | Jam, tarikh Masihi dan Hijrah, minggu epidemiologi, cuaca, jalur blister 24 jam, ubat hari ini |
| Carian | Nama generik, jenama, singkatan (PCM, GTN), penyakit (BM atau English), kod MDC; cadangan ejaan |
| Tapisan | Hospital, kategori preskriber, sistem badan, bentuk dos |
| Banding hospital | HDOK 2023, HRPB 2024 dan HTAA 2025 bersebelahan bagi ubat yang sama |
| Kalkulator | Dos ikut berat, kadar infusi, titisan, Cockcroft-Gault, CKD-EPI 2021, BSA/BMI/berat unggul |
| Simpanan | Ubat kegemaran, sejarah dan nota peribadi, kekal dalam peranti |
| Lain-lain | Bahasa Melayu dan English, tema gelap, salin dan kongsi |

## Pasang

- **iPhone:** Safari, butang Kongsi, *Add to Home Screen*
- **Android:** Chrome, menu, *Install app*
- **Windows:** Edge atau Chrome, ikon pasang pada bar alamat

## Data

Data dibina daripada `formulary.db` dalam [ihsanmyhealth-art/formulary](https://github.com/ihsanmyhealth-art/formulary) oleh `tools/bina_data.py`. Berbanding data asal:

- **HPJB (71 entri) ditinggalkan:** dos beberapa ubat bercampur dalam satu entri.
- **MSF (238 entri) ditinggalkan:** teks *Essential drugs* ialah hak cipta MSF.
- **Lebih 3,000 padanan jenama dibuang** kerana bentuk dos tidak sama, contohnya tablet pada entri suntikan.
- **Entri salah label dibuang:** "Atenolol 100 mg" HTAA membawa indikasi dan dos atomoxetine. Indikasi Rifampicin 300 mg HRPB tertulis nama ubat lain.
- Tujuh entri yang terbelah antara muka surat dicantum; nama yang terpecah dibaiki.

Semakan ini automatik. Ralat lain dalam data sumber mungkin masih ada.

## Struktur

```
site/    aplikasi web (PWA), tanpa langkah binaan
tools/   bina_data.py (data), bahan.sh (data, fon, ikon), uji.mjs (ujian)
```

`node tools/uji.mjs` menjalankan ujian formula, data dan carian. GitHub Actions menjalankannya sebelum setiap terbitan.

## Kredit

Idea dan data asal: [ihsanmyhealth-art/formulary](https://github.com/ihsanmyhealth-art/formulary). Kod aplikasi ini ditulis semula. Cuaca: [Open-Meteo](https://open-meteo.com) (CC BY 4.0). Fon: Atkinson Hyperlegible Next (OFL).
