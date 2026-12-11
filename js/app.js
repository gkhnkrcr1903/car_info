/* Araç Öneri Rehberi – uygulama mantığı */
(() => {
  const MAX = 3;
  const COLORS = ["var(--c1)", "var(--c2)", "var(--c3)"];
  const KM_PER_YEAR = 15000;
  const $ = (s, r = document) => r.querySelector(s);
  const tl = (n) => n == null || isNaN(n) ? "—" : new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 0 }).format(Math.round(n / 1000) * 1000) + " ₺";
  const num = (n) => new Intl.NumberFormat("tr-TR").format(n);
  const brands = [...new Set(CARS.map(c => c.brand))].sort((a, b) => a.localeCompare(b, "tr"));
  const carById = (id) => CARS.find(c => c.id === id);
  const fuelCat = (f) => /Elektrik/.test(f) ? "Elektrik" : /Hibrit/.test(f) ? "Hibrit" : /LPG/.test(f) ? "LPG" : f;
  const FUELS = ["Benzin", "Dizel", "LPG", "Hibrit", "Elektrik"];
  const BODIES = [...new Set(CARS.map(c => c.body))].sort((a, b) => a.localeCompare(b, "tr"));
  const engOk = (e, s) => !s.fuel || fuelCat(e.fuel) === s.fuel;
  const genOk = (g, s) => g.engines.some(e => engOk(e, s));
  const carOk = (c, s) => (!s.body || c.body === s.body) && c.gens.some(g => genOk(g, s));

  let slots = [
    { carId: "fiat-egea", year: 2021, eng: 2, ask: "", km: "", body: "", fuel: "" },
    { carId: "toyota-corolla", year: 2021, eng: 1, ask: "", km: "", body: "", fuel: "" },
  ];

  // ---------- Hesaplamalar ----------
  const yearsOf = (car, filt) => {
    const ys = [];
    car.gens.forEach(g => { if (filt && !genOk(g, filt)) return; for (let y = Math.max(g.from, 2006); y <= g.to; y++) ys.push(y); });
    return [...new Set(ys)].sort((a, b) => b - a);
  };
  const genOf = (car, year) => car.gens.find(g => year >= g.from && year <= g.to);

  // ---------- İkinci el değerleme ----------
  // 1) Model/yıl için piyasa ilan medyanı varsa (data/market.json) onu esas alır: motor farkı ve km farkı uygulanır.
  // 2) Yoksa formül (sıfır karşılığı × yıllık değer kaybı) kullanılır ve piyasa verisi olan modellerden
  //    hesaplanan yaşa göre düzeltme katsayısıyla piyasaya yaklaştırılır.
  let MARKET = null, CAL = null;
  const formulaVal = (car, gen, mult, age) => { let v = gen.base * (car.scale || 1) * mult * Math.pow(1 - car.dep, age); if (age >= 1) v *= 0.94; return v; };
  const avgMult = (gen) => { const m = gen.engines.map(x => x.mult).sort((a, b) => a - b); const h = Math.floor(m.length / 2); return m.length % 2 ? m[h] : (m[h - 1] + m[h]) / 2; };  // medyan: nadir güçlü versiyonlar ortalamayı şişirmesin
  const ageBucket = (age) => age <= 1 ? 0 : age <= 3 ? 1 : age <= 6 ? 2 : age <= 10 ? 3 : 4;
  function buildCalibration() {
    const buckets = [[], [], [], [], []];
    if (MARKET) CARS.forEach(c => { const mm = MARKET.models[c.id]; if (!mm) return;
      Object.entries(mm.years).forEach(([y, d]) => { const g = genOf(c, +y); if (!g || d.n < 2) return;
        buckets[ageBucket(CURRENT_YEAR - y)].push(d.med / formulaVal(c, g, avgMult(g), CURRENT_YEAR - y)); }); });
    const med = (a) => { if (!a.length) return null; const b = [...a].sort((x, y) => x - y); return b[Math.floor(b.length / 2)]; };
    const all = med(buckets.flat()) || 1;
    CAL = buckets.map(b => med(b) || all);
  }
  function valuation(car, gen, eng, year, km, trimName) {
    const age = CURRENT_YEAR - year;
    const mk = MARKET && MARKET.models[car.id] && MARKET.models[car.id].years[year];
    const engF = Math.min(1.3, Math.max(0.8, 1 + (eng.mult / avgMult(gen) - 1) * 0.6));   // ilan medyanı zaten versiyon karışımı: motor farkını yumuşat
    let v, refKm, src;
    const vr = typeof verMatch === "function" ? verMatch(car, eng, year) : [];
    const vt = trimName ? vr.filter(r => r[1] === trimName) : [];
    if (vt.length) { v = vMed(vt.map(r => r[6])); refKm = (mk && mk.km) || Math.max(age, 0.5) * KM_PER_YEAR; src = { type: "version", n: vt.length, trim: true, km: mk && mk.km }; }
    else if (vr.length && mk) { v = vMed(vr.map(r => r[6])) * (vr.length >= 3 ? 1 : 0.5) + (vr.length >= 3 ? 0 : 0.5 * mk.med * engF); refKm = mk.km || Math.max(age, 0.5) * KM_PER_YEAR; src = { type: "version", n: vr.length, km: mk.km, lo: mk.lo, hi: mk.hi }; }
    else if (mk) { v = mk.med * engF; refKm = mk.km || Math.max(age, 0.5) * KM_PER_YEAR; src = { type: "market", n: mk.n, lo: mk.lo, hi: mk.hi, km: mk.km }; }
    else { v = formulaVal(car, gen, eng.mult, age) * (CAL ? CAL[ageBucket(age)] : 1); refKm = Math.max(age, 0.5) * KM_PER_YEAR; src = { type: "model" }; }
    const expectedKm = refKm;
    let kmFactor = 1;
    if (km !== "" && !isNaN(km)) {
      kmFactor = 1 - ((+km - expectedKm) / 10000) * 0.012;
      kmFactor = Math.min(1.1, Math.max(0.75, kmFactor));
    }
    const fair = v * kmFactor;
    // Geniş piyasa bandı: likidite düştükçe ve araç yaşlandıkça ilan fiyatları daha çok dağılır; piyasa aralığı varsa onu da kapsar
    let spread = 0.12 + (5 - car.liquidity) * 0.03 + Math.min(age, 20) * 0.004;
    if (mk && mk.hi > mk.lo) spread = Math.min(0.35, Math.max(spread * 0.85, (mk.hi - mk.lo) / (2 * mk.med)));
    return { fair, low: fair * (1 - spread), high: fair * (1 + spread), spread, expectedKm, kmFactor, age, src };
  }

  function verdict(car, val, ask) {
    if (!ask) return null;
    const r = ask / val.fair;
    const pct = Math.round((r - 1) * 100);
    const sp = val.spread;
    const liq = car.liquidity >= 5 ? "Araç çok likit; doğru fiyattan alırsanız satarken zorlanmazsınız."
      : car.liquidity === 4 ? "Satılabilirliği iyi; makul fiyatla birkaç haftada el değiştirir."
      : "Satışı zaman alabilir; alırken bunu pazarlıkta koz olarak kullanın.";
    if (r < 1 - sp * 1.25) return { cls: "warn", r, title: `Piyasanın %${-pct} altında — dikkat!`, text: `Fiyat şüpheli derecede düşük. Ağır hasar/tramer kaydı, değişen parça, km düşürme veya rehin/haciz kontrolü yapmadan kapora vermeyin. ${liq}` };
    if (r < 1 - sp * 0.45) return { cls: "good", r, title: `Fırsat: piyasanın ~%${-pct} altında`, text: `Ekspertiz temiz çıkarsa alınır. ${liq}` };
    if (r <= 1 + sp * 0.35) return { cls: "ok", r, title: "Piyasa bandında — alınabilir", text: `Fiyat piyasa ortalamasında. Ufak pazarlıkla ${tl(val.fair * 0.97)} civarı hedefleyin. ${liq}` };
    if (r <= 1 + sp) return { cls: "warn", r, title: `Biraz pahalı (+%${pct})`, text: `Pazarlık payı var; ${tl(val.fair)} civarı teklif edin. Ekstra donanım/düşük km yoksa bu fiyat fazla.` };
    return { cls: "bad", r, title: `Pahalı (+%${pct}) — bu fiyata alınmaz`, text: `Bu araç ortalama ${tl(val.low)} – ${tl(val.high)} aralığında etmeli. Aynı paraya daha yeni model yıl veya üst segment bakılabilir.` };
  }

  // ---------- Tramer / hasar etkisi ----------
  // Piyasa pratiği: kayıt tutarının araç değerine oranı arttıkça indirim büyür; değişen parça boyadan, ağır hasar her şeyden ağır basar.
  function damage(s, clean) {
    const tr = +s.tramer || 0, boya = Math.min(13, +s.boya || 0), deg = Math.min(13, +s.degisen || 0);
    const rows = [];
    if (tr > 0) { const ratio = tr / clean; const d = Math.min(0.3, 0.015 + ratio * 0.7); rows.push([`Tramer kaydı ${tl(tr)} (araç değerinin %${(ratio * 100).toFixed(1)}'i)`, d]); }
    if (boya) rows.push([`${boya} boyalı parça`, Math.min(0.12, boya * 0.012)]);
    if (deg) rows.push([`${deg} değişen parça`, Math.min(0.25, deg * 0.025)]);
    if (s.agir === "agir") rows.push(["Ağır hasar kaydı", 0.3]);
    if (s.agir === "pert") rows.push(["Pert / çekme belgeli", 0.42]);
    const total = Math.min(0.55, rows.reduce((a, r) => a + r[1], 0));
    const level = s.agir ? 4 : total >= 0.15 ? 3 : total >= 0.06 ? 2 : total > 0 ? 1 : 0;
    const text = ["Hasar kaydı girilmedi: fiyatlar hasarsız/tramersiz araç içindir. Plaka ile mutlaka sorgulayın.",
      "Küçük kayıt: alıcıların çoğu kabul eder, satışta küçük bir pazarlık payı olur.",
      "Orta kayıt: satış süresi uzar; ekspertizde şasi/podye ve airbag kontrolü şart.",
      "Yüksek kayıt: alıcı kitlesi belirgin daralır, kasko primi artabilir. Ancak çok uygun fiyata alınmalı.",
      "Ağır hasar/pert: kredi ve kasko sınırlı, ikinci elde zor satılır. Yalnızca çok düşük fiyata ve uzman kontrolüyle."][level];
    return { rows, total, level, text, tr, boya, deg };
  }

  // ---------- Sahip olma maliyeti (tahmini, Aralık 2026 TL) ----------
  const isPrem = (c) => /Premium/.test(c.segment);
  function ownership(r) {
    const { car, eng, val } = r;
    const pf = [1.9, 1.5, 1.2, 1.0, 0.8][car.parts - 1] * (isPrem(car) ? 1.6 : 1);
    const ev = eng.fuel === "Elektrik";
    const big = eng.cc > 1800 ? 1.2 : 1;
    const t = eng.trans;
    const dual = /DSG|DCT|EDC|Powershift|S tronic|Robotize|Dualogic|DCS/.test(t);
    const autoT = !/Manuel/.test(t);
    const rows = [
      ["Periyodik bakım (yağ + filtreler)", (ev ? 0.45 : 1) * 9500 * pf * big, "Yılda / 15.000 km"],
      [ev ? "Batarya/elektrik sistemi kontrolü" : "Büyük bakım (triger/zincir, bujiler)", (ev ? 6000 : 28000) * pf * big, ev ? "Yılda bir" : "60–90 bin km'de bir"],
      ["Fren balata + disk (ön)", 13000 * pf * (car.body === "SUV" ? 1.2 : 1), "40–60 bin km'de bir"],
      ["Lastik takımı (4 adet)", 20000 * (car.body === "SUV" ? 1.4 : 1) * (isPrem(car) ? 1.6 : 1) * (ev ? 1.2 : 1), "40–50 bin km'de bir"],
      ev ? null : [dual ? "Kavrama / mekatronik (çift kavramalı)" : autoT ? "Şanzıman yağı & bakım (otomatik)" : "Debriyaj seti", (dual ? 48000 : autoT ? 14000 : 19000) * pf, dual ? "Risk kalemi: 100–150 bin km" : autoT ? "60 bin km'de bir" : "120–150 bin km'de bir"],
      ["Kasko (yıllık, ortalama)", val.fair * (isPrem(car) ? 0.03 : 0.024), "Sürücü profiline göre ±%40"],
    ].filter(Boolean);
    const yearly = rows[0][1] + rows[1][1] / (ev ? 1 : 5) + rows[2][1] / 3.3 + rows[3][1] / 3 + (ev ? 0 : rows[4][1] / (dual ? 8 : 6)) + rows[rows.length - 1][1];
    const fuelCost = ev ? eng.cons * 150 * 8 : eng.cons * 150 * (/Dizel/.test(eng.fuel) ? 52 : /LPG/.test(eng.fuel) ? 30 : 48);
    return { rows, yearly, fuelCost };
  }

  // ---------- Kilometreye göre satılabilirlik ----------
  function kmInfo(r) {
    const { car, eng } = r;
    const fuelBase = /Elektrik/.test(eng.fuel) ? 120000 : /Hibrit/.test(eng.fuel) ? 200000 : /Dizel/.test(eng.fuel) ? 190000 : /LPG/.test(eng.fuel) ? 160000 : 150000;
    const easy = Math.round(fuelBase * (0.7 + car.liquidity / 5 * 0.15 + car.reliab / 5 * 0.15) / 10000) * 10000;
    const hard = Math.round(easy * 1.5 / 10000) * 10000;
    const km = r.s.km === "" ? r.val.expectedKm : +r.s.km;
    const status = km <= easy * 0.6 ? ["good", "Düşük km — en hızlı satılan aralık"] : km <= easy ? ["ok", "Kolay satılır aralıkta"] : km <= hard ? ["warn", "Satış yavaşlar, fiyat kırılır (%5–15)"] : ["bad", "Yüksek km — alıcı kitlesi daralır (%15–25 kırım)"];
    return { easy, hard, km, status, estimated: r.s.km === "" };
  }

  // ---------- Pazarlık rehberi ----------
  function negotiation(r) {
    const { val, car } = r;
    const open = val.fair * (1 - val.spread * 0.6);
    const target = val.fair * (1 - val.spread * 0.2);
    const max = val.fair * (1 + val.spread * 0.35);
    const tips = [
      "TRAMER kaydı ve hasar geçmişini plaka ile sorgulayın; her 10.000 ₺'lik kayıt pazarlık gerekçesidir.",
      "Bağımsız ekspertiz yaptırın: boyalı/değişen parça başına %1–3 indirim isteyin.",
      "Servis kayıtları eksikse bir sonraki büyük bakım maliyetini fiyattan düşürün.",
      r.dmg && r.dmg.total ? `Hasar kayıtları nedeniyle adil değer hasarsız muadilinden ~%${Math.round(r.dmg.total * 100)} (${tl(r.val.clean - r.val.fair)}) düşük hesaplandı; satıcı "küçük kayıt" dese de bu farkı isteyin.` : null,
      r.ei && r.ei.reserve ? `Motor/şanzıman için olası kronik masraf rezervi ~${tl(r.ei.reserve)}: ${r.ei.motor.title} (${FREQ_TEXT[r.ei.motor.freq].toLowerCase()} arıza sıklığı). Bakım kaydı yoksa bu tutarı teklifinizden düşün.` : null,
      r.s.km !== "" && +r.s.km > kmInfo(r).easy ? "Km kolay satış sınırının üzerinde; bunu satarken yaşayacağınız fiyat kırımı olarak masaya koyun." : null,
      car.liquidity <= 3 ? "Bu model yavaş satıldığından satıcının elinde kalma süresi pazarlık gücünüzü artırır." : "Model çok aranıyor; adil fiyattaki ilanı kaçırmamak için hızlı karar gerekebilir.",
      /DSG|DCT|EDC|Powershift|S tronic|Dualogic/.test(r.eng.trans) ? "Çift kavramalı şanzımanı soğuk/sıcak test edin; vuruntu varsa kavrama maliyetini düşürün." : null,
    ].filter(Boolean);
    return { open, target, max, tips };
  }

  const liqText = (l) => ["", "Çok zor (2 ay+)", "Zor (1–2 ay)", "Orta (3–6 hafta)", "Kolay (2–4 hafta)", "Çok kolay (1–2 hafta)"][l];
  const scoreColor = (s) => s >= 4.5 ? "var(--good)" : s >= 3.5 ? "#65a30d" : s >= 2.5 ? "var(--warn)" : "var(--bad)";

  // ---------- Görsel (Wikipedia REST, kasa bazlı) ----------
  const imgCache = {};
  async function fetchImage(title) {
    if (title in imgCache) return imgCache[title];
    imgCache[title] = (async () => {
      try {
        const res = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`);
        if (!res.ok) return null;
        const j = await res.json();
        return (j.originalimage && j.originalimage.width <= 2400 ? j.originalimage.source : null) || (j.thumbnail && j.thumbnail.source.replace(/\/\d+px-/, "/960px-")) || null;
      } catch { return null; }
    })();
    return imgCache[title];
  }

  // ---------- Seçim kutuları ----------
  function renderSlots() {
    const box = $("#slots");
    box.innerHTML = "";
    slots.forEach((s, i) => {
      let car = carById(s.carId);
      if (car && !carOk(car, s)) { car = CARS.find(c => carOk(c, s)) || null; s.carId = car ? car.id : ""; s.eng = 0; }
      const years = car ? yearsOf(car, s) : [];
      if (car && !years.includes(+s.year)) s.year = years[0];
      const gen = car && genOf(car, +s.year);
      if (gen && (!gen.engines[s.eng] || !engOk(gen.engines[s.eng], s))) s.eng = Math.max(0, gen.engines.findIndex(e => engOk(e, s)));
      const brand = car ? car.brand : "";
      const okBrands = brands.filter(b => CARS.some(c => c.brand === b && carOk(c, s)));
      const el = document.createElement("div");
      el.className = "slot";
      el.style.setProperty("--c", COLORS[i]);
      el.innerHTML = `
        <h3>Araç ${i + 1} ${slots.length > 1 ? `<button class="rm" title="Kaldır">✕</button>` : ""}</h3>
        <div class="row2">
          <div class="field"><label>Kasa tipi</label>
            <select data-k="body"><option value="">Tümü</option>${BODIES.map(b => `<option ${b === s.body ? "selected" : ""}>${b}</option>`).join("")}</select></div>
          <div class="field"><label>Yakıt tipi</label>
            <select data-k="fuel"><option value="">Tümü</option>${FUELS.map(f => `<option ${f === s.fuel ? "selected" : ""}>${f}</option>`).join("")}</select></div>
        </div>
        <div class="row2">
          <div class="field"><label>Marka</label>
            <select data-k="brand"><option value="">Seçin</option>${okBrands.map(b => `<option ${b === brand ? "selected" : ""}>${b}</option>`).join("")}</select></div>
          <div class="field"><label>Model</label>
            <select data-k="carId"><option value="">Seçin</option>${CARS.filter(c => c.brand === brand && carOk(c, s)).map(c => `<option value="${c.id}" ${c.id === s.carId ? "selected" : ""}>${c.model}</option>`).join("")}</select></div>
        </div>
        <div class="row2">
          <div class="field"><label>Model yılı</label>
            <select data-k="year">${years.map(y => `<option ${y == s.year ? "selected" : ""}>${y}</option>`).join("")}</select></div>
          <div class="field"><label>Kilometre</label>
            <input data-k="km" type="number" min="0" step="1000" placeholder="ör. 60000" value="${s.km}"></div>
        </div>
        <div class="field"><label>Motor / Şanzıman</label>
          <select data-k="eng">${gen ? gen.engines.map((e, j) => !engOk(e, s) ? "" : `<option value="${j}" ${j == s.eng ? "selected" : ""}>${e.name}</option>`).join("") : ""}</select></div>
        <div class="field"><label>Donanım paketi</label>
          <select data-k="trim"><option value="">Bilinmiyor (ortalama)</option>${car ? trimsFor(car, +s.year).map(t => `<option value="${t.name}" ${t.name === s.trim ? "selected" : ""}>${t.name} (${t.mult >= 1 ? "+" : ""}${Math.round((t.mult - 1) * 100)}%)</option>`).join("") : ""}</select></div>
        <div class="field"><label>İlan / teklif fiyatı (₺)</label>
          <input data-k="ask" type="number" min="0" step="10000" placeholder="ör. 950000" value="${s.ask}">
          <div class="hint">Girerseniz "bu fiyata alınır mı?" analizi yapılır.</div></div>
        <details class="dmg-in" ${s.tramer || s.boya || s.degisen || s.agir ? "open" : ""}><summary>🧾 Tramer / hasar bilgisi <small>(fiyatı etkiler)</small></summary>
          <div class="row2">
            <div class="field"><label>Tramer kaydı toplamı (₺)</label><input data-k="tramer" type="number" min="0" step="1000" placeholder="0 = kayıt yok" value="${s.tramer || ""}"></div>
            <div class="field"><label>Hasar durumu</label><select data-k="agir">${[["", "Normal"], ["agir", "Ağır hasar kayıtlı"], ["pert", "Pert / çekme belgeli"]].map(([v, l]) => `<option value="${v}" ${s.agir === v ? "selected" : ""}>${l}</option>`).join("")}</select></div>
          </div>
          <div class="row2">
            <div class="field"><label>Boyalı parça</label><input data-k="boya" type="number" min="0" max="13" placeholder="0" value="${s.boya || ""}"></div>
            <div class="field"><label>Değişen parça</label><input data-k="degisen" type="number" min="0" max="13" placeholder="0" value="${s.degisen || ""}"></div>
          </div>
          <div class="hint">Tramer kaydını e-Devlet veya SBM (5664'e plaka SMS) ile sorgulayabilirsiniz.</div></details>`;
      el.querySelectorAll("[data-k]").forEach(inp => {
        const ev = inp.tagName === "INPUT" ? "input" : "change";
        inp.addEventListener(ev, () => {
          const k = inp.dataset.k;
          if (k === "body" || k === "fuel") { s[k] = inp.value; renderSlots(); }
          else if (k === "brand") { const first = CARS.find(c => c.brand === inp.value && carOk(c, s)); s.carId = first ? first.id : ""; s.eng = 0; s.trim = ""; renderSlots(); }
          else if (k === "carId") { s.carId = inp.value; s.eng = 0; s.trim = ""; renderSlots(); }
          else if (k === "year") { s.year = +inp.value; renderSlots(); }
          else { s[k] = inp.value; }
          if (k === "agir") { renderResults(); return; }
          renderResults();
        });
      });
      const rm = el.querySelector(".rm");
      if (rm) rm.onclick = () => { slots.splice(i, 1); renderSlots(); renderResults(); };
      box.appendChild(el);
    });
    $("#addSlot").disabled = slots.length >= MAX;
  }

  $("#addSlot").onclick = () => {
    if (slots.length >= MAX) return;
    const used = slots.map(s => s.carId);
    const next = CARS.find(c => !used.includes(c.id));
    slots.push({ carId: next.id, year: 2021, eng: 0, ask: "", km: "", body: "", fuel: "" });
    renderSlots(); renderResults();
  };

  // ---------- Sonuç kartları ----------
  function resolved() {
    return slots.map((s, i) => {
      const car = carById(s.carId); if (!car) return null;
      const gen = genOf(car, +s.year); if (!gen) return null;
      const eng = gen.engines[s.eng] || gen.engines[0];
      const trim = s.trim ? trimsFor(car, +s.year).find(t => t.name === s.trim) : null;
      const tm = trim ? trim.mult : 1;
      const vb = valuation(car, gen, eng, +s.year, s.km === "" ? "" : +s.km, trim && trim.market ? trim.name : "");
      const tf = vb.src && vb.src.trim ? 1 : tm;     // paketin kendi ilan fiyatı kullanıldıysa ayrıca çarpma
      const val0 = { ...vb, fair: vb.fair * tf, low: vb.low * tf, high: vb.high * tf };
      const dmg = damage(s, val0.fair);
      const f = 1 - dmg.total, sp = val0.spread + (dmg.total ? 0.03 : 0);
      const val = { ...val0, clean: val0.fair, fair: val0.fair * f, spread: sp, low: val0.fair * f * (1 - sp), high: val0.fair * f * (1 + sp) };
      const ask = s.ask ? +s.ask : null;
      const ei = engineInfo(car, eng, +s.year);
      const latest = car.gens[car.gens.length - 1];
      const minMult = (g) => Math.min(...g.engines.map(x => x.mult));
      const entry = car.notSold ? null : car.entryPrice || (latest.newPrice ? latest.newPrice * (car.scale || 1) * minMult(latest) : null);
      const newPrice = gen.newPrice && entry ? entry * eng.mult / minMult(gen) : null;
      const newRef = latest.newPrice ? entry : null;
      return { i, s, car, gen, eng, trim, val, ask, newPrice, newRef, dmg, ei, v: verdict(car, val, ask), color: COLORS[i] };
    });
  }

  function depreciationBars(r) {
    const ys = yearsOf(r.car).slice().reverse().filter(y => y >= CURRENT_YEAR - 10);
    const vals = ys.map(y => { const g = genOf(r.car, y); const e = g.engines[Math.min(r.s.eng, g.engines.length - 1)]; return valuation(r.car, g, e, y, "").fair; });
    const max = Math.max(...vals);
    return `<div class="depr"><h4>Model yılına göre tahmini değer</h4>
      <div class="spark">${vals.map((v, k) => `<div class="${ys[k] == r.s.year ? "cur" : ""}" style="height:${(v / max * 100).toFixed(0)}%" title="${ys[k]}: ${tl(v)}"></div>`).join("")}</div>
      <div class="spark-l"><span>${ys[0]}</span><span>${ys[ys.length - 1]}</span></div></div>`;
  }

  function renderResults() {
    const rs = resolved().filter(Boolean);
    $("#sonuc").classList.toggle("hidden", !rs.length);
    $("#karsilastirma").classList.toggle("hidden", rs.length < 1);
    const cards = $("#cards");
    cards.innerHTML = "";
    rs.forEach(r => {
      const { car, gen, eng, val, v } = r;
      const el = document.createElement("article");
      el.className = "card";
      el.style.setProperty("--c", r.color);
      const gaugePos = v ? Math.min(100, Math.max(0, (v.r - 0.8) / 0.4 * 100)) : null;
      el.innerHTML = `
        <div class="card-img"><span class="placeholder">🚗</span><span class="badge">${r.s.year} · ${gen.name}</span></div>
        <div class="card-body">
          <h3 class="card-title">${car.brand} ${car.model}</h3>
          <div class="card-sub">${eng.name} · ${eng.fuel} · ${eng.trans} · ${car.body} (${car.segment})</div>
          ${r.trim ? `<div class="trim-l">🎛️ <b>${r.trim.name}</b> paketi${r.trim.mult !== 1 ? ` (fiyata ${r.trim.mult > 1 ? "+" : ""}${Math.round((r.trim.mult - 1) * 100)}%${r.trim.market ? ", ilan verisinden" : ", tahmini"})` : ""}${r.trim.feats ? ": " + r.trim.feats : ""}</div>` : ""}
          <div class="prices">
            <div class="price"><div class="lbl">Ort. ikinci el</div><div class="val">${tl(val.fair)}</div><div class="rng">${tl(val.low)} – ${tl(val.high)}</div>
              <div class="rng src-l">${val.src && val.src.type === "version" ? `📊 Versiyon ilan fiyatı: bu motor${val.src.trim ? " + paket" : ""} için ${val.src.n} versiyon${val.src.km ? ` · ortanca ${num(val.src.km)} km` : ""}` : val.src && val.src.type === "market" ? `📊 Piyasa: ${val.src.n} versiyon ilan medyanı${val.src.km ? ` · ortanca ${num(val.src.km)} km` : ""}` : "📐 Model tahmini (piyasa verisiyle düzeltildi)"}</div></div>
            <div class="price"><div class="lbl">${r.newPrice ? "Sıfır (2026 liste)" : "Sıfır muadili (2026)"}</div><div class="val">${tl(r.newPrice || r.newRef)}</div>
              <div class="rng">${car.notSold ? "Türkiye'de satışta değil" : r.newPrice ? (car.verified ? `liste fiyatı ✓ ${car.priceAsOf}` : "tahmini – doğrulanmadı") : r.newRef ? "güncel nesil başlangıç" : "üretimden kalktı"}</div>
              ${car.priceRemark ? `<div class="rng" title="${car.priceRemark}">ℹ️ ${car.priceRemark}</div>` : ""}</div>
          </div>
          ${v ? `<div class="verdict ${v.cls}"><b>${v.title}</b><p>${v.text}</p>
            <div class="gauge"><i style="left:${gaugePos}%"></i></div><div class="gauge-l"><span>Ucuz</span><span>Piyasa</span><span>Pahalı</span></div></div>`
          : `<div class="verdict ok"><b>Bu araç ne kadar etmeli?</b><p>${r.s.year} model, ${r.s.km ? num(+r.s.km) + " km" : "ortalama ~" + num(val.expectedKm) + " km"} için adil fiyat ≈ <b style="display:inline">${tl(val.fair)}</b>. İlan fiyatını girerek "alınır mı?" analizini görün.</p></div>`}
          ${window.__fit ? (() => { const f = window.__fit(r); return `<div class="fit"><span class="fit-n" style="--p:${f.fit}">${f.fit}</span><div><b>Profilinize uygunluk</b><small>${f.age} yaş · ${f.uses || "genel"}</small></div></div>`; })() : ""}
          <div class="meters">
            ${[["Satılabilirlik", car.liquidity], ["Güvenilirlik", car.reliab], ["Parça/servis ucuzluğu", car.parts]].map(([l, s]) =>
              `<div class="meter"><span>${l}</span><div class="bar"><span style="width:${s * 20}%;background:${scoreColor(s)}"></span></div><em>${s}/5</em></div>`).join("")}
            <div class="hint">İkinci elde satış süresi: <b>${liqText(car.liquidity)}</b> · Yıllık değer kaybı ~%${(car.dep * 100).toFixed(1)}</div>
          </div>
          ${gallery(r)}
          ${car.wikiDesc ? `<details class="about"><summary>Model hakkında (Wikipedia)</summary><p>${car.wikiDesc}</p></details>` : ""}
          ${dmgBox(r)}
          ${engineBox(r.ei)}
          ${listingLinks(car, r.s.year)}
          ${(() => { const h = marketEngines(car, r.s.year); return h ? `<details class="mkt-d"><summary>📊 Piyasadaki motor/şanzıman seçenekleri</summary>${h.replace(/<h3>.*?<\/h3>/, "")}</details>` : ""; })()}
          ${(() => { const n = negotiation(r); return `<div class="nego"><h4>🤝 Pazarlık rehberi</h4>
            <div class="nego-row"><div><small>Açılış teklifi</small><b>${tl(n.open)}</b></div><div class="mid"><small>Adil hedef</small><b>${tl(n.target)}</b></div><div><small>Üst sınır</small><b>${tl(n.max)}</b></div></div>
            <div class="hint">Geniş piyasa bandı: ${tl(r.val.low)} – ${tl(r.val.high)} (±%${Math.round(r.val.spread * 100)}). Donanım, renk, hasar ve km bu bandın neresinde olduğunu belirler.</div>
            <ul class="tips">${n.tips.map(t => `<li>${t}</li>`).join("")}</ul></div>`; })()}
          ${(() => { const k = kmInfo(r); const pos = Math.min(100, k.km / (k.hard * 1.25) * 100); return `<div class="kmbox"><h4>📍 Kilometreye göre satılabilirlik</h4>
            <div class="kmbar"><span class="z1" style="width:${k.easy / (k.hard * 1.25) * 100}%"></span><span class="z2" style="width:${(k.hard - k.easy) / (k.hard * 1.25) * 100}%"></span><i style="left:${pos}%"></i></div>
            <div class="gauge-l"><span>0</span><span>${num(k.easy)} km</span><span>${num(k.hard)} km</span></div>
            <p class="kmtxt ${k.status[0]}"><b>${num(Math.round(k.km))} km${k.estimated ? " (tahmini ortalama)" : ""}:</b> ${k.status[1]}. Bu model <b>${num(k.easy)} km</b>'ye kadar kolay satılır, <b>${num(k.hard)} km</b> üzerinde zorlaşır.</p></div>`; })()}
          ${(() => { const o = ownership(r); return `<div class="own"><h4>🔧 Örnek bakım ve sahip olma masrafları</h4>
            <table class="own-t">${o.rows.map(x => `<tr><td>${x[0]}<small>${x[2]}</small></td><td>${tl(x[1])}</td></tr>`).join("")}
            <tr class="tot"><td>Yıllık ortalama bakım + kasko<small>15.000 km/yıl varsayımı</small></td><td>${tl(o.yearly)}</td></tr>
            <tr><td>Yıllık enerji/yakıt<small>15.000 km, ${r.eng.cons} ${r.eng.fuel === "Elektrik" ? "kWh" : "L"}/100km</small></td><td>${tl(o.fuelCost)}</td></tr></table>
            <div class="hint">Yetkili servis dışı (özel servis) fiyatlar %30–50 daha düşük olabilir. Tahmini değerlerdir.</div></div>`; })()}
          ${depreciationBars(r)}
          <div class="proscons">
            <div class="pros"><h4>Artıları</h4><ul>${car.pros.map(p => `<li>${p}</li>`).join("")}</ul></div>
            <div class="cons"><h4>Eksileri / dikkat</h4><ul>${car.cons.map(p => `<li>${p}</li>`).join("")}</ul></div>
          </div>
        </div>`;
      cards.appendChild(el);
      loadImage(el.querySelector(".card-img"), gen, car);
      el.querySelectorAll(".gal-item").forEach(g => {
        const gg = car.gens[+g.dataset.g];
        imageFor(gg, car).then(src => { if (src) g.querySelector(".gal-img").style.backgroundImage = `url("${src}")`; });
        g.onclick = () => { r.s.year = gg.to; renderSlots(); renderResults(); };
      });
    });
    renderTable(rs);
    renderSummary(rs);
  }

  function dmgBox(r) {
    const d = r.dmg;
    return `<div class="dmg lv${d.level}"><h4>🧾 Tramer & hasar etkisi</h4>
      ${d.rows.length ? `<table class="own-t">${d.rows.map(x => `<tr><td>${x[0]}</td><td>−%${(x[1] * 100).toFixed(1)}</td></tr>`).join("")}
        <tr class="tot"><td>Toplam değer etkisi<small>Hasarsız muadili: ${tl(r.val.clean)}</small></td><td>−${tl(r.val.clean - r.val.fair)}</td></tr></table>` : ""}
      <p>${d.text}</p></div>`;
  }

  function engineBox(ei, open) {
    if (!ei) return "";
    const fbar = (f) => `<span class="fq f${f}"><i style="width:${f * 20}%"></i></span><b>${FREQ_TEXT[f]}</b>`;
    const costs = [...ei.motor.costs, ...ei.gear.costs, ...(ei.extra ? ei.extra.costs : [])];
    return `<details class="eng" ${open ? "open" : ""}><summary><span>⚙️ Motor & şanzıman: arıza ve olası masraflar</span><em class="risk r${ei.risk}">Risk: ${FREQ_TEXT[ei.risk]}</em></summary>
      <div class="eng-g"><div><small>Motor</small><b>${ei.motor.title}</b><div class="fqr">Arıza sıklığı ${fbar(ei.motor.freq)}</div><div class="hint">Ömür: ${ei.motor.life}</div>
        <ul>${ei.motor.issues.map(i => `<li>${i}</li>`).join("")}</ul></div>
      <div><small>Şanzıman</small><b>${ei.gear.title}</b><div class="fqr">Arıza sıklığı ${fbar(ei.gear.freq)}</div>
        <ul>${ei.gear.issues.map(i => `<li>${i}</li>`).join("")}</ul>
        ${ei.extra ? `<small>Ek</small><b>${ei.extra.title}</b><ul>${ei.extra.issues.map(i => `<li>${i}</li>`).join("")}</ul>` : ""}</div></div>
      <table class="own-t"><tr><th>Olası masraf kalemi</th><th>Tahmini aralık</th></tr>${costs.map(c => `<tr><td>${c[0]}</td><td>${tl(c[1])} – ${tl(c[2])}</td></tr>`).join("")}
        <tr class="tot"><td>Kronik masraf rezervi<small>Arıza olasılığı × kalem maliyeti</small></td><td>${tl(ei.reserve)}</td></tr></table>
      ${ei.motor.check ? `<div class="chk"><b>✅ Alırken kontrol edin:</b> ${ei.motor.check.join(" · ")}</div>` : ""}
      <div class="hint">Alt sınır özel servis/yan sanayi, üst sınır yetkili servis; Aralık 2026 tahmini. Kaynak: ADAC/TÜV arıza istatistikleri, servis bültenleri, kullanıcı şikayetleri.</div></details>`;
  }

  function listingLinks(car, year) {
    const q = encodeURIComponent(`${car.brand} ${car.model} ${year}`);
    return `<div class="lst">🔎 Güncel ilanlarla karşılaştırın:
      <a href="https://www.sahibinden.com/otomobil?query_text=${q}" target="_blank" rel="noopener">sahibinden.com</a>
      <a href="https://www.arabam.com/ikinci-el/otomobil?searchText=${q}" target="_blank" rel="noopener">arabam.com</a>
      <a href="https://www.otoplus.com/ikinci-el-araba?q=${q}" target="_blank" rel="noopener">otoplus</a></div>`;
  }

  async function fetchCommons(q) {
    const key = "c:" + q;
    if (key in imgCache) return imgCache[key];
    imgCache[key] = (async () => {
      try {
        const u = "https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrlimit=1&prop=imageinfo&iiprop=url&iiurlwidth=960&format=json&origin=*&gsrsearch=" + encodeURIComponent(q + " filetype:bitmap");
        const j = await (await fetch(u)).json();
        const p = j.query && Object.values(j.query.pages)[0];
        return p && p.imageinfo ? p.imageinfo[0].thumburl : null;
      } catch { return null; }
    })();
    return imgCache[key];
  }

  // Her kasa için elle doğrulanmış Wikimedia Commons dosyası (js/images.js)
  const fileUrl = (f) => "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(f.replace(/ /g, "_")) + "?width=960";
  async function imageFor(gen, car) {
    const f = typeof GEN_IMAGES !== "undefined" && GEN_IMAGES[car.id + "|" + gen.name];
    if (f) return fileUrl(f);
    let src = gen.img ? await fetchCommons(gen.img) : null;
    if (!src) src = await fetchImage(gen.wiki);
    if (!src) src = await fetchImage(`${car.brand}_${car.model.split(" ")[0]}`.replace(/ /g, "_"));
    return src;
  }

  function gallery(r) {
    if (r.car.gens.length < 2) return "";
    return `<div class="gallery"><h4>Kasalar / yıllara göre görünüm</h4><div class="gal">${r.car.gens.map((g, k) =>
      `<button class="gal-item ${g === r.gen ? "on" : ""}" data-g="${k}" title="${g.name} seç"><span class="gal-img"></span><span class="gal-t">${g.name}<br><small>${g.from}–${g.to === CURRENT_YEAR ? "…" : g.to}</small></span></button>`).join("")}</div></div>`;
  }

  async function loadImage(box, gen, car) {
    const title = gen.wiki;
    const src = await imageFor(gen, car);
    if (!src || !box.isConnected) return;
    const img = new Image();
    img.alt = title.replace(/_/g, " ");
    img.referrerPolicy = "no-referrer";
    img.onload = () => { const ph = box.querySelector(".placeholder"); if (ph) ph.remove(); box.prepend(img);
      box.insertAdjacentHTML("beforeend", `<span class="credit">Görsel: Wikimedia Commons</span>`); };
    img.src = src;
  }

  // ---------- Karşılaştırma tablosu ----------
  function renderTable(rs) {
    const fmt = (u) => (x) => x ? `${num(x)} ${u}` : "—";
    const rows = [
      ["Fiyat"],
      ["Ort. ikinci el değeri", r => r.val.fair, tl, "min"],
      ["İlan fiyatı", r => r.ask, tl, null],
      ["Hasar etkisi", r => -r.dmg.total, x => x ? "−%" + Math.round(-x * 100) : "Hasarsız", "max"],
      ["Motor/şanzıman arıza riski", r => r.ei.risk, x => FREQ_TEXT[x], "min"],
      ["Kronik masraf rezervi", r => r.ei.reserve, tl, "min"],
      ["İlan / piyasa", r => r.v ? r.v.r : null, x => x ? `%${Math.round(x * 100)}` : "—", "min"],
      ["Sıfır fiyatı (2026)", r => r.newPrice || r.newRef, tl, null],
      ["Yıllık değer kaybı", r => r.car.dep * 100, x => `%${x.toFixed(1)}`, "min"],
      ["Motor & Performans"],
      ["Yakıt", r => r.eng.fuel],
      ["Motor hacmi", r => r.eng.cc || null, fmt("cc"), null],
      ["Güç", r => r.eng.hp, fmt("HP"), "max"],
      ["Tork", r => r.eng.nm, fmt("Nm"), "max"],
      ["Şanzıman", r => r.eng.trans],
      ["0-100 km/s", r => r.eng.acc, x => `${String(x).replace(".", ",")} sn`, "min"],
      ["Azami hız", r => r.eng.top, fmt("km/s"), "max"],
      ["Ort. tüketim", r => r.eng.cons, (x, r) => `${String(x).replace(".", ",")} ${r.eng.fuel === "Elektrik" ? "kWh" : "L"}/100km`, "min"],
      ["Güç / ağırlık", r => Math.round(r.eng.hp / r.gen.dims.weight * 1000), fmt("HP/ton"), "max"],
      ["Boyutlar"],
      ["Kasa tipi / segment", r => `${r.car.body} / ${r.car.segment}`],
      ["Uzunluk", r => r.gen.dims.length, fmt("mm"), "max"],
      ["Genişlik", r => r.gen.dims.width, fmt("mm"), null],
      ["Yükseklik", r => r.gen.dims.height, fmt("mm"), null],
      ["Dingil mesafesi", r => r.gen.dims.wheelbase, fmt("mm"), "max"],
      ["Bagaj hacmi", r => r.gen.dims.trunk, fmt("L"), "max"],
      ["Boş ağırlık", r => r.gen.dims.weight, fmt("kg"), "min"],
      ["Yakıt deposu", r => r.gen.dims.tank || null, fmt("L"), null],
      ["Sahiplik"],
      ["Kasa / nesil", r => `${r.gen.name} (${r.gen.from}–${r.gen.to === CURRENT_YEAR ? "…" : r.gen.to})`],
      ["Üretim yeri", r => r.car.origin],
      ["Satılabilirlik", r => r.car.liquidity, (x) => `${x}/5 · ${liqText(x)}`, "max"],
      ["Güvenilirlik", r => r.car.reliab, x => `${x}/5`, "max"],
      ["Parça/servis ucuzluğu", r => r.car.parts, x => `${x}/5`, "max"],
      ["Kolay satış km sınırı", r => kmInfo(r).easy, x => `${num(x)} km`, "max"],
      ["Yıllık bakım + kasko", r => ownership(r).yearly, tl, "min"],
      ["Yıllık yakıt/enerji", r => ownership(r).fuelCost, tl, "min"],
      ["Pazarlık hedefi", r => negotiation(r).target, tl, null],
    ];
    const t = $("#compare");
    t.classList.toggle("show-all", !$("#diffOnly").checked);
    let html = `<thead><tr><th></th>${rs.map(r => `<th><span class="dot" style="background:${r.color}"></span>${r.car.brand} ${r.car.model}<br><small style="color:var(--muted);font-weight:500">${r.s.year} · ${r.eng.name}</small></th>`).join("")}</tr></thead><tbody>`;
    rows.forEach(([label, get, f, best]) => {
      if (!get) { html += `<tr class="grp"><td colspan="${rs.length + 1}">${label}</td></tr>`; return; }
      const vals = rs.map(get);
      const strs = vals.map((x, k) => f ? f(x, rs[k]) : (x ?? "—"));
      let bestIdx = -1;
      const numeric = vals.filter(x => typeof x === "number");
      if (best && rs.length > 1 && numeric.length > 1) {
        const target = best === "max" ? Math.max(...numeric) : Math.min(...numeric);
        if (numeric.some(x => x !== target)) bestIdx = vals.indexOf(target);
      }
      const same = rs.length > 1 && strs.every(s => s === strs[0]);
      html += `<tr class="${same ? "same" : ""}"><th>${label}</th>${strs.map((s, k) => `<td class="${k === bestIdx ? "best" : ""}">${s}</td>`).join("")}</tr>`;
    });
    t.innerHTML = html + "</tbody>";
  }
  $("#diffOnly").onchange = () => $("#compare").classList.toggle("show-all", !$("#diffOnly").checked);

  // ---------- Genel öneri ----------
  function renderSummary(rs) {
    const box = $("#summary");
    if (!rs.length) { box.innerHTML = ""; return; }
    const scored = rs.map(r => {
      let score = r.car.liquidity * 0.3 + r.car.reliab * 0.35 + r.car.parts * 0.2 + Math.min(5, r.eng.hp / 40) * 0.15;
      if (r.v) score += (1 - r.v.r) * 6;     // fiyat avantajı/dezavantajı
      return { r, score };
    }).sort((a, b) => b.score - a.score);
    const name = (r) => `<b style="color:${r.color}">${r.car.brand} ${r.car.model} (${r.s.year})</b>`;
    const pick = (fn) => rs.slice().sort(fn)[0];
    const items = [];
    if (rs.length > 1 && window.__fit) {
      const bf = rs.slice().sort((a, b) => window.__fit(b).fit - window.__fit(a).fit)[0];
      items.push(`Profilinize göre: ${name(bf)} (uygunluk ${window.__fit(bf).fit}/100).`);
    }
    if (rs.length > 1) {
      items.push(`Genel tercih: ${name(scored[0].r)} — satılabilirlik, güvenilirlik, masraf ve fiyat dengesinde öne çıkıyor.`);
      items.push(`En kolay satılan: ${name(pick((a, b) => b.car.liquidity - a.car.liquidity || a.car.dep - b.car.dep))} — değerini koruma açısından en güvenli seçim.`);
      items.push(`En ekonomik kullanım: ${name(pick((a, b) => (a.eng.cons / (a.eng.fuel === "Elektrik" ? 3 : 1)) - (b.eng.cons / (b.eng.fuel === "Elektrik" ? 3 : 1)) || b.car.parts - a.car.parts))} — düşük tüketim ve servis maliyeti.`);
      items.push(`En performanslı: ${name(pick((a, b) => a.eng.acc - b.eng.acc))} (${String(pick((a, b) => a.eng.acc - b.eng.acc).eng.acc).replace(".", ",")} sn 0-100).`);
    }
    rs.forEach(r => {
      if (r.v) items.push(`${name(r)}: ${r.v.title}. Adil aralık ${tl(r.val.low)} – ${tl(r.val.high)}.`);
      else items.push(`${name(r)} için ödenmesi gereken makul fiyat ≈ ${tl(r.val.fair)} (${tl(r.val.low)} – ${tl(r.val.high)}).`);
      const n = negotiation(r), k = kmInfo(r), o = ownership(r);
      items.push(`${name(r)} pazarlık: ${tl(n.open)} ile açın, ${tl(n.target)} hedefleyin, ${tl(n.max)} üzerine çıkmayın. ${num(k.easy)} km'ye kadar kolay satılır; yıllık bakım+kasko ≈ ${tl(o.yearly)}.`);
    });
    box.innerHTML = `<h3>🧭 Öneri</h3><ol>${items.map(x => `<li>${x}</li>`).join("")}</ol>`;
  }

  // ---------- Fiyat verisi & güncelleme ----------
  const REMOTE_PRICES = "https://raw.githubusercontent.com/gkhnkrcr1903/car_info/main/data/prices.json";
  let PRICES = null;

  function applyPrices(p) {
    PRICES = p;
    CARS.forEach(c => {
      const m = (p.models || {})[c.id] || {};
      c.scale = m.scale || 1; c.entryPrice = m.entryPrice || null; c.verified = !!m.verified; c.priceRemark = m.remark || ""; c.priceAsOf = m.asOf || ""; c.notSold = !!m.notSold;
    });
    $("#lastUpdate").textContent = `Fiyatlar: ${new Date(p.updatedAt).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" })}`;
    renderSources(p);
  }

  const RAW = "https://raw.githubusercontent.com/gkhnkrcr1903/car_info/main/";
  const UPD = (() => { try { return JSON.parse(localStorage.getItem("updLog") || "{}"); } catch { return {}; } })();
  const logUpd = (k, ok, note) => { UPD[k] = { at: Date.now(), ok, note }; try { localStorage.setItem("updLog", JSON.stringify(UPD)); } catch {} };

  function renderSources(p) {
    const ref = new Date();
    const fresh = (x) => {
      if (x.live) return { cls: "live", l: "Canlı", d: -1, t: "Her ziyarette güncel" };
      const days = Math.round((ref - new Date(x.date)) / 864e5);
      const t = new Date(x.date).toLocaleDateString("tr-TR", { month: "long", year: "numeric" });
      return days <= 45 ? { cls: "new", l: "Güncel", d: days, t } : days <= 180 ? { cls: "mid", l: "Yakın tarihli", d: days, t } : { cls: "old", l: "Eski", d: days, t };
    };
    const list = (p.sources || []).map(x => ({ ...x, f: fresh(x) })).sort((a, b) => a.f.d - b.f.d);
    const types = [...new Set(list.map(x => x.type || "Diğer"))];
    const order = ["İkinci el fiyat", "Sıfır fiyat", "Tramer", "Arıza/güvenilirlik", "Teknik", "Haber", "Diğer"];
    types.sort((a, b) => order.indexOf(a) - order.indexOf(b));
    const cnt = (c) => list.filter(x => x.f.cls === c).length;
    const fmtD = (d) => d ? new Date(d).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" }) : "—";
    const fmtT = (t) => t ? new Date(t).toLocaleString("tr-TR", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "henüz yapılmadı";
    const DEF_DS = { versiyon: "Versiyon (motor + paket) ilan fiyatları, yıl yıl", piyasa: "İkinci el piyasa medyanları (model/yıl)", fiyat: "Sıfır ve ikinci el fiyat kalibrasyonu", kaynak: "Kaynak listesi", modeller: "Model / motor / şanzıman listesi", ariza: "Motor-şanzıman arıza ve masraf bilgi tabanı", gorsel: "Kasa fotoğrafları (Wikimedia Commons)", teknik: "Model açıklamaları (Wikipedia)" };
    const ds = Object.entries({ ...Object.fromEntries(Object.entries(DEF_DS).map(([k, l]) => [k, { label: l, date: p.updatedAt }])), ...(p.datasets || {}) }).concat([["ilan", { label: "İkinci el ilan bağlantıları", live: true }]]);
    const dsHtml = `<div class="src-g ds"><h4>🔄 Veri setleri ve güncellik</h4><table class="own-t"><tr><th>Veri</th><th>Veri tarihi</th><th>Son kontrol</th><th>Durum</th></tr>${ds.map(([k, x]) => {
      const f = x.live ? fresh({ live: true }) : fresh({ date: x.date }); const u = UPD[k];
      return `<tr><td>${x.label}</td><td><span class="sb ${f.cls}">${f.l}</span> ${x.live ? "canlı" : fmtD(x.date)}</td><td>${fmtT(u && u.at)}</td><td>${u ? (u.ok ? "✅ " : "⚠️ ") + u.note : "<small>Güncelle'ye basın</small>"}</td></tr>`; }).join("")}</table></div>`;
    $("#sources").innerHTML = dsHtml + `<div class="src-sum"><span class="sb live">Canlı ${cnt("live")}</span><span class="sb new">Güncel ${cnt("new")}</span><span class="sb mid">Yakın tarihli ${cnt("mid")}</span><span class="sb old">Eski ${cnt("old")}</span><span class="hint">Fiyat verisi: ${new Date(p.updatedAt).toLocaleDateString("tr-TR")}</span></div>` +
      types.map(t => `<div class="src-g"><h4>${t}</h4><ul>${list.filter(x => (x.type || "Diğer") === t).map(x =>
        `<li><span class="sb ${x.f.cls}">${x.f.l}</span><a href="${x.url}" target="_blank" rel="noopener">${x.name}</a><small>${x.live ? (UPD.kaynak ? "son kontrol " + fmtT(UPD.kaynak.at) : "canlı") : x.f.t}</small></li>`).join("")}</ul></div>`).join("");
  }

  async function loadVersions(remote) {
    for (const u of remote ? [RAW + "data/versions.json?t=" + Date.now(), "data/versions.json?t=" + Date.now()] : ["data/versions.json"]) {
      try { const r = await fetch(u, { cache: "no-store" }); if (r.ok) { const j = await r.json(); if (j.models) { window.VERSIONS_DATA = j; return j; } } } catch {}
    }
    return null;
  }

  async function loadMarket(remote) {
    const urls = remote ? [RAW + "data/market.json?t=" + Date.now(), "data/market.json?t=" + Date.now()] : ["data/market.json"];
    for (const u of urls) {
      try { const r = await fetch(u, { cache: "no-store" }); if (r.ok) { const j = await r.json(); if (j.models) { MARKET = j; window.MARKET_DATA = j; buildCalibration(); return j; } } } catch {}
    }
    buildCalibration(); return null;
  }

  async function loadPrices(remote) {
    const urls = remote ? [REMOTE_PRICES + "?t=" + Date.now(), "data/prices.json?t=" + Date.now()] : ["data/prices.json"];
    for (const u of urls) {
      try { const r = await fetch(u, { cache: "no-store" }); if (r.ok) { const j = await r.json(); if (j.models) return j; } } catch {}
    }
    return null;
  }

  async function refreshSpecs() {
    // Wikipedia özetleri (model açıklaması) – her model için
    await Promise.all(CARS.map(async c => {
      const t = c.gens[c.gens.length - 1].wiki;
      try {
        const r = await fetch(`https://tr.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(`${c.brand} ${c.model.split(" ")[0]}`.replace(/ /g, "_"))}`);
        let j = r.ok ? await r.json() : null;
        if (!j || !j.extract) { const r2 = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(t)}`); j = r2.ok ? await r2.json() : null; }
        if (j && j.extract) c.wikiDesc = j.extract;
      } catch {}
    }));
  }

  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 3500);
  }

  // ---------- Güncelleme: her veri setini ayrı ayrı yeniler, sonucu kaynaklar bölümüne yazar ----------

  async function checkCode(file) {               // GitHub'daki sürüm yereldekinden farklı mı?
    try {
      const [a, b] = await Promise.all([fetch(RAW + file + "?t=" + Date.now(), { cache: "no-store" }), fetch(file + "?t=" + Date.now(), { cache: "no-store" })]);
      if (!a.ok) return null;
      const norm = (t) => t.replace(/\r\n/g, "\n").trim();
      return norm(await a.text()) === norm(await b.text()) ? "same" : "new";
    } catch { return null; }
  }
  async function checkImages() {                 // eşlenmiş Commons dosyalarının hâlâ yerinde olduğunu doğrula
    const files = Object.values(typeof GEN_IMAGES !== "undefined" ? GEN_IMAGES : {});
    let missing = 0, checked = 0;
    for (let i = 0; i < files.length; i += 50) {
      try {
        const u = "https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&titles=" + encodeURIComponent(files.slice(i, i + 50).map(f => "File:" + f).join("|"));
        const j = await (await fetch(u)).json();
        Object.values(j.query.pages).forEach(pg => { checked++; if ("missing" in pg) missing++; });
      } catch {}
    }
    return { checked, missing };
  }

  $("#updateBtn").onclick = async () => {
    const b = $("#updateBtn"); b.disabled = true; b.classList.add("spin");
    const step = (t) => toast("⏳ " + t);
    step("Fiyatlar ve kaynak listesi güncelleniyor…");
    const p = await loadPrices(true);
    if (p) { applyPrices(p); logUpd("fiyat", true, `Veri tarihi ${new Date(p.updatedAt).toLocaleDateString("tr-TR")}`); logUpd("kaynak", true, `${(p.sources || []).length} kaynak`); }
    else { logUpd("fiyat", false, "Kaynağa ulaşılamadı"); logUpd("kaynak", false, "Kaynağa ulaşılamadı"); }
    step("İkinci el piyasa medyanları güncelleniyor…");
    const mk = await loadMarket(true);
    const vj = await loadVersions(true);
    logUpd("versiyon", !!vj, vj ? `${Object.keys(vj.models).length} model · motor+paket ilan fiyatları` : "Versiyon verisine ulaşılamadı");
    logUpd("piyasa", !!mk, mk ? `${Object.keys(mk.models).length} model · veri ${new Date(mk.asOf).toLocaleDateString("tr-TR")}` : "Piyasa verisine ulaşılamadı");
    step("Model ve arıza bilgi tabanı kontrol ediliyor…");
    const [m1, m2, m3, kb] = await Promise.all(["js/data.js", "js/data-more.js", "js/data-extra.js", "js/engines.js"].map(checkCode));
    const mv = [m1, m2, m3];
    logUpd("modeller", !mv.includes(null), mv.includes("new") ? "GitHub sürümü farklı: birkaç dakika sonra tekrar deneyin veya sayfayı yenileyin" : mv.includes(null) ? "Kontrol edilemedi" : `${CARS.length} model · ${CARS.reduce((a, c) => a + c.gens.length, 0)} kasa · güncel`);
    logUpd("ariza", kb !== null, kb === "new" ? "GitHub sürümü farklı: birkaç dakika sonra tekrar deneyin veya sayfayı yenileyin" : kb === "same" ? `${ENGINE_KB.length} motor + ${GEARBOX_KB.length} şanzıman kaydı · güncel` : "Kontrol edilemedi");
    step("Model açıklamaları (Wikipedia) yenileniyor…");
    await refreshSpecs();
    const nDesc = CARS.filter(c => c.wikiDesc).length;
    logUpd("teknik", nDesc > 0, `${nDesc}/${CARS.length} model açıklaması alındı`);
    step("Fotoğraflar doğrulanıyor…");
    for (const k in imgCache) delete imgCache[k];
    const im = await checkImages();
    logUpd("gorsel", im.checked > 0 && !im.missing, im.checked ? `${im.checked - im.missing}/${im.checked} fotoğraf erişilebilir` : "Commons'a ulaşılamadı");
    logUpd("ilan", true, "Canlı bağlantılar (sahibinden, arabam, otoplus)");
    b.disabled = false; b.classList.remove("spin");
    renderResults(); renderProfile(); renderSources(PRICES || p || {});
    const bad = Object.values(UPD).filter(x => !x.ok).length;
    toast(bad ? `Güncelleme tamamlandı · ${bad} veri setine ulaşılamadı (Kaynaklar bölümüne bakın)` : "Tüm veriler güncellendi ✓ Ayrıntılar Kaynaklar bölümünde");
  };

  // ---------- Yaş & kullanım profiline göre öneri ----------
  const USES = {
    sehir:     { l: "🏙️ Şehir içi",      f: (c, g, e) => n(5000 - g.dims.length, 0, 800) * 0.4 + auto(e) * 0.3 + hyb(e) * 0.3 },
    uzunyol:   { l: "🛣️ Uzun yol",        f: (c, g, e) => (e.fuel === "Dizel" || e.fuel === "Hibrit" ? 1 : 0.5) * 0.4 + n(g.dims.wheelbase, 2500, 2900) * 0.3 + n(e.hp, 80, 200) * 0.3 },
    aile:      { l: "👨‍👩‍👧 Aile",           f: (c, g, e) => n(g.dims.trunk, 300, 620) * 0.4 + n(g.dims.length, 4000, 4750) * 0.3 + (/SUV|Sedan|Liftback/.test(c.body) ? 0.3 : 0.1) },
    ekonomi:   { l: "⛽ Ekonomi",          f: (c, g, e) => (1 - n(e.fuel === "Elektrik" ? e.cons / 3.5 : e.cons, 3.5, 8)) * 0.6 + c.parts / 5 * 0.4 },
    performans:{ l: "🏁 Performans",       f: (c, g, e) => (1 - n(e.acc, 6, 14)) * 0.6 + n(e.hp, 80, 300) * 0.4 },
    deger:     { l: "💰 Değer koruma",     f: (c) => c.liquidity / 5 * 0.6 + (1 - n(c.dep, 0.04, 0.07)) * 0.4 },
    arazi:     { l: "⛰️ Bozuk yol/kış",    f: (c, g, e) => (c.body === "SUV" ? 0.6 : 0.1) + (/4x4|AWD|4MATIC|4More/.test(e.name) ? 0.4 : 0) },
    prestij:   { l: "✨ Prestij/konfor",    f: (c, g, e) => (/Premium/.test(c.segment) ? 0.6 : /D|C-SUV/.test(c.segment) ? 0.35 : 0.1) + auto(e) * 0.2 + n(e.hp, 90, 250) * 0.2 },
  };
  const AGES = {
    "18-25": { l: "18–25", w: { ekonomi: 1.4, deger: 1.2, performans: 1.1, sehir: 1.1 }, note: "İlk araç için düşük sigorta/kasko, ucuz parça ve kolay satılabilirlik önemli." },
    "26-35": { l: "26–35", w: { performans: 1.1, ekonomi: 1.1, deger: 1.1, prestij: 1.05 }, note: "Teknoloji, verimlilik ve ileride aileye geçişte satılabilirlik dengesi." },
    "36-50": { l: "36–50", w: { aile: 1.3, uzunyol: 1.15, prestij: 1.1 }, note: "Geniş iç hacim, uzun yol konforu ve güvenlik öne çıkar." },
    "50+":   { l: "50+",   w: { prestij: 1.2, uzunyol: 1.1, sehir: 1.1 }, note: "Otomatik şanzıman, sürüş konforu ve güvenilirlik öncelikli." },
  };
  const n = (x, a, b) => Math.min(1, Math.max(0, (x - a) / (b - a)));
  const auto = (e) => /Manuel/.test(e.trans) ? 0 : 1;
  const hyb = (e) => /Hibrit|Elektrik/.test(e.fuel) ? 1 : 0.3;
  const YEARS = Array.from({ length: CURRENT_YEAR - 2005 }, (_, i) => 2006 + i);
  const profile = { age: "26-35", uses: ["ekonomi", "deger"], budgetMin: "", budget: "", fuels: [], bodies: [], gear: "any", fuelImp: "mid", annualKm: "mid", minYear: 2006, maxYear: CURRENT_YEAR, tramer: "none" };
  const TRAMER = { none: "Hasarsız olsun", small: "Küçük kayıt olabilir", mid: "Orta kayıt da olur" };
  const TRAMER_DISC = { none: 0, small: 0.05, mid: 0.13 };
  const GEARS = { any: "Farketmez", auto: "Otomatik", manual: "Manuel" };
  const FUEL_IMP = { low: "Önemsiz", mid: "Orta", high: "Çok önemli" };
  const ANNUAL = { low: "< 10.000 km", mid: "10–25 bin km", high: "25.000 km +" };
  const cost100 = (e) => e.fuel === "Elektrik" ? e.cons * 8 : e.cons * (/Dizel/.test(e.fuel) ? 52 : /LPG/.test(e.fuel) ? 30 : 48);

  function fitScore(c, g, e, y) {
    const a = AGES[profile.age];
    let tot = 0, wsum = 0;
    const uses = profile.uses.length ? profile.uses : ["deger"];
    uses.forEach(u => { const w = a.w[u] || 1; tot += USES[u].f(c, g, e) * w; wsum += w; });
    let s = tot / wsum;
    s = s * 0.75 + (c.reliab / 5) * 0.25;                 // güvenilirlik her profilde önemli
    // yakıt masrafı önemi
    const fw = { low: 0, mid: 0.15, high: 0.35 }[profile.fuelImp];
    s = s * (1 - fw) + (1 - n(cost100(e), 150, 900)) * fw;
    // yıllık km: çok yol yapana dizel/hibrit/elektrik, az yapana dizel (DPF) dezavantaj
    if (profile.annualKm === "high" && /Dizel|Hibrit|Elektrik|LPG/.test(e.fuel)) s += 0.06;
    if (profile.annualKm === "low" && /Dizel/.test(e.fuel)) s -= 0.08;
    if (profile.age === "50+" && !auto(e)) s *= 0.85;
    if (profile.age === "18-25" && /Premium/.test(c.segment)) s *= 0.85;  // kasko/bakım yükü
    if (profile.gear === "auto" && !auto(e)) s *= 0.6;
    const risk = engineInfo(c, e, y || g.from).risk;           // kronik arızalı motor/şanzıman cezası
    if (risk >= 3) s -= (risk - 2) * 0.035;
    return Math.max(0, Math.min(100, Math.round(s * 100)));
  }

  const chips = (obj, key, multi) => Object.entries(obj).map(([k, l]) => {
    const on = multi ? profile[key].includes(k) : profile[key] === k;
    return `<button class="chip ${on ? "on" : ""}" data-${multi ? "m" : "s"}="${key}" data-v="${k}">${l}</button>`;
  }).join("");

  function renderProfile() {
    const box = $("#profile");
    const fuelObj = Object.fromEntries(FUELS.map(f => [f, f]));
    const bodyObj = Object.fromEntries(BODIES.map(b => [b, b]));
    box.innerHTML = `
      <div class="pf-grid">
        <div class="pf-row"><span class="pf-l">Yaş aralığı</span>${Object.entries(AGES).map(([k, a]) => `<button class="chip ${profile.age === k ? "on" : ""}" data-s="age" data-v="${k}">${a.l}</button>`).join("")}</div>
        <div class="pf-row"><span class="pf-l">Kullanım</span>${Object.entries(USES).map(([k, u]) => `<button class="chip ${profile.uses.includes(k) ? "on" : ""}" data-m="uses" data-v="${k}">${u.l}</button>`).join("")}</div>
        <div class="pf-row"><span class="pf-l">Yakıt tipi</span>${chips(fuelObj, "fuels", true)}<span class="pf-hint">${profile.fuels.length ? "" : "boş = hepsi"}</span></div>
        <div class="pf-row"><span class="pf-l">Kasa tipi</span>${chips(bodyObj, "bodies", true)}<span class="pf-hint">${profile.bodies.length ? "" : "boş = hepsi"}</span></div>
        <div class="pf-row"><span class="pf-l">Vites</span>${chips(GEARS, "gear")}</div>
        <div class="pf-row"><span class="pf-l">Yakıt masrafı</span>${chips(FUEL_IMP, "fuelImp")}</div>
        <div class="pf-row"><span class="pf-l">Yıllık yol</span>${chips(ANNUAL, "annualKm")}</div>
        <div class="pf-row"><span class="pf-l">Tramer / hasar</span>${chips(TRAMER, "tramer")}<span class="pf-hint">kayıtlı araç daha ucuzdur → bütçe daha üst modele yeter, ama satışı zorlaşır</span></div>
        <div class="pf-row"><span class="pf-l">Bütçe (₺)</span>
          <input id="budgetMin" type="number" step="50000" placeholder="en az" value="${profile.budgetMin}">
          <span>–</span>
          <input id="budget" type="number" step="50000" placeholder="en çok, ör. 1500000" value="${profile.budget}">
        </div>
        <div class="pf-row"><span class="pf-l">Model yılı</span>
          <select id="minYear">${YEARS.map(y => `<option ${y == profile.minYear ? "selected" : ""}>${y}</option>`).join("")}</select>
          <span>–</span>
          <select id="maxYear">${YEARS.map(y => `<option ${y == profile.maxYear ? "selected" : ""}>${y}</option>`).join("")}</select>
          ${[["Tümü", 2006, CURRENT_YEAR], ["Son 3 yıl", CURRENT_YEAR - 2, CURRENT_YEAR], ["4–7 yaş", CURRENT_YEAR - 7, CURRENT_YEAR - 4], ["8–12 yaş", CURRENT_YEAR - 12, CURRENT_YEAR - 8], ["12+ yaş", 2006, CURRENT_YEAR - 12]].map(([l, a, b]) =>
            `<button class="chip ${profile.minYear === a && profile.maxYear === b ? "on" : ""}" data-yr="${a}-${b}">${l}</button>`).join("")}</div>
      </div>
      <p class="pf-note">💡 ${AGES[profile.age].note}</p>
      <div id="recs" class="recs"></div>`;
    box.querySelectorAll("[data-s]").forEach(b => b.onclick = () => { profile[b.dataset.s] = b.dataset.v; renderProfile(); renderResults(); });
    box.querySelectorAll("[data-m]").forEach(b => b.onclick = () => {
      const k = b.dataset.m, v = b.dataset.v;
      profile[k] = profile[k].includes(v) ? profile[k].filter(x => x !== v) : [...profile[k], v];
      renderProfile(); renderResults();
    });
    $("#budget").onchange = (ev) => { profile.budget = ev.target.value; renderProfile(); };
    $("#budgetMin").onchange = (ev) => { profile.budgetMin = ev.target.value; renderProfile(); };
    const setYears = (a, b) => { profile.minYear = Math.min(a, b); profile.maxYear = Math.max(a, b); renderProfile(); };
    $("#minYear").onchange = (ev) => setYears(+ev.target.value, profile.maxYear);
    $("#maxYear").onchange = (ev) => setYears(profile.minYear, +ev.target.value);
    box.querySelectorAll("[data-yr]").forEach(b => b.onclick = () => { const [a, c] = b.dataset.yr.split("-").map(Number); setYears(a, c); });
    renderRecs();
  }

  function reasons(x) {
    const { c, g, e } = x;
    const r = [];
    const fc = cost100(e);
    if (profile.fuelImp !== "low" || fc < 300) r.push(`⛽ ~${num(Math.round(fc / 10) * 10)} ₺ / 100 km ${e.fuel === "Elektrik" ? "enerji" : "yakıt"}`);
    if (c.liquidity >= 5) r.push("💰 Çok kolay satılır");
    else if (c.liquidity === 4) r.push("💰 Kolay satılır");
    if (c.reliab >= 5) r.push("🛡️ Güvenilirliği çok yüksek");
    if (profile.uses.includes("aile") || /SUV|MPV/.test(c.body)) r.push(`🧳 Bagaj ${g.dims.trunk} L`);
    if (profile.uses.includes("performans")) r.push(`🏁 ${e.hp} HP, 0-100: ${String(e.acc).replace(".", ",")} sn`);
    if (auto(e)) r.push(`⚙️ ${e.trans}`);
    if (c.parts >= 5) r.push("🔧 Parça/servis ucuz");
    const ei = engineInfo(c, e, x.y);
    if (ei.risk <= 2) r.unshift(`🛡️ ${FREQ_TEXT[ei.risk]} arıza riski`);
    else r.push(`⚠️ ${ei.risk >= 4 ? "Kronik arıza riski" : "Orta arıza riski"}: ${ei.motor.title.split(" (")[0]}`);
    if (profile.tramer !== "none" && x.v.clean) r.push(`🧾 Hasarsızı ~${tl(x.v.clean)}`);
    return r.slice(0, 5);
  }

  function renderRecs() {
    const budget = +profile.budget || Infinity;
    const bmin = +profile.budgetMin || 0;
    const list = [];
    CARS.forEach(c => {
      if (profile.bodies.length && !profile.bodies.includes(c.body)) return;
      let best = null;
      yearsOf(c).forEach(y => {
        if (y < profile.minYear || y > profile.maxYear) return;
        const g = genOf(c, y);
        g.engines.forEach((e, ei) => {
          if (profile.gear === "auto" && !auto(e)) return;
          if (profile.gear === "manual" && auto(e)) return;
          if (profile.fuels.length && !profile.fuels.includes(fuelCat(e.fuel))) return;
          const v0 = valuation(c, g, e, y, "");
          const disc = TRAMER_DISC[profile.tramer];
          const v = disc ? { ...v0, clean: v0.fair, fair: v0.fair * (1 - disc), low: v0.low * (1 - disc), high: v0.high * (1 - disc) } : v0;
          if (v.fair > budget || v.fair < bmin) return;
          let fit = fitScore(c, g, e, y);
          if (disc) fit = Math.round(fit * (1 - (5 - c.liquidity) * 0.02 - disc * 0.3));   // hasarlı + yavaş satılan araç daha da zor satılır
          const sc = fit + (y - 2006) * 0.5;                 // yeni model yılı hafif avantaj
          if (!best || sc > best.sc) best = { c, g, e, ei, y, v, sc, fit };
        });
      });
      if (best) list.push(best);
    });
    list.sort((a, b) => b.sc - a.sc);
    // çeşitlilik: aynı markadan en fazla 2
    const top = [], perBrand = {};
    for (const x of list) { if ((perBrand[x.c.brand] || 0) >= 2) continue; perBrand[x.c.brand] = (perBrand[x.c.brand] || 0) + 1; top.push(x); if (top.length === 5) break; }
    $("#recs").innerHTML = top.length ? `<h3>Size önerdiğimiz 5 araç${isFinite(budget) ? ` (≤ ${tl(budget)})` : ""} · ${profile.minYear === profile.maxYear ? profile.minYear : profile.minYear + "–" + profile.maxYear} model</h3>
      <div class="rec5">${top.map((x, i) => {
        const pr = { car: x.c, gen: x.g, eng: x.e, val: x.v, s: { km: "" } };
        const o = ownership(pr), k = kmInfo(pr), ng = negotiation(pr);
        return `<article class="rc">
          <div class="rc-img" data-i="${i}"><span class="rc-rank">#${i + 1}</span><span class="rec-fit" style="--p:${x.fit}">${x.fit}</span></div>
          <div class="rc-b">
            <b class="rc-t">${x.c.brand} ${x.c.model}</b>
            <small>${x.y} · ${x.e.name} · ${x.e.fuel} · ${x.c.body}</small>
            <div class="rc-p">≈ ${tl(x.v.fair)} <small>(${tl(x.v.low)} – ${tl(x.v.high)})</small></div>
            <ul class="rc-why">${reasons(x).map(t => `<li>${t}</li>`).join("")}</ul>
            <div class="rc-mini"><span>Pazarlık hedefi <b>${tl(ng.target)}</b></span><span>Bakım+kasko/yıl <b>${tl(o.yearly)}</b></span><span>Kolay satış <b>≤ ${num(k.easy)} km</b></span></div>
            <div class="rc-facts"><span>${x.e.hp} HP</span><span>${String(x.e.acc).replace(".", ",")} sn</span><span>${String(x.e.cons).replace(".", ",")} ${x.e.fuel === "Elektrik" ? "kWh" : "L"}</span><span>${x.g.dims.trunk} L bagaj</span></div>
            <div class="rc-btns"><button class="btn sm rc-det" data-i="${i}">🔍 Ayrıntılı incele</button>
            <button class="btn sm ghost rc-add" data-id="${x.c.id}" data-y="${x.y}" data-e="${x.ei}">+ Karşılaştır</button></div>
          </div></article>`;
      }).join("")}</div>`
      : `<p class="hint">Bu kriterlerle uygun araç bulunamadı. Bütçeyi, yakıt/kasa seçimini veya en eski model yılını genişletin.</p>`;
    top.forEach((x, i) => imageFor(x.g, x.c).then(src => { const el = $(`#recs .rc-img[data-i="${i}"]`); if (src && el) el.style.backgroundImage = `url("${src}")`; }));
    $("#recs").querySelectorAll(".rc-det").forEach(b => b.onclick = () => openDetail(top[+b.dataset.i], +b.dataset.i + 1));
    $("#recs").querySelectorAll(".rc-add").forEach(b => b.onclick = () => {
      const item = { carId: b.dataset.id, year: +b.dataset.y, eng: +b.dataset.e, ask: "", km: "", body: "", fuel: "" };
      if (slots.length >= MAX) slots[MAX - 1] = item; else slots.push(item);
      renderSlots(); renderResults(); $("#sonuc").scrollIntoView({ behavior: "smooth" });
    });
  }

  // ---------- Öneri ayrıntı penceresi ----------
  function scoreBreakdown(c, g, e) {
    const rows = (profile.uses.length ? profile.uses : ["deger"]).map(u => [USES[u].l, Math.round(USES[u].f(c, g, e) * 100)]);
    rows.push(["🛡️ Güvenilirlik", c.reliab * 20]);
    rows.push(["⛽ Yakıt maliyeti", Math.round((1 - n(cost100(e), 150, 900)) * 100)]);
    rows.push(["💰 Satılabilirlik", c.liquidity * 20]);
    rows.push(["🔧 Parça/servis", c.parts * 20]);
    return rows;
  }

  function alternatives(x) {
    const budget = +profile.budget || Infinity, out = [];
    // aynı model, farklı yıl/motor
    yearsOf(x.c).forEach(y => {
      const g = genOf(x.c, y);
      g.engines.forEach((e, ei) => {
        if (y === x.y && ei === x.ei) return;
        if (profile.gear === "auto" && !auto(e)) return;
        if (profile.gear === "manual" && auto(e)) return;
        if (profile.fuels.length && !profile.fuels.includes(fuelCat(e.fuel))) return;
        const v = valuation(x.c, g, e, y, "");
        if (v.fair > budget) return;
        out.push({ y, e, ei, v, g });
      });
    });
    out.sort((a, b) => b.y - a.y || b.v.fair - a.v.fair);
    const newer = out.filter(a => a.y > x.y).slice(0, 2), cheaper = out.filter(a => a.v.fair < x.v.fair * 0.85).slice(0, 2), sameYear = out.filter(a => a.y === x.y).slice(0, 2);
    const seen = new Set();
    return [...sameYear, ...newer, ...cheaper].filter(a => { const k = a.y + "-" + a.ei; if (seen.has(k)) return false; seen.add(k); return true; }).slice(0, 5);
  }

  // Piyasada görülen motor/şanzıman seçenekleri (ilan sayısı ve fiyat aralığıyla)
  function marketEngines(car, year) {
    const m = MARKET && MARKET.models[car.id];
    if (!m || !m.engines || !m.engines.length) return "";
    const rows = [...m.engines].sort((a, b) => b.n - a.n).map(x => {
      const hit = year >= x.from && year <= x.to;
      return `<tr class="${hit ? "hit" : ""}"><td>${x.name} ${x.fuel}</td><td>${x.trans}</td><td>${x.from}–${x.to}</td><td>${num(x.n)}</td><td>${tl(x.lo)} – ${tl(x.hi)}</td></tr>`;
    }).join("");
    return `<section class="mkt-eng"><h3>📊 Piyasadaki motor / şanzıman seçenekleri</h3>
      <p class="hint">İlan sayısı arttıkça satmak ve pazarlık için karşılaştırma yapmak kolaylaşır. ${year} model yılına uyanlar vurgulu. Kaynak: OtoKarar ilan endeksi (${new Date(MARKET.asOf).toLocaleDateString("tr-TR")}).</p>
      <div class="tbl-wrap"><table class="own-t"><tr><th>Motor</th><th>Şanzıman</th><th>Yıllar</th><th>İlan</th><th>2. el aralık</th></tr>${rows}</table></div></section>`;
  }

  function openDetail(x, rank) {
    const { c, g, e, v } = x;
    const pr = { car: c, gen: g, eng: e, val: v, s: { km: "" }, ei: engineInfo(c, e, x.y) };
    const o = ownership(pr), k = kmInfo(pr), ng = negotiation(pr);
    const latest = c.gens[c.gens.length - 1];
    const mm = (gg) => Math.min(...gg.engines.map(z => z.mult));
    const entry = c.notSold ? null : (c.entryPrice || (latest.newPrice ? latest.newPrice * (c.scale || 1) * mm(latest) : null));
    const newPrice = entry && g === latest ? entry * e.mult / mm(g) : entry;
    const proj = [1, 3, 5].map(nY => [nY, v.fair * Math.pow(1 - c.dep, nY)]);
    const resale5 = proj[2][1];
    const tco5 = v.fair - resale5 + 5 * (o.yearly + o.fuelCost);
    const perKm = tco5 / 75000;
    const kasko = o.rows[o.rows.length - 1][1];
    const alts = alternatives(x);
    const gens = c.gens.map(gg => `<li class="${gg === g ? "on" : ""}"><b>${gg.name}</b> ${gg.from}–${gg.to === CURRENT_YEAR ? "…" : gg.to}<small>${gg.engines.map(z => z.name).join(" · ")}</small></li>`).join("");
    const spec = [
      ["Motor", e.name], ["Yakıt", e.fuel], ["Motor hacmi", e.cc ? num(e.cc) + " cc" : "—"], ["Güç / Tork", `${e.hp} HP / ${e.nm} Nm`],
      ["Şanzıman", e.trans], ["0-100 km/s", String(e.acc).replace(".", ",") + " sn"], ["Azami hız", e.top + " km/s"],
      ["Ort. tüketim", `${String(e.cons).replace(".", ",")} ${e.fuel === "Elektrik" ? "kWh" : "L"}/100 km`],
      ["Uzunluk × genişlik × yükseklik", `${num(g.dims.length)} × ${num(g.dims.width)} × ${num(g.dims.height)} mm`],
      ["Dingil mesafesi", num(g.dims.wheelbase) + " mm"], ["Bagaj", g.dims.trunk + " L"], ["Boş ağırlık", num(g.dims.weight) + " kg"],
      ["Yakıt deposu", g.dims.tank ? g.dims.tank + " L" : "—"], ["Kasa / segment", `${c.body} / ${c.segment}`], ["Üretim yeri", c.origin],
      ["Güç/ağırlık", Math.round(e.hp / g.dims.weight * 1000) + " HP/ton"],
    ];
    const ageNote = AGES[profile.age];
    const fit = scoreBreakdown(c, g, e);
    const warns = [];
    if (/DSG|DCT|EDC|Powershift|S tronic|Dualogic|Robotize/.test(e.trans)) warns.push("Çift kavramalı/robotize şanzıman: test sürüşünde kalkış vuruntusu ve vites geçişlerini kontrol edin; servis kayıtlarında kavrama/mekatronik değişimi var mı bakın.");
    if (/Dizel/.test(e.fuel)) warns.push("Dizel: DPF, EGR ve enjektör durumunu ekspertizde sorun. Kısa mesafe ağırlıklı kullanımda DPF tıkanabilir.");
    if (/LPG/.test(e.fuel)) warns.push("LPG: Ruhsatta LPG kaydı ve tank muayene tarihini kontrol edin; supap ayarı yapılmış mı sorun.");
    if (/Elektrik/.test(e.fuel)) warns.push("Elektrikli: Batarya sağlık (SoH) raporu isteyin; batarya garantisinin devredilebilir olduğunu teyit edin.");
    if (/PureTech/.test(e.name)) warns.push("1.2 PureTech: Triger kayışı (yağ içinde) değişim geçmişini mutlaka sorun.");
    if (/Hibrit/.test(e.fuel)) warns.push("Hibrit: Hibrit batarya garantisi ve sağlık kontrolü yaptırın.");
    if (v.age >= 12) warns.push("12 yaş üstü araç: Paslanma, süspansiyon burçları ve klima sistemine ekstra dikkat; kasko primi değere göre düşük olsa da parça bulunurluğunu kontrol edin.");
    const html = `
      <button class="md-x" title="Kapat">✕</button>
      <div class="md-hero" id="mdImg"><span class="rc-rank">#${rank} öneri</span></div>
      <div class="md-body">
        <div class="md-head">
          <div><h2>${c.brand} ${c.model}</h2><p>${x.y} · ${g.name} · ${e.name}</p></div>
          <div class="md-fit"><span class="rec-fit" style="--p:${x.fit}">${x.fit}</span><small>uygunluk</small></div>
        </div>

        <div class="md-kpis">
          <div><small>Ort. ikinci el</small><b>${tl(v.fair)}</b><em>${tl(v.low)} – ${tl(v.high)}</em></div>
          <div><small>Sıfır (2026)</small><b>${tl(newPrice)}</b><em>${c.notSold ? "Türkiye'de satışta değil" : c.verified ? "liste ✓ " + (c.priceAsOf || "") : "tahmini"}</em></div>
          <div><small>Pazarlık hedefi</small><b>${tl(ng.target)}</b><em>açılış ${tl(ng.open)} · üst ${tl(ng.max)}</em></div>
          <div><small>5 yıllık toplam maliyet</small><b>${tl(tco5)}</b><em>≈ ${num(Math.round(perKm))} ₺/km</em></div>
        </div>

        <div class="md-cols">
          <section><h3>📋 Neden size uygun?</h3>
            <div class="bd">${fit.map(([l, sc]) => `<div class="bd-r"><span>${l}</span><div class="bar"><span style="width:${sc}%;background:${scoreColor(sc / 20)}"></span></div><em>${sc}</em></div>`).join("")}</div>
            <p class="hint">Profil: ${ageNote.l} yaş · ${profile.uses.map(u => USES[u].l).join(", ") || "genel"} · vites: ${GEARS[profile.gear]} · yakıt masrafı: ${FUEL_IMP[profile.fuelImp]} · yıllık yol: ${ANNUAL[profile.annualKm]}</p>
            <p class="hint">💡 ${ageNote.note}</p>
          </section>
          <section><h3>📈 Değer projeksiyonu</h3>
            <table class="own-t"><tr><td>Bugün (${x.y} model)</td><td>${tl(v.fair)}</td></tr>${proj.map(([nY, val]) => `<tr><td>${nY} yıl sonra<small>yıllık ~%${(c.dep * 100).toFixed(1)} reel kayıp</small></td><td>${tl(val)}</td></tr>`).join("")}</table>
            <p class="hint">5 yılda tahmini reel değer kaybı: <b>${tl(v.fair - resale5)}</b> (%${Math.round((1 - resale5 / v.fair) * 100)}). Enflasyon nedeniyle nominal TL fiyatı artabilir.</p>
          </section>
        </div>

        <div class="md-cols">
          <section><h3>🔧 Bakım ve işletme masrafları</h3>
            <table class="own-t">${o.rows.map(r => `<tr><td>${r[0]}<small>${r[2]}</small></td><td>${tl(r[1])}</td></tr>`).join("")}
              <tr class="tot"><td>Yıllık bakım + kasko</td><td>${tl(o.yearly)}</td></tr>
              <tr><td>Yıllık yakıt/enerji<small>15.000 km</small></td><td>${tl(o.fuelCost)}</td></tr>
              <tr class="tot"><td>Aylık ortalama işletme</td><td>${tl((o.yearly + o.fuelCost) / 12)}</td></tr></table>
          </section>
          <section><h3>🧮 5 yıllık sahip olma hesabı</h3>
            <table class="own-t">
              <tr><td>Alış (adil fiyat)</td><td>${tl(v.fair)}</td></tr>
              <tr><td>5 yıl sonra satış (tahmini)</td><td>− ${tl(resale5)}</td></tr>
              <tr><td>Bakım + kasko (5 yıl)</td><td>${tl(o.yearly * 5)}</td></tr>
              <tr><td>Yakıt/enerji (5 yıl, 75.000 km)</td><td>${tl(o.fuelCost * 5)}</td></tr>
              <tr class="tot"><td>Toplam maliyet</td><td>${tl(tco5)}</td></tr>
              <tr><td>Kilometre başı</td><td>${num(Math.round(perKm))} ₺</td></tr></table>
            <p class="hint">MTV, muayene ve otopark dahil değildir. Kasko ilk yıl ≈ ${tl(kasko)}.</p>
          </section>
        </div>

        <div class="md-cols">
          <section><h3>📍 Satılabilirlik</h3>
            <p>Satış süresi: <b>${liqText(c.liquidity)}</b> (${c.liquidity}/5)</p>
            <div class="kmbar"><span class="z1" style="width:${k.easy / (k.hard * 1.25) * 100}%"></span><span class="z2" style="width:${(k.hard - k.easy) / (k.hard * 1.25) * 100}%"></span><i style="left:${Math.min(100, k.km / (k.hard * 1.25) * 100)}%"></i></div>
            <div class="gauge-l"><span>0</span><span>${num(k.easy)} km</span><span>${num(k.hard)} km</span></div>
            <p class="hint">Bu yaşta beklenen ortalama ~${num(Math.round(k.km))} km. ${num(k.easy)} km'ye kadar hızlı satılır, ${num(k.hard)} km üzerinde alıcı kitlesi daralır. Alırken km'si bu sınıra yakınsa, satarken yaşayacağınız kırımı pazarlıkta düşün.</p>
          </section>
          <section><h3>⚠️ Alırken nelere dikkat?</h3>
            <ul class="tips">${[...c.cons, ...warns].map(t => `<li>${t}</li>`).join("")}</ul>
          </section>
        </div>

        <section class="md-eng"><h3>⚙️ Motor & şanzıman: kronik arızalar ve olası masraflar</h3>${engineBox(engineInfo(c, e, x.y), true)}${listingLinks(c, x.y)}</section>
        <section><h3>🤝 Pazarlık stratejisi</h3>
          <div class="nego-row"><div><small>Açılış teklifi</small><b>${tl(ng.open)}</b></div><div class="mid"><small>Adil hedef</small><b>${tl(ng.target)}</b></div><div><small>Üst sınır</small><b>${tl(ng.max)}</b></div></div>
          <ul class="tips">${ng.tips.map(t => `<li>${t}</li>`).join("")}</ul>
        </section>

        <div class="md-cols">
          <section><h3>✅ Artıları</h3><ul class="tips">${c.pros.map(t => `<li>${t}</li>`).join("")}</ul></section>
          <section><h3>🛠️ Teknik özellikler</h3><table class="own-t spec">${spec.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join("")}</table></section>
        </div>

        ${alts.length ? `<section><h3>🔁 Bütçenize uyan alternatif yıl/motorlar</h3>
          <div class="alts">${alts.map(a => `<button class="alt" data-y="${a.y}" data-e="${a.ei}"><b>${a.y} · ${a.e.name}</b><small>${a.e.fuel} · ${a.e.trans}</small><span>≈ ${tl(a.v.fair)}</span></button>`).join("")}</div>
          <p class="hint">Tıklayınca o seçenek karşılaştırmaya eklenir.</p></section>` : ""}

        ${marketEngines(c, x.y)}
        <section class="trims"><h3>🎛️ ${x.y} model donanım paketleri</h3><table class="own-t">${trimsFor(c, x.y).map(t => `<tr><td><b>${t.name}</b><br><small>${["Giriş", "Orta", "Üst", "En üst"][t.level]} · ${t.mult >= 1 ? "+" : ""}${Math.round((t.mult - 1) * 100)}% · ${tl(v.fair * t.mult)}</small></td><td>${t.feats || "—"}</td></tr>`).join("")}</table>
          <p class="hint">${trimsFor(c, x.y)[0]?.market ? "Paket fiyat farkları ilan verisinden (OtoKarar, aynı motor/şanzımanlı versiyonların fiyat medyanına göre) hesaplandı." : "Bu model için paket bazlı ilan verisi yok; farklar tahminidir."} Paket bilinmediğinde ortalama fiyat kullanılır.</p></section>
        <section><h3>🚗 Bu modelin kasaları</h3><ul class="gens">${gens}</ul></section>
        ${c.wikiDesc ? `<section><h3>📖 Hakkında</h3><p class="hint">${c.wikiDesc}</p></section>` : ""}

        <div class="md-foot">
          <button class="btn md-add" data-y="${x.y}" data-e="${x.ei}">+ Karşılaştırmaya ekle</button>
          <span class="hint">Tüm değerler tahminidir; satın almadan önce ekspertiz yaptırın.</span>
        </div>
      </div>`;
    const m = $("#modal"), box = $("#modalBox");
    box.innerHTML = html;
    m.classList.add("open"); document.body.style.overflow = "hidden";
    imageFor(g, c).then(src => { const el = $("#mdImg"); if (src && el) el.style.backgroundImage = `url("${src}")`; });
    const add = (y, ei) => { const item = { carId: c.id, year: y, eng: ei, ask: "", km: "", body: "", fuel: "" }; if (slots.length >= MAX) slots[MAX - 1] = item; else slots.push(item); closeDetail(); renderSlots(); renderResults(); $("#sonuc").scrollIntoView({ behavior: "smooth" }); };
    box.querySelector(".md-x").onclick = closeDetail;
    box.querySelectorAll(".md-add, .alt").forEach(b => b.onclick = () => add(+b.dataset.y, +b.dataset.e));
  }
  function closeDetail() { $("#modal").classList.remove("open"); document.body.style.overflow = ""; }
  $("#modal").onclick = (ev) => { if (ev.target.id === "modal") closeDetail(); };
  document.addEventListener("keydown", (ev) => { if (ev.key === "Escape") closeDetail(); });
  window.__fit = (r) => ({ fit: fitScore(r.car, r.gen, r.eng), age: AGES[profile.age].l, uses: profile.uses.map(u => USES[u].l).join(", ") });

  (async () => {
    renderSlots();
    const p = await loadPrices(false);
    if (p) applyPrices(p);
    await Promise.all([loadMarket(false), loadVersions(false)]);
    renderProfile();
    renderResults();
    refreshSpecs().then(renderResults);
  })();
})();
