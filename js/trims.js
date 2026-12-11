/*
 * Donanım paketleri (Türkiye pazarı). Seviye: 0 = giriş, 1 = orta, 2 = üst, 3 = en üst / sportif.
 * Fiyat etkisi seviyeye göre: giriş -%5, orta 0, üst +%5, en üst +%10 (ilan medyanı ağırlıkla orta/üst paketlerden oluşur).
 * Kayıt: { re: "Marka Model" regex, from, to, list: [[ad, seviye, öne çıkan donanımlar]] } — ilk eşleşen (yıl uyan) kullanılır.
 */
const TRIM_KB = [
  // ---------- Fiat ----------
  { re: /Fiat Egea/, from: 2015, to: 2020, list: [["Easy", 0, "Klima, Bluetooth radyo, hız sabitleyici"], ["Urban", 1, "Dokunmatik ekran, alüminyum jant, sis farı, arka park sensörü"], ["Lounge", 2, "Otomatik klima, geri görüş kamerası, navigasyon, deri direksiyon"]] },
  { re: /Fiat Egea/, from: 2021, to: 2026, list: [["Easy", 0, "Manuel klima, 7\" ekran, LED gündüz farı"], ["Urban", 1, "10\" ekran, Apple CarPlay/Android Auto, alüminyum jant"], ["Lounge", 2, "Dijital gösterge, otomatik klima, geri görüş kamerası, LED far"], ["Limited / Cross", 3, "Özel tasarım, kablosuz şarj, anahtarsız giriş"]] },
  { re: /Fiat (Linea|Albea|Grande Punto)/, from: 2006, to: 2016, list: [["Active", 0, "Klima, elektrikli ön camlar"], ["Dynamic", 1, "Alüminyum jant, sis farı, Blue&Me"], ["Emotion", 2, "Otomatik klima, deri direksiyon, hız sabitleyici"]] },
  { re: /Fiat (Doblo|Fiorino)/, from: 2006, to: 2026, list: [["Easy / Combi", 0, "Klima, sürgülü kapı"], ["Safeline / Premio", 1, "Çift sürgülü kapı, Bluetooth, sis farı"], ["Premio Plus / Lounge", 2, "Otomatik klima, dokunmatik ekran, park sensörü"]] },
  // ---------- Renault / Dacia ----------
  { re: /Renault (Clio|Captur)/, from: 2019, to: 2026, list: [["Joy", 0, "Manuel klima, Bluetooth radyo, LED gündüz farı"], ["Touch", 1, "7\" Easy Link ekran, alüminyum jant, arka park sensörü"], ["Icon / Techno", 2, "Otomatik klima, geri görüş kamerası, 9.3\" ekran, kablosuz şarj"], ["Esprit Alpine / R.S. Line", 3, "Sportif tasarım, dijital gösterge, Multi-Sense"]] },
  { re: /Renault (Megane|Taliant|Symbol|Austral|Kadjar|Fluence|Kangoo|Laguna|Clio)/, from: 2006, to: 2026, list: [["Joy", 0, "Klima, Bluetooth radyo, hız sabitleyici"], ["Touch", 1, "Dokunmatik ekran, alüminyum jant, park sensörü"], ["Icon", 2, "Otomatik klima, geri görüş kamerası, LED far, anahtarsız giriş"], ["Techno / GT Line", 3, "Sportif tasarım, büyük ekran, dijital gösterge"]] },
  { re: /Dacia/, from: 2006, to: 2026, list: [["Essential / Ambiance", 0, "Klima, radyo"], ["Comfort / Laureate", 1, "Medya ekranı, hız sabitleyici, park sensörü"], ["Prestige / Journey", 2, "Otomatik klima, navigasyon, geri görüş kamerası"], ["Extreme / Stepway", 3, "Arazi görünüm paketi, çok açılı kamera"]] },
  // ---------- Toyota ----------
  { re: /Toyota Corolla/, from: 2019, to: 2026, list: [["Vision", 0, "Manuel klima, 8\" ekran, Toyota Safety Sense"], ["Dream", 1, "Otomatik klima, geri görüş kamerası, alüminyum jant"], ["Flame / Flame X-Pack", 2, "LED far, kablosuz şarj, dijital gösterge"], ["Passion X-Pack", 3, "Deri döşeme, ısıtmalı koltuk, JBL ses sistemi"]] },
  { re: /Toyota/, from: 2006, to: 2026, list: [["Life / Terra", 0, "Klima, radyo"], ["Fun / Comfort", 1, "Dokunmatik ekran, alüminyum jant, geri görüş kamerası"], ["Elegant / Premium", 2, "Otomatik klima, deri koltuk, LED far"], ["Advance / Passion", 3, "Tam donanım, JBL, akıllı anahtar"]] },
  // ---------- Honda ----------
  { re: /Honda/, from: 2006, to: 2026, list: [["Elegance", 0, "Otomatik klima, hız sabitleyici"], ["Executive", 1, "Deri koltuk, sunroof, geri görüş kamerası"], ["Executive+ / Sport", 2, "Honda Sensing, LED far, navigasyon"], ["Advance / Type-R paket", 3, "Tam donanım, premium ses"]] },
  // ---------- Volkswagen / Škoda / Seat / Cupra / Audi ----------
  { re: /Volkswagen/, from: 2006, to: 2020, list: [["Trendline", 0, "Manuel klima, radyo, hız sabitleyici"], ["Comfortline", 1, "Otomatik klima, alüminyum jant, park sensörü, ekran"], ["Highline", 2, "LED/Xenon far, Alcantara koltuk, navigasyon, adaptif hız"], ["R-Line / GTI paket", 3, "Sportif tamponlar, büyük jant, spor koltuk"]] },
  { re: /Volkswagen/, from: 2021, to: 2026, list: [["Impression / Life", 0, "Dijital gösterge, LED far, şerit asistanı"], ["Life Plus", 1, "Otomatik klima, ekran, park sensörü"], ["Style", 2, "Matrix LED, 3 bölgeli klima, ambiyans aydınlatma"], ["R-Line", 3, "Sportif tasarım, spor koltuk, 18\" jant"]] },
  { re: /Škoda/, from: 2006, to: 2026, list: [["Active", 0, "Klima, radyo"], ["Ambition / Elite", 1, "Otomatik klima, ekran, alüminyum jant"], ["Style / Prestige", 2, "LED far, deri direksiyon, Virtual Cockpit, anahtarsız giriş"], ["Sportline / L&K / RS", 3, "Sportif tasarım veya lüks paket"]] },
  { re: /Seat|Cupra/, from: 2006, to: 2026, list: [["Reference", 0, "Klima, radyo"], ["Style", 1, "Ekran, alüminyum jant, otomatik klima"], ["Xcellence", 2, "Konfor paketi, LED far, dijital gösterge"], ["FR / VZ", 3, "Sportif süspansiyon ve tasarım"]] },
  { re: /Audi/, from: 2006, to: 2026, list: [["Standart / Dynamic", 0, "Temel premium donanım"], ["Design / Advanced", 1, "Konfor ve tasarım paketi"], ["S line / Sport", 2, "Sportif tampon, spor koltuk, büyük jant"], ["Black Edition / Quattro paket", 3, "En üst donanım"]] },
  // ---------- Hyundai / Kia ----------
  { re: /Hyundai/, from: 2006, to: 2026, list: [["Jump / Style", 0, "Klima, Bluetooth, LED gündüz farı"], ["Elite", 1, "Dokunmatik ekran, geri görüş kamerası, alüminyum jant"], ["Elite Plus / Prime", 2, "Otomatik klima, dijital gösterge, ısıtmalı koltuk"], ["N Line / Elite Smart", 3, "Sportif tasarım veya cam tavan, tam güvenlik paketi"]] },
  { re: /Kia/, from: 2006, to: 2026, list: [["Cool / Concept", 0, "Klima, radyo"], ["Elegance", 1, "Ekran, geri görüş kamerası, alüminyum jant"], ["Prestige", 2, "Otomatik klima, deri koltuk, LED far"], ["GT-Line", 3, "Sportif tasarım, tam donanım"]] },
  // ---------- Ford ----------
  { re: /Ford/, from: 2006, to: 2026, list: [["Trend", 0, "Klima, radyo, hız sabitleyici"], ["Style / Trend X", 1, "SYNC ekran, alüminyum jant, park sensörü"], ["Titanium", 2, "Otomatik klima, anahtarsız giriş, LED far"], ["ST-Line / Vignale / Wildtrak", 3, "Sportif veya lüks üst paket"]] },
  // ---------- Peugeot / Citroën / Opel ----------
  { re: /Peugeot/, from: 2006, to: 2026, list: [["Active / Access", 0, "Klima, radyo"], ["Allure / Active Prime", 1, "Dokunmatik ekran, alüminyum jant, park sensörü"], ["GT Line / Allure Selection", 2, "LED far, dijital i-Cockpit, otomatik klima"], ["GT / GT Selection", 3, "Sportif tasarım, panoramik tavan, tam donanım"]] },
  { re: /Citroën/, from: 2006, to: 2026, list: [["Live / Feel", 0, "Klima, Bluetooth"], ["Feel Bold / Exclusive", 1, "Dokunmatik ekran, alüminyum jant"], ["Shine", 2, "Otomatik klima, geri görüş kamerası, LED far"], ["Shine Bold / C-Series", 3, "En üst donanım"]] },
  { re: /Opel/, from: 2006, to: 2026, list: [["Essentia / Edition", 0, "Klima, radyo"], ["Enjoy / Elegance", 1, "Ekran, alüminyum jant, park sensörü"], ["Cosmo / Ultimate", 2, "Otomatik klima, LED far, deri koltuk"], ["GS Line / OPC Line", 3, "Sportif tasarım"]] },
  // ---------- Premium Alman ----------
  { re: /BMW/, from: 2006, to: 2026, list: [["Standart / First Edition", 0, "Temel donanım"], ["Sport Line / Luxury Line", 1, "Sportif veya ahşap/deri iç tasarım"], ["M Sport", 2, "M tampon ve direksiyon, spor koltuk, M süspansiyon"], ["M Sport Pro / Edition", 3, "En üst paket, Harman Kardon, lazer/LED far"]] },
  { re: /Mercedes/, from: 2006, to: 2026, list: [["Style / Standart", 0, "Temel donanım"], ["Avantgarde / Progressive", 1, "Konfor tasarımı, ahşap kaplama, LED far"], ["AMG Line", 2, "AMG tampon, spor koltuk, büyük jant"], ["AMG Line Plus / Exclusive", 3, "Panoramik tavan, Burmester, tam donanım"]] },
  { re: /Volvo/, from: 2006, to: 2026, list: [["Kinetic / Core", 0, "Temel donanım"], ["Momentum / Plus", 1, "Konfor paketi"], ["Inscription / Ultimate", 2, "Lüks iç mekan, Harman Kardon"], ["R-Design", 3, "Sportif tasarım"]] },
  // ---------- Diğer ----------
  { re: /Nissan/, from: 2006, to: 2026, list: [["Visia", 0, "Klima, radyo"], ["Acenta", 1, "Ekran, alüminyum jant"], ["Tekna / N-Connecta", 2, "360° kamera, otomatik klima, navigasyon"], ["Tekna+ / Platinum", 3, "Deri döşeme, Bose ses sistemi"]] },
  { re: /Togg/, from: 2023, to: 2026, list: [["V1", 1, "Standart donanım, 29\" ekran"], ["V2", 2, "Cam tavan, ısıtmalı koltuk, gelişmiş sürüş destek"]] },
  { re: /Tesla/, from: 2020, to: 2026, list: [["Standard / RWD", 1, "Standart donanım"], ["Long Range", 2, "Uzun menzil batarya, AWD"], ["Performance", 3, "Yüksek performans paketi"]] },
  { re: /Chery|MG|BYD/, from: 2020, to: 2026, list: [["Comfort / Boost", 0, "Standart donanım"], ["Luxury / Design", 1, "Büyük ekran, 360° kamera"], ["Premium / Flagship", 2, "Tam donanım, cam tavan, deri koltuk"]] },
  { re: /Mini/, from: 2006, to: 2026, list: [["One / Classic", 0, "Temel donanım"], ["Cooper / Signature", 1, "LED far, konfor paketi"], ["JCW Trim / Iconic", 3, "Sportif veya en üst paket"]] },
  { re: /.*/, from: 2006, to: 2026, list: [["Giriş paketi", 0, "Temel donanım"], ["Orta paket", 1, "Ekran, alüminyum jant, park sensörü"], ["Üst paket", 2, "Otomatik klima, geri görüş kamerası, LED far"]] },
];
const TRIM_MULT = [0.95, 1, 1.05, 1.1];
function kbTrims(car, year) {
  const key = `${car.brand} ${car.model}`;
  return TRIM_KB.find(t => t.re.test(key) && year >= t.from && year <= t.to) || TRIM_KB[TRIM_KB.length - 1];
}
// ---------- Versiyon (motor + paket) ilan fiyatları: data/versions.json ----------
const vMed = (a) => { if (!a.length) return null; const b = [...a].sort((x, y) => x - y), h = b.length >> 1; return b.length % 2 ? b[h] : (b[h - 1] + b[h]) / 2; };
const vFuel = (f) => /Elektrik/i.test(f) ? "ev" : /Plug/i.test(f) ? "phev" : /Hibrit/i.test(f) ? "hyb" : /LPG/i.test(f) ? "lpg" : /Dizel/i.test(f) ? "d" : "b";
const vAuto = (t) => !/Manuel/i.test(t);
function verRows(car, year) {
  const V = window.VERSIONS_DATA; const m = V && V.models[car.id];
  return (m && m[year]) || [];
}
// Uygulamadaki motora uyan versiyon satırları (hacim / motor kodu + yakıt + otomatik/manuel)
function verMatch(car, eng, year) {
  const rows = verRows(car, year); if (!rows.length) return [];
  const dm = (eng.name.match(/(\d)\.(\d)/) || [])[0];
  const code = (eng.name.match(/\b(\d{3}[a-z]{1,2}|[A-Z]{1,3} ?\d{3}[a-z]?)\b/) || [])[0];
  const ef = vFuel(eng.fuel), ea = vAuto(eng.trans);
  const dOk = (r) => dm ? r[0].startsWith(dm.replace(".", "-")) : code ? r[0].replace(/-/g, "").includes(code.toLowerCase().replace(/\s/g, "")) : true;
  const fOk = (r, strict) => { const rf = vFuel(r[4]); return rf === ef || (!strict && ((rf === "lpg" && ef === "b") || (rf === "b" && ef === "lpg"))); };
  const hpOk = (r) => !r[2] || !eng.hp || Math.abs(r[2] - eng.hp) <= Math.max(8, eng.hp * 0.08);
  const tries = [r => dOk(r) && fOk(r, true) && vAuto(r[3]) === ea && hpOk(r), r => dOk(r) && fOk(r, true) && vAuto(r[3]) === ea, r => dOk(r) && fOk(r, false) && vAuto(r[3]) === ea, r => dOk(r) && fOk(r, false)];
  for (const t of tries) { const x = rows.filter(t); if (x.length) return x; }
  return [];
}
// Bir yılın paketleri ve fiyat farkı: her versiyon fiyatı / aynı motor+şanzıman+yakıt grubunun medyanı
function yearTrims(car, year) {
  const rows = verRows(car, year); if (!rows.length) return [];
  const g = {}; rows.forEach(r => (g[r[0] + r[3] + r[4]] = g[r[0] + r[3] + r[4]] || []).push(r[6]));
  const t = {};
  rows.forEach(r => { const gm = vMed(g[r[0] + r[3] + r[4]]); (t[r[1]] = t[r[1]] || []).push(r[6] / gm); });
  return Object.entries(t).map(([name, rs]) => ({ name, r: vMed(rs), n: rs.length }));
}

