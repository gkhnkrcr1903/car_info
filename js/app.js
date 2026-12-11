/* AraçRehber – uygulama mantığı */
(() => {
  const MAX = 3;
  const COLORS = ["var(--c1)", "var(--c2)", "var(--c3)"];
  const KM_PER_YEAR = 15000;
  const $ = (s, r = document) => r.querySelector(s);
  const tl = (n) => n == null || isNaN(n) ? "—" : new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 0 }).format(Math.round(n / 1000) * 1000) + " ₺";
  const num = (n) => new Intl.NumberFormat("tr-TR").format(n);
  const brands = [...new Set(CARS.map(c => c.brand))].sort((a, b) => a.localeCompare(b, "tr"));
  const carById = (id) => CARS.find(c => c.id === id);

  let slots = [
    { carId: "fiat-egea", year: 2021, eng: 2, ask: "", km: "" },
    { carId: "toyota-corolla", year: 2021, eng: 1, ask: "", km: "" },
  ];

  // ---------- Hesaplamalar ----------
  const yearsOf = (car) => {
    const ys = [];
    car.gens.forEach(g => { for (let y = g.from; y <= g.to; y++) ys.push(y); });
    return [...new Set(ys)].sort((a, b) => b - a);
  };
  const genOf = (car, year) => car.gens.find(g => year >= g.from && year <= g.to);

  function valuation(car, gen, eng, year, km) {
    const age = CURRENT_YEAR - year;
    let v = gen.base * eng.mult * Math.pow(1 - car.dep, age);
    if (age >= 1) v *= 0.94;                       // ilk yıl "plaka" kaybı
    const expectedKm = Math.max(age, 0.5) * KM_PER_YEAR;
    let kmFactor = 1;
    if (km !== "" && !isNaN(km)) {
      kmFactor = 1 - ((+km - expectedKm) / 10000) * 0.012;
      kmFactor = Math.min(1.08, Math.max(0.78, kmFactor));
    }
    const fair = v * kmFactor;
    const spread = 0.04 + (5 - car.liquidity) * 0.015;  // az likit araçta aralık geniş
    return { fair, low: fair * (1 - spread), high: fair * (1 + spread), expectedKm, kmFactor, age };
  }

  function verdict(car, val, ask) {
    if (!ask) return null;
    const r = ask / val.fair;
    const pct = Math.round((r - 1) * 100);
    const liq = car.liquidity >= 5 ? "Araç çok likit; doğru fiyattan alırsanız satarken zorlanmazsınız."
      : car.liquidity === 4 ? "Satılabilirliği iyi; makul fiyatla birkaç haftada el değiştirir."
      : "Satışı zaman alabilir; alırken bunu pazarlıkta koz olarak kullanın.";
    if (r < 0.85) return { cls: "warn", r, title: `Piyasanın %${-pct} altında — dikkat!`, text: `Fiyat şüpheli derecede düşük. Ağır hasar/tramer kaydı, değişen parça, km düşürme veya rehin/haciz kontrolü yapmadan kapora vermeyin. ${liq}` };
    if (r < 0.95) return { cls: "good", r, title: `Fırsat: piyasanın ~%${-pct} altında`, text: `Ekspertiz temiz çıkarsa alınır. ${liq}` };
    if (r <= 1.04) return { cls: "ok", r, title: "Makul fiyat — alınabilir", text: `Fiyat piyasa ortalamasında. Ufak pazarlıkla ${tl(val.fair * 0.97)} civarı hedefleyin. ${liq}` };
    if (r <= 1.12) return { cls: "warn", r, title: `Biraz pahalı (+%${pct})`, text: `Pazarlık payı var; ${tl(val.fair)} civarı teklif edin. Ekstra donanım/düşük km yoksa bu fiyat fazla.` };
    return { cls: "bad", r, title: `Pahalı (+%${pct}) — bu fiyata alınmaz`, text: `Bu araç ortalama ${tl(val.low)} – ${tl(val.high)} aralığında etmeli. Aynı paraya daha yeni model yıl veya üst segment bakılabilir.` };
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
      const car = carById(s.carId);
      const years = car ? yearsOf(car) : [];
      if (car && !years.includes(+s.year)) s.year = years[0];
      const gen = car && genOf(car, +s.year);
      if (gen && !gen.engines[s.eng]) s.eng = 0;
      const brand = car ? car.brand : "";
      const el = document.createElement("div");
      el.className = "slot";
      el.style.setProperty("--c", COLORS[i]);
      el.innerHTML = `
        <h3>Araç ${i + 1} ${slots.length > 1 ? `<button class="rm" title="Kaldır">✕</button>` : ""}</h3>
        <div class="row2">
          <div class="field"><label>Marka</label>
            <select data-k="brand"><option value="">Seçin</option>${brands.map(b => `<option ${b === brand ? "selected" : ""}>${b}</option>`).join("")}</select></div>
          <div class="field"><label>Model</label>
            <select data-k="carId"><option value="">Seçin</option>${CARS.filter(c => c.brand === brand).map(c => `<option value="${c.id}" ${c.id === s.carId ? "selected" : ""}>${c.model}</option>`).join("")}</select></div>
        </div>
        <div class="row2">
          <div class="field"><label>Model yılı</label>
            <select data-k="year">${years.map(y => `<option ${y == s.year ? "selected" : ""}>${y}</option>`).join("")}</select></div>
          <div class="field"><label>Kilometre</label>
            <input data-k="km" type="number" min="0" step="1000" placeholder="ör. 60000" value="${s.km}"></div>
        </div>
        <div class="field"><label>Motor / Şanzıman</label>
          <select data-k="eng">${gen ? gen.engines.map((e, j) => `<option value="${j}" ${j == s.eng ? "selected" : ""}>${e.name}</option>`).join("") : ""}</select></div>
        <div class="field"><label>İlan / teklif fiyatı (₺)</label>
          <input data-k="ask" type="number" min="0" step="10000" placeholder="ör. 950000" value="${s.ask}">
          <div class="hint">Girerseniz "bu fiyata alınır mı?" analizi yapılır.</div></div>`;
      el.querySelectorAll("[data-k]").forEach(inp => {
        const ev = inp.tagName === "INPUT" ? "input" : "change";
        inp.addEventListener(ev, () => {
          const k = inp.dataset.k;
          if (k === "brand") { const first = CARS.find(c => c.brand === inp.value); s.carId = first ? first.id : ""; s.eng = 0; renderSlots(); }
          else if (k === "carId") { s.carId = inp.value; s.eng = 0; renderSlots(); }
          else if (k === "year") { s.year = +inp.value; renderSlots(); }
          else { s[k] = inp.value; }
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
    slots.push({ carId: next.id, year: 2021, eng: 0, ask: "", km: "" });
    renderSlots(); renderResults();
  };

  // ---------- Sonuç kartları ----------
  function resolved() {
    return slots.map((s, i) => {
      const car = carById(s.carId); if (!car) return null;
      const gen = genOf(car, +s.year); if (!gen) return null;
      const eng = gen.engines[s.eng] || gen.engines[0];
      const val = valuation(car, gen, eng, +s.year, s.km === "" ? "" : +s.km);
      const ask = s.ask ? +s.ask : null;
      const newPrice = gen.newPrice ? gen.newPrice * eng.mult : null;
      const latest = car.gens[car.gens.length - 1];
      const newRef = latest.newPrice ? latest.newPrice : null;
      return { i, s, car, gen, eng, val, ask, newPrice, newRef, v: verdict(car, val, ask), color: COLORS[i] };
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
          <div class="prices">
            <div class="price"><div class="lbl">Ort. ikinci el</div><div class="val">${tl(val.fair)}</div><div class="rng">${tl(val.low)} – ${tl(val.high)}</div></div>
            <div class="price"><div class="lbl">${r.newPrice ? "Sıfır (2026 liste)" : "Sıfır muadili (2026)"}</div><div class="val">${tl(r.newPrice || r.newRef)}</div>
              <div class="rng">${r.newPrice ? "bu motor için tahmini" : r.newRef ? "güncel nesil başlangıç" : "üretimden kalktı"}</div></div>
          </div>
          ${v ? `<div class="verdict ${v.cls}"><b>${v.title}</b><p>${v.text}</p>
            <div class="gauge"><i style="left:${gaugePos}%"></i></div><div class="gauge-l"><span>Ucuz</span><span>Piyasa</span><span>Pahalı</span></div></div>`
          : `<div class="verdict ok"><b>Bu araç ne kadar etmeli?</b><p>${r.s.year} model, ${r.s.km ? num(+r.s.km) + " km" : "ortalama ~" + num(val.expectedKm) + " km"} için adil fiyat ≈ <b style="display:inline">${tl(val.fair)}</b>. İlan fiyatını girerek "alınır mı?" analizini görün.</p></div>`}
          <div class="meters">
            ${[["Satılabilirlik", car.liquidity], ["Güvenilirlik", car.reliab], ["Parça/servis ucuzluğu", car.parts]].map(([l, s]) =>
              `<div class="meter"><span>${l}</span><div class="bar"><span style="width:${s * 20}%;background:${scoreColor(s)}"></span></div><em>${s}/5</em></div>`).join("")}
            <div class="hint">İkinci elde satış süresi: <b>${liqText(car.liquidity)}</b> · Yıllık değer kaybı ~%${(car.dep * 100).toFixed(1)}</div>
          </div>
          ${depreciationBars(r)}
          <div class="proscons">
            <div class="pros"><h4>Artıları</h4><ul>${car.pros.map(p => `<li>${p}</li>`).join("")}</ul></div>
            <div class="cons"><h4>Eksileri / dikkat</h4><ul>${car.cons.map(p => `<li>${p}</li>`).join("")}</ul></div>
          </div>
        </div>`;
      cards.appendChild(el);
      loadImage(el.querySelector(".card-img"), gen, car);
    });
    renderTable(rs);
    renderSummary(rs);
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

  async function loadImage(box, gen, car) {
    const title = gen.wiki;
    let src = gen.img ? await fetchCommons(gen.img) : null;
    if (!src) src = await fetchImage(title);
    if (!src) src = await fetchImage(`${car.brand}_${car.model.split(" ")[0]}`.replace(/ /g, "_"));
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
    if (rs.length > 1) {
      items.push(`Genel tercih: ${name(scored[0].r)} — satılabilirlik, güvenilirlik, masraf ve fiyat dengesinde öne çıkıyor.`);
      items.push(`En kolay satılan: ${name(pick((a, b) => b.car.liquidity - a.car.liquidity || a.car.dep - b.car.dep))} — değerini koruma açısından en güvenli seçim.`);
      items.push(`En ekonomik kullanım: ${name(pick((a, b) => (a.eng.cons / (a.eng.fuel === "Elektrik" ? 3 : 1)) - (b.eng.cons / (b.eng.fuel === "Elektrik" ? 3 : 1)) || b.car.parts - a.car.parts))} — düşük tüketim ve servis maliyeti.`);
      items.push(`En performanslı: ${name(pick((a, b) => a.eng.acc - b.eng.acc))} (${String(pick((a, b) => a.eng.acc - b.eng.acc).eng.acc).replace(".", ",")} sn 0-100).`);
    }
    rs.forEach(r => {
      if (r.v) items.push(`${name(r)}: ${r.v.title}. Adil aralık ${tl(r.val.low)} – ${tl(r.val.high)}.`);
      else items.push(`${name(r)} için ödenmesi gereken makul fiyat ≈ ${tl(r.val.fair)} (${tl(r.val.low)} – ${tl(r.val.high)}).`);
    });
    box.innerHTML = `<h3>🧭 Öneri</h3><ol>${items.map(x => `<li>${x}</li>`).join("")}</ol>`;
  }

  renderSlots();
  renderResults();
})();
