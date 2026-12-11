/*
 * Ek veri: popüler modellere Türkiye'de satılmış eksik motor/şanzıman seçenekleri ve yeni modeller.
 * Format data-more.js ile aynı (E: [ad, yakıt, hp, nm, cc, şanzıman, 0-100, vmax, tüketim, çarpan]).
 * Fiyatlar TAHMİNİDİR (Aralık 2026 TL).
 */
function addEng(id, genName, list) {
  const c = CARS.find(x => x.id === id); if (!c) return;
  const g = c.gens.find(x => x.name === genName); if (!g) return;
  list.forEach(x => { if (!g.engines.some(y => y.name === x[0])) g.engines.push(e(...x)); });
}
function addGen(id, gen) {
  const c = CARS.find(x => x.id === id); if (!c) return;
  c.gens = [...c.gens, gen].sort((a, b) => a.from - b.from);
}

// ---------------- Eksik motor / şanzıman seçenekleri ----------------
addEng("fiat-egea", "Egea (356)", [
  ["1.6 E-Torq 110 HP Otomatik", "Benzin", 110, 152, 1598, "6 İleri Otomatik", 12.5, 190, 7.6, 1.03],
  ["1.4 Fire 95 HP LPG", "Benzin/LPG", 95, 127, 1368, "5 İleri Manuel", 12.1, 185, 6.6, 0.95],
  ["1.6 Multijet 130 HP DCT", "Dizel", 130, 320, 1598, "6 İleri DCT", 9.6, 200, 4.3, 1.16],
  ["1.6 Multijet 120 HP", "Dizel", 120, 320, 1598, "6 İleri Manuel", 9.8, 200, 4.1, 1.08],
]);
addEng("renault-clio", "Clio 3", [
  ["1.5 dCi 105 HP", "Dizel", 105, 240, 1461, "6 İleri Manuel", 10.9, 190, 4.6, 1.1],
  ["1.6 16V 112 HP", "Benzin", 112, 151, 1598, "5 İleri Manuel", 10.4, 195, 7.0, 1.0],
  ["1.2 16V 75 HP LPG", "Benzin/LPG", 75, 105, 1149, "5 İleri Manuel", 13.9, 167, 5.9, 0.85],
]);
addEng("renault-clio", "Clio 4", [
  ["1.2 TCe 120 HP EDC", "Benzin", 120, 190, 1197, "6 İleri EDC", 9.9, 199, 5.6, 1.08],
  ["1.5 dCi 75 HP", "Dizel", 75, 200, 1461, "5 İleri Manuel", 14.3, 168, 3.6, 0.98],
  ["1.5 dCi 110 HP", "Dizel", 110, 260, 1461, "6 İleri Manuel", 11.2, 190, 3.6, 1.08],
  ["1.2 16V 75 HP LPG", "Benzin/LPG", 75, 107, 1149, "5 İleri Manuel", 14.5, 167, 5.6, 0.9],
]);
addEng("renault-clio", "Clio 5", [
  ["1.3 TCe 130 HP EDC", "Benzin", 130, 240, 1333, "7 İleri EDC", 9.0, 200, 5.6, 1.12],
  ["1.0 TCe 100 HP ECO-G (LPG)", "Benzin/LPG", 100, 170, 999, "6 İleri Manuel", 11.8, 183, 5.5, 1.02],
  ["1.5 Blue dCi 85 HP", "Dizel", 85, 220, 1461, "6 İleri Manuel", 14.7, 178, 3.7, 1.02],
]);
addEng("renault-megane", "Megane 2 Sedan", [
  ["1.5 dCi 85 HP", "Dizel", 85, 200, 1461, "5 İleri Manuel", 13.2, 173, 4.7, 1.0],
  ["1.4 16V 100 HP", "Benzin", 100, 127, 1390, "5 İleri Manuel", 12.1, 182, 7.0, 0.92],
  ["1.6 16V 110 HP Otomatik", "Benzin", 110, 151, 1598, "4 İleri Otomatik", 12.6, 185, 8.0, 0.98],
]);
addEng("renault-megane", "Megane 3 Sedan (Fluence)", [
  ["1.6 16V 110 HP CVT", "Benzin", 110, 154, 1598, "CVT", 12.5, 185, 7.4, 1.0],
  ["1.5 dCi 110 HP", "Dizel", 110, 240, 1461, "6 İleri Manuel", 11.0, 190, 4.4, 1.07],
  ["1.6 16V 110 HP LPG", "Benzin/LPG", 110, 151, 1598, "5 İleri Manuel", 11.0, 185, 7.0, 0.92],
]);
addEng("renault-megane", "Megane 4 Sedan", [
  ["1.5 dCi 110 HP", "Dizel", 110, 260, 1461, "6 İleri Manuel", 11.3, 190, 3.9, 1.05],
  ["1.5 dCi 110 HP EDC", "Dizel", 110, 250, 1461, "6 İleri EDC", 12.0, 185, 4.0, 1.1],
  ["1.2 TCe 130 HP EDC", "Benzin", 130, 205, 1197, "7 İleri EDC", 10.2, 200, 5.6, 1.06],
  ["1.3 TCe 140 HP", "Benzin", 140, 240, 1333, "6 İleri Manuel", 9.5, 205, 5.7, 1.05],
]);
addEng("toyota-corolla", "Corolla E170", [
  ["1.6 Valvematic 132 HP", "Benzin", 132, 160, 1598, "6 İleri Manuel", 10.2, 195, 6.0, 1.0],
  ["1.4 D-4D 90 HP MMT", "Dizel", 90, 205, 1364, "6 İleri Robotize", 12.5, 180, 4.1, 1.05],
]);
addEng("toyota-corolla", "Corolla E210", [
  ["1.6 Vision 132 HP Multidrive S", "Benzin", 132, 159, 1598, "CVT", 10.8, 195, 6.6, 1.03],
  ["1.6 Vision 132 HP", "Benzin", 132, 159, 1598, "6 İleri Manuel", 10.6, 195, 6.4, 0.98],
]);
addEng("toyota-corolla", "Corolla E150", [["1.6 Valvematic 132 HP Multidrive S", "Benzin", 132, 160, 1598, "CVT", 11.1, 190, 6.8, 1.03]]);
addEng("honda-civic", "Civic FB7 (9. nesil)", [
  ["1.6 i-DTEC 120 HP", "Dizel", 120, 300, 1597, "6 İleri Manuel", 10.5, 207, 3.8, 1.1],
  ["1.8 i-VTEC 142 HP Otomatik", "Benzin", 142, 174, 1798, "5 İleri Otomatik", 10.9, 200, 7.3, 1.08],
]);
addEng("honda-civic", "Civic FC5 (10. nesil)", [
  ["1.6 i-DTEC 120 HP Otomatik", "Dizel", 120, 300, 1597, "9 İleri Otomatik", 11.0, 200, 4.1, 1.12],
  ["1.0 VTEC Turbo 129 HP CVT", "Benzin", 129, 180, 988, "CVT", 11.2, 200, 5.6, 1.0],
]);
addEng("vw-golf", "Golf 5 (Mk5)", [
  ["1.6 102 HP", "Benzin", 102, 148, 1595, "5 İleri Manuel", 11.4, 185, 7.6, 0.9],
  ["2.0 TDI 140 HP DSG", "Dizel", 140, 320, 1968, "6 İleri DSG", 9.4, 205, 5.7, 1.12],
]);
addEng("vw-golf", "Golf 6 (Mk6)", [
  ["1.2 TSI 105 HP", "Benzin", 105, 175, 1197, "6 İleri Manuel", 10.8, 192, 5.5, 0.97],
  ["1.4 80 HP", "Benzin", 80, 132, 1390, "5 İleri Manuel", 13.9, 172, 6.4, 0.88],
  ["1.6 TDI 105 HP", "Dizel", 105, 250, 1598, "5 İleri Manuel", 11.3, 190, 4.5, 1.02],
  ["2.0 TDI 140 HP DSG", "Dizel", 140, 320, 1968, "6 İleri DSG", 9.3, 207, 5.3, 1.12],
]);
addEng("vw-golf", "Golf 7 (Mk7)", [
  ["1.6 TDI 110 HP", "Dizel", 110, 250, 1598, "5 İleri Manuel", 10.7, 194, 3.9, 1.03],
  ["2.0 TDI 150 HP DSG", "Dizel", 150, 340, 1968, "6 İleri DSG", 8.6, 216, 4.4, 1.15],
  ["1.4 TSI 140 HP ACT DSG", "Benzin", 140, 250, 1395, "7 İleri DSG", 8.4, 212, 4.9, 1.06],
  ["1.0 TSI 110 HP", "Benzin", 110, 200, 999, "6 İleri Manuel", 9.9, 196, 4.8, 0.97],
]);
addEng("vw-golf", "Golf 8 (Mk8)", [
  ["1.0 TSI 110 HP", "Benzin", 110, 200, 999, "6 İleri Manuel", 10.2, 202, 5.1, 0.93],
  ["2.0 TDI 115 HP DSG", "Dizel", 115, 300, 1968, "7 İleri DSG", 10.2, 202, 4.3, 1.08],
  ["1.5 eTSI 130 HP DSG", "Hafif Hibrit", 130, 200, 1498, "7 İleri DSG", 9.2, 214, 5.3, 1.04],
]);
addEng("vw-passat", "Passat B6", [
  ["1.9 TDI 105 HP", "Dizel", 105, 250, 1896, "5 İleri Manuel", 12.1, 190, 5.6, 1.0],
  ["2.0 TDI 140 HP", "Dizel", 140, 320, 1968, "6 İleri Manuel", 9.8, 208, 5.9, 1.05],
  ["1.8 TSI 160 HP DSG", "Benzin", 160, 250, 1798, "7 İleri DSG", 8.5, 220, 7.4, 1.05],
]);
addEng("vw-passat", "Passat B7", [
  ["1.8 TSI 160 HP DSG", "Benzin", 160, 250, 1798, "7 İleri DSG", 8.5, 220, 7.0, 1.07],
  ["2.0 TDI 170 HP DSG", "Dizel", 170, 350, 1968, "6 İleri DSG", 8.6, 223, 5.0, 1.15],
  ["1.6 TDI 105 HP", "Dizel", 105, 250, 1598, "6 İleri Manuel", 12.2, 192, 4.4, 0.98],
]);
addEng("vw-passat", "Passat B8", [
  ["1.4 TSI 125 HP DSG", "Benzin", 125, 200, 1395, "7 İleri DSG", 9.9, 208, 5.6, 0.97],
  ["2.0 TDI 190 HP DSG", "Dizel", 190, 400, 1968, "7 İleri DSG", 7.7, 235, 4.7, 1.2],
  ["1.6 TDI 120 HP", "Dizel", 120, 250, 1598, "6 İleri Manuel", 10.9, 206, 4.1, 0.97],
]);
addEng("hyundai-i20", "i20 (GB)", [
  ["1.0 T-GDI 100 HP", "Benzin", 100, 172, 998, "5 İleri Manuel", 10.7, 188, 4.6, 1.04],
  ["1.4 MPI 100 HP", "Benzin", 100, 134, 1368, "6 İleri Manuel", 11.6, 184, 5.6, 0.98],
]);
addEng("hyundai-i20", "i20 (BC3)", [["1.0 T-GDI 100 HP", "Benzin", 100, 172, 998, "6 İleri Manuel", 10.4, 188, 5.0, 1.03]]);
addEng("hyundai-i20", "i20 (PB)", [["1.25 78 HP LPG", "Benzin/LPG", 78, 119, 1248, "5 İleri Manuel", 13.1, 168, 5.6, 0.88]]);
addEng("hyundai-tucson", "Tucson (TL)", [
  ["1.7 CRDi 141 HP DCT", "Dizel", 141, 340, 1685, "7 İleri DCT", 11.5, 186, 5.0, 1.1],
  ["2.0 CRDi 185 HP 4x4 Otomatik", "Dizel", 185, 400, 1995, "6 İleri Otomatik", 9.5, 201, 6.2, 1.2],
  ["1.6 CRDi 136 HP DCT", "Dizel", 136, 320, 1598, "7 İleri DCT", 11.2, 185, 5.2, 1.08],
]);
addEng("hyundai-tucson", "Tucson (NX4)", [
  ["1.6 T-GDI 180 HP 48V DCT 4x4", "Hafif Hibrit", 180, 265, 1598, "7 İleri DCT", 9.0, 201, 7.0, 1.12],
  ["1.6 T-GDI Plug-in Hybrid 265 HP", "Plug-in Hibrit", 265, 350, 1598, "6 İleri Otomatik", 8.2, 191, 1.4, 1.3],
]);
addEng("ford-focus", "Focus 2", [
  ["1.4 80 HP", "Benzin", 80, 124, 1388, "5 İleri Manuel", 14.1, 164, 6.8, 0.88],
  ["1.6 Ti-VCT 115 HP Otomatik", "Benzin", 115, 155, 1596, "4 İleri Otomatik", 12.6, 185, 7.6, 1.0],
  ["1.8 TDCi 115 HP", "Dizel", 115, 280, 1753, "6 İleri Manuel", 10.8, 193, 5.4, 1.06],
]);
addEng("ford-focus", "Focus 3", [
  ["1.6 TDCi 95 HP", "Dizel", 95, 230, 1560, "5 İleri Manuel", 12.5, 180, 4.2, 1.0],
  ["1.6 Ti-VCT 105 HP", "Benzin", 105, 150, 1596, "5 İleri Manuel", 12.4, 187, 6.2, 0.92],
  ["1.5 TDCi 95 HP", "Dizel", 95, 250, 1499, "6 İleri Manuel", 12.1, 180, 3.8, 1.02],
  ["1.5 EcoBoost 150 HP Otomatik", "Benzin", 150, 240, 1498, "6 İleri Otomatik", 9.2, 207, 6.3, 1.07],
]);
addEng("ford-focus", "Focus 4", [
  ["1.5 EcoBlue 120 HP", "Dizel", 120, 300, 1499, "6 İleri Manuel", 10.0, 193, 4.1, 1.05],
  ["1.5 EcoBoost 150 HP Otomatik", "Benzin", 150, 240, 1497, "8 İleri Otomatik", 9.1, 206, 6.0, 1.06],
  ["1.0 EcoBoost 125 HP mHEV", "Hafif Hibrit", 125, 210, 999, "6 İleri Manuel", 10.3, 200, 5.1, 1.0],
]);
addEng("peugeot-208", "208 (1. nesil)", [
  ["1.2 PureTech 82 HP", "Benzin", 82, 118, 1199, "5 İleri Manuel", 12.2, 175, 4.5, 0.97],
  ["1.6 BlueHDi 100 HP", "Dizel", 100, 254, 1560, "5 İleri Manuel", 10.9, 187, 3.6, 1.07],
  ["1.4 HDi 68 HP", "Dizel", 68, 160, 1398, "5 İleri Manuel", 13.5, 163, 3.8, 0.97],
  ["1.6 VTi 120 HP Otomatik", "Benzin", 120, 160, 1598, "4 İleri Otomatik", 10.7, 190, 6.9, 1.02],
]);
addEng("peugeot-208", "208 (2. nesil)", [
  ["1.5 BlueHDi 100 HP", "Dizel", 100, 250, 1499, "6 İleri Manuel", 10.2, 188, 4.0, 1.08],
  ["1.2 PureTech 130 HP EAT8", "Benzin", 130, 230, 1199, "8 İleri Otomatik", 8.7, 208, 5.6, 1.12],
]);
addEng("peugeot-3008", "3008 (1. nesil)", [
  ["1.6 HDi 110 HP", "Dizel", 110, 240, 1560, "6 İleri Manuel", 12.3, 180, 5.1, 1.03],
  ["1.6 THP 156 HP Otomatik", "Benzin", 156, 240, 1598, "6 İleri Otomatik", 9.9, 200, 8.0, 1.05],
]);
addEng("peugeot-3008", "3008 (P84)", [
  ["1.6 BlueHDi 120 HP EAT6", "Dizel", 120, 300, 1560, "6 İleri Otomatik", 11.2, 185, 4.6, 0.97],
  ["1.5 BlueHDi 130 HP", "Dizel", 130, 300, 1499, "6 İleri Manuel", 10.6, 192, 4.5, 0.96],
]);
addEng("dacia-duster", "Duster 1", [
  ["1.5 dCi 110 HP 4x2", "Dizel", 110, 240, 1461, "6 İleri Manuel", 11.8, 169, 5.1, 1.06],
  ["1.6 16V 105 HP", "Benzin", 105, 148, 1598, "5 İleri Manuel", 11.5, 165, 7.5, 0.93],
]);
addEng("dacia-duster", "Duster 2", [
  ["1.5 Blue dCi 115 HP 4x2", "Dizel", 115, 260, 1461, "6 İleri Manuel", 10.5, 179, 4.6, 1.05],
  ["1.5 dCi 110 HP EDC", "Dizel", 110, 250, 1461, "6 İleri EDC", 11.5, 169, 4.6, 1.08],
  ["1.6 SCe 115 HP LPG", "Benzin/LPG", 115, 156, 1598, "6 İleri Manuel", 11.9, 172, 7.1, 0.92],
  ["1.3 TCe 130 HP", "Benzin", 130, 240, 1332, "6 İleri Manuel", 10.4, 190, 6.0, 0.98],
]);
addEng("dacia-duster", "Duster 3", [
  ["1.2 TCe 130 HP 4x2 Mild Hybrid", "Hafif Hibrit", 130, 230, 1199, "6 İleri Manuel", 10.2, 180, 5.4, 0.96],
]);
addEng("opel-corsa", "Corsa D", [
  ["1.4 90 HP", "Benzin", 90, 125, 1364, "5 İleri Manuel", 12.3, 175, 6.1, 0.97],
  ["1.3 CDTI 90 HP", "Dizel", 90, 200, 1248, "5 İleri Manuel", 12.8, 172, 4.1, 1.05],
]);
addEng("opel-corsa", "Corsa E", [
  ["1.2 70 HP", "Benzin", 70, 115, 1229, "5 İleri Manuel", 16.0, 163, 5.5, 0.9],
  ["1.0 Turbo 115 HP", "Benzin", 115, 170, 999, "6 İleri Manuel", 10.3, 195, 4.5, 1.05],
]);
addEng("opel-corsa", "Corsa F", [
  ["1.5 Dizel 100 HP", "Dizel", 100, 250, 1499, "6 İleri Manuel", 10.2, 188, 4.0, 1.08],
  ["1.2 Turbo 130 HP AT8", "Benzin", 130, 230, 1199, "8 İleri Otomatik", 8.7, 208, 5.6, 1.12],
  ["Corsa-e 136 HP", "Elektrik", 136, 260, 0, "Tek Vites", 8.1, 150, 16.0, 1.35],
]);
addEng("skoda-octavia", "Octavia 2 (1Z)", [
  ["1.9 TDI 105 HP DSG", "Dizel", 105, 250, 1896, "6 İleri DSG", 12.0, 190, 5.4, 1.1],
  ["1.6 TDI 105 HP DSG", "Dizel", 105, 250, 1598, "7 İleri DSG", 12.2, 190, 4.6, 1.08],
  ["1.8 TSI 160 HP", "Benzin", 160, 250, 1798, "6 İleri Manuel", 8.4, 220, 7.3, 1.05],
]);
addEng("skoda-octavia", "Octavia 3 (5E)", [
  ["1.6 TDI 110 HP", "Dizel", 110, 250, 1598, "5 İleri Manuel", 10.6, 206, 3.9, 1.02],
  ["1.6 TDI 105 HP DSG", "Dizel", 105, 250, 1598, "7 İleri DSG", 10.9, 196, 4.0, 1.05],
  ["2.0 TDI 150 HP DSG", "Dizel", 150, 340, 1968, "6 İleri DSG", 8.6, 218, 4.4, 1.14],
  ["1.0 TSI 115 HP", "Benzin", 115, 200, 999, "6 İleri Manuel", 9.9, 202, 4.7, 0.95],
]);
addEng("skoda-octavia", "Octavia 4 (NX)", [
  ["1.0 TSI 110 HP", "Benzin", 110, 200, 999, "6 İleri Manuel", 10.6, 203, 5.1, 0.93],
  ["2.0 TDI 150 HP DSG", "Dizel", 150, 360, 1968, "7 İleri DSG", 8.9, 227, 4.5, 1.12],
  ["1.5 TSI 150 HP", "Benzin", 150, 250, 1498, "6 İleri Manuel", 8.5, 230, 5.4, 1.0],
]);
addEng("bmw-3", "3 Serisi E90", [
  ["318i 143 HP", "Benzin", 143, 190, 1995, "6 İleri Manuel", 9.1, 210, 6.6, 0.95],
  ["320i 150 HP Manuel", "Benzin", 150, 200, 1995, "6 İleri Manuel", 8.9, 220, 6.9, 0.97],
  ["318d 143 HP", "Dizel", 143, 300, 1995, "6 İleri Manuel", 9.1, 210, 4.7, 1.0],
]);
addEng("bmw-3", "3 Serisi F30", [
  ["318d 150 HP", "Dizel", 150, 320, 1995, "8 İleri Otomatik", 8.9, 212, 4.2, 1.02],
  ["320d xDrive 190 HP", "Dizel", 190, 400, 1995, "8 İleri Otomatik", 7.4, 230, 4.8, 1.12],
  ["328i 245 HP", "Benzin", 245, 350, 1997, "8 İleri Otomatik", 5.9, 250, 6.3, 1.12],
]);
addEng("bmw-3", "3 Serisi G20", [
  ["320d 190 HP", "Dizel", 190, 400, 1995, "8 İleri Otomatik", 6.8, 240, 4.6, 1.06],
  ["318i 156 HP", "Benzin", 156, 250, 1998, "8 İleri Otomatik", 8.4, 223, 6.0, 0.95],
  ["M340i xDrive 374 HP", "Hafif Hibrit", 374, 500, 2998, "8 İleri Otomatik", 4.4, 250, 7.8, 1.6],
]);
addEng("mercedes-c", "C Serisi W204", [
  ["C180 CGI 156 HP", "Benzin", 156, 250, 1796, "5 İleri Otomatik", 8.9, 223, 7.0, 1.0],
  ["C220 CDI 170 HP", "Dizel", 170, 400, 2143, "5 İleri Otomatik", 8.4, 228, 5.6, 1.08],
]);
addEng("mercedes-c", "C Serisi W205", [
  ["C200 4MATIC 184 HP", "Benzin", 184, 300, 1991, "9G-Tronic", 7.5, 237, 6.8, 1.08],
  ["C220d 194 HP", "Dizel", 194, 400, 1950, "9G-Tronic", 6.9, 240, 4.6, 1.12],
  ["C180d 122 HP", "Dizel", 122, 300, 1598, "7G-Tronic", 10.1, 210, 4.2, 0.97],
]);
addEng("mercedes-c", "C Serisi W206", [["C200d 163 HP", "Dizel", 163, 380, 1993, "9G-Tronic", 8.0, 223, 4.9, 1.04]]);
addEng("kia-sportage", "Sportage (SL)", [["1.6 GDI 135 HP Otomatik", "Benzin", 135, 164, 1591, "6 İleri Otomatik", 12.1, 178, 7.4, 1.0]]);
addEng("kia-sportage", "Sportage QL", [
  ["1.7 CRDi 141 HP DCT", "Dizel", 141, 340, 1685, "7 İleri DCT", 11.5, 186, 5.0, 1.1],
  ["2.0 CRDi 185 HP 4WD Otomatik", "Dizel", 185, 400, 1995, "6 İleri Otomatik", 9.5, 201, 6.2, 1.2],
  ["1.6 CRDi 115 HP", "Dizel", 115, 280, 1598, "6 İleri Manuel", 11.4, 176, 4.7, 1.02],
]);
addEng("kia-sportage", "Sportage NQ5", [
  ["1.6 T-GDI 180 HP 48V DCT 4WD", "Hafif Hibrit", 180, 265, 1598, "7 İleri DCT", 9.0, 201, 7.0, 1.12],
  ["1.6 T-GDI Plug-in Hybrid 265 HP", "Plug-in Hibrit", 265, 350, 1598, "6 İleri Otomatik", 8.2, 191, 1.1, 1.3],
]);
addEng("citroen-celysee", "C-Elysée", [
  ["1.6 VTi 115 HP Otomatik", "Benzin", 115, 150, 1587, "6 İleri Otomatik", 11.6, 188, 6.5, 1.05],
  ["1.2 PureTech 82 HP LPG", "Benzin/LPG", 82, 118, 1199, "5 İleri Manuel", 14.0, 170, 5.9, 0.93],
]);
addEng("fiat-linea", "Linea", [
  ["1.6 Multijet 105 HP", "Dizel", 105, 290, 1598, "5 İleri Manuel", 11.5, 186, 4.8, 1.08],
  ["1.4 Fire 77 HP LPG", "Benzin/LPG", 77, 115, 1368, "5 İleri Manuel", 14.5, 165, 6.6, 0.95],
]);
addEng("fiat-doblo", "Doblo 2 (263)", [
  ["1.6 Multijet 120 HP", "Dizel", 120, 320, 1598, "6 İleri Manuel", 11.4, 175, 5.0, 1.1],
  ["1.3 Multijet 95 HP", "Dizel", 95, 200, 1248, "5 İleri Manuel", 15.5, 160, 5.0, 1.0],
  ["1.4 Fire 95 HP LPG", "Benzin/LPG", 95, 127, 1368, "5 İleri Manuel", 15.2, 161, 7.3, 0.92],
]);
addEng("fiat-doblo", "Doblo 3", [["1.5 BlueHDi 130 HP EAT8", "Dizel", 130, 300, 1499, "8 İleri Otomatik", 11.2, 180, 5.3, 1.12]]);
addEng("fiat-punto", "Grande Punto / Punto Evo", [
  ["1.4 77 HP Dualogic", "Benzin", 77, 115, 1368, "5 İleri Robotize", 13.9, 165, 6.0, 1.02],
  ["1.3 Multijet 95 HP", "Dizel", 95, 200, 1248, "6 İleri Manuel", 11.7, 180, 4.0, 1.08],
]);
addEng("renault-symbol", "Symbol 2 (Thalia)", [
  ["1.4 75 HP", "Benzin", 75, 112, 1390, "5 İleri Manuel", 13.5, 163, 7.2, 1.0],
  ["1.5 dCi 85 HP", "Dizel", 85, 200, 1461, "5 İleri Manuel", 12.4, 170, 4.6, 1.1],
  ["1.2 16V 75 HP LPG", "Benzin/LPG", 75, 107, 1149, "5 İleri Manuel", 14.0, 166, 6.0, 0.92],
]);
addEng("renault-symbol", "Symbol 3", [
  ["1.5 dCi 90 HP", "Dizel", 90, 220, 1461, "5 İleri Manuel", 11.7, 177, 3.8, 1.08],
  ["1.0 SCe 75 HP", "Benzin", 75, 95, 999, "5 İleri Manuel", 14.2, 160, 5.4, 0.92],
  ["0.9 TCe 90 HP Easy-R", "Benzin", 90, 135, 898, "5 İleri Robotize", 12.0, 173, 5.1, 1.03],
]);
addEng("renault-taliant", "Taliant", [["1.0 TCe 90 HP", "Benzin", 90, 160, 999, "6 İleri Manuel", 11.7, 180, 5.2, 0.95]]);
addEng("renault-captur", "Captur 1", [["1.5 dCi 110 HP", "Dizel", 110, 260, 1461, "6 İleri Manuel", 11.4, 175, 4.1, 1.05]]);
addEng("renault-captur", "Captur 2", [
  ["1.5 Blue dCi 115 HP EDC", "Dizel", 115, 260, 1461, "7 İleri EDC", 10.5, 185, 4.5, 1.1],
  ["1.3 TCe 155 HP EDC", "Benzin", 155, 270, 1333, "7 İleri EDC", 8.6, 202, 6.0, 1.1],
  ["1.6 E-Tech Plug-in 160 HP", "Plug-in Hibrit", 160, 205, 1598, "Multi-mode Otomatik", 10.1, 173, 1.4, 1.25],
]);
addEng("dacia-sandero", "Sandero 2", [
  ["1.0 SCe 75 HP", "Benzin", 75, 97, 998, "5 İleri Manuel", 14.2, 158, 5.2, 0.95],
  ["0.9 TCe 90 HP Easy-R", "Benzin", 90, 140, 898, "5 İleri Robotize", 12.0, 175, 5.0, 1.03],
  ["1.5 dCi 90 HP Easy-R", "Dizel", 90, 220, 1461, "5 İleri Robotize", 12.8, 168, 3.6, 1.1],
]);
addEng("dacia-sandero", "Sandero 3", [["1.0 TCe 90 HP", "Benzin", 90, 160, 999, "6 İleri Manuel", 11.7, 178, 5.2, 0.97]]);
addEng("toyota-auris", "Auris 2", [
  ["1.6 Valvematic 132 HP Multidrive S", "Benzin", 132, 160, 1598, "CVT", 10.7, 195, 6.0, 1.03],
  ["1.2 Turbo 116 HP", "Benzin", 116, 185, 1197, "6 İleri Manuel", 10.1, 200, 4.9, 1.0],
]);
addEng("toyota-yaris", "Yaris 3", [
  ["1.33 99 HP Multidrive S", "Benzin", 99, 125, 1329, "CVT", 12.3, 175, 5.0, 1.04],
  ["1.5 111 HP", "Benzin", 111, 136, 1496, "6 İleri Manuel", 11.0, 175, 5.1, 1.02],
  ["1.4 D-4D 90 HP", "Dizel", 90, 205, 1364, "6 İleri Manuel", 10.8, 175, 3.6, 1.05],
]);
addEng("toyota-yaris", "Yaris 4", [["1.5 125 HP", "Benzin", 125, 153, 1490, "6 İleri Manuel", 9.7, 180, 5.4, 0.97]]);
addEng("toyota-chr", "C-HR 1", [["1.2 Turbo 116 HP", "Benzin", 116, 185, 1197, "6 İleri Manuel", 10.9, 190, 6.3, 0.95]]);
addEng("honda-city", "City (7. nesil)", [["1.5 i-VTEC 121 HP", "Benzin", 121, 145, 1498, "6 İleri Manuel", 10.4, 190, 5.6, 0.96]]);
addEng("honda-hrv", "HR-V 2", [["1.6 i-DTEC 120 HP", "Dizel", 120, 300, 1597, "6 İleri Manuel", 10.0, 192, 4.1, 1.08]]);
addEng("vw-polo", "Polo 5 (6R)", [
  ["1.4 TDI 90 HP", "Dizel", 90, 230, 1422, "5 İleri Manuel", 10.9, 182, 3.4, 1.05],
  ["1.0 75 HP", "Benzin", 75, 95, 999, "5 İleri Manuel", 14.3, 172, 4.7, 0.93],
  ["1.2 TSI 90 HP DSG", "Benzin", 90, 160, 1197, "7 İleri DSG", 10.8, 184, 4.8, 1.05],
]);
addEng("vw-polo", "Polo 6 (AW)", [
  ["1.0 TSI 95 HP", "Benzin", 95, 175, 999, "5 İleri Manuel", 10.8, 187, 4.6, 0.97],
  ["1.6 TDI 95 HP DSG", "Dizel", 95, 250, 1598, "7 İleri DSG", 11.3, 187, 4.0, 1.1],
  ["1.0 TSI 110 HP DSG", "Benzin", 110, 200, 999, "7 İleri DSG", 9.8, 200, 5.0, 1.07],
]);
addEng("vw-jetta", "Jetta 6", [
  ["1.6 TDI 105 HP", "Dizel", 105, 250, 1598, "5 İleri Manuel", 11.5, 190, 4.3, 1.0],
  ["1.4 TSI 125 HP DSG", "Benzin", 125, 200, 1395, "7 İleri DSG", 9.6, 207, 5.4, 1.02],
  ["2.0 TDI 140 HP DSG", "Dizel", 140, 320, 1968, "6 İleri DSG", 9.5, 210, 4.9, 1.1],
]);
addEng("vw-tiguan", "Tiguan 1", [
  ["1.4 TSI 160 HP 4Motion", "Benzin", 160, 240, 1390, "6 İleri Manuel", 9.6, 200, 8.4, 1.02],
  ["2.0 TDI 110 HP", "Dizel", 110, 280, 1968, "6 İleri Manuel", 11.9, 175, 5.3, 0.97],
]);
addEng("vw-tiguan", "Tiguan 2", [
  ["1.4 TSI 125 HP", "Benzin", 125, 200, 1395, "6 İleri Manuel", 10.5, 190, 6.0, 0.9],
  ["1.4 TSI 150 HP DSG", "Benzin", 150, 250, 1395, "6 İleri DSG", 9.2, 200, 6.3, 0.98],
  ["2.0 TDI 200 HP 4Motion DSG", "Dizel", 200, 400, 1968, "7 İleri DSG", 7.4, 216, 6.0, 1.22],
]);
addEng("vw-tiguan", "Tiguan 3", [
  ["2.0 TDI 150 HP DSG", "Dizel", 150, 360, 1968, "7 İleri DSG", 9.3, 207, 5.3, 1.08],
  ["1.5 eHybrid 272 HP", "Plug-in Hibrit", 272, 400, 1498, "6 İleri DSG", 7.4, 205, 0.5, 1.3],
]);
addEng("vw-troc", "T-Roc", [
  ["2.0 TDI 150 HP 4Motion DSG", "Dizel", 150, 340, 1968, "7 İleri DSG", 8.4, 205, 5.0, 1.15],
  ["1.6 TDI 115 HP", "Dizel", 115, 250, 1598, "6 İleri Manuel", 10.0, 187, 4.5, 1.02],
]);
addEng("vw-caddy", "Caddy 3", [
  ["1.6 TDI 102 HP DSG", "Dizel", 102, 250, 1598, "7 İleri DSG", 13.2, 168, 5.8, 1.06],
  ["1.2 TSI 105 HP", "Benzin", 105, 175, 1197, "6 İleri Manuel", 12.1, 175, 6.6, 0.95],
  ["1.9 TDI 105 HP", "Dizel", 105, 250, 1896, "5 İleri Manuel", 13.5, 165, 6.3, 0.98],
]);
addEng("vw-caddy", "Caddy 5", [
  ["2.0 TDI 102 HP", "Dizel", 102, 280, 1968, "6 İleri Manuel", 12.8, 170, 5.1, 0.93],
  ["1.5 TSI 114 HP", "Benzin", 114, 220, 1498, "6 İleri Manuel", 11.4, 182, 6.6, 0.9],
]);
addEng("hyundai-accent", "Accent Blue", [["1.6 CRDi 136 HP Otomatik", "Dizel", 136, 260, 1582, "6 İleri Otomatik", 10.9, 190, 5.4, 1.15]]);
addEng("hyundai-accent", "Accent Era", [["1.6 112 HP Otomatik", "Benzin", 112, 145, 1599, "4 İleri Otomatik", 11.9, 180, 7.8, 1.03]]);
addEng("hyundai-i30", "i30 (PD)", [
  ["1.6 CRDi 116 HP DCT", "Dizel", 116, 280, 1598, "7 İleri DCT", 11.2, 192, 4.2, 1.1],
  ["1.4 MPI 100 HP", "Benzin", 100, 134, 1368, "6 İleri Manuel", 12.5, 185, 6.0, 0.93],
]);
addEng("hyundai-i30", "i30 (GD)", [["1.4 CVVT 100 HP", "Benzin", 100, 134, 1396, "6 İleri Manuel", 12.7, 182, 6.0, 0.92]]);
addEng("hyundai-elantra", "Elantra (CN7)", [["1.6 MPI 123 HP", "Benzin", 123, 154, 1598, "6 İleri Manuel", 10.4, 200, 6.2, 0.95]]);
addEng("hyundai-elantra", "Elantra (AD)", [["1.6 MPI 128 HP", "Benzin", 128, 155, 1591, "6 İleri Manuel", 10.5, 200, 6.6, 0.95]]);
addEng("hyundai-bayon", "Bayon", [
  ["1.0 T-GDI 100 HP", "Benzin", 100, 172, 998, "6 İleri Manuel", 11.0, 183, 5.2, 0.97],
  ["1.2 MPI 84 HP", "Benzin", 84, 118, 1197, "5 İleri Manuel", 13.9, 165, 5.4, 0.88],
]);
addEng("ford-fiesta", "Fiesta 6", [
  ["1.6 TDCi 95 HP", "Dizel", 95, 205, 1560, "5 İleri Manuel", 11.9, 180, 3.7, 1.05],
  ["1.0 EcoBoost 100 HP", "Benzin", 100, 170, 999, "5 İleri Manuel", 11.2, 180, 4.3, 1.0],
  ["1.4 Duratec 96 HP Otomatik", "Benzin", 96, 128, 1388, "4 İleri Otomatik", 13.9, 168, 7.0, 1.0],
]);
addEng("ford-fiesta", "Fiesta 7", [
  ["1.5 TDCi 85 HP", "Dizel", 85, 215, 1499, "6 İleri Manuel", 12.5, 175, 3.6, 1.05],
  ["1.0 EcoBoost 100 HP", "Benzin", 100, 170, 999, "6 İleri Manuel", 10.5, 183, 4.9, 1.0],
]);
addEng("ford-kuga", "Kuga 2", [
  ["1.5 TDCi 120 HP", "Dizel", 120, 300, 1499, "6 İleri Manuel", 12.2, 180, 4.4, 1.02],
  ["2.0 TDCi 150 HP 4x4", "Dizel", 150, 370, 1997, "6 İleri Manuel", 10.0, 196, 5.2, 1.08],
  ["1.6 EcoBoost 182 HP 4x4 Otomatik", "Benzin", 182, 240, 1596, "6 İleri Otomatik", 9.7, 205, 7.7, 1.05],
]);
addEng("ford-kuga", "Kuga 3", [
  ["1.5 EcoBoost 150 HP", "Benzin", 150, 240, 1497, "6 İleri Manuel", 9.7, 200, 6.4, 0.93],
  ["2.5 PHEV 225 HP", "Plug-in Hibrit", 225, 400, 2488, "e-CVT", 9.2, 200, 1.2, 1.15],
]);
addEng("ford-puma", "Puma", [
  ["1.0 EcoBoost 125 HP mHEV", "Hafif Hibrit", 125, 210, 999, "6 İleri Manuel", 9.8, 191, 5.3, 0.93],
  ["1.0 EcoBoost 155 HP mHEV DCT", "Hafif Hibrit", 155, 240, 999, "7 İleri DCT", 9.0, 205, 5.6, 1.08],
]);
addEng("peugeot-301", "301", [
  ["1.6 VTi 115 HP Otomatik", "Benzin", 115, 150, 1587, "6 İleri Otomatik", 11.6, 188, 6.5, 1.05],
  ["1.6 BlueHDi 100 HP", "Dizel", 100, 254, 1560, "5 İleri Manuel", 10.9, 188, 3.9, 1.08],
]);
addEng("peugeot-207", "207", [
  ["1.6 HDi 90 HP", "Dizel", 90, 215, 1560, "5 İleri Manuel", 11.7, 180, 4.5, 1.05],
  ["1.4 VTi 95 HP", "Benzin", 95, 136, 1397, "5 İleri Manuel", 12.2, 184, 6.0, 1.0],
]);
addEng("peugeot-308", "308 (T7)", [
  ["1.6 VTi 120 HP Otomatik", "Benzin", 120, 160, 1598, "4 İleri Otomatik", 11.6, 190, 7.9, 1.03],
  ["1.6 HDi 90 HP", "Dizel", 90, 215, 1560, "5 İleri Manuel", 12.6, 180, 4.8, 1.0],
]);
addEng("peugeot-308", "308 (T9)", [
  ["1.6 BlueHDi 120 HP EAT6", "Dizel", 120, 300, 1560, "6 İleri Otomatik", 10.3, 200, 3.9, 1.05],
  ["1.2 PureTech 110 HP", "Benzin", 110, 205, 1199, "5 İleri Manuel", 11.1, 188, 4.6, 0.92],
  ["1.6 e-HDi 115 HP ETG6", "Dizel", 115, 270, 1560, "6 İleri Robotize", 11.7, 190, 3.8, 1.0],
]);
addEng("peugeot-308", "308 (P5)", [["1.5 BlueHDi 130 HP EAT8", "Dizel", 130, 300, 1499, "8 İleri Otomatik", 10.6, 206, 4.6, 1.06]]);
addEng("peugeot-2008", "2008 (1. nesil)", [
  ["1.2 PureTech 82 HP", "Benzin", 82, 118, 1199, "5 İleri Manuel", 13.5, 170, 4.9, 0.9],
  ["1.6 e-HDi 92 HP", "Dizel", 92, 230, 1560, "5 İleri Manuel", 12.3, 179, 4.0, 1.02],
]);
addEng("peugeot-2008", "2008 (2. nesil)", [
  ["1.5 BlueHDi 130 HP EAT8", "Dizel", 130, 300, 1499, "8 İleri Otomatik", 9.6, 200, 4.4, 1.08],
  ["1.2 PureTech 100 HP", "Benzin", 100, 205, 1199, "6 İleri Manuel", 10.9, 188, 5.4, 0.9],
]);
addEng("opel-astra", "Astra J", [
  ["1.4 Turbo 140 HP Otomatik", "Benzin", 140, 200, 1364, "6 İleri Otomatik", 10.5, 200, 6.6, 1.04],
  ["1.6 CDTI 110 HP", "Dizel", 110, 300, 1598, "6 İleri Manuel", 11.8, 190, 3.9, 1.02],
]);
addEng("opel-astra", "Astra K", [
  ["1.6 CDTI 136 HP Otomatik", "Dizel", 136, 320, 1598, "6 İleri Otomatik", 9.9, 205, 4.4, 1.08],
  ["1.0 Turbo 105 HP", "Benzin", 105, 170, 999, "5 İleri Manuel", 11.2, 196, 4.4, 0.92],
  ["1.4 Turbo 125 HP", "Benzin", 125, 245, 1399, "6 İleri Manuel", 9.9, 205, 5.0, 0.96],
]);
addEng("opel-astra", "Astra L", [
  ["1.2 Turbo 110 HP", "Benzin", 110, 205, 1199, "6 İleri Manuel", 10.7, 200, 5.4, 0.9],
  ["1.6 Plug-in Hybrid 180 HP", "Plug-in Hibrit", 180, 360, 1598, "8 İleri Otomatik", 7.7, 225, 1.1, 1.25],
]);
addEng("opel-insignia", "Insignia A", [
  ["1.6 CDTI 136 HP", "Dizel", 136, 320, 1598, "6 İleri Manuel", 10.9, 205, 4.3, 1.0],
  ["1.4 Turbo 140 HP", "Benzin", 140, 200, 1364, "6 İleri Manuel", 10.9, 205, 6.0, 0.93],
]);
addEng("skoda-fabia", "Fabia 3", [
  ["1.2 TSI 110 HP", "Benzin", 110, 175, 1197, "6 İleri Manuel", 9.4, 196, 4.8, 1.03],
  ["1.0 TSI 110 HP DSG", "Benzin", 110, 200, 999, "7 İleri DSG", 9.7, 196, 4.6, 1.08],
]);
addEng("skoda-fabia", "Fabia 2", [["1.2 TSI 105 HP", "Benzin", 105, 175, 1197, "6 İleri Manuel", 10.1, 192, 5.2, 1.05]]);
addEng("skoda-superb", "Superb 3", [
  ["1.4 TSI 150 HP DSG", "Benzin", 150, 250, 1395, "7 İleri DSG", 8.6, 220, 5.4, 0.98],
  ["2.0 TDI 150 HP DSG", "Dizel", 150, 340, 1968, "6 İleri DSG", 8.9, 218, 4.4, 1.05],
]);
addEng("skoda-superb", "Superb 4", [["2.0 TDI 150 HP DSG", "Dizel", 150, 360, 1968, "7 İleri DSG", 9.1, 222, 4.8, 1.06]]);
addEng("skoda-superb", "Superb 2", [["1.8 TSI 160 HP DSG", "Benzin", 160, 250, 1798, "7 İleri DSG", 8.6, 220, 7.5, 1.05]]);
addEng("skoda-kodiaq", "Kodiaq 1", [
  ["1.4 TSI 150 HP DSG", "Benzin", 150, 250, 1395, "6 İleri DSG", 9.7, 198, 7.0, 0.97],
  ["2.0 TDI 190 HP 4x4 DSG", "Dizel", 190, 400, 1968, "7 İleri DSG", 8.6, 210, 5.7, 1.18],
]);
addEng("skoda-kodiaq", "Kodiaq 2", [["2.0 TDI 150 HP DSG", "Dizel", 150, 360, 1968, "7 İleri DSG", 9.4, 207, 5.3, 1.06]]);
addEng("seat-leon", "Leon 3", [
  ["1.6 TDI 110 HP", "Dizel", 110, 250, 1598, "5 İleri Manuel", 10.4, 192, 3.8, 1.02],
  ["1.0 TSI 115 HP DSG", "Benzin", 115, 200, 999, "7 İleri DSG", 9.9, 200, 4.6, 1.02],
  ["1.5 TSI 150 HP DSG", "Benzin", 150, 250, 1498, "7 İleri DSG", 8.3, 215, 5.2, 1.08],
]);
addEng("seat-leon", "Leon 4", [["2.0 TDI 150 HP DSG", "Dizel", 150, 360, 1968, "7 İleri DSG", 8.4, 220, 4.4, 1.1]]);
addEng("seat-ibiza", "Ibiza 5 (KJ)", [
  ["1.0 TSI 95 HP", "Benzin", 95, 175, 999, "5 İleri Manuel", 10.6, 187, 4.7, 0.97],
  ["1.6 TDI 95 HP", "Dizel", 95, 250, 1598, "5 İleri Manuel", 11.4, 183, 3.9, 1.05],
]);
addEng("audi-a3", "A3 (8V)", [
  ["1.0 TFSI 116 HP S tronic", "Benzin", 116, 200, 999, "7 İleri S tronic", 9.9, 206, 4.4, 0.95],
  ["2.0 TDI 150 HP S tronic", "Dizel", 150, 340, 1968, "6 İleri S tronic", 8.4, 215, 4.3, 1.12],
]);
addEng("audi-a3", "A3 (8Y)", [
  ["30 TFSI 110 HP S tronic", "Hafif Hibrit", 110, 200, 999, "7 İleri S tronic", 10.6, 202, 5.0, 0.92],
  ["30 TDI 116 HP S tronic", "Dizel", 116, 300, 1968, "7 İleri S tronic", 10.2, 206, 4.1, 1.0],
]);
addEng("audi-a4", "A4 (B9)", [["35 TDI 163 HP S tronic", "Dizel", 163, 380, 1968, "7 İleri S tronic", 8.6, 225, 4.6, 0.97]]);
addEng("bmw-5", "5 Serisi G30", [["520d xDrive 190 HP", "Dizel", 190, 400, 1995, "8 İleri Otomatik", 7.6, 235, 5.0, 1.07], ["530e 252 HP", "Plug-in Hibrit", 252, 420, 1998, "8 İleri Otomatik", 6.1, 235, 1.7, 1.12]]);
addEng("bmw-1", "1 Serisi F20", [["118d 150 HP", "Dizel", 150, 320, 1995, "8 İleri Otomatik", 8.1, 212, 4.1, 1.05]]);
addEng("bmw-1", "1 Serisi F40/F70", [["116d 116 HP DCT", "Dizel", 116, 270, 1496, "7 İleri DCT", 10.3, 200, 4.3, 1.02]]);
addEng("mercedes-a", "A Serisi W177", [["A180d 116 HP 8G-DCT", "Dizel", 116, 260, 1461, "8 İleri DCT", 10.5, 202, 4.2, 1.0]]);
addEng("mercedes-a", "A Serisi W176", [["A200 156 HP 7G-DCT", "Benzin", 156, 250, 1595, "7 İleri DCT", 8.3, 224, 5.8, 1.08]]);
addEng("mercedes-e", "E Serisi W213", [["E220d 194 HP", "Dizel", 194, 400, 1950, "9G-Tronic", 7.3, 240, 4.4, 1.1]]);
addEng("citroen-c3", "C3 (3. nesil)", [
  ["1.5 BlueHDi 100 HP", "Dizel", 100, 250, 1499, "5 İleri Manuel", 10.6, 185, 3.9, 1.08],
  ["1.2 PureTech 110 HP", "Benzin", 110, 205, 1199, "6 İleri Manuel", 9.3, 188, 5.0, 1.04],
]);
addEng("citroen-c4", "C4 (3. nesil)", [
  ["1.2 PureTech 130 HP", "Benzin", 130, 230, 1199, "6 İleri Manuel", 9.4, 203, 5.6, 0.93],
  ["ë-C4 136 HP", "Elektrik", 136, 260, 0, "Tek Vites", 9.7, 150, 15.7, 1.3],
]);
addEng("nissan-qashqai", "Qashqai J10", [["1.6 dCi 130 HP", "Dizel", 130, 320, 1598, "6 İleri Manuel", 10.3, 190, 4.6, 1.08]]);
addEng("nissan-qashqai", "Qashqai J11", [
  ["1.3 DIG-T 160 HP DCT", "Benzin", 160, 270, 1332, "7 İleri DCT", 9.9, 200, 6.2, 1.07],
  ["1.6 dCi 130 HP", "Dizel", 130, 320, 1598, "6 İleri Manuel", 9.9, 190, 4.4, 1.05],
  ["1.5 dCi 115 HP DCT", "Dizel", 115, 260, 1461, "7 İleri DCT", 11.9, 182, 4.5, 1.08],
]);
addEng("nissan-juke", "Juke F15", [
  ["1.2 DIG-T 115 HP", "Benzin", 115, 190, 1197, "6 İleri Manuel", 10.8, 178, 5.6, 0.98],
  ["1.6 DIG-T 190 HP", "Benzin", 190, 240, 1618, "6 İleri Manuel", 8.0, 215, 6.9, 1.15],
]);
addEng("nissan-juke", "Juke F16", [["1.0 DIG-T 114 HP", "Benzin", 114, 200, 999, "6 İleri Manuel", 10.4, 180, 5.6, 0.94]]);
addEng("kia-rio", "Rio (YB)", [
  ["1.2 MPI 84 HP", "Benzin", 84, 122, 1248, "5 İleri Manuel", 13.1, 173, 5.3, 0.9],
  ["1.4 CRDi 90 HP", "Dizel", 90, 240, 1396, "6 İleri Manuel", 12.0, 172, 3.8, 1.05],
]);
addEng("kia-ceed", "Ceed (CD)", [
  ["1.6 CRDi 136 HP DCT", "Dizel", 136, 280, 1598, "7 İleri DCT", 10.6, 200, 4.4, 1.12],
  ["1.4 MPI 100 HP", "Benzin", 100, 134, 1368, "6 İleri Manuel", 12.2, 183, 5.9, 0.92],
]);
addEng("kia-stonic", "Stonic", [
  ["1.2 MPI 84 HP", "Benzin", 84, 122, 1248, "5 İleri Manuel", 13.6, 168, 5.4, 0.9],
  ["1.0 T-GDI 100 HP", "Benzin", 100, 172, 998, "6 İleri Manuel", 11.2, 180, 5.0, 0.97],
]);
addEng("mazda-3", "Mazda 3 (BP)", [["2.0 Skyactiv-G 122 HP", "Hafif Hibrit", 122, 213, 1998, "6 İleri Manuel", 10.4, 197, 5.6, 0.95]]);
addEng("mazda-3", "Mazda 3 (BK/BL)", [["1.6 MZ-CD 109 HP", "Dizel", 109, 240, 1560, "5 İleri Manuel", 11.4, 185, 4.7, 1.05]]);
addEng("mg-zs", "ZS", [["1.0 T-GDI 111 HP Otomatik", "Benzin", 111, 160, 999, "6 İleri Otomatik", 12.4, 180, 6.4, 1.05]]);

