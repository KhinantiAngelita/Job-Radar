# JobRadar — Radar Pasar Kerja LinkedIn

Website job seeker tool berbasis hasil analisis Big Data 123.848 lowongan LinkedIn (2023–2024),
dikembangkan dari project "Analisis Big Data LinkedIn Job Postings" — Kelompok 8, IPB University.

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka http://localhost:5173

## Build untuk produksi

```bash
npm run build
```

Hasil build ada di folder `dist/` — siap di-deploy ke Vercel, Netlify, GitHub Pages, atau hosting statis apa pun.

## Struktur halaman

- `/` — Landing page & ringkasan
- `/skill` — Skill & Kompetensi (filter by kategori kerja & industri)
- `/kompetitivitas` — Kompetitivitas & Hidden Opportunity (cek peluangmu)
- `/gaji` — Benchmark Gaji (kalkulator estimasi)
- `/waktu` — Waktu Terbaik Melamar (heatmap interaktif)
- `/rekomendasi` — Rekomendasi Untukmu (wizard personal: gabungkan skill, kompetitivitas, gaji, dan waktu jadi satu hasil sesuai profil)
- `/rekomendasi-bisnis` — Rekomendasi Bisnis (insight & rekomendasi dari laporan, dikelompokkan per pemangku kepentingan: Job Seeker, Institusi Pendidikan, Pengambil Kebijakan)

## Data

Semua data sudah di-bundle secara statis di `src/data.js`, hasil konversi dari 15 file CSV
ekspor Power BI/Apache Spark milik project asli. Tidak ada fetch eksternal — semua jalan
di sisi klien (client-side only).