// Piyasa verisi (ilan fiyatları) varsa paket listesi ve fiyat farkları oradan, donanım açıklamaları bilgi tabanından gelir.
function trimsFor(car, year) {
  const kb = kbTrims(car, year);
  const feat = (n) => { const l = n.toLowerCase(); const h = kb.list.filter(([nm]) => nm.toLowerCase().split(/\s*\/\s*/).some(x => l === x.toLowerCase() || l.startsWith(x.toLowerCase() + " "))); return h.length ? h[0][2] : ""; };
  const yt = yearTrims(car, year);
  if (yt.length >= 2) {
    return yt.sort((a, b) => b.n - a.n).slice(0, 20).sort((a, b) => a.r - b.r).map(v => {
      const mult = Math.min(1.25, Math.max(0.8, v.r));
      const level = mult < 0.975 ? 0 : mult <= 1.025 ? 1 : mult <= 1.07 ? 2 : 3;
      return { name: v.name, level, mult, feats: feat(v.name), market: true, exactYear: true, n: v.n };
    });
  }
  const mt = window.MARKET_DATA && window.MARKET_DATA.models[car.id] && window.MARKET_DATA.models[car.id].trims;
  if (mt) {
    const list = Object.entries(mt).filter(([, v]) => v.n >= 2 && year >= v.from - 1 && year <= v.to + 1).sort((a, b) => b[1].n - a[1].n).slice(0, 10).sort((a, b) => a[1].r - b[1].r);
    if (list.length >= 2) {
      return list.map(([name, v], i) => {
        const mult = Math.min(1.2, Math.max(0.85, v.r));
        const level = mult < 0.975 ? 0 : mult <= 1.025 ? 1 : mult <= 1.07 ? 2 : 3;
        return { name, level, mult, feats: feat(name), market: true, n: v.n };
      });
    }
  }
  return kb.list.map(([name, level, feats]) => ({ name, level, feats, mult: TRIM_MULT[level], market: false }));
}