addGen("mazda-3", G("Mazda 3 (BM)", 2014, 2018, 1500000, "Mazda 3 BM 2015 sedan", [4580, 1795, 1450, 2700, 419, 1280, 51],
  [["1.5 Skyactiv-G 100 HP", "Benzin", 100, 150, 1496, "6 İleri Manuel", 11.6, 182, 5.1, 0.95], ["2.0 Skyactiv-G 120 HP Otomatik", "Benzin", 120, 210, 1998, "6 İleri Otomatik", 10.4, 195, 5.9, 1.05], ["1.5 Skyactiv-D 105 HP", "Dizel", 105, 270, 1499, "6 İleri Manuel", 11.0, 185, 3.8, 1.08]], "Mazda3"));

// ---------------- Yeni modeller ----------------
CARS.push(
  M("renault-kangoo", "Renault", "Kangoo", "MPV", "Hafif ticari", "Fransa / Fas", [5, 4, 5], 0.05,
    ["Esnaf ve ailelerde çok aranır, çok hızlı satılır", "Geniş iç hacim, sürgülü kapı", "1.5 dCi ekonomik ve parçası ucuz"], ["Sürüş konforu ve ses yalıtımı zayıf", "Ticari kullanım geçmişi yaygın", "Donanım sade"],
    [G("Kangoo 2", 2008, 2020, 1250000, "Renault Kangoo II front", [4213, 1829, 1803, 2697, 660, 1390, 60],
      [["1.5 dCi 75 HP", "Dizel", 75, 180, 1461, "5 İleri Manuel", 17.5, 150, 5.2, 0.95], ["1.5 dCi 90 HP", "Dizel", 90, 200, 1461, "5 İleri Manuel", 14.6, 160, 5.1, 1.0], ["1.5 dCi 110 HP", "Dizel", 110, 240, 1461, "6 İleri Manuel", 12.5, 170, 5.0, 1.06], ["1.6 16V 105 HP", "Benzin", 105, 148, 1598, "5 İleri Manuel", 12.9, 170, 8.0, 0.9]], "Renault_Kangoo"),
     G("Kangoo 3", 2021, 2026, 1900000, "Renault Kangoo 2021 front", [4486, 1860, 1838, 2716, 775, 1570, 54],
      [["1.5 Blue dCi 95 HP", "Dizel", 95, 260, 1461, "6 İleri Manuel", 14.6, 166, 5.2, 0.97], ["1.5 Blue dCi 115 HP", "Dizel", 115, 270, 1461, "6 İleri Manuel", 12.8, 172, 5.4, 1.02], ["1.3 TCe 130 HP EDC", "Benzin", 130, 240, 1333, "7 İleri EDC", 11.4, 183, 7.1, 1.05]], "Renault_Kangoo")]),
  M("fiat-fiorino", "Fiat", "Fiorino Combi", "MPV", "Hafif ticari", "Türkiye (Bursa)", [5, 4, 5], 0.05,
    ["Türkiye'nin en çok satan hafif ticarilerinden; çok likit", "Yerli üretim, parça çok ucuz", "Düşük tüketim"], ["Dar iç mekan, sert sürüş", "Ağır yükte performans zayıf", "Ticari yıpranma sık"],
    [G("Fiorino", 2008, 2026, 1250000, "Fiat Fiorino Combi front", [3864, 1716, 1721, 2513, 360, 1190, 45],
      [["1.3 Multijet 75 HP", "Dizel", 75, 190, 1248, "5 İleri Manuel", 16.6, 155, 4.5, 0.97], ["1.3 Multijet 80 HP", "Dizel", 80, 200, 1248, "5 İleri Manuel", 15.8, 156, 4.3, 1.0], ["1.3 Multijet 95 HP", "Dizel", 95, 200, 1248, "5 İleri Manuel", 13.8, 162, 4.3, 1.05], ["1.4 Fire 77 HP", "Benzin", 77, 115, 1368, "5 İleri Manuel", 15.2, 156, 7.0, 0.9], ["1.3 Multijet 80 HP Dualogic", "Dizel", 80, 190, 1248, "5 İleri Robotize", 16.2, 155, 4.3, 1.02]], "Fiat_Fiorino")]),
  M("peugeot-rifter", "Peugeot", "Partner Tepee / Rifter", "MPV", "Hafif ticari", "İspanya", [4, 3, 4], 0.055,
    ["Aile için geniş ve pratik", "BlueHDi motorlar ekonomik", "Yüksek oturuş"], ["1.6 HDi'de turbo/enjektör masrafı", "Malzeme kalitesi orta", "Arka koltuklar ağır"],
    [G("Partner Tepee", 2008, 2018, 1300000, "Peugeot Partner Tepee front", [4380, 1810, 1801, 2728, 675, 1450, 60],
      [["1.6 HDi 75 HP", "Dizel", 75, 185, 1560, "5 İleri Manuel", 16.0, 155, 5.6, 0.95], ["1.6 HDi 92 HP", "Dizel", 92, 215, 1560, "5 İleri Manuel", 13.5, 165, 5.5, 1.0], ["1.6 BlueHDi 100 HP", "Dizel", 100, 254, 1560, "5 İleri Manuel", 12.8, 168, 4.6, 1.05], ["1.6 e-HDi 115 HP ETG6", "Dizel", 115, 270, 1560, "6 İleri Robotize", 12.1, 175, 4.8, 1.08]], "Peugeot_Partner"),
     G("Rifter", 2019, 2026, 1950000, "Peugeot Rifter front", [4403, 1848, 1874, 2785, 775, 1460, 50],
      [["1.5 BlueHDi 100 HP", "Dizel", 100, 250, 1499, "6 İleri Manuel", 12.5, 168, 4.9, 1.0], ["1.5 BlueHDi 130 HP EAT8", "Dizel", 130, 300, 1499, "8 İleri Otomatik", 10.5, 184, 5.2, 1.12], ["1.2 PureTech 110 HP", "Benzin", 110, 205, 1199, "6 İleri Manuel", 11.9, 170, 6.5, 0.94]], "Peugeot_Rifter")]),
  M("citroen-berlingo", "Citroën", "Berlingo", "MPV", "Hafif ticari", "İspanya", [4, 3, 4], 0.055,
    ["Aile ve esnaf için çok yönlü", "Geniş bagaj, çok sayıda saklama alanı", "Kolay satılır"], ["1.6 HDi turbo/enjektör masrafı", "Konfor sınırlı", "Ticari geçmiş riski"],
    [G("Berlingo 2", 2008, 2018, 1250000, "Citroën Berlingo II front", [4380, 1810, 1801, 2728, 675, 1450, 60],
      [["1.6 HDi 75 HP", "Dizel", 75, 185, 1560, "5 İleri Manuel", 16.0, 155, 5.6, 0.95], ["1.6 HDi 92 HP", "Dizel", 92, 215, 1560, "5 İleri Manuel", 13.5, 165, 5.5, 1.0], ["1.6 BlueHDi 100 HP", "Dizel", 100, 254, 1560, "5 İleri Manuel", 12.8, 168, 4.6, 1.05]], "Citroën_Berlingo"),
     G("Berlingo 3", 2019, 2026, 1900000, "Citroën Berlingo 2018 front", [4403, 1848, 1849, 2785, 775, 1430, 50],
      [["1.5 BlueHDi 100 HP", "Dizel", 100, 250, 1499, "6 İleri Manuel", 12.5, 168, 4.9, 1.0], ["1.5 BlueHDi 130 HP EAT8", "Dizel", 130, 300, 1499, "8 İleri Otomatik", 10.5, 184, 5.2, 1.12], ["1.2 PureTech 110 HP", "Benzin", 110, 205, 1199, "6 İleri Manuel", 11.9, 170, 6.5, 0.94]], "Citroën_Berlingo")]),
  M("ford-courier", "Ford", "Tourneo Courier", "MPV", "Hafif ticari", "Türkiye (Kocaeli/Craiova)", [5, 3, 4], 0.05,
    ["Yerli üretim, çok kolay satılır", "Kompakt ama ferah", "Ekonomik dizel"], ["1.0 EcoBoost'ta soğutma/kayış riski", "Arka sürgülü kapı tek taraf", "Ses yalıtımı zayıf"],
    [G("Tourneo Courier 1", 2014, 2023, 1250000, "Ford Tourneo Courier 2014 front", [4157, 1764, 1726, 2489, 708, 1250, 48],
      [["1.5 TDCi 75 HP", "Dizel", 75, 190, 1499, "5 İleri Manuel", 16.2, 159, 4.2, 0.95], ["1.5 TDCi 95 HP", "Dizel", 95, 215, 1499, "5 İleri Manuel", 13.4, 168, 4.1, 1.02], ["1.0 EcoBoost 100 HP", "Benzin", 100, 170, 999, "5 İleri Manuel", 13.2, 173, 5.5, 0.95]], "Ford_Transit_Courier"),
     G("Tourneo Courier 2", 2024, 2026, 1700000, "Ford Tourneo Courier 2023 front", [4337, 1800, 1815, 2715, 570, 1370, 45],
      [["1.5 EcoBlue 100 HP", "Dizel", 100, 260, 1499, "6 İleri Manuel", 12.5, 170, 5.0, 1.02], ["1.0 EcoBoost 125 HP DCT", "Benzin", 125, 200, 999, "7 İleri DCT", 11.0, 180, 6.1, 1.05], ["E-Tourneo Courier 136 HP", "Elektrik", 136, 290, 0, "Tek Vites", 10.0, 150, 17.5, 1.35]], "Ford_Transit_Courier")]),
  M("ford-connect", "Ford", "Tourneo Connect", "MPV", "Hafif ticari", "Türkiye (Kocaeli)", [5, 3, 4], 0.05,
    ["Yerli üretim, esnafın tercihi", "Geniş hacim", "Kolay satılır"], ["Powershift/TDCi masrafları", "Konfor orta", "Ticari yıpranma"],
    [G("Tourneo Connect 2", 2014, 2021, 1400000, "Ford Tourneo Connect 2014 front", [4418, 1835, 1847, 2662, 1029, 1520, 60],
      [["1.5 TDCi 100 HP", "Dizel", 100, 250, 1499, "6 İleri Manuel", 13.8, 167, 4.9, 1.0], ["1.5 TDCi 120 HP Powershift", "Dizel", 120, 270, 1499, "6 İleri Powershift", 12.5, 175, 5.0, 1.08], ["1.6 TDCi 95 HP", "Dizel", 95, 230, 1560, "5 İleri Manuel", 14.5, 163, 5.2, 0.97]], "Ford_Transit_Connect")]),
  M("dacia-jogger", "Dacia", "Jogger", "MPV", "C-MPV", "Romanya", [4, 4, 5], 0.055,
    ["7 koltuk seçeneği, segmentin en uygun fiyatlısı", "LPG'li versiyon çok ekonomik", "Parça ucuz"], ["Malzeme kalitesi basit", "Performans orta", "Güvenlik puanı düşük (Euro NCAP 1 yıldız)"],
    [G("Jogger", 2022, 2026, 1700000, "Dacia Jogger front", [4547, 1784, 1632, 2897, 708, 1200, 50],
      [["1.0 TCe 110 HP", "Benzin", 110, 200, 999, "6 İleri Manuel", 11.2, 183, 5.7, 1.0], ["1.0 ECO-G 100 HP LPG", "Benzin/LPG", 100, 170, 999, "6 İleri Manuel", 12.3, 175, 5.9, 0.97], ["1.6 Hybrid 140 HP", "Hibrit", 140, 205, 1598, "Multi-mode Otomatik", 10.1, 168, 4.9, 1.12]], "Dacia_Jogger")]),
  M("dacia-lodgy", "Dacia", "Lodgy", "MPV", "C-MPV", "Fas", [3, 4, 5], 0.06,
    ["7 kişilik en ucuz seçeneklerden", "1.5 dCi çok ekonomik", "Parça ucuz"], ["Konfor ve yalıtım zayıf", "Güvenlik donanımı az", "Üretimden kalktı"],
    [G("Lodgy", 2013, 2021, 1150000, "Dacia Lodgy front", [4498, 1751, 1682, 2810, 827, 1260, 50],
      [["1.5 dCi 90 HP", "Dizel", 90, 200, 1461, "5 İleri Manuel", 13.4, 163, 4.4, 1.0], ["1.5 dCi 110 HP", "Dizel", 110, 240, 1461, "6 İleri Manuel", 11.6, 175, 4.4, 1.06], ["1.6 SCe 102 HP LPG", "Benzin/LPG", 102, 145, 1598, "5 İleri Manuel", 12.4, 168, 7.6, 0.92]], "Dacia_Lodgy")]),
  M("toyota-rav4", "Toyota", "RAV4", "SUV", "C-SUV", "Japonya", [4, 5, 3], 0.045,
    ["Hibrit sistem çok güvenilir ve ekonomik", "Değerini çok iyi korur", "Geniş ve konforlu"], ["Fiyatı yüksek", "Hibrit 2.5 sesli hızlanma", "İç malzeme sade"],
    [G("RAV4 (XA40)", 2013, 2018, 2400000, "Toyota RAV4 XA40 front", [4570, 1845, 1660, 2660, 547, 1540, 60],
      [["2.0 152 HP Multidrive S", "Benzin", 152, 195, 1987, "CVT", 10.7, 185, 7.4, 0.95], ["2.0 D-4D 124 HP", "Dizel", 124, 310, 1995, "6 İleri Manuel", 10.5, 180, 5.0, 1.0], ["2.5 Hybrid 197 HP AWD", "Hibrit", 197, 206, 2494, "e-CVT", 8.4, 180, 5.1, 1.12]], "Toyota_RAV4_(XA40)"),
     G("RAV4 (XA50)", 2019, 2026, 3300000, "Toyota RAV4 XA50 front", [4600, 1855, 1685, 2690, 580, 1650, 55],
      [["2.5 Hybrid 218 HP", "Hibrit", 218, 221, 2487, "e-CVT", 8.4, 180, 4.8, 1.0], ["2.5 Hybrid 222 HP AWD-i", "Hibrit", 222, 221, 2487, "e-CVT", 8.1, 180, 5.0, 1.06], ["2.5 Plug-in Hybrid 306 HP", "Plug-in Hibrit", 306, 227, 2487, "e-CVT", 6.0, 180, 1.0, 1.3]], "Toyota_RAV4_(XA50)")]),
  M("hyundai-i10", "Hyundai", "i10", "Hatchback", "A", "Türkiye (İzmit)", [5, 4, 5], 0.05,
    ["Yerli üretim, şehir içi için ideal", "Çok ucuz bakım", "Kolay satılır"], ["Uzun yolda yetersiz", "Arka alan ve bagaj küçük", "Otomatik versiyon yavaş"],
    [G("i10 (IA)", 2014, 2019, 850000, "Hyundai i10 2014 front", [3665, 1660, 1500, 2385, 252, 935, 40],
      [["1.0 66 HP", "Benzin", 66, 95, 998, "5 İleri Manuel", 14.9, 155, 4.7, 0.95], ["1.2 87 HP", "Benzin", 87, 120, 1248, "5 İleri Manuel", 12.3, 171, 4.9, 1.0], ["1.2 87 HP Otomatik", "Benzin", 87, 120, 1248, "4 İleri Otomatik", 13.9, 165, 5.7, 1.06]], "Hyundai_i10"),
     G("i10 (AC3)", 2020, 2026, 1200000, "Hyundai i10 2020 front", [3670, 1680, 1480, 2425, 252, 980, 36],
      [["1.0 MPI 67 HP", "Benzin", 67, 96, 998, "5 İleri Manuel", 14.6, 156, 4.8, 0.95], ["1.2 MPI 84 HP AMT", "Benzin", 84, 118, 1197, "5 İleri Robotize", 15.8, 171, 5.2, 1.04], ["1.2 MPI 84 HP Otomatik", "Benzin", 84, 118, 1197, "4 İleri Otomatik", 13.5, 165, 5.6, 1.06]], "Hyundai_i10")]),
  M("kia-picanto", "Kia", "Picanto", "Hatchback", "A", "Güney Kore", [4, 4, 5], 0.055,
    ["Çok düşük tüketim", "Şehir içi park kolaylığı", "Ucuz bakım"], ["Küçük iç hacim", "Uzun yolda gürültülü", "Otomatik vites yavaş"],
    [G("Picanto (TA)", 2011, 2016, 800000, "Kia Picanto TA front", [3595, 1595, 1480, 2385, 200, 900, 35],
      [["1.0 69 HP", "Benzin", 69, 94, 998, "5 İleri Manuel", 14.4, 153, 4.4, 0.95], ["1.25 85 HP Otomatik", "Benzin", 85, 121, 1248, "4 İleri Otomatik", 13.4, 161, 5.7, 1.05]], "Kia_Picanto"),
     G("Picanto (JA)", 2017, 2026, 1150000, "Kia Picanto JA front", [3595, 1595, 1485, 2400, 255, 935, 35],
      [["1.0 MPI 67 HP", "Benzin", 67, 96, 998, "5 İleri Manuel", 14.3, 161, 4.4, 0.95], ["1.2 MPI 84 HP Otomatik", "Benzin", 84, 122, 1248, "4 İleri Otomatik", 13.7, 161, 5.6, 1.06]], "Kia_Picanto")]),
  M("skoda-scala", "Škoda", "Scala", "Hatchback", "C", "Çekya", [4, 4, 4], 0.055,
    ["Segmentin en geniş bagajlarından (467 L)", "Golf altyapısı daha uygun fiyata", "1.0 TSI ekonomik"], ["DSG kuru kavrama riski", "Arka süspansiyon basit (torsiyon)", "Golf kadar kolay satılmaz"],
    [G("Scala", 2019, 2026, 1900000, "Škoda Scala front", [4362, 1793, 1471, 2649, 467, 1200, 50],
      [["1.0 TSI 110 HP", "Benzin", 110, 200, 999, "6 İleri Manuel", 9.8, 205, 5.0, 0.95], ["1.0 TSI 115 HP DSG", "Benzin", 115, 200, 999, "7 İleri DSG", 9.8, 201, 5.1, 1.0], ["1.5 TSI 150 HP DSG", "Benzin", 150, 250, 1498, "7 İleri DSG", 8.2, 219, 5.6, 1.1]], "Škoda_Scala")]),
  M("skoda-kamiq", "Škoda", "Kamiq", "SUV", "B-SUV", "Çekya", [4, 4, 4], 0.055,
    ["Geniş iç mekan ve bagaj", "Ekonomik TSI motorlar", "Konforlu süspansiyon"], ["DSG kuru kavrama riski", "Sade iç tasarım", "4x4 yok"],
    [G("Kamiq", 2020, 2026, 2000000, "Škoda Kamiq front", [4241, 1793, 1553, 2651, 400, 1230, 50],
      [["1.0 TSI 110 HP", "Benzin", 110, 200, 999, "6 İleri Manuel", 10.0, 193, 5.2, 0.95], ["1.0 TSI 115 HP DSG", "Benzin", 115, 200, 999, "7 İleri DSG", 10.0, 193, 5.4, 1.0], ["1.5 TSI 150 HP DSG", "Benzin", 150, 250, 1498, "7 İleri DSG", 8.4, 211, 5.7, 1.1]], "Škoda_Kamiq")]),
  M("skoda-karoq", "Škoda", "Karoq", "SUV", "C-SUV", "Çekya", [4, 4, 4], 0.055,
    ["Pratik VarioFlex koltuklar", "Geniş bagaj", "Sağlam yol tutuş"], ["Fiyatı yüksek", "DSG/TSI kronikleri", "Arka koltuk ağır"],
    [G("Karoq", 2018, 2026, 2600000, "Škoda Karoq front", [4382, 1841, 1603, 2638, 521, 1350, 50],
      [["1.0 TSI 115 HP", "Benzin", 115, 200, 999, "6 İleri Manuel", 10.6, 187, 5.6, 0.92], ["1.5 TSI 150 HP DSG", "Benzin", 150, 250, 1498, "7 İleri DSG", 8.9, 203, 6.0, 1.0], ["1.6 TDI 115 HP DSG", "Dizel", 115, 250, 1598, "7 İleri DSG", 10.7, 188, 4.6, 1.02], ["2.0 TDI 150 HP 4x4 DSG", "Dizel", 150, 340, 1968, "7 İleri DSG", 8.7, 196, 5.3, 1.12]], "Škoda_Karoq")]),
  M("vw-tcross", "Volkswagen", "T-Cross", "SUV", "B-SUV", "İspanya", [4, 4, 3], 0.055,
    ["Kompakt ama ferah", "Kayar arka koltuk", "Kolay satılır"], ["Sert plastikler", "DSG kuru kavrama", "Fiyatı yüksek"],
    [G("T-Cross", 2019, 2026, 2000000, "Volkswagen T-Cross front", [4108, 1782, 1584, 2551, 455, 1250, 40],
      [["1.0 TSI 95 HP", "Benzin", 95, 175, 999, "5 İleri Manuel", 11.5, 180, 5.4, 0.93], ["1.0 TSI 110 HP DSG", "Benzin", 110, 200, 999, "7 İleri DSG", 10.2, 193, 5.5, 1.0], ["1.5 TSI 150 HP DSG", "Benzin", 150, 250, 1498, "7 İleri DSG", 8.5, 200, 6.0, 1.1]], "Volkswagen_T-Cross")]),
  M("vw-taigo", "Volkswagen", "Taigo", "SUV", "B-SUV", "İspanya", [4, 4, 3], 0.055,
    ["Coupe-SUV tasarım", "Polo altyapısı, ekonomik", "Geniş bagaj (438 L)"], ["Arka tavan alçak", "DSG kuru kavrama", "Pahalı"],
    [G("Taigo", 2022, 2026, 1950000, "Volkswagen Taigo front", [4266, 1757, 1515, 2566, 438, 1200, 40],
      [["1.0 TSI 110 HP DSG", "Benzin", 110, 200, 999, "7 İleri DSG", 10.9, 191, 5.6, 1.0], ["1.5 TSI 150 HP DSG", "Benzin", 150, 250, 1498, "7 İleri DSG", 8.3, 212, 6.0, 1.12]], "Volkswagen_Taigo")]),
  M("seat-arona", "Seat", "Arona", "SUV", "B-SUV", "İspanya", [4, 4, 4], 0.055,
    ["Genç ve sportif tasarım", "Ekonomik TSI motorlar", "Ibiza altyapısı, ucuz bakım"], ["Sert süspansiyon", "Kabin malzemesi sade", "DSG kuru kavrama"],
    [G("Arona", 2018, 2026, 1850000, "SEAT Arona front", [4138, 1780, 1552, 2566, 400, 1180, 40],
      [["1.0 TSI 95 HP", "Benzin", 95, 175, 999, "5 İleri Manuel", 11.2, 182, 5.3, 0.93], ["1.0 TSI 110 HP DSG", "Benzin", 110, 200, 999, "7 İleri DSG", 10.0, 193, 5.5, 1.0], ["1.6 TDI 95 HP", "Dizel", 95, 250, 1598, "5 İleri Manuel", 11.4, 180, 4.2, 1.02]], "SEAT_Arona")]),
  M("seat-ateca", "Seat", "Ateca", "SUV", "C-SUV", "Çekya", [4, 4, 4], 0.055,
    ["Sportif sürüş", "Geniş bagaj", "Tiguan'a göre uygun fiyat"], ["Sert süspansiyon", "Tiguan kadar kolay satılmaz", "DSG riskleri"],
    [G("Ateca", 2017, 2026, 2500000, "SEAT Ateca front", [4363, 1841, 1615, 2638, 510, 1350, 50],
      [["1.0 TSI 115 HP", "Benzin", 115, 200, 999, "6 İleri Manuel", 11.0, 182, 5.8, 0.92], ["1.5 TSI 150 HP DSG", "Benzin", 150, 250, 1498, "7 İleri DSG", 8.5, 201, 6.2, 1.0], ["1.6 TDI 115 HP DSG", "Dizel", 115, 250, 1598, "7 İleri DSG", 11.0, 184, 4.6, 1.02], ["2.0 TDI 150 HP 4Drive DSG", "Dizel", 150, 340, 1968, "7 İleri DSG", 8.5, 196, 5.5, 1.12]], "SEAT_Ateca")]),
  M("cupra-formentor", "Cupra", "Formentor", "SUV", "C-SUV", "İspanya", [4, 4, 3], 0.055,
    ["Çarpıcı tasarım, güçlü motorlar", "Sportif yol tutuş", "Zengin donanım"], ["Sert sürüş", "Multimedya yazılım hataları", "Sigorta/kasko yüksek"],
    [G("Formentor", 2021, 2026, 2900000, "Cupra Formentor front", [4450, 1839, 1511, 2680, 450, 1440, 55],
      [["1.5 TSI 150 HP DSG", "Benzin", 150, 250, 1498, "7 İleri DSG", 8.9, 204, 6.1, 1.0], ["1.4 e-Hybrid 204 HP", "Plug-in Hibrit", 204, 350, 1395, "6 İleri DSG", 7.8, 205, 1.4, 1.2], ["2.0 TSI 310 HP 4Drive", "Benzin", 310, 400, 1984, "7 İleri DSG", 4.9, 250, 8.9, 1.5]], "Cupra_Formentor")]),
  M("opel-mokka", "Opel", "Mokka", "SUV", "B-SUV", "Fransa", [3, 3, 4], 0.06,
    ["Cesur tasarım", "Kompakt ve çevik", "Elektrikli seçenek"], ["1.2 PureTech kronik kayış riski", "Arka alan dar", "İkinci elde orta likidite"],
    [G("Mokka X", 2013, 2019, 1300000, "Opel Mokka 2013 front", [4278, 1777, 1658, 2555, 356, 1300, 52],
      [["1.4 Turbo 140 HP Otomatik", "Benzin", 140, 200, 1364, "6 İleri Otomatik", 10.9, 190, 7.0, 1.0], ["1.6 CDTI 136 HP", "Dizel", 136, 320, 1598, "6 İleri Manuel", 9.9, 191, 4.5, 1.05], ["1.6 115 HP", "Benzin", 115, 155, 1598, "5 İleri Manuel", 12.5, 170, 6.6, 0.9]], "Opel_Mokka"),
     G("Mokka B", 2021, 2026, 1950000, "Opel Mokka 2021 front", [4151, 1791, 1534, 2557, 350, 1200, 44],
      [["1.2 Turbo 130 HP AT8", "Benzin", 130, 230, 1199, "8 İleri Otomatik", 9.2, 200, 5.9, 1.0], ["1.2 Turbo 100 HP", "Benzin", 100, 205, 1199, "6 İleri Manuel", 10.6, 182, 5.6, 0.9], ["Mokka-e 136 HP", "Elektrik", 136, 260, 0, "Tek Vites", 9.0, 150, 17.4, 1.3]], "Opel_Mokka")]),
  M("opel-grandland", "Opel", "Grandland", "SUV", "C-SUV", "Almanya", [3, 3, 4], 0.06,
    ["3008 altyapısı, konforlu", "Geniş bagaj", "EAT8 otomatik"], ["PureTech kayış riski", "Peugeot'tan daha düşük ikinci el değeri", "Multimedya yavaş"],
    [G("Grandland X", 2018, 2024, 2200000, "Opel Grandland X front", [4477, 1856, 1609, 2675, 514, 1400, 53],
      [["1.2 Turbo 130 HP AT8", "Benzin", 130, 230, 1199, "8 İleri Otomatik", 10.9, 188, 6.0, 1.0], ["1.5 Dizel 130 HP AT8", "Dizel", 130, 300, 1499, "8 İleri Otomatik", 10.9, 190, 4.6, 1.05], ["1.6 Turbo Hybrid4 300 HP", "Plug-in Hibrit", 300, 520, 1598, "8 İleri Otomatik", 6.1, 235, 1.6, 1.3]], "Opel_Grandland")]),
  M("nissan-xtrail", "Nissan", "X-Trail", "SUV", "D-SUV", "Japonya / İngiltere", [3, 4, 3], 0.06,
    ["7 koltuk seçeneği", "Geniş ve konforlu", "4x4 versiyonlar"], ["Xtronic CVT riski", "Yüksek tüketim (benzinli)", "Yavaş satış"],
    [G("X-Trail T32", 2014, 2021, 2300000, "Nissan X-Trail T32 front", [4640, 1820, 1710, 2705, 550, 1550, 60],
      [["1.6 dCi 130 HP", "Dizel", 130, 320, 1598, "6 İleri Manuel", 11.0, 186, 5.1, 1.0], ["1.6 dCi 130 HP Xtronic", "Dizel", 130, 320, 1598, "CVT", 11.5, 183, 5.3, 1.06], ["1.3 DIG-T 160 HP DCT", "Benzin", 160, 270, 1332, "7 İleri DCT", 10.5, 198, 6.8, 1.02]], "Nissan_X-Trail"),
     G("X-Trail T33", 2023, 2026, 3200000, "Nissan X-Trail T33 front", [4680, 1840, 1725, 2705, 585, 1650, 55],
      [["1.5 e-Power 204 HP", "Hibrit", 204, 330, 1497, "e-Power", 8.0, 170, 6.1, 1.0], ["1.5 e-4ORCE 213 HP", "Hibrit", 213, 525, 1497, "e-Power", 7.0, 180, 6.4, 1.08]], "Nissan_X-Trail")]),
  M("honda-crv", "Honda", "CR-V", "SUV", "D-SUV", "Japonya / İngiltere", [4, 5, 3], 0.05,
    ["Çok güvenilir, değerini korur", "Geniş iç hacim", "Konforlu"], ["Fiyatı yüksek", "Satıcı ağı az", "Multimedya eski"],
    [G("CR-V 4", 2013, 2018, 2200000, "Honda CR-V 2013 front", [4570, 1820, 1685, 2630, 589, 1550, 58],
      [["2.0 i-VTEC 155 HP Otomatik", "Benzin", 155, 192, 1997, "5 İleri Otomatik", 12.3, 182, 8.2, 1.0], ["1.6 i-DTEC 120 HP", "Dizel", 120, 300, 1597, "6 İleri Manuel", 11.2, 182, 4.5, 1.0], ["1.6 i-DTEC 160 HP 4WD Otomatik", "Dizel", 160, 350, 1597, "9 İleri Otomatik", 10.0, 200, 5.3, 1.1]], "Honda_CR-V"),
     G("CR-V 5", 2019, 2022, 3000000, "Honda CR-V 2018 front", [4600, 1855, 1689, 2662, 561, 1600, 57],
      [["1.5 VTEC Turbo 193 HP CVT", "Benzin", 193, 243, 1498, "CVT", 9.8, 210, 7.2, 1.0], ["2.0 i-MMD Hybrid 184 HP", "Hibrit", 184, 315, 1993, "e-CVT", 8.8, 180, 5.5, 1.08]], "Honda_CR-V"),
     G("CR-V 6", 2023, 2026, 3700000, "Honda CR-V 2023 front", [4706, 1866, 1680, 2700, 587, 1700, 57],
      [["2.0 e:HEV 184 HP", "Hibrit", 184, 335, 1993, "e-CVT", 9.4, 187, 6.4, 1.0], ["2.0 e:PHEV 184 HP", "Plug-in Hibrit", 184, 335, 1993, "e-CVT", 9.4, 195, 0.8, 1.15]], "Honda_CR-V")]),
  M("citroen-c5ac", "Citroën", "C5 Aircross", "SUV", "C-SUV", "Fransa", [3, 3, 4], 0.06,
    ["Segmentin en konforlu süspansiyonu", "Geniş arka koltuk ve bagaj", "EAT8 otomatik"], ["PureTech kayış riski", "Orta likidite", "Performans sıradan"],
    [G("C5 Aircross", 2019, 2026, 2400000, "Citroën C5 Aircross front", [4500, 1859, 1689, 2730, 580, 1430, 53],
      [["1.2 PureTech 130 HP EAT8", "Benzin", 130, 230, 1199, "8 İleri Otomatik", 10.5, 188, 6.1, 1.0], ["1.5 BlueHDi 130 HP EAT8", "Dizel", 130, 300, 1499, "8 İleri Otomatik", 10.4, 188, 4.8, 1.06], ["1.2 Hybrid 136 HP e-DCS6", "Hibrit", 136, 230, 1199, "6 İleri DCT", 10.2, 190, 5.2, 1.08]], "Citroën_C5_Aircross")]),
  M("peugeot-5008", "Peugeot", "5008", "SUV", "D-SUV", "Fransa", [4, 3, 4], 0.055,
    ["7 koltuk, şık i-Cockpit", "Geniş ve pratik", "3008 kadar kolay satılır"], ["PureTech kayış riski", "Üçüncü sıra dar", "Yüksek kasko"],
    [G("5008 (P87)", 2017, 2024, 2700000, "Peugeot 5008 2017 front", [4641, 1844, 1640, 2840, 780, 1480, 56],
      [["1.2 PureTech 130 HP EAT8", "Benzin", 130, 230, 1199, "8 İleri Otomatik", 11.0, 188, 6.4, 1.0], ["1.5 BlueHDi 130 HP EAT8", "Dizel", 130, 300, 1499, "8 İleri Otomatik", 11.2, 192, 5.0, 1.07], ["1.6 BlueHDi 120 HP EAT6", "Dizel", 120, 300, 1560, "6 İleri Otomatik", 11.8, 184, 4.8, 1.02]], "Peugeot_5008")]),
  M("renault-austral", "Renault", "Austral", "SUV", "C-SUV", "İspanya", [3, 3, 4], 0.06,
    ["Modern iç mekan ve teknoloji", "Full hibrit ekonomik", "4Control arka teker yönlendirme"], ["Yeni model: ikinci el verisi az", "Yazılım hataları", "Fiyatı yüksek"],
    [G("Austral", 2023, 2026, 2700000, "Renault Austral front", [4510, 1825, 1644, 2667, 555, 1450, 55],
      [["1.3 TCe 160 HP mHEV X-Tronic", "Hafif Hibrit", 160, 270, 1332, "CVT", 9.7, 205, 6.2, 1.0], ["1.2 E-Tech Full Hybrid 200 HP", "Hibrit", 200, 410, 1199, "Multi-mode Otomatik", 8.4, 175, 4.6, 1.15]], "Renault_Austral")]),
  M("renault-kadjar", "Renault", "Kadjar", "SUV", "C-SUV", "İspanya", [3, 3, 4], 0.06,
    ["Qashqai altyapısı, uygun fiyat", "1.5 dCi ekonomik", "Geniş bagaj"], ["Yavaş satılır", "EDC kuru kavrama", "Multimedya eski"],
    [G("Kadjar", 2016, 2022, 1700000, "Renault Kadjar front", [4449, 1836, 1607, 2646, 472, 1380, 55],
      [["1.5 dCi 110 HP EDC", "Dizel", 110, 250, 1461, "6 İleri EDC", 11.9, 182, 4.4, 1.05], ["1.5 dCi 110 HP", "Dizel", 110, 260, 1461, "6 İleri Manuel", 11.9, 182, 4.2, 1.0], ["1.3 TCe 140 HP EDC", "Benzin", 140, 240, 1332, "7 İleri EDC", 10.4, 200, 6.0, 1.02], ["1.6 dCi 130 HP 4x4", "Dizel", 130, 320, 1598, "6 İleri Manuel", 10.5, 190, 5.0, 1.06]], "Renault_Kadjar")]),
  M("bmw-x1", "BMW", "X1", "SUV", "Premium C-SUV", "Almanya", [4, 4, 2], 0.055,
    ["Premium markanın en çok satan SUV'u", "Kaliteli iç mekan", "Değerini iyi korur"], ["Bakım ve parça pahalı", "Sert run-flat lastikler", "Opsiyonlar çok pahalı"],
    [G("X1 (F48)", 2016, 2022, 3600000, "BMW X1 F48 front", [4439, 1821, 1598, 2670, 505, 1500, 51],
      [["sDrive18i 140 HP DCT", "Benzin", 140, 220, 1499, "7 İleri DCT", 9.6, 205, 6.0, 1.0], ["sDrive16d 116 HP DCT", "Dizel", 116, 270, 1496, "7 İleri DCT", 11.5, 190, 4.5, 0.98], ["sDrive18d 150 HP", "Dizel", 150, 350, 1995, "8 İleri Otomatik", 8.9, 205, 4.7, 1.08]], "BMW_X1_(F48)"),
     G("X1 (U11)", 2023, 2026, 4400000, "BMW X1 U11 front", [4500, 1845, 1642, 2692, 540, 1600, 54],
      [["sDrive18i 136 HP DCT", "Benzin", 136, 230, 1499, "7 İleri DCT", 9.2, 213, 6.4, 1.0], ["sDrive18d 150 HP", "Dizel", 150, 360, 1995, "7 İleri DCT", 8.9, 210, 5.0, 1.08], ["iX1 xDrive30 313 HP", "Elektrik", 313, 494, 0, "Tek Vites", 5.7, 180, 17.3, 1.3]], "BMW_X1_(U11)")]),
  M("audi-q3", "Audi", "Q3", "SUV", "Premium C-SUV", "Macaristan", [4, 4, 2], 0.055,
    ["Premium kalite, kolay satılır", "Geniş ve pratik iç mekan", "Ekonomik 35 TFSI"], ["Bakım pahalı", "Opsiyonsuz donanım sade", "S tronic kuru kavrama (1.5)"],
    [G("Q3 (F3)", 2019, 2026, 4000000, "Audi Q3 F3 front", [4484, 1849, 1585, 2680, 530, 1500, 60],
      [["35 TFSI 150 HP S tronic", "Hafif Hibrit", 150, 250, 1498, "7 İleri S tronic", 9.2, 207, 6.4, 1.0], ["35 TDI 150 HP S tronic", "Dizel", 150, 360, 1968, "7 İleri S tronic", 9.3, 207, 5.0, 1.05], ["45 TFSI e 245 HP", "Plug-in Hibrit", 245, 400, 1395, "6 İleri S tronic", 7.3, 210, 1.7, 1.2]], "Audi_Q3")]),
);

