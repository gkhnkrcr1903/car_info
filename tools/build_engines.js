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

// ---------- 2. aşama: yıl yıl versiyon verisinden (data/versions.json) beygir farkı olan motor varyantları ----------
const VP = path.join(R, "data/versions.json");
if (fs.existsSync(VP)) {
  const V = JSON.parse(fs.readFileSync(VP, "utf8"));
  const out2 = []; let add2 = 0;
  const fuelOf = f => /Elektrik/i.test(f) ? "ev" : /Hibrit/i.test(f) ? "hyb" : /LPG/i.test(f) ? "lpg" : /Dizel/i.test(f) ? "d" : "b";
  CARS.forEach(c => {
    const vm = V.models[c.id]; if (!vm) return;
    c.gens.forEach(g => {
      const grp = {};
      Object.entries(vm).forEach(([y, rows]) => {
        if (+y < g.from || +y > g.to) return;
        rows.forEach(r => {
          const dm = (r[0].match(/^(\d)-(\d)/) || []).slice(1).join(".");
          if (!dm || !r[2]) return;
          const k = [dm, fuelOf(r[4]), r[3] !== "Manuel", r[2]].join("|");
          (grp[k] = grp[k] || []).push(r);
        });
      });
      Object.entries(grp).forEach(([k, rows]) => {
        if (rows.length < 2) return;
        const [dm, fc, au0, hp0] = k.split("|"); const au = au0 === "true", hp = +hp0;
        const fcB = fc === "lpg" ? "b" : fc;
        const same = g.engines.some(e => disp(e.name) === dm && [fc, fcB].includes(fuelCls(e.fuel)) && isAuto(e.trans) === au && Math.abs(e.hp - hp) <= Math.max(6, hp * 0.06));
        if (same) return;
        const cands = g.engines.filter(e => disp(e.name) === dm && [fc, fcB].includes(fuelCls(e.fuel)));
        const te = cands.sort((a, b) => Math.abs(a.hp - hp) - Math.abs(b.hp - hp))[0]
          || allEng.filter(x => x.c.brand === c.brand && disp(x.e.name) === dm && [fc, fcB].includes(fuelCls(x.e.fuel))).map(x => x.e).sort((a, b) => Math.abs(a.hp - hp) - Math.abs(b.hp - hp))[0];
        if (!te || Math.abs(te.hp - hp) > te.hp * 0.45) return;
        const tAuto = isAuto(te.trans);
        const autoT = g.engines.find(e => isAuto(e.trans))?.trans || "Otomatik";
        const manT = g.engines.find(e => !isAuto(e.trans))?.trans || "5 İleri Manuel";
        const trans = au === tAuto ? te.trans : au ? autoT : manT;
        const base = te.name.replace(/\s+(Otomatik|LPG|DSG|DCT|EDC|EAT\d|AT\d?|CVT|Multidrive S|Powershift|7G-DCT|8G-DCT|e-CVT|Steptronic|S tronic|Easytronic|ETG6|AMT|Dualogic|Tiptronic|X-Tronic|IVT)\b.*$/i, "");
        const name = (/\d+ HP/.test(base) ? base.replace(/\d+ HP/, hp + " HP") : base + " " + hp + " HP") + (au && !/Otomatik|DSG|DCT|EDC|CVT|EAT|AT/.test(base) ? " Otomatik" : "") + (fc === "lpg" ? " LPG" : "");
        if (g.engines.some(e => e.name === name)) return;
        const r = hp / te.hp;
        const mult = Math.min(1.35, Math.max(0.8, te.mult * (1 + (r - 1) * 0.35) + (fc === "lpg" && fuelCls(te.fuel) !== "lpg" ? -0.04 : 0)));
        const acc = +(te.acc / Math.pow(r, 0.6)).toFixed(1), nm = Math.round(te.nm * (1 + (r - 1) * 0.8)), top = Math.round(te.top * Math.pow(r, 0.25));
        const cons = +(te.cons * (1 + (r - 1) * 0.15) + (au && !tAuto ? 0.4 : 0)).toFixed(1);
        const fuel = fc === "lpg" ? "Benzin/LPG" : te.fuel;
        g.engines.push({ name, fuel, hp, nm, cc: te.cc, trans, acc, top, cons, mult });
        out2.push(`addEng(${JSON.stringify(c.id)}, ${JSON.stringify(g.name)}, [[${JSON.stringify(name)}, ${JSON.stringify(fuel)}, ${hp}, ${nm}, ${te.cc}, ${JSON.stringify(trans)}, ${acc}, ${top}, ${cons}, ${+mult.toFixed(2)}]]); // versiyon: ${rows[0][0]} ${hp} hp ${rows[0][3]} ${rows[0][4]}, ${rows.length} versiyon`);
        add2++;
      });
    });
  });
  fs.appendFileSync(path.join(R, "js/data-auto.js"), "\n// ---- Yıl yıl versiyon verisinden beygir varyantları ----\n" + out2.join("\n") + "\n");
  console.log("beygir varyantı eklendi:", add2);
}
