/*
 * Araç veri seti
 * ------------------------------------------------------------
 * Fiyatlar TAHMİNİDİR (Aralık 2026, TL). Güncel liste fiyatlarına göre
 * `base` (o kasanın 2026 sıfır karşılığı) ve `newPrice` alanlarını güncelleyin.
 *
 * base      : Kasa yeni olsaydı bugünkü (2026) TL karşılığı – ikinci el hesabının tabanı
 * newPrice  : Halen satılıyorsa 2026 sıfır liste başlangıç fiyatı
 * dep       : Yıllık ortalama değer kaybı oranı (TR pazarı, enflasyon düzeltilmiş)
 * liquidity : 1-5  ikinci elde satılabilirlik (5 = çok kolay)
 * reliab    : 1-5  kronik sorun / güvenilirlik
 * parts     : 1-5  parça & servis maliyeti (5 = çok ucuz)
 * wiki      : Görsel için Wikipedia makale başlığı (kasa bazlı)
 * img       : (ops.) Wikimedia Commons arama sorgusu – kasaya özel görsel, önceliklidir
 */

// e(ad, yakıt, hp, nm, cc, şanzıman, 0-100, vmax, l/100km|kWh, fiyat çarpanı)
const e = (name, fuel, hp, nm, cc, trans, acc, top, cons, mult = 1) =>
  ({ name, fuel, hp, nm, cc, trans, acc, top, cons, mult });

// d(uzunluk, genişlik, yükseklik, dingil, bagaj, ağırlık, depo)
const d = (length, width, height, wheelbase, trunk, weight, tank) =>
  ({ length, width, height, wheelbase, trunk, weight, tank });