// ---------------- İkinci elde yaygın ek modeller ----------------
CARS.push(
  M("chevrolet-cruze", "Chevrolet", "Cruze", "Sedan", "C", "Güney Kore", [3, 3, 4], 0.06,
    ["Geniş ve konforlu sedan", "Uygun fiyatlı ikinci el", "1.6 benzinli basit mekanik"], ["Marka Türkiye'den çekildi, parça/servis sınırlı", "Yüksek tüketim", "Termostat ve yağ kaçakları"],
    [G("Cruze", 2009, 2015, 950000, "Chevrolet Cruze sedan front", [4597, 1788, 1477, 2685, 450, 1350, 60],
      [["1.6 124 HP", "Benzin", 124, 155, 1598, "5 İleri Manuel", 11.5, 190, 7.0, 1.0], ["1.6 124 HP Otomatik", "Benzin", 124, 155, 1598, "6 İleri Otomatik", 12.6, 185, 7.9, 1.05], ["2.0 VCDi 150 HP", "Dizel", 150, 320, 1991, "6 İleri Manuel", 8.9, 205, 5.6, 1.1], ["1.6 124 HP LPG", "Benzin/LPG", 124, 155, 1598, "5 İleri Manuel", 11.5, 190, 7.0, 0.95]], "Chevrolet_Cruze")]),
  M("chevrolet-aveo", "Chevrolet", "Aveo", "Sedan", "B", "Güney Kore", [3, 3, 4], 0.065,
    ["Ucuz giriş seviyesi", "Basit ve tamiri kolay", "LPG'ye uygun"], ["Marka çekildi", "Güvenlik ve konfor zayıf", "Pas eğilimi"],
    [G("Aveo (T250)", 2006, 2011, 650000, "Chevrolet Aveo T250 sedan", [4310, 1710, 1505, 2480, 400, 1100, 45],
      [["1.2 84 HP", "Benzin", 84, 114, 1206, "5 İleri Manuel", 12.7, 170, 6.0, 0.95], ["1.4 101 HP", "Benzin", 101, 131, 1399, "5 İleri Manuel", 11.4, 175, 6.6, 1.0], ["1.4 94 HP Otomatik", "Benzin", 94, 130, 1399, "4 İleri Otomatik", 13.0, 170, 7.6, 1.02]], "Chevrolet_Aveo"),
     G("Aveo (T300)", 2012, 2015, 800000, "Chevrolet Aveo T300 sedan", [4399, 1735, 1517, 2525, 502, 1150, 46],
      [["1.4 100 HP", "Benzin", 100, 130, 1398, "5 İleri Manuel", 11.9, 176, 6.2, 1.0], ["1.4 100 HP Otomatik", "Benzin", 100, 130, 1398, "6 İleri Otomatik", 12.8, 170, 7.1, 1.05], ["1.3 VCDi 95 HP", "Dizel", 95, 210, 1248, "5 İleri Manuel", 12.5, 172, 4.2, 1.08]], "Chevrolet_Sonic")]),
  M("chevrolet-lacetti", "Chevrolet", "Lacetti", "Sedan", "C", "Güney Kore", [3, 3, 4], 0.065,
    ["Ucuz geniş sedan", "LPG'li örnekler ekonomik", "Basit mekanik"], ["Marka çekildi", "Eski teknoloji", "Pas ve elektrik arızaları"],
    [G("Lacetti", 2006, 2009, 1000000, "Chevrolet Lacetti sedan", [4515, 1725, 1445, 2600, 405, 1200, 60],
      [["1.6 109 HP", "Benzin", 109, 150, 1598, "5 İleri Manuel", 11.6, 187, 7.6, 1.0], ["1.6 109 HP LPG", "Benzin/LPG", 109, 150, 1598, "5 İleri Manuel", 11.6, 187, 7.6, 0.95], ["1.6 109 HP Otomatik", "Benzin", 109, 150, 1598, "4 İleri Otomatik", 13.0, 175, 8.4, 1.03]], "Chevrolet_Lacetti")]),
  M("hyundai-getz", "Hyundai", "Getz", "Hatchback", "B", "Güney Kore", [4, 4, 5], 0.06,
    ["Çok ucuz bakım", "Dayanıklı basit mekanik", "Kolay satılır"], ["Eski ve güvenlik donanımı az", "Konfor zayıf", "Pas"],
    [G("Getz", 2006, 2011, 600000, "Hyundai Getz front", [3825, 1665, 1490, 2455, 254, 1000, 45],
      [["1.4 97 HP", "Benzin", 97, 125, 1399, "5 İleri Manuel", 11.7, 175, 6.2, 1.0], ["1.4 97 HP Otomatik", "Benzin", 97, 125, 1399, "4 İleri Otomatik", 13.8, 165, 7.2, 1.05], ["1.5 CRDi 88 HP", "Dizel", 88, 215, 1493, "5 İleri Manuel", 12.8, 170, 4.5, 1.08]], "Hyundai_Getz")]),
  M("kia-cerato", "Kia", "Cerato", "Sedan", "C", "Güney Kore", [3, 4, 4], 0.06,
    ["Geniş sedan, uygun fiyat", "Güvenilir atmosferik motorlar", "Zengin donanım"], ["Ses yalıtımı zayıf", "Corolla kadar hızlı satılmaz", "Süspansiyon sert"],
    [G("Cerato (TD)", 2009, 2013, 900000, "Kia Cerato TD sedan", [4530, 1775, 1460, 2650, 415, 1250, 52],
      [["1.6 CVVT 126 HP", "Benzin", 126, 156, 1591, "5 İleri Manuel", 10.9, 190, 6.9, 1.0], ["1.6 CVVT 126 HP Otomatik", "Benzin", 126, 156, 1591, "4 İleri Otomatik", 12.0, 185, 7.7, 1.05], ["1.6 CRDi 128 HP", "Dizel", 128, 260, 1582, "6 İleri Manuel", 10.5, 190, 5.0, 1.08]], "Kia_Forte"),
     G("Cerato (YD)", 2014, 2018, 1200000, "Kia Cerato YD sedan", [4560, 1780, 1445, 2700, 482, 1280, 50],
      [["1.6 MPI 128 HP Otomatik", "Benzin", 128, 157, 1591, "6 İleri Otomatik", 11.0, 195, 7.0, 1.0], ["1.6 CRDi 128 HP Otomatik", "Dizel", 128, 260, 1582, "6 İleri Otomatik", 11.0, 190, 5.2, 1.08]], "Kia_Forte")]),
  M("mitsubishi-lancer", "Mitsubishi", "Lancer", "Sedan", "C", "Japonya", [3, 4, 3], 0.06,
    ["Güvenilir mekanik", "Sportif görünüm", "Basit motorlar"], ["Parça pahalı ve az", "Yüksek tüketim", "İç malzeme sade"],
    [G("Lancer (CY)", 2008, 2017, 1000000, "Mitsubishi Lancer CY sedan", [4570, 1760, 1490, 2635, 400, 1300, 59],
      [["1.6 MIVEC 117 HP", "Benzin", 117, 154, 1590, "5 İleri Manuel", 11.0, 190, 6.3, 1.0], ["1.5 109 HP", "Benzin", 109, 143, 1499, "5 İleri Manuel", 11.7, 185, 6.8, 0.97], ["1.8 143 HP CVT", "Benzin", 143, 178, 1798, "CVT", 11.6, 195, 7.8, 1.08]], "Mitsubishi_Lancer")]),
  M("suzuki-swift", "Suzuki", "Swift", "Hatchback", "B", "Japonya / Macaristan", [3, 5, 4], 0.055,
    ["Çok güvenilir, az arıza", "Hafif ve çevik", "Düşük tüketim"], ["Küçük bagaj", "Ses yalıtımı zayıf", "Bayi ağı sınırlı"],
    [G("Swift (FZ)", 2011, 2017, 850000, "Suzuki Swift 2011 front", [3850, 1695, 1510, 2430, 211, 1000, 42],
      [["1.2 94 HP", "Benzin", 94, 118, 1242, "5 İleri Manuel", 12.3, 165, 5.0, 1.0], ["1.2 94 HP Otomatik", "Benzin", 94, 118, 1242, "4 İleri Otomatik", 13.9, 160, 6.0, 1.05]], "Suzuki_Swift"),
     G("Swift (AZ/AZH)", 2018, 2026, 1250000, "Suzuki Swift 2017 front", [3860, 1735, 1495, 2450, 265, 900, 37],
      [["1.2 Dualjet Hybrid 83 HP", "Hafif Hibrit", 83, 107, 1197, "5 İleri Manuel", 12.2, 175, 4.4, 1.0], ["1.2 Dualjet Hybrid 83 HP CVT", "Hafif Hibrit", 83, 107, 1197, "CVT", 12.9, 170, 4.8, 1.06]], "Suzuki_Swift")]),
  M("suzuki-vitara", "Suzuki", "Vitara", "SUV", "B-SUV", "Macaristan", [3, 5, 4], 0.055,
    ["Allgrip 4x4 seçeneği", "Güvenilir", "Hafif ve ekonomik"], ["İç malzeme sert plastik", "Bayi ağı sınırlı", "Ses yalıtımı"],
    [G("Vitara", 2015, 2026, 1600000, "Suzuki Vitara 2015 front", [4175, 1775, 1610, 2500, 375, 1150, 47],
      [["1.6 120 HP", "Benzin", 120, 156, 1586, "5 İleri Manuel", 11.0, 180, 5.6, 0.95], ["1.4 Boosterjet Hybrid 129 HP", "Hafif Hibrit", 129, 235, 1373, "6 İleri Manuel", 9.5, 190, 5.3, 1.03], ["1.5 Hybrid 115 HP AGS", "Hibrit", 115, 138, 1462, "6 İleri Robotize", 12.5, 180, 5.4, 1.1]], "Suzuki_Vitara")]),
  M("mazda-cx5", "Mazda", "CX-5", "SUV", "C-SUV", "Japonya", [3, 5, 3], 0.055,
    ["Güvenilir Skyactiv motorlar", "Kaliteli iç mekan", "Keyifli sürüş"], ["Bayi ağı sınırlı", "Arka alan orta", "Otomatikte tüketim"],
    [G("CX-5 (KE)", 2012, 2016, 1700000, "Mazda CX-5 KE front", [4540, 1840, 1670, 2700, 503, 1450, 56],
      [["2.0 Skyactiv-G 165 HP Otomatik", "Benzin", 165, 210, 1998, "6 İleri Otomatik", 9.2, 195, 7.3, 1.0], ["2.2 Skyactiv-D 150 HP", "Dizel", 150, 380, 2191, "6 İleri Manuel", 9.4, 202, 4.6, 1.05]], "Mazda_CX-5"),
     G("CX-5 (KF)", 2017, 2026, 2800000, "Mazda CX-5 KF front", [4550, 1840, 1675, 2700, 510, 1500, 56],
      [["2.0 Skyactiv-G 165 HP Otomatik", "Benzin", 165, 213, 1998, "6 İleri Otomatik", 10.4, 195, 7.1, 1.0], ["2.2 Skyactiv-D 150 HP Otomatik", "Dizel", 150, 380, 2191, "6 İleri Otomatik", 9.9, 199, 5.7, 1.08]], "Mazda_CX-5")]),
  M("skoda-rapid", "Škoda", "Rapid", "Liftback", "C", "Çekya", [4, 4, 4], 0.055,
    ["Geniş bagaj (550 L)", "Ekonomik motorlar", "Uygun fiyatlı VW grubu"], ["Sade iç mekan", "DSG kuru kavrama", "Ses yalıtımı"],
    [G("Rapid", 2013, 2019, 1100000, "Škoda Rapid liftback front", [4483, 1706, 1461, 2602, 550, 1150, 55],
      [["1.2 TSI 90 HP", "Benzin", 90, 160, 1197, "5 İleri Manuel", 11.9, 185, 5.2, 0.95], ["1.4 TSI 125 HP DSG", "Benzin", 125, 200, 1395, "7 İleri DSG", 9.0, 208, 5.6, 1.05], ["1.6 TDI 90 HP", "Dizel", 90, 230, 1598, "5 İleri Manuel", 11.9, 185, 4.1, 1.02], ["1.4 TDI 90 HP DSG", "Dizel", 90, 230, 1422, "7 İleri DSG", 12.1, 183, 3.8, 1.05]], "Škoda_Rapid_(2012)")]),
  M("seat-toledo", "Seat", "Toledo", "Liftback", "C", "Çekya", [3, 4, 4], 0.06,
    ["Rapid'in ikizi, geniş bagaj", "Ekonomik TSI/TDI", "Uygun fiyat"], ["Daha az bilinir, yavaş satılır", "Sade iç mekan", "DSG kuru kavrama"],
    [G("Toledo 4", 2013, 2018, 1050000, "SEAT Toledo 2013 front", [4482, 1706, 1461, 2602, 550, 1150, 55],
      [["1.2 TSI 105 HP", "Benzin", 105, 175, 1197, "5 İleri Manuel", 10.4, 195, 5.1, 0.97], ["1.4 TSI 122 HP DSG", "Benzin", 122, 200, 1390, "7 İleri DSG", 9.5, 206, 5.8, 1.05], ["1.6 TDI 105 HP", "Dizel", 105, 250, 1598, "5 İleri Manuel", 10.4, 195, 4.1, 1.02]], "SEAT_Toledo")]),
  M("dacia-logan", "Dacia", "Logan", "Sedan", "B", "Romanya", [4, 4, 5], 0.06,
    ["Çok ucuz bakım", "Geniş bagaj", "LPG'li versiyon ekonomik"], ["Güvenlik ve konfor zayıf", "Malzeme kalitesi basit", "Yalıtım zayıf"],
    [G("Logan 1", 2006, 2012, 600000, "Dacia Logan I sedan", [4250, 1740, 1534, 2630, 510, 980, 50],
      [["1.4 MPI 75 HP", "Benzin", 75, 112, 1390, "5 İleri Manuel", 13.0, 162, 7.1, 0.95], ["1.5 dCi 70 HP", "Dizel", 70, 160, 1461, "5 İleri Manuel", 15.0, 158, 4.7, 1.05], ["1.6 MPI 90 HP LPG", "Benzin/LPG", 90, 128, 1598, "5 İleri Manuel", 11.5, 175, 7.2, 0.98]], "Dacia_Logan"),
     G("Logan 2", 2013, 2020, 850000, "Dacia Logan II sedan", [4347, 1733, 1517, 2634, 510, 1000, 50],
      [["0.9 TCe 90 HP", "Benzin", 90, 140, 898, "5 İleri Manuel", 11.1, 175, 5.0, 1.0], ["1.5 dCi 90 HP", "Dizel", 90, 220, 1461, "5 İleri Manuel", 11.8, 175, 3.6, 1.08], ["1.2 75 HP LPG", "Benzin/LPG", 75, 107, 1149, "5 İleri Manuel", 14.5, 162, 5.8, 0.93]], "Dacia_Logan")]),
  M("fiat-albea", "Fiat", "Albea", "Sedan", "B", "Türkiye (Bursa)", [4, 4, 5], 0.06,
    ["Çok ucuz, yerli üretim", "Parça her yerde", "LPG'ye uygun"], ["Eski teknoloji", "Güvenlik donanımı yok denecek kadar az", "Pas"],
    [G("Albea", 2006, 2012, 550000, "Fiat Albea front", [4186, 1703, 1490, 2439, 515, 1000, 48],
      [["1.4 77 HP", "Benzin", 77, 115, 1368, "5 İleri Manuel", 13.5, 163, 6.9, 1.0], ["1.3 Multijet 70 HP", "Dizel", 70, 180, 1248, "5 İleri Manuel", 15.0, 160, 4.7, 1.08], ["1.4 77 HP LPG", "Benzin/LPG", 77, 115, 1368, "5 İleri Manuel", 13.5, 163, 6.9, 0.95]], "Fiat_Albea")]),
  M("renault-laguna", "Renault", "Laguna", "Liftback", "D", "Fransa", [2, 3, 4], 0.07,
    ["Geniş ve konforlu", "Uygun fiyatlı D segment", "Zengin donanım"], ["Çok yavaş satılır", "Elektrik arızaları", "Yüksek değer kaybı"],
    [G("Laguna 3", 2008, 2015, 1000000, "Renault Laguna III front", [4695, 1811, 1445, 2756, 508, 1450, 66],
      [["1.5 dCi 110 HP", "Dizel", 110, 240, 1461, "6 İleri Manuel", 11.7, 190, 5.0, 1.0], ["2.0 dCi 150 HP Otomatik", "Dizel", 150, 340, 1995, "6 İleri Otomatik", 10.2, 205, 6.4, 1.1], ["2.0 16V 140 HP", "Benzin", 140, 195, 1997, "6 İleri Manuel", 9.8, 205, 8.0, 0.97]], "Renault_Laguna")]),
  M("toyota-avensis", "Toyota", "Avensis", "Sedan", "D", "İngiltere", [3, 5, 3], 0.055,
    ["Çok güvenilir", "Geniş ve konforlu", "Değerini korur"], ["Üretimden kalktı", "Sürüş sıradan", "Dizellerde DPF"],
    [G("Avensis (T27)", 2009, 2018, 1250000, "Toyota Avensis T27 sedan", [4710, 1810, 1480, 2700, 509, 1400, 60],
      [["1.6 Valvematic 132 HP", "Benzin", 132, 160, 1598, "6 İleri Manuel", 10.4, 200, 6.4, 0.97], ["1.8 Valvematic 147 HP Multidrive S", "Benzin", 147, 180, 1798, "CVT", 10.4, 200, 6.6, 1.05], ["2.0 D-4D 126 HP", "Dizel", 126, 310, 1998, "6 İleri Manuel", 9.7, 200, 4.9, 1.05]], "Toyota_Avensis")]),
  M("honda-accord", "Honda", "Accord", "Sedan", "D", "Japonya", [3, 5, 3], 0.055,
    ["Çok güvenilir", "Sportif ve konforlu", "Değerini korur"], ["Üretimden kalktı (TR)", "Yüksek tüketim (2.0)", "Parça pahalı"],
    [G("Accord 8", 2008, 2015, 1350000, "Honda Accord 2008 sedan", [4726, 1840, 1440, 2705, 467, 1450, 65],
      [["2.0 i-VTEC 156 HP Otomatik", "Benzin", 156, 192, 1997, "5 İleri Otomatik", 10.6, 205, 8.6, 1.0], ["2.0 i-VTEC 156 HP", "Benzin", 156, 192, 1997, "6 İleri Manuel", 9.4, 215, 7.9, 0.97], ["2.2 i-DTEC 150 HP", "Dizel", 150, 350, 2199, "6 İleri Manuel", 9.6, 212, 5.4, 1.05]], "Honda_Accord")]),
  M("ford-mondeo", "Ford", "Mondeo", "Sedan", "D", "İspanya / Belçika", [2, 3, 4], 0.07,
    ["Geniş ve konforlu", "Uygun fiyatlı D segment", "Güçlü dizeller"], ["Yavaş satılır", "Powershift ve TDCi masrafları", "Yüksek değer kaybı"],
    [G("Mondeo 4", 2007, 2014, 1000000, "Ford Mondeo Mk4 sedan", [4844, 1886, 1500, 2850, 540, 1500, 70],
      [["1.6 Ti-VCT 125 HP", "Benzin", 125, 160, 1596, "5 İleri Manuel", 11.6, 200, 7.2, 0.95], ["2.0 TDCi 140 HP Powershift", "Dizel", 140, 320, 1997, "6 İleri Powershift", 9.8, 210, 5.8, 1.08], ["1.6 TDCi 115 HP", "Dizel", 115, 285, 1560, "6 İleri Manuel", 11.3, 200, 4.6, 1.02]], "Ford_Mondeo_(fourth_generation)"),
     G("Mondeo 5", 2015, 2022, 1600000, "Ford Mondeo Mk5 sedan", [4871, 1852, 1482, 2850, 516, 1550, 62],
      [["1.5 EcoBoost 165 HP Otomatik", "Benzin", 165, 240, 1498, "6 İleri Otomatik", 9.2, 222, 6.4, 1.0], ["2.0 TDCi 180 HP Powershift", "Dizel", 180, 400, 1997, "6 İleri Powershift", 8.4, 225, 4.7, 1.1], ["2.0 Hybrid 187 HP", "Hibrit", 187, 173, 1999, "e-CVT", 9.2, 187, 4.4, 1.1]], "Ford_Mondeo_(fifth_generation)")]),
  M("ford-ranger", "Ford", "Ranger", "Pickup", "Pickup", "Tayland / Güney Afrika", [4, 4, 3], 0.05,
    ["Pickup segmentinin en çok satanı", "4x4 ve yüksek çekme kapasitesi", "Değerini korur"], ["Şehir içi hantal", "Yüksek tüketim", "Sert arka süspansiyon"],
    [G("Ranger (T6)", 2012, 2022, 2200000, "Ford Ranger T6 front", [5362, 1860, 1815, 3220, 1000, 2100, 80],
      [["2.2 TDCi 160 HP 4x4", "Dizel", 160, 385, 2198, "6 İleri Manuel", 11.4, 175, 7.6, 1.0], ["2.2 TDCi 160 HP 4x4 Otomatik", "Dizel", 160, 385, 2198, "6 İleri Otomatik", 12.0, 175, 8.4, 1.06], ["2.0 EcoBlue 213 HP 4x4 Otomatik", "Dizel", 213, 500, 1996, "10 İleri Otomatik", 9.5, 180, 8.0, 1.2]], "Ford_Ranger_(T6)"),
     G("Ranger (P703)", 2023, 2026, 3200000, "Ford Ranger 2022 front", [5370, 1918, 1884, 3270, 1000, 2250, 80],
      [["2.0 EcoBlue 170 HP 4x4", "Dizel", 170, 405, 1996, "6 İleri Manuel", 11.0, 180, 8.0, 1.0], ["2.0 Bi-Turbo 205 HP 4x4 Otomatik", "Dizel", 205, 500, 1996, "10 İleri Otomatik", 9.6, 180, 8.4, 1.12]], "Ford_Ranger_(P703)")]),
  M("toyota-hilux", "Toyota", "Hilux", "Pickup", "Pickup", "Tayland", [5, 5, 3], 0.04,
    ["Efsanevi dayanıklılık", "Değerini en iyi koruyan araçlardan", "Çok kolay satılır"], ["Konfor sınırlı", "Yüksek tüketim", "Fiyatı yüksek"],
    [G("Hilux (AN120)", 2016, 2026, 2800000, "Toyota Hilux AN120 front", [5330, 1855, 1815, 3085, 1000, 2100, 80],
      [["2.4 D-4D 150 HP 4x4", "Dizel", 150, 400, 2393, "6 İleri Manuel", 12.8, 170, 7.8, 1.0], ["2.4 D-4D 150 HP 4x4 Otomatik", "Dizel", 150, 400, 2393, "6 İleri Otomatik", 13.2, 170, 8.4, 1.06], ["2.8 D-4D 204 HP 4x4 Otomatik", "Dizel", 204, 500, 2755, "6 İleri Otomatik", 10.0, 175, 8.8, 1.18]], "Toyota_Hilux")]),
  M("toyota-yaris-cross", "Toyota", "Yaris Cross", "SUV", "B-SUV", "Fransa", [5, 5, 4], 0.045,
    ["Hibrit sistem çok ekonomik ve güvenilir", "Çok hızlı satılır", "Değerini korur"], ["Arka alan dar", "Hızlanmada motor sesi", "Sert plastikler"],
    [G("Yaris Cross", 2022, 2026, 2000000, "Toyota Yaris Cross front", [4180, 1765, 1590, 2560, 397, 1200, 36],
      [["1.5 Hybrid 116 HP", "Hibrit", 116, 120, 1490, "e-CVT", 11.2, 170, 4.4, 1.0], ["1.5 125 HP Multidrive S", "Benzin", 125, 153, 1490, "CVT", 11.0, 180, 5.8, 0.9]], "Toyota_Yaris_Cross")]),
  M("kia-niro", "Kia", "Niro", "SUV", "C-SUV", "Güney Kore", [3, 4, 4], 0.06,
    ["Hibrit ve elektrikli seçenekler", "Düşük tüketim", "Geniş iç mekan"], ["DCT hibritte sarsıntı", "Orta likidite", "Sürüş sıkıcı"],
    [G("Niro (DE)", 2017, 2022, 1600000, "Kia Niro DE front", [4355, 1805, 1545, 2700, 427, 1450, 45],
      [["1.6 GDI Hybrid 141 HP DCT", "Hibrit", 141, 265, 1580, "6 İleri DCT", 11.1, 162, 4.4, 1.0], ["e-Niro 204 HP", "Elektrik", 204, 395, 0, "Tek Vites", 7.8, 167, 15.9, 1.25]], "Kia_Niro"),
     G("Niro (SG2)", 2023, 2026, 2300000, "Kia Niro SG2 front", [4420, 1825, 1545, 2720, 451, 1450, 42],
      [["1.6 GDI Hybrid 141 HP DCT", "Hibrit", 141, 265, 1580, "6 İleri DCT", 10.8, 165, 4.4, 1.0], ["Niro EV 204 HP", "Elektrik", 204, 255, 0, "Tek Vites", 7.8, 167, 16.2, 1.25]], "Kia_Niro")]),
  M("mercedes-cla", "Mercedes-Benz", "CLA", "Sedan", "Premium C", "Macaristan", [4, 4, 2], 0.06,
    ["Coupe tasarım, prestij", "Kolay satılır", "Ekonomik 200/180"], ["Arka alan dar", "Bakım pahalı", "DCT şanzıman"],
    [G("CLA (C117)", 2014, 2019, 2400000, "Mercedes-Benz CLA C117 front", [4630, 1777, 1432, 2699, 470, 1430, 50],
      [["CLA 180 122 HP 7G-DCT", "Benzin", 122, 200, 1595, "7 İleri DCT", 9.3, 210, 5.6, 1.0], ["CLA 200 156 HP 7G-DCT", "Benzin", 156, 250, 1595, "7 İleri DCT", 8.5, 230, 5.8, 1.06], ["CLA 180d 109 HP 7G-DCT", "Dizel", 109, 260, 1461, "7 İleri DCT", 11.5, 200, 4.0, 1.02]], "Mercedes-Benz_CLA-Class"),
     G("CLA (C118)", 2020, 2025, 3600000, "Mercedes-Benz CLA C118 front", [4688, 1830, 1439, 2729, 460, 1450, 43],
      [["CLA 200 163 HP 7G-DCT", "Benzin", 163, 250, 1332, "7 İleri DCT", 8.2, 229, 5.9, 1.0], ["CLA 180d 116 HP 8G-DCT", "Dizel", 116, 260, 1461, "8 İleri DCT", 10.5, 208, 4.3, 0.98]], "Mercedes-Benz_CLA-Class")]),
  M("bmw-x3", "BMW", "X3", "SUV", "Premium D-SUV", "ABD / Güney Afrika", [4, 4, 2], 0.055,
    ["Premium SUV, güçlü motorlar", "xDrive 4x4", "Değerini iyi korur"], ["Bakım ve parça pahalı", "Kasko yüksek", "N47 dizel zincir riski (eski)"],
    [G("X3 (F25)", 2011, 2017, 3000000, "BMW X3 F25 front", [4648, 1881, 1661, 2810, 550, 1800, 67],
      [["sDrive20i 184 HP", "Benzin", 184, 270, 1997, "8 İleri Otomatik", 8.4, 210, 7.4, 1.0], ["xDrive20d 184 HP", "Dizel", 184, 380, 1995, "8 İleri Otomatik", 8.5, 210, 5.6, 1.05]], "BMW_X3_(F25)"),
     G("X3 (G01)", 2018, 2024, 4800000, "BMW X3 G01 front", [4708, 1891, 1676, 2864, 550, 1800, 65],
      [["sDrive20i 184 HP", "Benzin", 184, 290, 1998, "8 İleri Otomatik", 8.3, 215, 7.2, 1.0], ["xDrive20d 190 HP", "Dizel", 190, 400, 1995, "8 İleri Otomatik", 8.0, 213, 5.8, 1.06], ["xDrive30e 292 HP", "Plug-in Hibrit", 292, 420, 1998, "8 İleri Otomatik", 6.1, 210, 2.2, 1.15]], "BMW_X3_(G01)")]),
  M("peugeot-508", "Peugeot", "508", "Sedan", "D", "Fransa", [3, 3, 4], 0.065,
    ["Şık tasarım, i-Cockpit", "Konforlu uzun yol", "Ekonomik BlueHDi"], ["Yavaş satılır", "PureTech kayış riski", "Arka tavan alçak"],
    [G("508 (1. nesil)", 2011, 2018, 1150000, "Peugeot 508 2011 sedan", [4792, 1853, 1456, 2817, 545, 1450, 72],
      [["1.6 THP 156 HP Otomatik", "Benzin", 156, 240, 1598, "6 İleri Otomatik", 9.3, 210, 7.4, 1.0], ["1.6 e-HDi 112 HP ETG6", "Dizel", 112, 270, 1560, "6 İleri Robotize", 12.6, 192, 4.4, 0.98], ["1.6 BlueHDi 120 HP EAT6", "Dizel", 120, 300, 1560, "6 İleri Otomatik", 11.2, 195, 4.2, 1.03]], "Peugeot_508"),
     G("508 (2. nesil)", 2019, 2026, 2800000, "Peugeot 508 2018 front", [4750, 1859, 1403, 2793, 487, 1400, 62],
      [["1.5 BlueHDi 130 HP EAT8", "Dizel", 130, 300, 1499, "8 İleri Otomatik", 10.4, 207, 4.4, 1.0], ["1.6 PureTech 180 HP EAT8", "Benzin", 180, 250, 1598, "8 İleri Otomatik", 8.1, 230, 5.8, 1.05]], "Peugeot_508")]),
  M("peugeot-408", "Peugeot", "408", "Sedan", "C", "Fransa / Çin", [3, 3, 4], 0.06,
    ["Fastback tasarım", "Geniş arka koltuk", "EAT8 otomatik"], ["PureTech kayış riski", "Orta likidite", "Fiyatı yüksek"],
    [G("408 (P54)", 2023, 2026, 2500000, "Peugeot 408 2022 front", [4687, 1848, 1478, 2787, 536, 1400, 52],
      [["1.2 PureTech 130 HP EAT8", "Benzin", 130, 230, 1199, "8 İleri Otomatik", 10.4, 201, 5.9, 1.0], ["1.2 Hybrid 136 HP e-DCS6", "Hibrit", 136, 230, 1199, "6 İleri DCT", 10.2, 205, 5.3, 1.06]], "Peugeot_408_(2022)")]),
  M("opel-crossland", "Opel", "Crossland", "SUV", "B-SUV", "İspanya", [3, 3, 4], 0.06,
    ["Geniş iç mekan, kayar arka koltuk", "Ekonomik", "Uygun fiyat"], ["PureTech kayış riski", "Sade iç mekan", "Orta likidite"],
    [G("Crossland", 2018, 2024, 1500000, "Opel Crossland X front", [4212, 1765, 1605, 2604, 410, 1200, 45],
      [["1.2 Turbo 110 HP", "Benzin", 110, 205, 1199, "6 İleri Manuel", 10.6, 187, 5.4, 1.0], ["1.2 Turbo 130 HP AT6", "Benzin", 130, 230, 1199, "6 İleri Otomatik", 9.9, 201, 5.9, 1.06], ["1.5 Dizel 110 HP", "Dizel", 110, 250, 1499, "6 İleri Manuel", 10.8, 187, 4.4, 1.05]], "Opel_Crossland")]),
  M("togg-t10f", "Togg", "T10F", "Sedan", "D", "Türkiye (Gemlik)", [4, 3, 4], 0.06,
    ["Yerli elektrikli fastback", "Uzun menzil", "Düşük işletme maliyeti"], ["Yeni model, ikinci el verisi az", "Yazılım güncellemeleri", "Şarj altyapısı"],
    [G("T10F", 2025, 2026, 2300000, "Togg T10F", [4800, 1900, 1550, 2890, 500, 2000, 0],
      [["V1 RWD Standart Menzil 218 HP", "Elektrik", 218, 350, 0, "Tek Vites", 7.6, 185, 15.0, 1.0], ["V2 RWD Uzun Menzil 218 HP", "Elektrik", 218, 350, 0, "Tek Vites", 7.8, 185, 15.3, 1.12]], "Togg_T10F")]),
  M("vw-amarok", "Volkswagen", "Amarok", "Pickup", "Pickup", "Arjantin / Güney Afrika", [4, 4, 3], 0.05,
    ["Konforlu pickup", "Güçlü TDI motorlar", "Kolay satılır"], ["Bakım pahalı", "Yüksek tüketim", "Büyük boyut"],
    [G("Amarok 1", 2011, 2021, 2300000, "Volkswagen Amarok 2010 front", [5254, 1944, 1834, 3095, 1000, 2050, 80],
      [["2.0 TDI 180 HP 4Motion", "Dizel", 180, 420, 1968, "6 İleri Manuel", 10.6, 183, 7.8, 1.0], ["2.0 TDI 180 HP 4Motion Otomatik", "Dizel", 180, 420, 1968, "8 İleri Otomatik", 10.9, 179, 8.3, 1.06], ["3.0 V6 TDI 224 HP 4Motion", "Dizel", 224, 550, 2967, "8 İleri Otomatik", 7.9, 193, 8.0, 1.2]], "Volkswagen_Amarok")]),
  M("nissan-navara", "Nissan", "Navara", "Pickup", "Pickup", "İspanya / Tayland", [3, 4, 3], 0.055,
    ["Arka helezon yaylarla konforlu", "4x4 güçlü dizel", "Uygun fiyat"], ["Orta likidite", "Yüksek tüketim", "Marka pickupı bıraktı"],
    [G("Navara (D23)", 2016, 2021, 2000000, "Nissan Navara D23 front", [5330, 1850, 1840, 3150, 1000, 2000, 80],
      [["2.3 dCi 160 HP 4x4", "Dizel", 160, 403, 2298, "6 İleri Manuel", 10.9, 172, 6.9, 1.0], ["2.3 dCi 190 HP 4x4 Otomatik", "Dizel", 190, 450, 2298, "7 İleri Otomatik", 10.8, 180, 7.0, 1.1]], "Nissan_Navara")]),
);

