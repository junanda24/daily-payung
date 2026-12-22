# PAYUNG! — Ojek Payung Stasiun

Game arcade-manajemen mobile tentang profesi yang cuma muncul saat hujan: ojek payung di depan stasiun. Selama 7 hari musim hujan Nataru (23–29 Desember), kamu mengantar penumpang dari pintu stasiun ke Parkiran, Halte, Titik Ojol, dan Warteg — tetap kering di bawah payung merahmu. Kumpulkan total penghasilan Rp600.000 buat memperbaiki atap rumah yang bocor sebelum tahun baru.

## Kenapa ide ini

Hujan buat orang lain itu sial; buat tukang payung itu rezeki. Ojek payung sangat Indonesia, muncul di stasiun dan terminal tiap hujan deras, dan belum pernah jadi game. Timing-nya pas: BMKG memprakirakan hujan meluas selama Nataru 2026 (periode 22–28 Desember 2026, Kepulauan Riau waspada hujan sedang 22–24 Desember) dengan puncak musim hujan Desember 2026–Februari 2027. Tarif dalam game (Rp5.000/8.000/12.000) adalah angka permainan — ojek payung tidak punya tarif resmi.

## Fitur

- **Loop 7 hari**: briefing cuaca → pilih tarif → shift arcade ±75 detik → laporan harian → toko upgrade → hari berikutnya, ditutup layar vonis + gelar (Raja Payung Stasiun s.d. Payung Bocor) + Main Lagi.
- **Kering = uang**: meter basah penumpang naik saat keluar dari radius payung, kena angin, genangan, atau cipratan motor. Tiba kering (<10% basah) = tarif penuh + tip + reputasi naik; tiba basah kuyup = bayaran dipotong, reputasi turun.
- **Cuaca hidup**: Gerimis / Sedang / Lebat / Badai memengaruhi keramaian penumpang, kecepatan basah, embusan angin (hujan miring + indikator arah), genangan yang memperlambat, cipratan motor berkala, dan petir saat Badai.
- **Keputusan tarif**: Rp5.000 ramai tapi kecil, Rp8.000 seimbang, Rp12.000 sepi tapi sekali antar lumayan. Reputasi (0–100) ikut memengaruhi keramaian.
- **5 upgrade berlevel** (maks. 3): Payung Lebar, Rangka Kokoh, Sepatu Bot, Rompi Reflektif, Termos Kopi. Upgrade dibayar dari kas; target atap dihitung dari total penghasilan, jadi belanja tidak mengurangi progres target.
- **Presentasi**: semua visual digambar prosedural via canvas (hujan miring, riak genangan, lampu stasiun, partikel cipratan), suara hujan/koin WebAudio dengan tombol mute, getar halus saat cipratan bila perangkat mendukung. Nol aset eksternal, nol emoji sebagai ikon.

## Cara main

- **HP**: tahan dan geser jari — karakter berjalan ke arah sentuhanmu. Dekati penumpang yang menunggu untuk menjemput, lalu antar ke penanda tujuannya (panah penunjuk tampil saat mengantar).
- **Desktop**: drag mouse, atau WASD / tombol panah.
- Satu penumpang sekali antar. Perhatikan bar kesabaran penumpang yang menunggu — kelamaan ditinggal, mereka pergi dan reputasimu turun.
- Belok tajam membuat penumpang tertinggal di luar payung. Jalan lurus dan sabar lebih kering daripada ngebut zigzag.

## Menjalankan dari source

Buka `src/index.html` langsung di browser — satu file mandiri, tanpa build step, tanpa server.

Verifikasi mandiri (bot memainkan 7 hari penuh lewat API `window.__PAYUNG__` di jsdom):

```bash
node tests/verify.js   # butuh jsdom; path jsdom di script menunjuk instalasi lokal penulis
```

Hasil verifikasi 2026-12-23: **19/19 hijau, 2 run stabil, 0 error**. Bot tarif wajar + upgrade: 91 penumpang terantar, 72 kering, total penghasilan Rp856.500, gelar Raja Payung Stasiun. Bot tanpa upgrade: Rp722.500. Tarif mahal terbukti lebih sepi (46 vs 100 antar pada seed sama), seed sama menghasilkan hasil identik, dan `finishDay` di tengah shift tidak mengunci game.

## Tech stack

HTML + CSS + JavaScript vanilla, canvas 2D, WebAudio. Tanpa backend, tanpa login, tanpa database. State satu sesi (artifact statis tidak menyimpan progres antar kunjungan).

## Struktur

```
src/index.html                 # game lengkap satu file (hasil export artifact)
tests/verify.js                # bot verifikasi jsdom
openspec/changes/archive/      # proposal, spec, design, tasks (OpenSpec)
```

Arsitektur mengikuti standar single-file: DATA konstanta (cuaca, tujuan, upgrade) → satu objek STATE → logic simulasi murni (`step(dt, input)` deterministik, RNG bisa di-seed) → render canvas/DOM → event handler tipis. API verifikasi: `window.__PAYUNG__ = { state, seed, startShift, step, setTarif, buyUpgrade, finishDay }`.

## Catatan build

- Verifikasi menemukan jebakan desain: awalnya upgrade dipotong dari tabungan target, sehingga bot yang mengantar 91 penumpang dan berpenghasilan kotor Rp856.500 tetap divonis "Payung Bocor" — strategi optimal malah tidak pernah belanja. Diperbaiki dengan memisahkan `totalEarned` (progres target + gelar) dari `money` (kas belanja).
- Bot sempurna hampir tidak pernah membuat penumpang basah kuyup (0 soaked); pemain manusia dengan drag sentuh akan jauh lebih sering kena angin dan cipratan. Kesulitan sengaja tidak diketatkan berdasarkan bot.
- Sengaja tidak dibuat: penyimpanan progres antar sesi (batasan artifact statis), papan skor online (butuh backend), dan mode endless setelah hari ke-7.

## Rilis

- Tanggal: 2026-12-23
- Artifact: slug `payung-ojek-payung-stasiun` di app Muse (link publik belum live — menunggu keputusan pemilik untuk deploy)
- Repo: https://github.com/junanda24/daily-payung
