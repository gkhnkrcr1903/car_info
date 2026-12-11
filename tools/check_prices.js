// Paket ve motor bazında fiyat kontrolü: her ilan versiyonu (model-yıl-motor-paket) için uygulamanın
// (a) eski yöntemi: yıl medyanı × motor farkı × paket çarpanı, (b) yeni yöntemi: versiyon fiyatı ile karşılaştırır.
// Kullanım: node tools/check_prices.js
const fs = require("fs"), path = require("path");
const R = path.join(__dirname, "..");
global.window = {};
eval(["js/data.js", "js/data-more.js", "js/data-extra.js", "js/data-auto.js", "js/trims.js"].map(f => fs.readFileSync(path.join(R, f), "utf8")).join("\n")
  + ";global.CARS=CARS;global.verMatch=verMatch;global.trimsFor=trimsFor;global.vMed=vMed");
window.MARKET_DATA = JSON.parse(fs.readFileSync(path.join(R, "data/market.json"), "utf8"));
window.VERSIONS_DATA = JSON.parse(fs.readFileSync(path.join(R, "data/versions.json"), "utf8"));
const med = a => { const b = [...a].sort((x, y) => x - y), h = b.length >> 1; return b.length ? (b.length % 2 ? b[h] : (b[h - 1] + b[h]) / 2) : NaN; };
const avgMult = g => med(g.engines.map(x => x.mult));
let oldE = [], newE = [], covered = 0, total = 0;
const perModel = [];
CARS.forEach(c => {
  const mm = window.MARKET_DATA.models[c.id]; if (!mm) return;
  const me = [];
  Object.entries(window.VERSIONS_DATA.models[c.id] || {}).forEach(([y, rows]) => {
    const g = c.gens.find(x => +y >= x.from && +y <= x.to); const mk = mm.years[y]; if (!g || !mk) return;
    g.engines.forEach(e => {
      const vr = verMatch(c, e, +y); if (!vr.length) return;
      const engF = Math.min(1.3, Math.max(0.8, 1 + (e.mult / avgMult(g) - 1) * 0.6));
      const tr = trimsFor(c, +y);
      vr.forEach(r => {
        total++;
        const t = tr.find(x => x.name === r[1]);
        const oldV = mk.med * engF * (t ? t.mult : 1);
        const same = vr.filter(x => x[1] === r[1]).map(x => x[6]);
        const newV = same.length ? med(same) : med(vr.map(x => x[6]));
        if (t) covered++;
        oldE.push(Math.abs(oldV / r[6] - 1)); newE.push(Math.abs(newV / r[6] - 1)); me.push(Math.abs(oldV / r[6] - 1));
      });
    });
  });
  if (me.length) perModel.push([c.id, med(me), me.length]);
});
const pct = x => (x * 100).toFixed(1) + "%";
console.log(`Karşılaştırılan versiyon: ${total}, paketi eşleşen: ${covered}`);
console.log(`Eski yöntem (yıl medyanı × motor × paket) ortanca sapma: ${pct(med(oldE))}, %15'ten fazla sapan: ${pct(oldE.filter(x => x > 0.15).length / oldE.length)}`);
console.log(`Yeni yöntem (motor+paket ilan fiyatı) ortanca sapma: ${pct(med(newE))}, %15'ten fazla sapan: ${pct(newE.filter(x => x > 0.15).length / newE.length)}`);
console.log("Eski yöntemde en çok sapan modeller:", perModel.sort((a, b) => b[1] - a[1]).slice(0, 12).map(x => `${x[0]} ${pct(x[1])}`).join(", "));
