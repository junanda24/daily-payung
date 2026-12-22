# Design

- Stack: web artifact static, canvas 2D prosedural + DOM HUD/panel. Mobile-first, arena portrait-friendly responsif.
- Arsitektur (ARCHITECTURE.md single-file): DATA konstanta (cuaca, tujuan, upgrade) -> STATE satu objek -> logic murni (spawn, step, bayaran) -> render canvas/DOM -> events tipis. State: lokal semua (sesi), tanpa server/URL/global store.
- Core loop 30 detik: lihat penumpang+ tujuannya -> jemput -> jaga tetap di bawah payung melawan angin/genangan -> antar kering -> tip+reputasi -> penumpang berikutnya. Pillar: (1) kering itu mata uang, (2) hujan = rezeki sekaligus musuh, (3) keputusan tarif/upgrade antar hari.
- Game feel: hujan miring ikut angin, riak genangan, cipratan partikel, petir flash badai, teks bayaran melayang, getar halus saat cipratan (navigator.vibrate bila ada), suara WebAudio opsional (hujan/tip) dengan tombol mute, mulai setelah interaksi.
- Deterministik untuk verify: expose window.__PAYUNG__ {state, startShift, step(dt, input), buyUpgrade, setTarif, finishDay} agar bot jsdom bisa main 7 hari tanpa canvas nyata. RNG bisa di-seed via __PAYUNG__.seed(n).
- Visual: malam hujan biru-abu, lampu stasiun kuning, payung merah jadi satu-satunya warna berani. Tipografi tegas, angka tabular.