// ---------------- Ek modeller (2) ----------------
CARS.push(
  M("renault-fluence", "Renault", "Fluence", "Sedan", "C", "Türkiye (Bursa)", [4, 3, 5], 0.06,
    ["Yerli üretim, parça bol ve ucuz", "Geniş sedan", "1.5 dCi çok ekonomik"], ["CVT/EDC şanzıman masrafları", "Malzeme kalitesi orta", "Ses yalıtımı"],
    [G("Fluence", 2010, 2016, 950000, "Renault Fluence front", [4620, 1809, 1479, 2702, 530, 1300, 60],
      [["1.5 dCi 90 HP", "Dizel", 90, 200, 1461, "5 İleri Manuel", 13.2, 175, 4.4, 1.0], ["1.5 dCi 110 HP EDC", "Dizel", 110, 240, 1461, "6 İleri EDC", 11.9, 190, 4.6, 1.08], ["1.6 16V 110 HP", "Benzin", 110, 151, 1598, "5 İleri Manuel", 11.4, 185, 7.0, 0.93], ["1.6 16V 110 HP CVT", "Benzin", 110, 151, 1598, "CVT", 12.3, 180, 7.3, 0.96], ["1.6 16V 110 HP LPG", "Benzin/LPG", 110, 151, 1598, "5 İleri Manuel", 11.4, 185, 7.0, 0.9]], "Renault_Fluence")]),
  M("opel-vectra", "Opel", "Vectra", "Sedan", "D", "Almanya", [2, 3, 4], 0.07,
    ["Ucuz geniş D segment", "Konforlu uzun yol", "Parça bol"], ["Yaşlı araçlar, elektrik arızaları", "Yavaş satılır", "Yüksek tüketim"],
    [G("Vectra C", 2006, 2008, 900000, "Opel Vectra C sedan", [4596, 1798, 1460, 2700, 500, 1400, 61],
      [["1.6 105 HP", "Benzin", 105, 150, 1598, "5 İleri Manuel", 12.5, 190, 7.6, 1.0], ["1.8 140 HP Otomatik", "Benzin", 140, 175, 1796, "4 İleri Otomatik", 11.5, 205, 8.8, 1.05], ["1.9 CDTI 120 HP", "Dizel", 120, 280, 1910, "6 İleri Manuel", 11.0, 200, 6.0, 1.08]], "Opel_Vectra")]),
  M("opel-zafira", "Opel", "Zafira", "MPV", "C-MPV", "Almanya / Polonya", [3, 3, 4], 0.065,
    ["7 koltuk", "Flex7 katlanır koltuklar", "Uygun fiyatlı aile aracı"], ["Yavaş satılır", "Elektrik ve şanzıman arızaları", "Yüksek tüketim"],
    [G("Zafira B", 2006, 2011, 900000, "Opel Zafira B front", [4467, 1801, 1635, 2703, 645, 1500, 58],
      [["1.6 105 HP", "Benzin", 105, 150, 1598, "5 İleri Manuel", 13.8, 177, 7.8, 1.0], ["1.9 CDTI 120 HP", "Dizel", 120, 280, 1910, "6 İleri Manuel", 11.4, 190, 6.2, 1.08], ["1.6 105 HP LPG", "Benzin/LPG", 105, 150, 1598, "5 İleri Manuel", 13.8, 177, 7.8, 0.95]], "Opel_Zafira"),
     G("Zafira Tourer C", 2012, 2019, 1400000, "Opel Zafira Tourer front", [4658, 1884, 1660, 2760, 710, 1650, 58],
      [["1.4 Turbo 140 HP Otomatik", "Benzin", 140, 200, 1364, "6 İleri Otomatik", 11.0, 197, 7.4, 1.0], ["1.6 CDTI 136 HP", "Dizel", 136, 320, 1598, "6 İleri Manuel", 10.6, 196, 4.6, 1.05], ["2.0 CDTI 165 HP Otomatik", "Dizel", 165, 350, 1956, "6 İleri Otomatik", 9.9, 208, 6.0, 1.12]], "Opel_Zafira_Tourer")]),
  M("ford-cmax", "Ford", "C-Max", "MPV", "C-MPV", "Almanya", [3, 3, 4], 0.065,
    ["Geniş ve pratik", "İyi yol tutuş", "Uygun fiyat"], ["Powershift arızaları", "Yavaş satılır", "1.0 EcoBoost conta riski"],
    [G("C-Max 2", 2011, 2019, 1100000, "Ford C-Max 2010 front", [4380, 1828, 1626, 2648, 471, 1400, 55],
      [["1.6 TDCi 115 HP", "Dizel", 115, 270, 1560, "6 İleri Manuel", 11.3, 185, 4.4, 1.0], ["1.6 Ti-VCT 125 HP Powershift", "Benzin", 125, 159, 1596, "6 İleri Powershift", 12.0, 185, 6.8, 0.98], ["1.0 EcoBoost 125 HP", "Benzin", 125, 170, 999, "6 İleri Manuel", 11.4, 190, 5.1, 0.98], ["1.5 TDCi 120 HP Powershift", "Dizel", 120, 270, 1499, "6 İleri Powershift", 11.6, 185, 4.4, 1.07]], "Ford_C-Max")]),
  M("ford-smax", "Ford", "S-Max", "MPV", "D-MPV", "İspanya / Belçika", [2, 3, 4], 0.07,
    ["7 koltuklu geniş MPV", "Sportif sürüş", "Güçlü dizeller"], ["Yavaş satılır", "Powershift ve DPF masrafları", "Yüksek değer kaybı"],
    [G("S-Max", 2007, 2014, 1100000, "Ford S-Max 2006 front", [4768, 1884, 1658, 2850, 285, 1700, 70],
      [["2.0 TDCi 140 HP", "Dizel", 140, 320, 1997, "6 İleri Manuel", 10.2, 196, 6.0, 1.0], ["2.0 TDCi 140 HP Powershift", "Dizel", 140, 320, 1997, "6 İleri Powershift", 10.6, 194, 6.4, 1.05], ["2.0 145 HP", "Benzin", 145, 185, 1999, "5 İleri Manuel", 10.6, 202, 8.7, 0.92]], "Ford_S-Max")]),
  M("vw-touran", "Volkswagen", "Touran", "MPV", "C-MPV", "Almanya", [3, 4, 3], 0.06,
    ["7 koltuk seçeneği", "VW kalitesi", "Ekonomik TDI"], ["DSG kuru kavrama", "TDI'larda DPF/EGR", "Pahalı parça"],
    [G("Touran 1", 2006, 2015, 1100000, "Volkswagen Touran 2010 front", [4397, 1794, 1674, 2678, 695, 1550, 60],
      [["1.6 TDI 105 HP DSG", "Dizel", 105, 250, 1598, "7 İleri DSG", 12.4, 182, 5.0, 1.0], ["1.4 TSI 140 HP DSG", "Benzin", 140, 220, 1390, "7 İleri DSG", 9.8, 200, 7.0, 1.0], ["1.9 TDI 105 HP", "Dizel", 105, 250, 1896, "5 İleri Manuel", 13.1, 179, 5.8, 0.95]], "Volkswagen_Touran"),
     G("Touran 2", 2016, 2024, 1900000, "Volkswagen Touran 2015 front", [4527, 1829, 1659, 2786, 743, 1550, 59],
      [["1.6 TDI 115 HP DSG", "Dizel", 115, 250, 1598, "7 İleri DSG", 11.4, 189, 4.6, 1.0], ["1.5 TSI 150 HP DSG", "Benzin", 150, 250, 1498, "7 İleri DSG", 8.9, 209, 6.0, 1.05]], "Volkswagen_Touran")]),
  M("vw-scirocco", "Volkswagen", "Scirocco", "Hatchback", "C", "Portekiz", [3, 3, 3], 0.06,
    ["Sportif coupe tasarım", "Güçlü TSI motorlar", "Koleksiyonluk değer"], ["Arka alan ve bagaj küçük", "1.4 TSI zincir sorunu", "DSG kavrama"],
    [G("Scirocco 3", 2009, 2017, 1300000, "Volkswagen Scirocco 2008 front", [4256, 1810, 1404, 2578, 312, 1300, 55],
      [["1.4 TSI 160 HP DSG", "Benzin", 160, 240, 1390, "7 İleri DSG", 8.0, 218, 6.4, 1.0], ["1.4 TSI 122 HP", "Benzin", 122, 200, 1390, "6 İleri Manuel", 9.7, 200, 6.3, 0.92], ["2.0 TDI 140 HP DSG", "Dizel", 140, 320, 1968, "6 İleri DSG", 9.3, 207, 5.0, 1.03]], "Volkswagen_Scirocco")]),
  M("vw-arteon", "Volkswagen", "Arteon", "Liftback", "D", "Almanya", [3, 4, 3], 0.06,
    ["Çok şık fastback", "Geniş iç mekan", "Zengin donanım"], ["Yüksek fiyat, orta likidite", "DSG bakımı pahalı", "Kasko yüksek"],
    [G("Arteon", 2018, 2024, 3200000, "Volkswagen Arteon front", [4862, 1871, 1450, 2841, 563, 1600, 66],
      [["1.5 TSI 150 HP DSG", "Benzin", 150, 250, 1498, "7 İleri DSG", 9.1, 220, 6.2, 1.0], ["2.0 TDI 150 HP DSG", "Dizel", 150, 360, 1968, "7 İleri DSG", 9.1, 218, 4.8, 1.05], ["2.0 TSI 280 HP 4Motion DSG", "Benzin", 280, 350, 1984, "7 İleri DSG", 5.6, 250, 7.6, 1.25]], "Volkswagen_Arteon")]),
  M("audi-a1", "Audi", "A1", "Hatchback", "Premium B", "Belçika / İspanya", [4, 4, 3], 0.055,
    ["Premium küçük hatch", "Kolay satılır", "Ekonomik TFSI"], ["Arka alan dar", "S tronic kavrama", "Bakım pahalı"],
    [G("A1 (8X)", 2011, 2018, 1300000, "Audi A1 8X front", [3954, 1740, 1416, 2469, 270, 1100, 45],
      [["1.4 TFSI 122 HP S tronic", "Benzin", 122, 200, 1390, "7 İleri S tronic", 8.9, 203, 5.3, 1.0], ["1.6 TDI 90 HP", "Dizel", 90, 230, 1598, "5 İleri Manuel", 11.4, 180, 3.8, 0.97], ["1.0 TFSI 95 HP S tronic", "Benzin", 95, 160, 999, "7 İleri S tronic", 10.9, 186, 4.4, 0.95]], "Audi_A1"),
     G("A1 (GB)", 2019, 2026, 2200000, "Audi A1 GB front", [4029, 1740, 1409, 2563, 335, 1150, 40],
      [["25 TFSI 95 HP S tronic", "Benzin", 95, 175, 999, "7 İleri S tronic", 10.8, 193, 5.2, 0.95], ["30 TFSI 110 HP S tronic", "Benzin", 110, 200, 999, "7 İleri S tronic", 9.5, 203, 5.2, 1.0]], "Audi_A1")]),
  M("audi-q2", "Audi", "Q2", "SUV", "Premium B-SUV", "Almanya", [4, 4, 3], 0.055,
    ["Premium kompakt SUV", "Kolay satılır", "Ekonomik"], ["Arka alan dar", "Fiyatı yüksek", "Bakım pahalı"],
    [G("Q2", 2017, 2026, 2600000, "Audi Q2 front", [4191, 1794, 1508, 2601, 405, 1300, 50],
      [["30 TFSI 110 HP S tronic", "Benzin", 110, 200, 999, "7 İleri S tronic", 10.5, 197, 5.6, 0.95], ["35 TFSI 150 HP S tronic", "Benzin", 150, 250, 1498, "7 İleri S tronic", 8.6, 218, 5.8, 1.05], ["30 TDI 116 HP S tronic", "Dizel", 116, 250, 1598, "7 İleri S tronic", 10.3, 197, 4.5, 1.02]], "Audi_Q2")]),
  M("audi-q5", "Audi", "Q5", "SUV", "Premium D-SUV", "Almanya / Meksika", [4, 4, 2], 0.055,
    ["Premium SUV, quattro", "Konforlu", "Değerini iyi korur"], ["Bakım ve parça çok pahalı", "Kasko yüksek", "2.0 TFSI yağ yakma (eski)"],
    [G("Q5 (8R)", 2009, 2016, 2800000, "Audi Q5 8R front", [4629, 1880, 1653, 2807, 540, 1800, 75],
      [["2.0 TDI 170 HP quattro S tronic", "Dizel", 170, 350, 1968, "7 İleri S tronic", 9.0, 204, 6.1, 1.0], ["2.0 TFSI 211 HP quattro Tiptronic", "Benzin", 211, 350, 1984, "8 İleri Otomatik", 7.1, 222, 8.5, 1.02]], "Audi_Q5"),
     G("Q5 (FY)", 2017, 2024, 4800000, "Audi Q5 FY front", [4663, 1893, 1659, 2819, 550, 1800, 70],
      [["40 TDI 204 HP quattro S tronic", "Dizel", 204, 400, 1968, "7 İleri S tronic", 7.6, 222, 5.6, 1.0], ["45 TFSI 265 HP quattro S tronic", "Benzin", 265, 370, 1984, "7 İleri S tronic", 6.1, 240, 8.0, 1.05]], "Audi_Q5")]),
  M("mercedes-gla", "Mercedes-Benz", "GLA", "SUV", "Premium C-SUV", "Almanya / Macaristan", [4, 4, 2], 0.06,
    ["Premium kompakt SUV", "Kolay satılır", "Ekonomik 200/180d"], ["Sert süspansiyon", "DCT şanzıman", "Bakım pahalı"],
    [G("GLA (X156)", 2014, 2019, 2300000, "Mercedes-Benz GLA X156 front", [4417, 1804, 1494, 2699, 421, 1450, 50],
      [["GLA 180 122 HP 7G-DCT", "Benzin", 122, 200, 1595, "7 İleri DCT", 10.0, 205, 5.9, 0.97], ["GLA 200 156 HP 7G-DCT", "Benzin", 156, 250, 1595, "7 İleri DCT", 8.9, 215, 6.1, 1.0], ["GLA 200 d 136 HP 7G-DCT", "Dizel", 136, 300, 2143, "7 İleri DCT", 10.0, 205, 4.4, 1.03]], "Mercedes-Benz_GLA-Class"),
     G("GLA (H247)", 2020, 2026, 3600000, "Mercedes-Benz GLA H247 front", [4410, 1834, 1611, 2729, 435, 1500, 43],
      [["GLA 200 163 HP 7G-DCT", "Benzin", 163, 250, 1332, "7 İleri DCT", 8.7, 210, 6.2, 1.0], ["GLA 200 d 150 HP 8G-DCT", "Dizel", 150, 320, 1950, "8 İleri DCT", 8.6, 208, 4.8, 1.05]], "Mercedes-Benz_GLA-Class")]),
  M("mercedes-glc", "Mercedes-Benz", "GLC", "SUV", "Premium D-SUV", "Almanya", [4, 4, 2], 0.055,
    ["Premium SUV, konforlu", "4MATIC seçeneği", "Değerini korur"], ["Çok pahalı bakım", "Kasko yüksek", "Havalı süspansiyon masrafı"],
    [G("GLC (X253)", 2016, 2022, 4500000, "Mercedes-Benz GLC X253 front", [4656, 1890, 1639, 2873, 550, 1850, 66],
      [["GLC 250 211 HP 4MATIC", "Benzin", 211, 350, 1991, "9 İleri Otomatik", 7.3, 222, 7.6, 1.0], ["GLC 220 d 170 HP 4MATIC", "Dizel", 170, 400, 2143, "9 İleri Otomatik", 8.3, 210, 5.5, 1.0], ["GLC 200 197 HP 4MATIC", "Hafif Hibrit", 197, 320, 1497, "9 İleri Otomatik", 7.8, 215, 7.2, 1.05]], "Mercedes-Benz_GLC-Class")]),
  M("hyundai-ix35", "Hyundai", "ix35", "SUV", "C-SUV", "Güney Kore / Çekya", [4, 4, 4], 0.06,
    ["Uygun fiyatlı SUV", "Güvenilir", "Geniş"], ["Sert süspansiyon", "Yüksek tüketim (benzin)", "Ses yalıtımı"],
    [G("ix35", 2010, 2015, 1100000, "Hyundai ix35 front", [4410, 1820, 1660, 2640, 465, 1500, 58],
      [["1.6 GDI 135 HP", "Benzin", 135, 164, 1591, "6 İleri Manuel", 11.3, 180, 6.6, 0.95], ["2.0 CRDi 136 HP 4x4 Otomatik", "Dizel", 136, 320, 1995, "6 İleri Otomatik", 12.0, 182, 7.2, 1.08], ["1.7 CRDi 115 HP", "Dizel", 115, 260, 1685, "6 İleri Manuel", 12.6, 175, 5.3, 1.0], ["2.0 CVVT 163 HP Otomatik", "Benzin", 163, 197, 1998, "6 İleri Otomatik", 10.8, 182, 8.5, 1.0]], "Hyundai_Tucson")]),
  M("hyundai-santafe", "Hyundai", "Santa Fe", "SUV", "D-SUV", "Güney Kore", [3, 4, 3], 0.06,
    ["7 koltuk seçeneği", "Güçlü CRDi", "Zengin donanım"], ["Orta likidite", "Yüksek tüketim", "Büyük boyut"],
    [G("Santa Fe (DM)", 2013, 2018, 2000000, "Hyundai Santa Fe DM front", [4690, 1880, 1680, 2700, 534, 1850, 64],
      [["2.0 CRDi 150 HP 4x4 Otomatik", "Dizel", 150, 383, 1995, "6 İleri Otomatik", 11.9, 190, 6.9, 1.0], ["2.2 CRDi 197 HP 4x4 Otomatik", "Dizel", 197, 436, 2199, "6 İleri Otomatik", 9.9, 190, 7.4, 1.1]], "Hyundai_Santa_Fe"),
     G("Santa Fe (TM)", 2019, 2023, 3200000, "Hyundai Santa Fe TM front", [4770, 1890, 1680, 2765, 625, 1900, 71],
      [["2.2 CRDi 200 HP 4x4 Otomatik", "Dizel", 200, 440, 2199, "8 İleri Otomatik", 9.4, 205, 6.8, 1.0], ["1.6 T-GDI Hybrid 230 HP 4x4", "Hibrit", 230, 350, 1598, "6 İleri Otomatik", 8.9, 187, 6.4, 1.08]], "Hyundai_Santa_Fe")]),
  M("kia-sorento", "Kia", "Sorento", "SUV", "D-SUV", "Güney Kore", [3, 4, 3], 0.06,
    ["7 koltuk", "Güçlü dizel, 4x4", "Uzun garanti geçmişi"], ["Orta likidite", "Yüksek tüketim", "Büyük boyut"],
    [G("Sorento (XM/UM)", 2010, 2020, 2000000, "Kia Sorento UM front", [4780, 1890, 1685, 2780, 605, 1900, 71],
      [["2.2 CRDi 200 HP 4x4 Otomatik", "Dizel", 200, 441, 2199, "6 İleri Otomatik", 9.6, 205, 7.0, 1.0], ["2.0 CRDi 185 HP 4x4 Otomatik", "Dizel", 185, 402, 1995, "6 İleri Otomatik", 10.4, 195, 6.8, 0.97]], "Kia_Sorento")]),
  M("nissan-note", "Nissan", "Note", "Hatchback", "B-MPV", "İngiltere", [3, 4, 4], 0.065,
    ["Geniş iç mekan", "Ekonomik", "Basit mekanik"], ["CVT şanzıman", "Sade iç mekan", "Orta likidite"],
    [G("Note (E12)", 2013, 2017, 900000, "Nissan Note E12 front", [4100, 1695, 1530, 2600, 325, 1050, 41],
      [["1.2 80 HP", "Benzin", 80, 110, 1198, "5 İleri Manuel", 13.7, 165, 4.7, 1.0], ["1.5 dCi 90 HP", "Dizel", 90, 200, 1461, "5 İleri Manuel", 11.9, 179, 3.6, 1.08], ["1.2 DIG-S 98 HP CVT", "Benzin", 98, 142, 1198, "CVT", 12.3, 172, 4.8, 1.05]], "Nissan_Note")]),
  M("jeep-renegade", "Jeep", "Renegade", "SUV", "B-SUV", "İtalya", [3, 3, 3], 0.06,
    ["Jeep imajı", "Yüksek oturuş, 4x4 seçeneği", "Kompakt"], ["Elektrik ve şanzıman sorunları", "Yüksek tüketim", "Orta likidite"],
    [G("Renegade", 2015, 2026, 1800000, "Jeep Renegade front", [4236, 1805, 1667, 2570, 351, 1400, 48],
      [["1.6 Multijet 120 HP", "Dizel", 120, 320, 1598, "6 İleri Manuel", 10.2, 178, 4.6, 1.0], ["1.6 Multijet 130 HP DDCT", "Dizel", 130, 320, 1598, "6 İleri DCT", 10.2, 182, 4.9, 1.05], ["1.4 MultiAir 140 HP DDCT", "Benzin", 140, 230, 1368, "6 İleri DCT", 9.5, 182, 6.0, 1.0], ["1.3 T4 150 HP DDCT", "Benzin", 150, 270, 1332, "6 İleri DCT", 9.4, 196, 6.4, 1.05]], "Jeep_Renegade")]),
  M("mini-cooper", "Mini", "Cooper", "Hatchback", "Premium B", "İngiltere", [4, 3, 3], 0.055,
    ["İkonik tasarım, eğlenceli sürüş", "Kolay satılır", "Değerini korur"], ["Sert süspansiyon", "Arka alan dar", "Prince motor zincir sorunu (eski)"],
    [G("Mini (R56)", 2007, 2013, 1100000, "Mini Cooper R56", [3714, 1683, 1407, 2467, 160, 1150, 40],
      [["Cooper 1.6 120 HP", "Benzin", 120, 160, 1598, "6 İleri Manuel", 9.1, 203, 5.8, 1.0], ["Cooper 1.6 120 HP Otomatik", "Benzin", 120, 160, 1598, "6 İleri Otomatik", 10.4, 198, 6.9, 1.05], ["One 1.4 95 HP", "Benzin", 95, 140, 1397, "6 İleri Manuel", 10.9, 185, 5.7, 0.92]], "Mini_Hatch"),
     G("Mini (F56)", 2014, 2023, 2100000, "Mini Cooper F56", [3821, 1727, 1414, 2495, 211, 1200, 44],
      [["Cooper 1.5 136 HP Steptronic", "Benzin", 136, 220, 1499, "7 İleri DCT", 7.9, 210, 5.3, 1.0], ["One 1.5 102 HP", "Benzin", 102, 190, 1499, "6 İleri Manuel", 9.9, 195, 5.0, 0.9], ["Cooper S 2.0 192 HP Steptronic", "Benzin", 192, 280, 1998, "7 İleri DCT", 6.7, 235, 6.0, 1.15]], "Mini_Hatch")]),
  M("volvo-s60", "Volvo", "S60", "Sedan", "Premium D", "İsveç / ABD", [3, 4, 3], 0.065,
    ["Güvenlikte lider", "Konforlu koltuklar", "Şık İskandinav tasarım"], ["Alman rakiplerinden yavaş satılır", "Parça pahalı", "Değer kaybı yüksek"],
    [G("S60 (2. nesil)", 2011, 2018, 1700000, "Volvo S60 2010 front", [4628, 1865, 1484, 2776, 380, 1550, 67],
      [["1.6 D2 115 HP Powershift", "Dizel", 115, 270, 1560, "6 İleri Powershift", 11.5, 190, 4.4, 1.0], ["2.0 D4 190 HP Geartronic", "Dizel", 190, 400, 1969, "8 İleri Otomatik", 7.9, 230, 4.4, 1.1], ["1.6 T4 180 HP Powershift", "Benzin", 180, 240, 1596, "6 İleri Powershift", 8.3, 225, 7.0, 1.0]], "Volvo_S60"),
     G("S60 (3. nesil)", 2019, 2024, 3600000, "Volvo S60 2019 front", [4761, 1850, 1431, 2872, 442, 1650, 60],
      [["B4 197 HP Mild Hybrid", "Hafif Hibrit", 197, 300, 1969, "8 İleri Otomatik", 7.5, 180, 6.8, 1.0], ["B5 250 HP Mild Hybrid", "Hafif Hibrit", 250, 350, 1969, "8 İleri Otomatik", 6.6, 180, 7.0, 1.08]], "Volvo_S60")]),
);
