# Spec PAYUNG!

### Requirement: Loop 7 hari
Game SHALL berjalan 7 hari (23-29 Des), tiap hari: prakiraan hujan, pilih tarif, shift arcade ±75 detik, laporan hari, toko upgrade, lanjut hari berikut. Hari ke-7 selesai SHALL menampilkan vonis akhir vs target Rp600.000 + gelar + main lagi.

#### Scenario: Hari selesai
- WHEN timer shift habis
- THEN laporan hari tampil (terantar, kering, basah, kabur, pemasukan, reputasi) dan toko upgrade terbuka

### Requirement: Antar penumpang tetap kering
Penumpang SHALL muncul di pintu stasiun dengan tujuan (Parkiran/Halte/Titik Ojol/Warteg), bar kesabaran, dan meter basah. Pemain bergerak (drag sentuh/mouse + WASD/panah), jemput dengan mendekat, antar ke penanda tujuan. Meter basah SHALL naik saat penumpang di luar radius payung, kena cipratan, atau angin menggeser payung; bayaran = tarif dikurangi proporsi basah, tip bila kering >=90%.

#### Scenario: Penumpang kering
- WHEN penumpang tiba dengan basah <10%
- THEN bayar tarif penuh + tip dan reputasi naik

#### Scenario: Penumpang ditinggal
- WHEN kesabaran habis sebelum dijemput
- THEN penumpang pergi, reputasi turun

### Requirement: Cuaca hidup
Tiap hari SHALL punya intensitas (gerimis/sedang/lebat/badai) yang memengaruhi spawn, kecepatan basah, angin (arah+embusan, indikator terlihat), genangan (memperlambat), cipratan motor berkala, dan petir saat badai. Tarif lebih tinggi SHALL mengurangi spawn tapi menaikkan bayaran; reputasi memengaruhi spawn.

### Requirement: Upgrade antar hari
Toko SHALL menjual minimal 5 upgrade berlevel: payung lebar (radius), rangka kokoh (tahan angin), sepatu bot (genangan), rompi reflektif (kesabaran penumpang), termos kopi (kecepatan gerak). Harga naik per level, tidak bisa beli bila uang kurang.

### Requirement: Tanpa softlock
Shift SHALL selalu berakhir via timer; penumpang yang sedang diantar saat timer habis tidak mengunci game; tombol mulai/restart selalu tersedia.
