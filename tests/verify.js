/* Independent verification for PAYUNG! — jsdom, canvas stubbed, bot plays 7 days via __PAYUNG__. */
const fs = require('fs');
const { JSDOM, VirtualConsole } = require('/home/hatch/workspace/tagihkandulu/node_modules/jsdom');
const raw = fs.readFileSync('/home/hatch/workspace/daily-webs/2026-12-23-payung/src/index.html', 'utf8');
let pass = 0, fail = 0;
const check = (n, c, x) => { if (c) { pass++; console.log('PASS  ' + n); } else { fail++; console.log('FAIL  ' + n + (x ? ' — ' + x : '')); } };
const errors = [];
const vc = new VirtualConsole();
vc.on('jsdomError', e => errors.push(String(e.detail && e.detail.message || e.message || e)));
vc.on('error', (...a) => errors.push(a.join(' ')));
function load() {
  const dom = new JSDOM(raw, { url: 'https://localhost/', runScripts: 'dangerously', virtualConsole: vc,
    beforeParse(window) {
      const ctx = new Proxy({}, { get: (t, p) => p === 'canvas' ? {} : p === 'measureText' ? () => ({ width: 10 })
        : (p === 'createLinearGradient' || p === 'createRadialGradient') ? () => ({ addColorStop() {} })
        : typeof p === 'string' ? (() => {}) : undefined, set: () => true });
      window.HTMLCanvasElement.prototype.getContext = () => ctx;
      window.requestAnimationFrame = () => 0; window.cancelAnimationFrame = () => {}; window.scrollTo = () => {};
    } });
  return dom.window;
}
const DEST = { parkiran: [62, 548], halte: [338, 548], ojol: [52, 322], warteg: [348, 322] };
function botDay(P, tarif) {
  const S = P.state;
  P.setTarif(tarif); P.startShift();
  let guard = 0;
  while (S.phase === 'shift' && guard++ < 75 * 30 + 300) {
    let tx = 200, ty = 210;
    if (S.escorting) { const d = DEST[S.escorting.destId] || [S.escorting.destX, S.escorting.destY]; tx = d[0]; ty = d[1]; }
    else {
      const waiting = S.passengers.filter(p => p.status === 'waiting');
      if (waiting.length) { waiting.sort((a, b) => (a.patience - b.patience)); tx = waiting[0].x; ty = waiting[0].y; }
    }
    P.step(1 / 30, { targetX: tx, targetY: ty });
  }
  return S.dayStats;
}
function campaign(seed, tarif, buy) {
  const w = load(); const P = w.__PAYUNG__; P.seed(seed);
  const S = P.state; const days = [];
  for (let d = 1; d <= 7; d++) {
    if (S.phase === 'intro') P.finishDay();
    days.push({ ...botDay(P, tarif), weather: S.weather, income: S.todayIncome });
    P.finishDay(); // report -> shop / final
    if (S.phase === 'shop') { if (buy) for (const id of buy) P.buyUpgrade(id); P.finishDay(); }
  }
  return { S, days, w };
}

const w0 = load(); const P0 = w0.__PAYUNG__;
check('API __PAYUNG__ lengkap', !!P0 && ['seed','startShift','step','setTarif','buyUpgrade','finishDay'].every(k => typeof P0[k] === 'function'));
check('state awal intro, reputasi 50', P0.state.phase === 'intro' && P0.state.reputation === 50, P0.state.phase + '/' + P0.state.reputation);
const txt = w0.document.body.textContent;
check('copy tujuan+upgrade lengkap', ['Parkiran','Halte','Titik Ojol','Warteg','Payung Lebar','Rangka Kokoh','Sepatu Bot','Rompi Reflektif','Termos Kopi'].every(t => txt.includes(t)));
check('tanpa lorem/placeholder', !/lorem ipsum/i.test(txt));
check('setTarif invalid ditolak', P0.setTarif(7777) === false && P0.setTarif(8000) === true);
check('buyUpgrade tak terbeli ditolak', P0.buyUpgrade('payung') === false && P0.buyUpgrade('ngawur') === false);

// Kampanye bot tarif wajar + beli upgrade masuk akal
const c1 = campaign(42, 8000, ['payung','termos','sepatu','rangka','rompi']);
console.log('bot wajar:', JSON.stringify(c1.days), 'money', c1.S.money, 'stats', JSON.stringify(c1.S.stats), 'rank', c1.S.rank, 'upg', JSON.stringify(c1.S.upgrades));
check('7 hari selesai ke final', c1.S.phase === 'final' && c1.S.day === 7, c1.S.phase);
check('bot antar >=50 penumpang/7 hari', c1.S.stats.delivered >= 50, String(c1.S.stats.delivered));
check('ada penumpang kering (tip jalan)', c1.S.stats.dry > 0, String(c1.S.stats.dry));
check('totalEarned >= target meski kas dibelanjakan', c1.S.totalEarned >= 600000, String(c1.S.totalEarned)+' kas '+c1.S.money);
check('rank bukan Payung Bocor setelah rajin upgrade', c1.S.rank !== 'Payung Bocor', c1.S.rank);
check('gelar akhir terisi', typeof c1.S.rank === 'string' && c1.S.rank.length > 3, c1.S.rank);
check('reputasi dalam 0..100', c1.S.reputation >= 0 && c1.S.reputation <= 100, String(c1.S.reputation));

// Tanpa upgrade: tabungan murni vs target
const c2 = campaign(42, 8000, null);
console.log('bot tanpa upgrade: money', c2.S.money, 'delivered', c2.S.stats.delivered, 'dry', c2.S.stats.dry, 'left', c2.S.stats.left);
check('tanpa upgrade target 600rb terjangkau bot rapi', c2.S.totalEarned >= 600000, String(c2.S.totalEarned));

// Tarif mahal lebih sepi dari murah (seed sama)
const murah = campaign(7, 5000, null), mahal = campaign(7, 12000, null);
console.log('murah delivered', murah.S.stats.delivered, 'money', murah.S.money, '| mahal delivered', mahal.S.stats.delivered, 'money', mahal.S.money);
check('tarif mahal lebih sepi', mahal.S.stats.delivered < murah.S.stats.delivered, mahal.S.stats.delivered + ' vs ' + murah.S.stats.delivered);

// Determinisme
const d1 = campaign(99, 8000, null), d2 = campaign(99, 8000, null);
check('seed sama hasil identik', d1.S.money === d2.S.money && d1.S.stats.delivered === d2.S.stats.delivered, d1.S.money + ' vs ' + d2.S.money);

// Anti-softlock: finishDay tengah shift; step dx/dy
const w3 = load(); const P3 = w3.__PAYUNG__; P3.seed(5); P3.finishDay(); P3.startShift();
for (let i = 0; i < 90; i++) P3.step(1 / 30, { dx: 1, dy: 0.5 });
check('input dx/dy menggerakkan pemain', P3.state.player.x > 200, String(P3.state.player.x));
P3.finishDay();
check('finishDay tengah shift -> report (anti-softlock)', P3.state.phase === 'report', P3.state.phase);

check('nol error jsdom/console', errors.length === 0, errors.slice(0, 3).join(' | '));
console.log(`\n${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
