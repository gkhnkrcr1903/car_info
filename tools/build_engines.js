// data/market.json'daki piyasada görülen motor/şanzıman versiyonlarından, uygulamada eksik olanları
// js/data-auto.js olarak üretir. Kullanım: node tools/build_engines.js
const fs = require("fs"), path = require("path");
const R = path.join(__dirname, "..");
global.window = {};
eval(["js/data.js", "js/data-more.js", "js/data-extra.js"].map(f => fs.readFileSync(path.join(R, f), "utf8")).join("\n") + ";global.CARS=CARS");
const market = JSON.parse(fs.readFileSync(path.join(R, "data/market.json"), "utf8"));

const disp = s => { const m = String(s).match(/(\d\.\d)/); return m ? m[1] : null; };
const isAuto = t => !/Manuel/i.test(t);
const fuelCls = f => /Elektrik/i.test(f) ? "ev" : /Plug/i.test(f) ? "phev" : /Hibrit/i.test(f) ? "hyb" : /LPG/i.test(f) ? "lpg" : /Dizel/i.test(f) ? "d" : "b";
const mFuel = { "Benzin": "Benzin", "Dizel": "Dizel", "Benzin+LPG": "Benzin/LPG", "Hibrit": "Hibrit", "Elektrik": "Elektrik", "Plug-in Hibrit": "Plug-in Hibrit" };
const allEng = [];
CARS.forEach(c => c.gens.forEach(g => g.engines.forEach(e => allEng.push({ c, g, e }))));

const out = [];
let added = 0;
CARS.forEach(c => {
  const mk = market.models[c.id];
  if (!mk || !mk.engines || !mk.engines.length) return;
  const mids = mk.engines.map(x => (x.lo + x.hi) / 2).sort((a, b) => a - b), medMid = mids[Math.floor(mids.length / 2)];
  mk.engines.forEach(me => {
    if (me.n < 40) return;                        // nadir versiyonları atla
    const dp = disp(me.name), fc = fuelCls(me.fuel), au = me.trans !== "Manuel";
    const fcBase = fc === "lpg" ? "b" : fc;
    c.gens.forEach(g => {
      if (g.to < me.from || g.from > me.to) return;
      const same = g.engines.some(e => fuelCls(e.fuel) === fc && isAuto(e.trans) === au && (!dp || disp(e.name) === dp || e.cc === 0));
      if (same) return;
      // şablon: aynı kasada aynı hacim/yakıt → aynı markada → aynı kasada aynı yakıt
      const kw = (me.name.split(/\s+/).slice(dp ? 1 : 0).find(w => /^[A-Za-z0-9][\w-]{1,}$/.test(w)) || "").toLowerCase();
      const okKw = (x) => !kw || x.e.name.toLowerCase().includes(kw);
      const pick = (arr0) => { const arr = arr0.filter(okKw); return arr.find(x => disp(x.e.name) === dp && fuelCls(x.e.fuel) === fcBase && isAuto(x.e.trans) === au)
        || arr.find(x => disp(x.e.name) === dp && [fc, fcBase].includes(fuelCls(x.e.fuel))); };
      const t = pick(g.engines.map(e => ({ e }))) || pick(c.gens.flatMap(x => x.engines.map(e => ({ e }))))
        || pick(allEng.filter(x => x.c.brand === c.brand));
      if (!t) return;
      const te = t.e, tAuto = isAuto(te.trans);
      const autoT = g.engines.find(e => isAuto(e.trans) && fuelCls(e.fuel) === fcBase)?.trans
        || c.gens.flatMap(x => x.engines).find(e => isAuto(e.trans))?.trans || "Otomatik";
      const manT = g.engines.find(e => !isAuto(e.trans))?.trans || "5 İleri Manuel";
      const trans = au === tAuto ? te.trans : au ? autoT : manT;
      const base = te.name.replace(/\s+(Otomatik|LPG|DSG|DCT|EDC|EAT\d|AT\d?|CVT|Multidrive S|Powershift|7G-DCT|8G-DCT|e-CVT|Steptronic|S tronic|Easytronic|ETG6|AMT|Dualogic|Tiptronic|X-Tronic|IVT)\b.*$/i, "");
      const name = `${base}${au && !tAuto ? " Otomatik" : ""}${fc === "lpg" && !/LPG/.test(base) ? " LPG" : ""}`.replace(/\s+/g, " ").trim();
      if (g.engines.some(e => e.name === name)) return;
      const mult = Math.min(1.3, Math.max(0.8, te.mult + (fc === "lpg" && fuelCls(te.fuel) !== "lpg" ? -0.04 : 0) + (au && !tAuto ? 0.05 : !au && tAuto ? -0.05 : 0)));
      const acc = +(te.acc + (au && !tAuto ? 0.7 : !au && tAuto ? -0.5 : 0)).toFixed(1);
      const cons = +(te.cons + (au && !tAuto ? 0.4 : !au && tAuto ? -0.3 : 0)).toFixed(1);
      const fuel = fc === "lpg" ? "Benzin/LPG" : (mFuel[me.fuel] || te.fuel);
      g.engines.push({ name, fuel, hp: te.hp, nm: te.nm, cc: te.cc, trans, acc, top: te.top, cons, mult });
      out.push(`addEng(${JSON.stringify(c.id)}, ${JSON.stringify(g.name)}, [[${JSON.stringify(name)}, ${JSON.stringify(fuel)}, ${te.hp}, ${te.nm}, ${te.cc}, ${JSON.stringify(trans)}, ${acc}, ${te.top}, ${cons}, ${+mult.toFixed(2)}]]); // piyasa: ${me.name} ${me.fuel} ${me.trans}, ${me.n} ilan`);
      added++;
    });
  });
});
fs.writeFileSync(path.join(R, "js/data-auto.js"),
  `/*\n * OTOMATİK ÜRETİLDİ (tools/build_engines.js) — ${market.asOf}\n * Piyasada (OtoKarar ilan endeksi) en az 40 ilanla görülen ama uygulamada olmayan motor/şanzıman kombinasyonları.\n * Teknik değerler aynı motorun uygulamadaki eşinden alınır; şanzıman farkı için 0-100 ve tüketim düzeltilir.\n */\n` + out.join("\n") + "\n");
console.log("eklendi:", added);