const CARS = [
  {
    id: "fiat-egea", brand: "Fiat", model: "Egea Sedan", body: "Sedan", segment: "C",
    origin: "Türkiye (Bursa)", liquidity: 5, reliab: 4, parts: 5, dep: 0.055,
    pros: ["Çok kolay satılır, filoların gözdesi", "Parça ve servis her yerde, ucuz", "Geniş bagaj (520 L)"],
    cons: ["İç mekan malzeme kalitesi zayıf", "Ses yalıtımı yetersiz", "Filo/taksi geçmişli çok araç var – ekspertiz şart"],
    gens: [
      { name: "Egea (356)", from: 2015, to: 2026, wiki: "Fiat_Tipo_(2015)", base: 1250000, newPrice: 1250000,
        dims: d(4532, 1792, 1497, 2638, 520, 1225, 50),
        engines: [
          e("1.4 Fire 95 HP", "Benzin", 95, 127, 1368, "5 İleri Manuel", 12.1, 185, 6.6, 0.9),
          e("1.4 T-Jet LPG 120 HP", "Benzin/LPG", 120, 215, 1368, "6 İleri Manuel", 10.0, 200, 6.9, 0.95),
          e("1.3 Multijet 95 HP", "Dizel", 95, 200, 1248, "5 İleri Manuel", 11.5, 182, 4.0, 1.0),
          e("1.6 Multijet 120 HP DCT", "Dizel", 120, 320, 1598, "6 İleri DCT", 9.8, 200, 4.3, 1.12),
          e("1.0 Firefly 100 HP", "Benzin", 100, 190, 999, "6 İleri Manuel", 11.5, 188, 5.5, 0.97),
          e("1.5 Hybrid 130 HP DCT", "Hibrit", 130, 240, 1469, "7 İleri DCT", 9.5, 205, 5.2, 1.15),
        ] },
    ],
  },
  {
    id: "renault-clio", brand: "Renault", model: "Clio", body: "Hatchback", segment: "B",
    origin: "Türkiye (Bursa)", liquidity: 5, reliab: 4, parts: 5, dep: 0.06,
    pros: ["Yerli üretim, parça bol ve ucuz", "Düşük yakıt tüketimi", "İkinci elde çok aranır"],
    cons: ["Arka koltuk dar", "EDC şanzımanda bakım hassasiyeti", "Eski kasalarda iç plastikler sert"],
    gens: [
      { name: "Clio 4", from: 2012, to: 2019, img: "Renault Clio IV front", wiki: "Renault_Clio_IV", base: 1000000,
        dims: d(4062, 1732, 1448, 2589, 300, 1071, 45),
        engines: [
          e("1.2 16V 75 HP", "Benzin", 75, 107, 1149, "5 İleri Manuel", 14.5, 167, 5.6, 0.88),
          e("0.9 TCe 90 HP", "Benzin", 90, 135, 898, "5 İleri Manuel", 12.2, 182, 4.7, 0.95),
          e("1.5 dCi 90 HP", "Dizel", 90, 220, 1461, "5 İleri Manuel", 11.7, 178, 3.4, 1.05),
          e("1.5 dCi 90 HP EDC", "Dizel", 90, 220, 1461, "6 İleri EDC", 12.9, 175, 3.6, 1.12),
        ] },
      { name: "Clio 5", from: 2020, to: 2026, wiki: "Renault_Clio_V", base: 1300000, newPrice: 1300000,
        dims: d(4050, 1798, 1440, 2583, 391, 1150, 42),
        engines: [
          e("1.0 SCe 65 HP", "Benzin", 65, 95, 999, "5 İleri Manuel", 17.1, 160, 5.2, 0.85),
          e("1.0 TCe 90 HP", "Benzin", 90, 160, 999, "6 İleri Manuel", 12.2, 178, 5.2, 0.97),
          e("1.0 TCe 90 HP X-Tronic", "Benzin", 90, 142, 999, "CVT", 13.5, 170, 5.6, 1.05),
          e("1.5 Blue dCi 100 HP", "Dizel", 100, 260, 1461, "6 İleri Manuel", 11.3, 187, 4.0, 1.07),
          e("1.6 E-Tech Hybrid 145 HP", "Hibrit", 145, 205, 1598, "Multi-mode Otomatik", 9.3, 174, 4.3, 1.25),
        ] },
    ],
  },
  {
    id: "renault-megane", brand: "Renault", model: "Megane Sedan", body: "Sedan", segment: "C",
    origin: "Türkiye (Bursa)", liquidity: 5, reliab: 4, parts: 4, dep: 0.06,
    pros: ["Konforlu sürüş", "Yerli üretim, kolay satılır", "Dizel EDC versiyonu çok ekonomik"],
    cons: ["Multimedya ekranı yavaş", "Arka diz mesafesi orta", "EDC kavrama değişimi maliyetli"],
    gens: [
      { name: "Megane 3 Sedan (Fluence)", from: 2012, to: 2015, wiki: "Renault_Fluence", base: 1150000,
        dims: d(4620, 1809, 1479, 2702, 530, 1260, 60),
        engines: [
          e("1.6 16V 110 HP", "Benzin", 110, 151, 1598, "5 İleri Manuel", 11.9, 185, 7.3, 0.92),
          e("1.5 dCi 90 HP", "Dizel", 90, 200, 1461, "5 İleri Manuel", 13.2, 175, 4.4, 1.0),
          e("1.5 dCi 110 HP EDC", "Dizel", 110, 240, 1461, "6 İleri EDC", 11.6, 190, 4.4, 1.1),
        ] },
      { name: "Megane 4 Sedan", from: 2016, to: 2024, wiki: "Renault_Mégane_IV", base: 1450000,
        dims: d(4632, 1814, 1443, 2711, 503, 1280, 47),
        engines: [
          e("1.6 SCe 115 HP", "Benzin", 115, 156, 1598, "5 İleri Manuel", 11.4, 188, 6.3, 0.9),
          e("1.3 TCe 140 HP EDC", "Benzin", 140, 240, 1333, "7 İleri EDC", 9.4, 205, 5.6, 1.08),
          e("1.5 Blue dCi 115 HP EDC", "Dizel", 115, 260, 1461, "7 İleri EDC", 11.2, 192, 4.2, 1.12),
          e("1.6 SCe 115 HP X-Tronic", "Benzin", 115, 156, 1598, "CVT", 12.0, 185, 6.6, 0.98),
        ] },
    ],
  },
  {
    id: "toyota-corolla", brand: "Toyota", model: "Corolla Sedan", body: "Sedan", segment: "C",
    origin: "Türkiye (Sakarya)", liquidity: 5, reliab: 5, parts: 4, dep: 0.045,
    pros: ["Efsanevi güvenilirlik", "Hibrit versiyon şehir içinde çok az yakar", "Değerini en iyi koruyanlardan"],
    cons: ["Sürüş keyfi sınırlı", "CVT/e-CVT sesli hızlanma", "Bagaj (hibrit) biraz küçük"],
    gens: [
      { name: "Corolla E170", from: 2013, to: 2018, wiki: "Toyota_Corolla_(E170)", base: 1500000,
        dims: d(4620, 1775, 1465, 2700, 452, 1265, 50),
        engines: [
          e("1.33 VVT-i 99 HP", "Benzin", 99, 128, 1329, "6 İleri Manuel", 13.1, 175, 5.9, 0.88),
          e("1.6 Valvematic 132 HP Multidrive S", "Benzin", 132, 160, 1598, "CVT", 11.1, 195, 6.3, 1.0),
          e("1.4 D-4D 90 HP", "Dizel", 90, 205, 1364, "6 İleri Manuel", 12.5, 180, 4.1, 1.0),
        ] },
      { name: "Corolla E210", from: 2019, to: 2026, wiki: "Toyota_Corolla_(E210)", base: 1750000, newPrice: 1750000,
        dims: d(4630, 1780, 1435, 2700, 471, 1300, 50),
        engines: [
          e("1.5 Vision 125 HP", "Benzin", 125, 153, 1490, "6 İleri Manuel", 11.0, 195, 6.0, 0.9),
          e("1.5 Vision 125 HP Multidrive S", "Benzin", 125, 153, 1490, "CVT", 11.4, 190, 6.2, 0.97),
          e("1.8 Hybrid 140 HP e-CVT", "Hibrit", 140, 185, 1798, "e-CVT", 9.1, 180, 4.5, 1.15),
        ] },
    ],
  },
  {
    id: "honda-civic", brand: "Honda", model: "Civic Sedan", body: "Sedan", segment: "C",
    origin: "Türkiye/Japonya", liquidity: 5, reliab: 5, parts: 3, dep: 0.045,
    pros: ["Sportif tasarım ve sürüş", "Motor-şanzıman uyumu iyi", "İkinci elde çok aranır"],
    cons: ["LPG'li araçlarda supap kontrolü şart", "Parçalar rakiplere göre pahalı", "Alçak gövde (rampa/kasis)"],
    gens: [
      { name: "Civic FB7 (9. nesil)", from: 2012, to: 2016, wiki: "Honda_Civic_(ninth_generation)", base: 1450000,
        dims: d(4525, 1755, 1435, 2675, 440, 1240, 50),
        engines: [
          e("1.6 i-VTEC 125 HP", "Benzin", 125, 152, 1597, "5 İleri Manuel", 11.0, 195, 6.6, 0.95),
          e("1.6 i-VTEC 125 HP Otomatik", "Benzin", 125, 152, 1597, "5 İleri Otomatik", 12.0, 185, 7.2, 1.03),
        ] },
      { name: "Civic FC5 (10. nesil)", from: 2016, to: 2021, wiki: "Honda_Civic_(tenth_generation)", base: 1700000,
        dims: d(4648, 1799, 1416, 2698, 519, 1280, 47),
        engines: [
          e("1.6 i-VTEC Eco 125 HP", "Benzin", 125, 152, 1597, "6 İleri Manuel", 10.6, 200, 6.6, 0.95),
          e("1.6 i-VTEC Eco 125 HP CVT", "Benzin", 125, 152, 1597, "CVT", 11.5, 195, 6.5, 1.03),
          e("1.5 VTEC Turbo 182 HP CVT", "Benzin", 182, 220, 1498, "CVT", 8.3, 210, 6.3, 1.2),
        ] },
      { name: "Civic FE (11. nesil)", from: 2022, to: 2026, wiki: "Honda_Civic_(eleventh_generation)", base: 2200000, newPrice: 2200000,
        dims: d(4674, 1802, 1415, 2735, 519, 1310, 47),
        engines: [
          e("1.5 VTEC Turbo 129 HP CVT", "Benzin", 129, 180, 1498, "CVT", 10.6, 200, 6.3, 1.0),
          e("2.0 e:HEV 184 HP", "Hibrit", 184, 315, 1993, "e-CVT", 7.8, 180, 4.7, 1.3),
        ] },
    ],
  },
  {
    id: "vw-golf", brand: "Volkswagen", model: "Golf", body: "Hatchback", segment: "C",
    origin: "Almanya", liquidity: 4, reliab: 4, parts: 3, dep: 0.05,
    pros: ["Kaliteli iç mekan ve sürüş", "Sınıfının referans modeli", "Güçlü TSI motorlar"],
    cons: ["DSG mekatronik arızası riski", "Servis ve parça pahalı", "Mk8 multimedya yazılım sorunları"],
    gens: [
      { name: "Golf 7 (Mk7)", from: 2013, to: 2019, wiki: "Volkswagen_Golf_Mk7", base: 1700000,
        dims: d(4255, 1799, 1452, 2637, 380, 1205, 50),
        engines: [
          e("1.2 TSI 105 HP", "Benzin", 105, 175, 1197, "6 İleri Manuel", 10.2, 192, 5.0, 0.9),
          e("1.4 TSI 125 HP DSG", "Benzin", 125, 200, 1395, "7 İleri DSG", 9.1, 204, 5.1, 1.0),
          e("1.6 TDI 110 HP DSG", "Dizel", 110, 250, 1598, "7 İleri DSG", 10.2, 198, 3.9, 1.03),
          e("1.0 TSI 110 HP DSG", "Benzin", 110, 200, 999, "7 İleri DSG", 9.9, 196, 4.6, 0.97),
          e("1.5 TSI 150 HP DSG", "Benzin", 150, 250, 1498, "7 İleri DSG", 8.3, 216, 5.0, 1.1),
        ] },
      { name: "Golf 8 (Mk8)", from: 2020, to: 2026, wiki: "Volkswagen_Golf_Mk8", base: 2300000, newPrice: 2300000,
        dims: d(4284, 1789, 1456, 2636, 381, 1260, 50),
        engines: [
          e("1.0 eTSI 110 HP DSG", "Hafif Hibrit", 110, 200, 999, "7 İleri DSG", 10.2, 202, 5.0, 0.95),
          e("1.5 eTSI 150 HP DSG", "Hafif Hibrit", 150, 250, 1498, "7 İleri DSG", 8.5, 224, 5.3, 1.08),
          e("2.0 TSI GTI 265 HP DSG", "Benzin", 265, 370, 1984, "7 İleri DSG", 5.9, 250, 7.2, 1.55),
        ] },
    ],
  },
  {
    id: "vw-passat", brand: "Volkswagen", model: "Passat", body: "Sedan", segment: "D",
    origin: "Almanya/Slovakya", liquidity: 4, reliab: 4, parts: 3, dep: 0.055,
    pros: ["Geniş ve konforlu kabin", "Uzun yolda ekonomik dizel", "Prestijli ve kolay satılan D segment"],
    cons: ["DSG ve dizel (DPF/EGR) masrafları", "Yüksek kasko ve MTV", "Yeni nesil sadece Variant"],
    gens: [
      { name: "Passat B7", from: 2012, to: 2014, wiki: "Volkswagen_Passat_(B7)", base: 1900000,
        dims: d(4769, 1820, 1470, 2712, 565, 1430, 70),
        engines: [
          e("1.4 TSI 122 HP DSG", "Benzin", 122, 200, 1390, "7 İleri DSG", 10.3, 205, 6.4, 0.95),
          e("1.6 TDI 105 HP DSG", "Dizel", 105, 250, 1598, "7 İleri DSG", 12.2, 193, 4.6, 1.0),
          e("2.0 TDI 140 HP DSG", "Dizel", 140, 320, 1968, "6 İleri DSG", 9.8, 210, 5.2, 1.1),
        ] },
      { name: "Passat B8", from: 2015, to: 2023, wiki: "Volkswagen_Passat_(B8)", base: 2600000,
        dims: d(4767, 1832, 1456, 2791, 586, 1450, 66),
        engines: [
          e("1.4 TSI 150 HP DSG", "Benzin", 150, 250, 1395, "7 İleri DSG", 8.5, 220, 5.2, 0.97),
          e("1.6 TDI 120 HP DSG", "Dizel", 120, 250, 1598, "7 İleri DSG", 10.8, 206, 4.3, 1.0),
          e("1.5 TSI 150 HP DSG", "Benzin", 150, 250, 1498, "7 İleri DSG", 8.7, 220, 5.4, 1.03),
          e("2.0 TDI 150 HP DSG", "Dizel", 150, 360, 1968, "7 İleri DSG", 8.9, 216, 4.6, 1.12),
        ] },
    ],
  },
  {
    id: "hyundai-i20", brand: "Hyundai", model: "i20", body: "Hatchback", segment: "B",
    origin: "Türkiye (İzmit)", liquidity: 5, reliab: 4, parts: 5, dep: 0.06,
    pros: ["Yerli üretim, parça ucuz", "Geniş iç hacim (B segment için)", "Düşük bakım maliyeti"],
    cons: ["Atmosferik 1.4 motor tembel", "Ses yalıtımı orta", "DCT'de düşük hızda vuruntu şikayetleri"],
    gens: [
      { name: "i20 (GB)", from: 2015, to: 2020, img: "Hyundai i20 2016 front", wiki: "Hyundai_i20", base: 1050000,
        dims: d(4035, 1734, 1474, 2570, 326, 1055, 50),
        engines: [
          e("1.2 MPI 84 HP", "Benzin", 84, 122, 1248, "5 İleri Manuel", 12.8, 170, 5.1, 0.9),
          e("1.4 MPI 100 HP Otomatik", "Benzin", 100, 134, 1368, "4 İleri Otomatik", 13.6, 178, 6.3, 1.03),
          e("1.4 CRDi 90 HP", "Dizel", 90, 240, 1396, "6 İleri Manuel", 12.1, 180, 3.8, 1.06),
          e("1.0 T-GDI 100 HP DCT", "Benzin", 100, 172, 998, "7 İleri DCT", 10.8, 184, 5.0, 1.08),
        ] },
      { name: "i20 (BC3)", from: 2021, to: 2026, img: "Hyundai i20 BC3 front", wiki: "Hyundai_i20", base: 1300000, newPrice: 1300000,
        dims: d(4040, 1775, 1450, 2580, 352, 1090, 40),
        engines: [
          e("1.4 MPI 100 HP Otomatik", "Benzin", 100, 134, 1368, "6 İleri Otomatik", 12.6, 183, 6.2, 1.0),
          e("1.0 T-GDI 100 HP DCT", "Benzin", 100, 172, 998, "7 İleri DCT", 11.7, 188, 5.3, 1.07),
          e("1.2 MPI 84 HP", "Benzin", 84, 118, 1197, "5 İleri Manuel", 13.1, 173, 5.3, 0.88),
        ] },
    ],
  },
  {
    id: "hyundai-tucson", brand: "Hyundai", model: "Tucson", body: "SUV", segment: "C-SUV",
    origin: "Çekya/Kore", liquidity: 4, reliab: 4, parts: 4, dep: 0.05,
    pros: ["Cesur tasarım (NX4)", "Geniş donanım", "Hibrit seçeneği"],
    cons: ["1.6 T-GDI şehir içi tüketim yüksek", "Fiyatı rakiplere yakın", "Sert süspansiyon (19\" jant)"],
    gens: [
      { name: "Tucson (TL)", from: 2015, to: 2020, img: "Hyundai Tucson TL front", wiki: "Hyundai_Tucson_(TL)", base: 2000000,
        dims: d(4475, 1850, 1660, 2670, 513, 1500, 62),
        engines: [
          e("1.6 GDI 132 HP", "Benzin", 132, 161, 1591, "6 İleri Manuel", 11.5, 182, 7.0, 0.9),
          e("1.6 CRDi 136 HP DCT", "Dizel", 136, 320, 1598, "7 İleri DCT", 11.4, 180, 5.3, 1.05),
          e("1.6 T-GDI 177 HP DCT 4x4", "Benzin", 177, 265, 1591, "7 İleri DCT", 9.1, 201, 7.7, 1.1),
        ] },
      { name: "Tucson (NX4)", from: 2021, to: 2026, img: "Hyundai Tucson NX4 front", wiki: "Hyundai_Tucson_(NX4)", base: 2650000, newPrice: 2650000,
        dims: d(4500, 1865, 1650, 2680, 616, 1530, 54),
        engines: [
          e("1.6 T-GDI 150 HP 48V DCT", "Hafif Hibrit", 150, 250, 1598, "7 İleri DCT", 10.3, 191, 6.8, 1.0),
          e("1.6 CRDi 136 HP 48V DCT", "Dizel", 136, 320, 1598, "7 İleri DCT", 11.4, 180, 5.4, 1.04),
          e("1.6 T-GDI Hybrid 230 HP", "Hibrit", 230, 350, 1598, "6 İleri Otomatik", 8.0, 193, 5.6, 1.15),
        ] },
    ],
  },
  {
    id: "ford-focus", brand: "Ford", model: "Focus Sedan", body: "Sedan", segment: "C",
    origin: "Almanya/Rusya", liquidity: 4, reliab: 3, parts: 4, dep: 0.06,
    pros: ["Sınıfının en iyi yol tutuşlarından", "Dizel motorlar ekonomik", "Parça bulunabilirliği iyi"],
    cons: ["Powershift şanzıman kronik sorunlu (Focus 3)", "Sedan üretimi sona erdi", "İkinci elde Corolla/Civic kadar hızlı satılmaz"],
    gens: [
      { name: "Focus 3", from: 2012, to: 2018, wiki: "Ford_Focus_(third_generation)", base: 1300000,
        dims: d(4534, 1823, 1484, 2648, 421, 1270, 55),
        engines: [
          e("1.6 Ti-VCT 125 HP Powershift", "Benzin", 125, 159, 1596, "6 İleri Powershift", 11.9, 195, 6.6, 0.92),
          e("1.6 TDCi 115 HP", "Dizel", 115, 270, 1560, "6 İleri Manuel", 10.9, 193, 4.2, 1.03),
          e("1.5 TDCi 120 HP Powershift", "Dizel", 120, 270, 1499, "6 İleri Powershift", 10.5, 195, 4.2, 1.05),
          e("1.0 EcoBoost 125 HP", "Benzin", 125, 170, 999, "6 İleri Manuel", 11.0, 193, 5.0, 0.95),
        ] },
      { name: "Focus 4", from: 2019, to: 2022, wiki: "Ford_Focus_(fourth_generation)", base: 1650000,
        dims: d(4647, 1825, 1465, 2700, 511, 1320, 52),
        engines: [
          e("1.5 Ti-VCT 123 HP Otomatik", "Benzin", 123, 150, 1497, "6 İleri Otomatik", 12.1, 190, 6.5, 0.95),
          e("1.5 EcoBlue 120 HP Otomatik", "Dizel", 120, 300, 1499, "8 İleri Otomatik", 10.4, 191, 4.4, 1.05),
          e("1.0 EcoBoost 125 HP", "Benzin", 125, 170, 999, "6 İleri Manuel", 10.6, 200, 5.4, 0.95),
        ] },
    ],
  },
  {
    id: "peugeot-208", brand: "Peugeot", model: "208", body: "Hatchback", segment: "B",
    origin: "Fransa/Slovakya", liquidity: 4, reliab: 3, parts: 4, dep: 0.065,
    pros: ["Çarpıcı tasarım", "i-Cockpit sürüş pozisyonu", "PureTech motor ekonomik"],
    cons: ["1.2 PureTech triger kayışı problemi", "Arka diz mesafesi dar", "Bazı kullanıcılar küçük direksiyonu sevmez"],
    gens: [
      { name: "208 (1. nesil)", from: 2012, to: 2019, img: "Peugeot 208 Allure 2015 front", wiki: "Peugeot_208_I", base: 1000000,
        dims: d(3962, 1739, 1460, 2538, 311, 1050, 50),
        engines: [
          e("1.2 VTi 82 HP", "Benzin", 82, 118, 1199, "5 İleri Manuel", 13.5, 175, 4.5, 0.9),
          e("1.6 e-HDi 92 HP", "Dizel", 92, 230, 1560, "5 İleri Manuel", 11.5, 185, 3.8, 1.05),
          e("1.2 PureTech 110 HP EAT6", "Benzin", 110, 205, 1199, "6 İleri Otomatik", 10.5, 192, 5.0, 1.08),
        ] },
      { name: "208 (2. nesil)", from: 2020, to: 2026, img: "Peugeot 208 II front", wiki: "Peugeot_208_II", base: 1450000, newPrice: 1450000,
        dims: d(4055, 1745, 1430, 2540, 311, 1090, 44),
        engines: [
          e("1.2 PureTech 75 HP", "Benzin", 75, 118, 1199, "5 İleri Manuel", 13.2, 170, 5.4, 0.87),
          e("1.2 PureTech 100 HP EAT8", "Benzin", 100, 205, 1199, "8 İleri Otomatik", 10.9, 188, 5.7, 1.0),
          e("1.2 Hybrid 136 HP e-DCS6", "Hibrit", 136, 230, 1199, "6 İleri DCT", 8.9, 194, 4.4, 1.12),
          e("e-208 156 HP", "Elektrik", 156, 260, 0, "Tek Vites", 8.1, 150, 15.0, 1.3),
        ] },
    ],
  },
  {
    id: "peugeot-3008", brand: "Peugeot", model: "3008", body: "SUV", segment: "C-SUV",
    origin: "Fransa", liquidity: 4, reliab: 3, parts: 3, dep: 0.06,
    pros: ["Lüks hissiyatlı iç mekan", "Konforlu süspansiyon", "Ekonomik 1.5 BlueHDi"],
    cons: ["1.2 PureTech triger ve yağ tüketimi şikayetleri", "Yeni nesil fiyatı yüksek", "Bagaj sınıf ortalamasında"],
    gens: [
      { name: "3008 (P84)", from: 2017, to: 2023, img: "Peugeot 3008 II front", wiki: "Peugeot_3008", base: 2300000,
        dims: d(4447, 1841, 1620, 2675, 520, 1370, 53),
        engines: [
          e("1.2 PureTech 130 HP EAT8", "Benzin", 130, 230, 1199, "8 İleri Otomatik", 10.5, 188, 6.0, 0.97),
          e("1.5 BlueHDi 130 HP EAT8", "Dizel", 130, 300, 1499, "8 İleri Otomatik", 11.0, 192, 4.6, 1.05),
          e("1.6 PureTech 180 HP EAT8", "Benzin", 180, 250, 1598, "8 İleri Otomatik", 8.2, 222, 6.5, 1.1),
        ] },
      { name: "3008 (P64)", from: 2024, to: 2026, img: "Peugeot 3008 2024 Hybrid", wiki: "Peugeot_3008", base: 2900000, newPrice: 2900000,
        dims: d(4542, 1895, 1641, 2739, 520, 1580, 55),
        engines: [
          e("1.2 Hybrid 136 HP e-DCS6", "Hibrit", 136, 230, 1199, "6 İleri DCT", 10.2, 201, 5.4, 1.0),
          e("E-3008 210 HP", "Elektrik", 210, 345, 0, "Tek Vites", 8.8, 170, 17.0, 1.2),
        ] },
    ],
  },
  {
    id: "dacia-duster", brand: "Dacia", model: "Duster", body: "SUV", segment: "B-SUV",
    origin: "Romanya", liquidity: 5, reliab: 4, parts: 5, dep: 0.05,
    pros: ["Fiyat/performans SUV", "Basit ve dayanıklı mekanik", "4x4 seçeneği, yüksek yerden yükseklik"],
    cons: ["Ses yalıtımı zayıf", "Güvenlik puanları düşük (eski kasa)", "İç malzemeler basit"],
    gens: [
      { name: "Duster 1", from: 2012, to: 2017, img: "Dacia Duster 2010 front", wiki: "Dacia_Duster_(first_generation)", base: 1150000,
        dims: d(4315, 1822, 1625, 2673, 475, 1180, 50),
        engines: [
          e("1.6 16V 105 HP LPG", "Benzin/LPG", 105, 145, 1598, "5 İleri Manuel", 11.9, 165, 7.8, 0.9),
          e("1.5 dCi 110 HP 4x4", "Dizel", 110, 240, 1461, "6 İleri Manuel", 12.5, 168, 5.3, 1.1),
          e("1.5 dCi 90 HP 4x2", "Dizel", 90, 200, 1461, "5 İleri Manuel", 13.2, 158, 5.1, 1.0),
        ] },
      { name: "Duster 2", from: 2018, to: 2023, img: "Dacia Duster Prestige 2018", wiki: "Dacia_Duster_(second_generation)", base: 1400000,
        dims: d(4341, 1804, 1693, 2676, 445, 1250, 50),
        engines: [
          e("1.0 TCe 100 HP ECO-G (LPG)", "Benzin/LPG", 100, 160, 999, "6 İleri Manuel", 13.1, 168, 6.8, 0.92),
          e("1.5 Blue dCi 115 HP 4x4", "Dizel", 115, 260, 1461, "6 İleri Manuel", 10.5, 179, 5.1, 1.1),
          e("1.3 TCe 150 HP EDC", "Benzin", 150, 250, 1332, "6 İleri EDC", 9.7, 195, 6.2, 1.05),
        ] },
      { name: "Duster 3", from: 2024, to: 2026, img: "Dacia Duster, GIMS 2024", wiki: "Dacia_Duster_(third_generation)", base: 1750000, newPrice: 1750000,
        dims: d(4343, 1813, 1656, 2657, 472, 1300, 50),
        engines: [
          e("1.0 TCe 100 HP ECO-G", "Benzin/LPG", 100, 170, 999, "6 İleri Manuel", 13.6, 165, 6.4, 0.9),
          e("1.2 TCe 130 HP 4x4 Mild Hybrid", "Hafif Hibrit", 130, 230, 1199, "6 İleri Manuel", 10.3, 180, 5.9, 1.05),
          e("1.6 Hybrid 140 HP", "Hibrit", 140, 205, 1598, "Multi-mode Otomatik", 10.1, 160, 4.7, 1.12),
        ] },
    ],
  },
  {
    id: "opel-corsa", brand: "Opel", model: "Corsa", body: "Hatchback", segment: "B",
    origin: "İspanya", liquidity: 4, reliab: 3, parts: 4, dep: 0.065,
    pros: ["Hafif ve çevik", "Corsa-F'de düşük tüketim", "Uygun fiyatlı otomatik seçenek"],
    cons: ["1.2 PureTech triger kayışı riski (F)", "Arka bölüm dar", "Corsa-E'de eski teknoloji"],
    gens: [
      { name: "Corsa E", from: 2015, to: 2019, img: "Opel Corsa 2016 front", wiki: "Opel_Corsa_E", base: 950000,
        dims: d(4021, 1746, 1481, 2510, 285, 1120, 45),
        engines: [
          e("1.4 90 HP Easytronic", "Benzin", 90, 130, 1398, "5 İleri Otomatik", 13.9, 175, 5.6, 0.95),
          e("1.3 CDTI 95 HP", "Dizel", 95, 190, 1248, "5 İleri Manuel", 11.9, 180, 3.6, 1.05),
          e("1.4 90 HP Otomatik", "Benzin", 90, 130, 1398, "6 İleri Otomatik", 13.0, 175, 6.2, 1.0),
        ] },
      { name: "Corsa F", from: 2020, to: 2026, img: "New Opel Corsa 2020", wiki: "Opel_Corsa_F", base: 1350000, newPrice: 1350000,
        dims: d(4060, 1765, 1433, 2538, 309, 1090, 44),
        engines: [
          e("1.2 75 HP", "Benzin", 75, 118, 1199, "5 İleri Manuel", 13.2, 170, 5.4, 0.87),
          e("1.2 Turbo 100 HP AT8", "Benzin", 100, 205, 1199, "8 İleri Otomatik", 10.7, 188, 5.7, 1.0),
          e("1.2 Hybrid 136 HP e-DCT6", "Hibrit", 136, 230, 1199, "6 İleri DCT", 8.9, 194, 4.4, 1.1),
        ] },
    ],
  },
  {
    id: "skoda-octavia", brand: "Škoda", model: "Octavia", body: "Liftback", segment: "C",
    origin: "Çekya", liquidity: 4, reliab: 4, parts: 3, dep: 0.05,
    pros: ["Dev bagaj (600 L)", "Geniş arka yaşam alanı", "VW mekaniği, uygun fiyat"],
    cons: ["DSG bakım maliyeti", "Tasarım sade", "Fiyatı yıllar içinde Passat'a yaklaştı"],
    gens: [
      { name: "Octavia 3 (5E)", from: 2013, to: 2019, img: "Skoda Octavia III front", wiki: "Škoda_Octavia_(5E)", base: 1600000,
        dims: d(4659, 1814, 1461, 2686, 590, 1245, 50),
        engines: [
          e("1.2 TSI 110 HP DSG", "Benzin", 110, 175, 1197, "7 İleri DSG", 10.3, 196, 5.0, 0.95),
          e("1.6 TDI 110 HP DSG", "Dizel", 110, 250, 1598, "7 İleri DSG", 10.8, 199, 4.0, 1.03),
          e("1.0 TSI 115 HP DSG", "Benzin", 115, 200, 999, "7 İleri DSG", 9.9, 202, 4.6, 0.97),
          e("1.4 TSI 150 HP DSG", "Benzin", 150, 250, 1395, "7 İleri DSG", 8.2, 219, 5.0, 1.07),
        ] },
      { name: "Octavia 4 (NX)", from: 2020, to: 2026, img: "Skoda Octavia IV front", wiki: "Škoda_Octavia_(NX)", base: 2050000, newPrice: 2050000,
        dims: d(4689, 1829, 1470, 2686, 600, 1310, 45),
        engines: [
          e("1.0 eTSI 110 HP DSG", "Hafif Hibrit", 110, 200, 999, "7 İleri DSG", 10.6, 206, 4.9, 0.95),
          e("1.5 eTSI 150 HP DSG", "Hafif Hibrit", 150, 250, 1498, "7 İleri DSG", 8.4, 225, 5.2, 1.08),
          e("2.0 TDI 115 HP DSG", "Dizel", 115, 300, 1968, "7 İleri DSG", 10.4, 203, 4.1, 1.05),
        ] },
    ],
  },
  {
    id: "bmw-3", brand: "BMW", model: "3 Serisi", body: "Sedan", segment: "D Premium",
    origin: "Almanya", liquidity: 4, reliab: 3, parts: 2, dep: 0.06,
    pros: ["Arkadan itiş, üst düzey sürüş keyfi", "Prestij", "Güçlü ve verimli motorlar"],
    cons: ["Bakım ve parça çok pahalı", "Yüksek MTV ve kasko", "F30'da zincir sesi şikayetleri (N47/N20)"],
    gens: [
      { name: "3 Serisi F30", from: 2012, to: 2018, wiki: "BMW_3_Series_(F30)", base: 3000000,
        dims: d(4624, 1811, 1429, 2810, 480, 1475, 57),
        engines: [
          e("316i 136 HP", "Benzin", 136, 220, 1598, "8 İleri Otomatik", 8.9, 210, 6.0, 0.9),
          e("320i ED 170 HP", "Benzin", 170, 250, 1598, "8 İleri Otomatik", 7.9, 225, 5.6, 1.0),
          e("320d 184 HP", "Dizel", 184, 380, 1995, "8 İleri Otomatik", 7.3, 235, 4.4, 1.08),
          e("318i 136 HP", "Benzin", 136, 220, 1499, "8 İleri Otomatik", 8.9, 210, 5.1, 0.93),
        ] },
      { name: "3 Serisi G20", from: 2019, to: 2026, wiki: "BMW_3_Series_(G20)", base: 4200000, newPrice: 4200000,
        dims: d(4713, 1827, 1440, 2851, 480, 1520, 59),
        engines: [
          e("320i 170 HP", "Benzin", 170, 250, 1597, "8 İleri Otomatik", 7.6, 230, 6.0, 1.0),
          e("320i M Sport 184 HP", "Benzin", 184, 300, 1998, "8 İleri Otomatik", 7.1, 235, 6.2, 1.1),
          e("330e 292 HP", "Plug-in Hibrit", 292, 420, 1998, "8 İleri Otomatik", 5.8, 230, 1.6, 1.25),
        ] },
    ],
  },
  {
    id: "mercedes-c", brand: "Mercedes-Benz", model: "C Serisi", body: "Sedan", segment: "D Premium",
    origin: "Almanya", liquidity: 4, reliab: 3, parts: 2, dep: 0.06,
    pros: ["Lüks iç mekan ve konfor", "Güçlü marka değeri", "Gelişmiş güvenlik sistemleri"],
    cons: ["Bakım/parça maliyeti yüksek", "W206 yazılım/ekran sorunları", "Yüksek MTV ve kasko"],
    gens: [
      { name: "C Serisi W205", from: 2014, to: 2021, wiki: "Mercedes-Benz_C-Class_(W205)", base: 3300000,
        dims: d(4686, 1810, 1442, 2840, 480, 1480, 66),
        engines: [
          e("C180 156 HP", "Benzin", 156, 250, 1595, "9G-Tronic", 8.5, 225, 5.9, 0.93),
          e("C200 184 HP", "Benzin", 184, 300, 1991, "9G-Tronic", 7.7, 237, 6.0, 1.02),
          e("C200d 160 HP", "Dizel", 160, 360, 1597, "9G-Tronic", 9.2, 220, 4.3, 1.02),
        ] },
      { name: "C Serisi W206", from: 2022, to: 2026, wiki: "Mercedes-Benz_C-Class_(W206)", base: 4400000, newPrice: 4400000,
        dims: d(4751, 1820, 1438, 2865, 455, 1590, 66),
        engines: [
          e("C200 4MATIC 204 HP", "Hafif Hibrit", 204, 300, 1496, "9G-Tronic", 7.1, 241, 6.8, 1.05),
          e("C180 170 HP", "Hafif Hibrit", 170, 250, 1496, "9G-Tronic", 8.6, 231, 6.2, 0.95),
          e("C220d 200 HP", "Dizel", 200, 440, 1993, "9G-Tronic", 7.3, 245, 4.9, 1.12),
        ] },
    ],
  },
  {
    id: "togg-t10x", brand: "Togg", model: "T10X", body: "SUV", segment: "C-SUV",
    origin: "Türkiye (Gemlik)", liquidity: 4, reliab: 4, parts: 4, dep: 0.07,
    pros: ["Yerli elektrikli, düşük ÖTV avantajı", "Geniş ekranlar ve teknoloji", "Düşük işletme maliyeti"],
    cons: ["Elektrikli ikinci el pazarı yeni, belirsiz", "Ağır (yaklaşık 2 ton)", "Şarj altyapısına bağımlılık"],
    gens: [
      { name: "T10X", from: 2023, to: 2026, wiki: "Togg_T10X", base: 1900000, newPrice: 1900000,
        dims: d(4599, 1886, 1676, 2890, 441, 2030, 0),
        engines: [
          e("V1 RWD Standart Menzil 218 HP", "Elektrik", 218, 350, 0, "Tek Vites", 7.4, 185, 16.9, 0.9),
          e("V2 RWD Uzun Menzil 218 HP", "Elektrik", 218, 350, 0, "Tek Vites", 7.4, 185, 16.9, 1.0),
          e("V2 4More 435 HP AWD", "Elektrik", 435, 700, 0, "Tek Vites", 4.8, 185, 19.1, 1.22),
        ] },
    ],
  },
  {
    id: "kia-sportage", brand: "Kia", model: "Sportage", body: "SUV", segment: "C-SUV",
    origin: "Slovakya/Kore", liquidity: 4, reliab: 4, parts: 4, dep: 0.05,
    pros: ["Geniş garanti kültürü", "Konforlu ve donanımlı", "Hibrit ve dizel seçenekleri"],
    cons: ["Benzinli 1.6 GDI şehir içinde yakar", "Tasarım herkese hitap etmeyebilir", "Fiyatı Tucson ile başa baş"],
    gens: [
      { name: "Sportage QL", from: 2016, to: 2021, img: "Kia Sportage QL front", wiki: "Kia_Sportage", base: 1950000,
        dims: d(4480, 1855, 1645, 2670, 491, 1500, 62),
        engines: [
          e("1.6 GDI 132 HP", "Benzin", 132, 161, 1591, "6 İleri Manuel", 11.5, 181, 7.0, 0.9),
          e("1.6 CRDi 136 HP DCT", "Dizel", 136, 320, 1598, "7 İleri DCT", 11.4, 180, 5.2, 1.05),
          e("1.6 T-GDI 177 HP DCT", "Benzin", 177, 265, 1591, "7 İleri DCT", 9.1, 201, 7.5, 1.08),
        ] },
      { name: "Sportage NQ5", from: 2022, to: 2026, img: "Kia Sportage NQ5 front", wiki: "Kia_Sportage", base: 2600000, newPrice: 2600000,
        dims: d(4515, 1865, 1645, 2680, 591, 1530, 54),
        engines: [
          e("1.6 T-GDI 150 HP 48V DCT", "Hafif Hibrit", 150, 250, 1598, "7 İleri DCT", 9.9, 186, 6.7, 1.0),
          e("1.6 CRDi 136 HP 48V DCT", "Dizel", 136, 320, 1598, "7 İleri DCT", 11.4, 180, 5.4, 1.04),
          e("1.6 T-GDI Hybrid 230 HP", "Hibrit", 230, 350, 1598, "6 İleri Otomatik", 8.0, 193, 5.6, 1.15),
        ] },
    ],
  },
  {
    id: "citroen-celysee", brand: "Citroën", model: "C-Elysée", body: "Sedan", segment: "B Sedan",
    origin: "İspanya", liquidity: 4, reliab: 4, parts: 5, dep: 0.06,
    pros: ["Uygun fiyatlı geniş sedan", "Ekonomik HDi dizel", "Yumuşak süspansiyon"],
    cons: ["Güvenlik donanımı sınırlı", "Güç düşük, otoyolda zorlanır", "Üretimi bitti"],
    gens: [
      { name: "C-Elysée", from: 2013, to: 2022, wiki: "Citroën_C-Elysée", base: 950000,
        dims: d(4427, 1748, 1466, 2652, 506, 1090, 50),
        engines: [
          e("1.2 PureTech 82 HP", "Benzin", 82, 118, 1199, "5 İleri Manuel", 14.2, 174, 5.1, 0.9),
          e("1.6 HDi 92 HP", "Dizel", 92, 230, 1560, "5 İleri Manuel", 11.4, 180, 4.1, 1.05),
          e("1.5 BlueHDi 100 HP", "Dizel", 100, 250, 1499, "5 İleri Manuel", 11.1, 186, 3.9, 1.08),
        ] },
    ],
  },
];

const CURRENT_YEAR = 2026;
