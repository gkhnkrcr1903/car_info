/*
 * OTOMATİK ÜRETİLDİ (tools/build_engines.js) — 2026-12-11
 * Piyasada (OtoKarar ilan endeksi) en az 40 ilanla görülen ama uygulamada olmayan motor/şanzıman kombinasyonları.
 * Teknik değerler aynı motorun uygulamadaki eşinden alınır; şanzıman farkı için 0-100 ve tüketim düzeltilir.
 */
addEng("renault-clio", "Clio 5", [["1.0 TCe 90 HP LPG", "Benzin/LPG", 90, 142, 999, "CVT", 13.5, 170, 5.6, 1.01]]); // piyasa: 1.0 TCe Benzin+LPG Otomatik, 4251 ilan
addEng("renault-clio", "Clio 4", [["1.0 TCe 90 HP", "Benzin", 90, 160, 999, "6 İleri Manuel", 12.2, 178, 5.2, 0.97]]); // piyasa: 1.0 TCe Benzin Manuel, 2085 ilan
addEng("renault-clio", "Clio 3", [["1.5 dCi 85 HP Otomatik", "Dizel", 85, 200, 1461, "4 İleri Otomatik", 12.8, 174, 4.8, 1.13]]); // piyasa: 1.5 dCi Dizel Otomatik, 1703 ilan
addEng("renault-clio", "Clio 5", [["0.9 TCe 90 HP", "Benzin", 90, 135, 898, "5 İleri Manuel", 12.2, 182, 4.7, 0.95]]); // piyasa: 0.9 TCe Benzin Manuel, 1110 ilan
addEng("renault-megane", "Megane 4 Sedan", [["1.6 SCe 115 HP LPG", "Benzin/LPG", 115, 156, 1598, "5 İleri Manuel", 11.4, 188, 6.3, 0.86]]); // piyasa: 1.6 Benzin+LPG Manuel, 1872 ilan
addEng("renault-megane", "Megane 4 Sedan", [["1.3 TCe 140 HP LPG", "Benzin/LPG", 140, 240, 1333, "7 İleri EDC", 9.4, 205, 5.6, 1.04]]); // piyasa: 1.3 TCe Benzin+LPG Otomatik, 1424 ilan
addEng("toyota-corolla", "Corolla E210", [["1.5 Vision 125 HP LPG", "Benzin/LPG", 125, 153, 1490, "CVT", 11.4, 190, 6.2, 0.93]]); // piyasa: 1.5 Benzin+LPG Otomatik, 2985 ilan
addEng("toyota-corolla", "Corolla E150", [["1.6 124 HP MMT LPG", "Benzin/LPG", 124, 157, 1598, "Robotize", 11, 195, 6.7, 0.94]]); // piyasa: 1.6 Benzin+LPG Otomatik, 1964 ilan
addEng("toyota-corolla", "Corolla E170", [["1.6 Valvematic 132 HP LPG", "Benzin/LPG", 132, 160, 1598, "CVT", 11.1, 195, 6.3, 0.96]]); // piyasa: 1.6 Benzin+LPG Otomatik, 1964 ilan
addEng("toyota-corolla", "Corolla E210", [["1.6 Vision 132 HP LPG", "Benzin/LPG", 132, 159, 1598, "CVT", 10.8, 195, 6.6, 0.99]]); // piyasa: 1.6 Benzin+LPG Otomatik, 1964 ilan
addEng("toyota-corolla", "Corolla E150", [["1.6 VVT-i 124 HP LPG", "Benzin/LPG", 124, 157, 1598, "5 İleri Manuel", 10.4, 195, 6.9, 0.96]]); // piyasa: 1.6 Benzin+LPG Manuel, 1256 ilan
addEng("honda-civic", "Civic FD6 (8. nesil)", [["1.6 i-VTEC 125 HP LPG", "Benzin/LPG", 125, 152, 1596, "5 İleri Otomatik", 12, 190, 7.6, 1.01]]); // piyasa: 1.6 Benzin+LPG Otomatik, 4384 ilan
addEng("honda-civic", "Civic FB7 (9. nesil)", [["1.6 i-VTEC 125 HP LPG", "Benzin/LPG", 125, 152, 1597, "5 İleri Otomatik", 12, 185, 7.2, 0.99]]); // piyasa: 1.6 Benzin+LPG Otomatik, 4384 ilan
addEng("honda-civic", "Civic FC5 (10. nesil)", [["1.6 i-VTEC Eco 125 HP LPG", "Benzin/LPG", 125, 152, 1597, "CVT", 11.5, 195, 6.5, 0.99]]); // piyasa: 1.6 Benzin+LPG Otomatik, 4384 ilan
addEng("honda-civic", "Civic FC5 (10. nesil)", [["1.5 VTEC Turbo 182 HP LPG", "Benzin/LPG", 182, 220, 1498, "CVT", 8.3, 210, 6.3, 1.16]]); // piyasa: 1.5 VTEC Benzin+LPG Otomatik, 1321 ilan
addEng("honda-civic", "Civic FE (11. nesil)", [["1.5 VTEC Turbo 129 HP LPG", "Benzin/LPG", 129, 180, 1498, "CVT", 10.6, 200, 6.3, 0.96]]); // piyasa: 1.5 VTEC Benzin+LPG Otomatik, 1321 ilan
addEng("honda-civic", "Civic FC5 (10. nesil)", [["1.6 i-DTEC 120 HP", "Dizel", 120, 300, 1597, "6 İleri Manuel", 10.5, 200, 3.8, 1.07]]); // piyasa: 1.6 i-DTEC Dizel Manuel, 655 ilan
addEng("vw-golf", "Golf 6 (Mk6)", [["1.2 TSI 105 HP Otomatik", "Benzin", 105, 175, 1197, "7 İleri DSG", 11.5, 192, 5.9, 1.02]]); // piyasa: 1.2 TSI Benzin Otomatik, 934 ilan
addEng("vw-golf", "Golf 7 (Mk7)", [["1.2 TSI 105 HP Otomatik", "Benzin", 105, 175, 1197, "7 İleri DSG", 10.9, 192, 5.4, 0.95]]); // piyasa: 1.2 TSI Benzin Otomatik, 934 ilan
addEng("vw-passat", "Passat B6", [["1.4 TSI 122 HP Otomatik", "Benzin", 122, 200, 1390, "7 İleri DSG", 11.3, 205, 7.2, 1.02]]); // piyasa: 1.4 TSI BlueMotion Benzin Otomatik, 5173 ilan
addEng("vw-passat", "Passat B7", [["1.4 TSI 122 HP", "Benzin", 122, 200, 1390, "6 İleri Manuel", 9.8, 205, 6.1, 0.9]]); // piyasa: 1.4 TSI BlueMotion Benzin Manuel, 4265 ilan
addEng("vw-passat", "Passat B8", [["1.4 TSI 150 HP", "Benzin", 150, 250, 1395, "6 İleri Manuel", 8, 220, 4.9, 0.92]]); // piyasa: 1.4 TSI BlueMotion Benzin Manuel, 4265 ilan
addEng("hyundai-i20", "i20 (PB)", [["1.4 MPI 100 HP LPG", "Benzin/LPG", 100, 134, 1368, "4 İleri Otomatik", 13.6, 178, 6.3, 0.99]]); // piyasa: 1.4 MPI Benzin+LPG Otomatik, 2454 ilan
addEng("hyundai-i20", "i20 (GB)", [["1.4 MPI 100 HP LPG", "Benzin/LPG", 100, 134, 1368, "4 İleri Otomatik", 13.6, 178, 6.3, 0.99]]); // piyasa: 1.4 MPI Benzin+LPG Otomatik, 2454 ilan
addEng("hyundai-i20", "i20 (BC3)", [["1.4 MPI 100 HP LPG", "Benzin/LPG", 100, 134, 1368, "6 İleri Otomatik", 12.6, 183, 6.2, 0.96]]); // piyasa: 1.4 MPI Benzin+LPG Otomatik, 2454 ilan
addEng("hyundai-i20", "i20 (BC3)", [["1.4 MPI 100 HP", "Benzin", 100, 134, 1368, "5 İleri Manuel", 12.1, 183, 5.9, 0.95]]); // piyasa: 1.4 MPI Benzin Manuel, 559 ilan
addEng("hyundai-i20", "i20 (GB)", [["1.2 MPI 84 HP LPG", "Benzin/LPG", 84, 122, 1248, "5 İleri Manuel", 12.8, 170, 5.1, 0.86]]); // piyasa: 1.2 MPI Benzin+LPG Manuel, 500 ilan
addEng("hyundai-i20", "i20 (BC3)", [["1.2 MPI 84 HP LPG", "Benzin/LPG", 84, 118, 1197, "5 İleri Manuel", 13.1, 173, 5.3, 0.84]]); // piyasa: 1.2 MPI Benzin+LPG Manuel, 500 ilan
addEng("hyundai-tucson", "Tucson (NX4)", [["1.6 T-GDI 177 HP", "Benzin", 177, 265, 1591, "7 İleri DCT", 9.1, 201, 7.7, 1.1]]); // piyasa: 1.6 T-GDI Benzin Otomatik, 1138 ilan
addEng("hyundai-tucson", "Tucson (TL)", [["1.6 T-GDI 177 HP LPG", "Benzin/LPG", 177, 265, 1591, "7 İleri DCT", 9.1, 201, 7.7, 1.06]]); // piyasa: 1.6 T-GDI Benzin+LPG Otomatik, 554 ilan
addEng("hyundai-tucson", "Tucson (NX4)", [["1.6 T-GDI 177 HP LPG", "Benzin/LPG", 177, 265, 1591, "7 İleri DCT", 9.1, 201, 7.7, 1.06]]); // piyasa: 1.6 T-GDI Benzin+LPG Otomatik, 554 ilan
addEng("ford-focus", "Focus 2", [["1.6 100 HP LPG", "Benzin/LPG", 100, 150, 1596, "5 İleri Manuel", 11.9, 185, 7, 0.88]]); // piyasa: 1.6 Benzin+LPG Manuel, 2492 ilan
addEng("ford-focus", "Focus 3", [["1.6 Ti-VCT 105 HP LPG", "Benzin/LPG", 105, 150, 1596, "5 İleri Manuel", 12.4, 187, 6.2, 0.88]]); // piyasa: 1.6 Benzin+LPG Manuel, 2492 ilan
addEng("ford-focus", "Focus 2", [["1.6 Ti-VCT 115 HP LPG", "Benzin/LPG", 115, 155, 1596, "4 İleri Otomatik", 12.6, 185, 7.6, 0.96]]); // piyasa: 1.6 Benzin+LPG Otomatik, 2463 ilan
addEng("ford-focus", "Focus 3", [["1.6 Ti-VCT 125 HP LPG", "Benzin/LPG", 125, 159, 1596, "6 İleri Powershift", 11.9, 195, 6.6, 0.88]]); // piyasa: 1.6 Benzin+LPG Otomatik, 2463 ilan
addEng("peugeot-3008", "3008 (P64)", [["1.5 BlueHDi 130 HP", "Dizel", 130, 300, 1499, "8 İleri Otomatik", 11, 192, 4.6, 1.05]]); // piyasa: 1.5 BlueHDi Dizel Otomatik, 6765 ilan
addEng("peugeot-3008", "3008 (P84)", [["1.6 BlueHDi 120 HP", "Dizel", 120, 300, 1560, "6 İleri Manuel", 10.7, 185, 4.3, 0.92]]); // piyasa: 1.6 BlueHDi Dizel Manuel, 505 ilan
addEng("dacia-duster", "Duster 3", [["1.3 TCe 150 HP", "Benzin", 150, 250, 1332, "6 İleri EDC", 9.7, 195, 6.2, 1.05]]); // piyasa: 1.3 Tce Benzin Otomatik, 1121 ilan
addEng("dacia-duster", "Duster 2", [["1.0 TCe 90 HP", "Benzin", 90, 160, 999, "6 İleri Manuel", 11.7, 178, 5.2, 0.97]]); // piyasa: 1.0 Tce Benzin Manuel, 317 ilan
addEng("dacia-duster", "Duster 1", [["1.5 dCi 110 HP 4x4 Otomatik", "Dizel", 110, 240, 1461, "6 İleri EDC", 13.2, 168, 5.7, 1.15]]); // piyasa: 1.5 DCi Dizel Otomatik, 240 ilan
addEng("opel-corsa", "Corsa D", [["1.2 80 HP Otomatik", "Benzin", 80, 110, 1229, "4 İleri Otomatik", 14.6, 168, 6.1, 0.95]]); // piyasa: 1.2 Benzin Otomatik, 2750 ilan
addEng("opel-corsa", "Corsa E", [["1.2 70 HP Otomatik", "Benzin", 70, 115, 1229, "5 İleri Otomatik", 16.7, 163, 5.9, 0.95]]); // piyasa: 1.2 Benzin Otomatik, 2750 ilan
addEng("opel-corsa", "Corsa D", [["1.4 90 HP LPG", "Benzin/LPG", 90, 125, 1364, "4 İleri Otomatik", 14.6, 170, 7, 0.96]]); // piyasa: 1.4 Benzin+LPG Otomatik, 759 ilan
addEng("opel-corsa", "Corsa E", [["1.4 90 HP LPG", "Benzin/LPG", 90, 130, 1398, "5 İleri Otomatik", 13.9, 175, 5.6, 0.91]]); // piyasa: 1.4 Benzin+LPG Otomatik, 759 ilan
addEng("opel-corsa", "Corsa E", [["1.4 90 HP", "Benzin", 90, 130, 1398, "5 İleri Manuel", 13.4, 175, 5.3, 0.9]]); // piyasa: 1.4 Benzin Manuel, 366 ilan
addEng("opel-corsa", "Corsa D", [["1.3 CDTI 75 HP Otomatik", "Dizel", 75, 170, 1248, "4 İleri Otomatik", 15.2, 163, 4.7, 1.1]]); // piyasa: 1.3 CDTI Dizel Otomatik, 301 ilan
addEng("opel-corsa", "Corsa E", [["1.3 CDTI 95 HP Otomatik", "Dizel", 95, 190, 1248, "4 İleri Otomatik", 12.6, 180, 4, 1.1]]); // piyasa: 1.3 CDTI Dizel Otomatik, 301 ilan
addEng("bmw-3", "3 Serisi E90", [["320i 150 HP LPG", "Benzin/LPG", 150, 200, 1995, "6 İleri Otomatik", 9.6, 215, 7.5, 0.96]]); // piyasa: 320i Benzin+LPG Otomatik, 87 ilan
addEng("bmw-3", "3 Serisi F30", [["320i ED 170 HP LPG", "Benzin/LPG", 170, 250, 1598, "8 İleri Otomatik", 7.9, 225, 5.6, 0.96]]); // piyasa: 320i Benzin+LPG Otomatik, 87 ilan
addEng("mercedes-c", "C Serisi W206", [["C180 Kompressor 156 HP", "Benzin", 156, 230, 1796, "5 İleri Otomatik", 9.6, 223, 8, 0.93]]); // piyasa: 180 Benzin Otomatik, 4965 ilan
addEng("mercedes-c", "C Serisi W205", [["C200 4MATIC 204 HP", "Hibrit", 204, 300, 1496, "9G-Tronic", 7.1, 241, 6.8, 1.05]]); // piyasa: 200 Hibrit Otomatik, 3128 ilan
addEng("mercedes-c", "C Serisi W204", [["C180 Kompressor 156 HP LPG", "Benzin/LPG", 156, 230, 1796, "5 İleri Otomatik", 9.6, 223, 8, 0.89]]); // piyasa: 180 Benzin+LPG Otomatik, 1372 ilan
addEng("kia-sportage", "Sportage NQ5", [["1.6 T-GDI 177 HP", "Benzin", 177, 265, 1591, "7 İleri DCT", 9.1, 201, 7.5, 1.08]]); // piyasa: 1.6 T-GDI Benzin Otomatik, 700 ilan
addEng("kia-sportage", "Sportage (JE)", [["1.6 GDI 135 HP LPG", "Benzin/LPG", 135, 164, 1591, "6 İleri Otomatik", 12.1, 178, 7.4, 0.96]]); // piyasa: 1.6 GDI Benzin+LPG Otomatik, 643 ilan
addEng("kia-sportage", "Sportage (SL)", [["1.6 GDI 135 HP LPG", "Benzin/LPG", 135, 164, 1591, "6 İleri Otomatik", 12.1, 178, 7.4, 0.96]]); // piyasa: 1.6 GDI Benzin+LPG Otomatik, 643 ilan
addEng("kia-sportage", "Sportage QL", [["1.6 T-GDI 177 HP LPG", "Benzin/LPG", 177, 265, 1591, "7 İleri DCT", 9.1, 201, 7.5, 1.04]]); // piyasa: 1.6 GDI Benzin+LPG Otomatik, 643 ilan
addEng("kia-sportage", "Sportage QL", [["1.6 GDI 132 HP LPG", "Benzin/LPG", 132, 161, 1591, "6 İleri Manuel", 11.5, 181, 7, 0.86]]); // piyasa: 1.6 GDI Benzin+LPG Manuel, 482 ilan
addEng("fiat-punto", "Grande Punto / Punto Evo", [["1.4 77 HP LPG", "Benzin/LPG", 77, 115, 1368, "5 İleri Robotize", 13.9, 165, 6, 0.98]]); // piyasa: 1.4 Benzin+LPG Otomatik, 307 ilan
addEng("renault-symbol", "Symbol 3", [["1.2 16V 75 HP", "Benzin", 75, 107, 1149, "5 İleri Manuel", 13.9, 167, 6.3, 0.92]]); // piyasa: 1.2 Benzin Manuel, 501 ilan
addEng("renault-symbol", "Symbol 2 (Thalia)", [["1.4 75 HP LPG", "Benzin/LPG", 75, 112, 1390, "5 İleri Manuel", 13.5, 163, 7.2, 0.96]]); // piyasa: 1.4 Benzin+LPG Manuel, 160 ilan
addEng("renault-symbol", "Symbol 3", [["0.9 TCe 90 HP LPG", "Benzin/LPG", 90, 135, 898, "5 İleri Manuel", 11.1, 175, 5.3, 0.91]]); // piyasa: 0.9 TCe Benzin+LPG Manuel, 61 ilan
addEng("dacia-sandero", "Sandero 2", [["0.9 TCe 90 HP LPG", "Benzin/LPG", 90, 140, 898, "5 İleri Manuel", 11.1, 175, 5.2, 0.93]]); // piyasa: 0.9 TCe Benzin+LPG Manuel, 292 ilan
addEng("dacia-sandero", "Sandero 3", [["1.0 TCe 90 HP LPG", "Benzin/LPG", 90, 142, 999, "CVT", 13, 172, 5.9, 0.96]]); // piyasa: 1.0 TCe Benzin+LPG Otomatik, 62 ilan
addEng("toyota-auris", "Auris 1", [["1.6 VVT-i 124 HP Otomatik LPG", "Benzin/LPG", 124, 157, 1598, "e-CVT", 11.1, 195, 7.4, 1.01]]); // piyasa: 1.6 Benzin+LPG Otomatik, 139 ilan
addEng("toyota-auris", "Auris 2", [["1.6 Valvematic 132 HP LPG", "Benzin/LPG", 132, 160, 1598, "CVT", 10.7, 195, 6, 0.99]]); // piyasa: 1.6 Benzin+LPG Otomatik, 139 ilan
addEng("toyota-auris", "Auris 1", [["1.6 VVT-i 124 HP Otomatik", "Benzin", 124, 157, 1598, "e-CVT", 11.1, 195, 7.4, 1.05]]); // piyasa: 1.6 Benzin Otomatik, 125 ilan
addEng("toyota-auris", "Auris 1", [["1.4 D-4D 90 HP Otomatik", "Dizel", 90, 190, 1364, "e-CVT", 13, 175, 5.2, 1.1]]); // piyasa: 1.4 D-4D Dizel Otomatik, 94 ilan
addEng("toyota-auris", "Auris 2", [["1.4 D-4D 90 HP Otomatik", "Dizel", 90, 205, 1364, "e-CVT", 13.2, 180, 4.5, 1.08]]); // piyasa: 1.4 D-4D Dizel Otomatik, 94 ilan
addEng("toyota-auris", "Auris 1", [["1.6 VVT-i 124 HP LPG", "Benzin/LPG", 124, 157, 1598, "5 İleri Manuel", 10.4, 195, 7, 0.96]]); // piyasa: 1.6 Benzin+LPG Manuel, 57 ilan
addEng("toyota-auris", "Auris 2", [["1.6 Valvematic 132 HP", "Benzin", 132, 160, 1598, "6 İleri Manuel", 10.2, 195, 5.7, 0.98]]); // piyasa: 1.6 Benzin Manuel, 46 ilan
addEng("toyota-yaris", "Yaris 2", [["1.3 VVT-i 87 HP Otomatik", "Benzin", 87, 121, 1298, "e-CVT", 12.2, 170, 6.3, 1.05]]); // piyasa: 1.3 Benzin Otomatik, 237 ilan
addEng("toyota-yaris", "Yaris 2", [["1.3 VVT-i 87 HP LPG", "Benzin/LPG", 87, 121, 1298, "e-CVT", 12.2, 170, 6.3, 1.01]]); // piyasa: 1.3 Benzin+LPG Otomatik, 130 ilan
addEng("toyota-yaris", "Yaris 3", [["1.33 99 HP LPG", "Benzin/LPG", 99, 125, 1329, "CVT", 12.3, 175, 5, 1]]); // piyasa: 1.3 Benzin+LPG Otomatik, 130 ilan
addEng("honda-city", "City (7. nesil)", [["1.5 i-VTEC 121 HP LPG", "Benzin/LPG", 121, 145, 1498, "CVT", 10.7, 190, 5.9, 0.96]]); // piyasa: 1.5 Benzin+LPG Otomatik, 96 ilan
addEng("honda-hrv", "HR-V 2", [["1.5 e:HEV 131 HP", "Hibrit", 131, 253, 1498, "e-CVT", 10.6, 170, 5.4, 1]]); // piyasa: 1.5 Hibrit Otomatik, 544 ilan
addEng("vw-polo", "Polo 5 (6R)", [["1.0 TSI 95 HP", "Benzin", 95, 175, 999, "7 İleri DSG", 10.8, 187, 5.4, 1]]); // piyasa: 1.0 TSI Benzin Otomatik, 2137 ilan
addEng("vw-polo", "Polo 5 (6R)", [["1.4 TDI 90 HP Otomatik", "Dizel", 90, 230, 1422, "7 İleri DSG", 11.6, 182, 3.8, 1.1]]); // piyasa: 1.4 TDI BlueMotion Dizel Otomatik, 1638 ilan
addEng("vw-polo", "Polo 5 (6R)", [["1.6 TDI 90 HP", "Dizel", 90, 230, 1598, "5 İleri Manuel", 11, 182, 3.9, 1.03]]); // piyasa: 1.6 TDI Dizel Manuel, 1592 ilan
addEng("vw-polo", "Polo 6 (AW)", [["1.6 TDI 95 HP", "Dizel", 95, 250, 1598, "5 İleri Manuel", 10.8, 187, 3.7, 1.05]]); // piyasa: 1.6 TDI Dizel Manuel, 1592 ilan
addEng("vw-jetta", "Jetta 5", [["1.6 TDI 105 HP", "Dizel", 105, 250, 1598, "7 İleri DSG", 11.5, 190, 4.4, 1.05]]); // piyasa: 1.6 TDI Dizel Otomatik, 1946 ilan
addEng("vw-jetta", "Jetta 6", [["1.2 TSI 105 HP Otomatik", "Benzin", 105, 175, 1197, "7 İleri DSG", 11.6, 190, 6, 0.98]]); // piyasa: 1.2 TSI Benzin Otomatik, 1363 ilan
addEng("vw-jetta", "Jetta 6", [["1.4 TSI 122 HP", "Benzin", 122, 200, 1390, "6 İleri Manuel", 9.3, 203, 5.3, 0.95]]); // piyasa: 1.4 TSI BlueMotion Benzin Manuel, 360 ilan
addEng("vw-tiguan", "Tiguan 1", [["1.5 TSI 150 HP", "Benzin", 150, 250, 1498, "7 İleri DSG", 9.2, 201, 6.4, 1]]); // piyasa: 1.5 TSI Benzin Otomatik, 3281 ilan
addEng("vw-tiguan", "Tiguan 3", [["1.5 TSI 150 HP", "Benzin", 150, 250, 1498, "7 İleri DSG", 9.2, 201, 6.4, 1]]); // piyasa: 1.5 TSI Benzin Otomatik, 3281 ilan
addEng("vw-tiguan", "Tiguan 1", [["1.4 TSI 150 HP Otomatik", "Benzin", 150, 240, 1390, "7 İleri DSG", 10.3, 192, 8.2, 1]]); // piyasa: 1.4 TSI Benzin Otomatik, 1290 ilan
addEng("vw-tiguan", "Tiguan 1", [["1.6 TDI 105 HP", "Dizel", 105, 250, 1598, "5 İleri Manuel", 11.3, 190, 4.5, 1.02]]); // piyasa: 1.6 TDI Dizel Manuel, 272 ilan
addEng("vw-tiguan", "Tiguan 2", [["1.6 TDI 105 HP", "Dizel", 105, 250, 1598, "5 İleri Manuel", 11.3, 190, 4.5, 1.02]]); // piyasa: 1.6 TDI Dizel Manuel, 272 ilan
addEng("vw-tiguan", "Tiguan 1", [["1.4 TSI 150 HP LPG", "Benzin/LPG", 150, 240, 1390, "6 İleri Manuel", 9.6, 192, 7.8, 0.91]]); // piyasa: 1.4 TSI Benzin+LPG Manuel, 153 ilan
addEng("vw-troc", "T-Roc", [["1.5 TSI 150 HP LPG", "Benzin/LPG", 150, 250, 1498, "7 İleri DSG", 8.4, 205, 5.9, 1.01]]); // piyasa: 1.5 TSI Benzin+LPG Otomatik, 281 ilan
addEng("vw-caddy", "Caddy 3", [["2.0 TDI 140 HP", "Dizel", 140, 320, 1968, "5 İleri Manuel", 10.4, 182, 5.8, 1.07]]); // piyasa: 2.0 TDI Dizel Manuel, 2331 ilan
addEng("vw-caddy", "Caddy 3", [["1.0 TSI 110 HP", "Benzin", 110, 200, 999, "6 İleri Manuel", 9.9, 196, 4.8, 0.97]]); // piyasa: 1.0 TSI Benzin Manuel, 111 ilan
addEng("vw-caddy", "Caddy 3", [["1.9 TDI 105 HP Otomatik", "Dizel", 105, 250, 1896, "6 İleri DSG", 14.2, 165, 6.7, 1.03]]); // piyasa: 1.9 TDI Dizel Otomatik, 92 ilan
addEng("hyundai-accent", "Accent Era", [["1.6 CRDi 136 HP", "Dizel", 136, 260, 1582, "6 İleri Manuel", 10.2, 196, 4.5, 1.08]]); // piyasa: 1.6 CRDI Dizel Manuel, 289 ilan
addEng("hyundai-accent", "Accent Era", [["1.6 CRDi 136 HP Otomatik", "Dizel", 136, 260, 1582, "4 İleri Otomatik", 10.9, 196, 4.9, 1.13]]); // piyasa: 1.6 CRDI Dizel Otomatik, 257 ilan
addEng("hyundai-accent", "Accent Era", [["1.4 97 HP LPG", "Benzin/LPG", 97, 125, 1399, "5 İleri Manuel", 12, 175, 6.4, 0.91]]); // piyasa: 1.4 Benzin+LPG Manuel, 64 ilan
addEng("hyundai-accent", "Accent Blue", [["1.4 CVVT 100 HP LPG", "Benzin/LPG", 100, 134, 1396, "5 İleri Manuel", 11.5, 182, 6, 0.91]]); // piyasa: 1.4 Benzin+LPG Manuel, 64 ilan
addEng("hyundai-accent", "Accent Era", [["1.4 97 HP Otomatik LPG", "Benzin/LPG", 97, 125, 1399, "4 İleri Otomatik", 12.7, 175, 6.8, 0.96]]); // piyasa: 1.4 Benzin+LPG Otomatik, 48 ilan
addEng("hyundai-i30", "i30 (FD)", [["1.6 CRDi 115 HP Otomatik", "Dizel", 115, 255, 1582, "6 İleri Otomatik", 12.2, 188, 5.1, 1.13]]); // piyasa: 1.6 CRDi Dizel Otomatik, 128 ilan
addEng("hyundai-i30", "i30 (GD)", [["1.6 CRDi 128 HP", "Dizel", 128, 260, 1582, "6 İleri Manuel", 10.9, 190, 5, 1.03]]); // piyasa: 1.6 CRDi Dizel Manuel, 119 ilan
addEng("hyundai-i30", "i30 (PD)", [["1.6 CRDi 116 HP", "Dizel", 116, 280, 1598, "6 İleri Manuel", 10.7, 192, 3.9, 1.05]]); // piyasa: 1.6 CRDi Dizel Manuel, 119 ilan
addEng("hyundai-elantra", "Elantra (MD)", [["1.6 CRDi 128 HP Otomatik", "Dizel", 128, 260, 1582, "6 İleri Otomatik", 11.6, 195, 5.1, 1.1]]); // piyasa: 1.6 CRDi Dizel Otomatik, 96 ilan
addEng("hyundai-elantra", "Elantra (AD)", [["1.6 MPI 128 HP LPG", "Benzin/LPG", 128, 155, 1591, "6 İleri Otomatik", 11.6, 195, 6.9, 0.96]]); // piyasa: 1.6 MPI Benzin+LPG Otomatik, 72 ilan
addEng("hyundai-elantra", "Elantra (CN7)", [["1.6 MPI 123 HP LPG", "Benzin/LPG", 123, 151, 1598, "CVT", 11, 190, 6.5, 0.96]]); // piyasa: 1.6 MPI Benzin+LPG Otomatik, 72 ilan
addEng("hyundai-bayon", "Bayon", [["1.4 MPI 100 HP LPG", "Benzin/LPG", 100, 134, 1368, "6 İleri Otomatik", 13.2, 172, 6.4, 0.96]]); // piyasa: 1.4 MPI Benzin+LPG Otomatik, 896 ilan
addEng("hyundai-bayon", "Bayon", [["1.4 MPI 100 HP", "Benzin", 100, 134, 1368, "6 İleri Manuel", 12.7, 172, 6.1, 0.95]]); // piyasa: 1.4 MPI Benzin Manuel, 337 ilan
addEng("hyundai-bayon", "Bayon", [["1.0 T-GDI 100 HP LPG", "Benzin/LPG", 100, 172, 998, "7 İleri DCT", 11.7, 180, 5.6, 1.02]]); // piyasa: 1.0 T-GDI Benzin+LPG Otomatik, 302 ilan
addEng("ford-fiesta", "Fiesta 6", [["1.5 TDCi 85 HP", "Dizel", 85, 215, 1499, "6 İleri Manuel", 12.5, 175, 3.6, 1.05]]); // piyasa: 1.5 TDCi Dizel Manuel, 265 ilan
addEng("ford-fiesta", "Fiesta 6", [["1.6 Ti-VCT 120 HP LPG", "Benzin/LPG", 120, 152, 1596, "6 İleri Powershift", 10.9, 195, 6, 0.96]]); // piyasa: 1.6 Benzin+LPG Otomatik, 187 ilan
addEng("ford-fiesta", "Fiesta 6", [["1.0 EcoBoost 100 HP Otomatik", "Benzin", 100, 170, 999, "6 İleri Powershift", 11.9, 180, 4.7, 1.05]]); // piyasa: 1.0 EcoBoost Benzin Otomatik, 134 ilan
addEng("ford-fiesta", "Fiesta 6", [["1.4 Duratec 96 HP LPG", "Benzin/LPG", 96, 128, 1388, "4 İleri Otomatik", 13.9, 168, 7, 0.96]]); // piyasa: 1.4 Benzin+LPG Otomatik, 133 ilan
addEng("ford-fiesta", "Fiesta 6", [["1.4 Duratec 96 HP", "Benzin", 96, 128, 1388, "5 İleri Manuel", 13.4, 168, 6.7, 0.95]]); // piyasa: 1.4 Benzin Manuel, 63 ilan
addEng("ford-kuga", "Kuga 3", [["1.5 EcoBoost 150 HP Otomatik", "Benzin", 150, 240, 1497, "6 İleri Otomatik", 10.4, 200, 6.8, 0.98]]); // piyasa: 1.5 EcoBoost Benzin Otomatik, 954 ilan
addEng("ford-kuga", "Kuga 2", [["1.5 TDCi 120 HP Otomatik", "Dizel", 120, 300, 1499, "6 İleri Powershift", 12.9, 180, 4.8, 1.07]]); // piyasa: 1.5 TDCI Dizel Otomatik, 371 ilan
addEng("ford-kuga", "Kuga 2", [["1.5 EcoBoost 150 HP LPG", "Benzin/LPG", 150, 240, 1498, "6 İleri Otomatik", 10.1, 195, 7.4, 0.93]]); // piyasa: 1.5 EcoBoost Benzin+LPG Otomatik, 74 ilan
addEng("ford-kuga", "Kuga 2", [["1.6 EcoBoost 182 HP 4x4 LPG", "Benzin/LPG", 182, 240, 1596, "6 İleri Otomatik", 9.7, 205, 7.7, 1.01]]); // piyasa: 1.6 EcoBoost Benzin+LPG Otomatik, 61 ilan
addEng("ford-puma", "Puma", [["1.0 EcoBoost 100 HP", "Benzin", 100, 170, 999, "6 İleri Otomatik", 12.2, 180, 5.8, 1.05]]); // piyasa: 1.0 EcoBoost Hybrid Benzin Otomatik, 208 ilan
addEng("peugeot-308", "308 (T7)", [["1.2 PureTech 110 HP", "Benzin", 110, 205, 1199, "5 İleri Manuel", 11.1, 188, 4.6, 0.92]]); // piyasa: 1.2 Puretech Benzin Manuel, 389 ilan
addEng("peugeot-308", "308 (P5)", [["1.2 PureTech 130 HP", "Benzin", 130, 230, 1199, "5 İleri Manuel", 9.2, 210, 5.4, 0.95]]); // piyasa: 1.2 Puretech Benzin Manuel, 389 ilan
addEng("peugeot-308", "308 (T7)", [["1.6 HDi 110 HP Otomatik", "Dizel", 110, 240, 1560, "4 İleri Otomatik", 12, 190, 5.2, 1.1]]); // piyasa: 1.6 HDi Dizel Otomatik, 75 ilan
addEng("peugeot-308", "308 (T9)", [["1.6 BlueHDi 120 HP", "Dizel", 120, 300, 1560, "5 İleri Manuel", 9.8, 200, 3.6, 1]]); // piyasa: 1.6 BlueHDi Dizel Manuel, 63 ilan
addEng("peugeot-2008", "2008 (1. nesil)", [["1.5 BlueHDi 130 HP", "Dizel", 130, 300, 1499, "8 İleri Otomatik", 9.6, 200, 4.4, 1.08]]); // piyasa: 1.5 BlueHDI Dizel Otomatik, 3008 ilan
addEng("peugeot-2008", "2008 (1. nesil)", [["1.2 PureTech 82 HP LPG", "Benzin/LPG", 82, 118, 1199, "5 İleri Manuel", 13.5, 170, 4.9, 0.86]]); // piyasa: 1.2 PureTech Benzin+LPG Manuel, 320 ilan
addEng("peugeot-2008", "2008 (2. nesil)", [["1.2 PureTech 100 HP LPG", "Benzin/LPG", 100, 205, 1199, "6 İleri Manuel", 10.9, 188, 5.4, 0.86]]); // piyasa: 1.2 PureTech Benzin+LPG Manuel, 320 ilan
addEng("opel-astra", "Astra H", [["1.6 Twinport 115 HP LPG", "Benzin/LPG", 115, 155, 1598, "5 İleri Manuel", 11.1, 190, 6.9, 0.91]]); // piyasa: 1.6 Benzin+LPG Manuel, 1941 ilan
addEng("opel-astra", "Astra J", [["1.6 115 HP LPG", "Benzin/LPG", 115, 155, 1598, "5 İleri Manuel", 12.4, 188, 7.3, 0.91]]); // piyasa: 1.6 Benzin+LPG Manuel, 1941 ilan
addEng("opel-astra", "Astra K", [["1.6 Twinport 115 HP LPG", "Benzin/LPG", 115, 155, 1598, "5 İleri Manuel", 11.1, 190, 6.9, 0.91]]); // piyasa: 1.6 Benzin+LPG Manuel, 1941 ilan
addEng("opel-astra", "Astra J", [["1.6 115 HP", "Benzin", 115, 155, 1598, "5 İleri Manuel", 12.4, 188, 7.3, 0.95]]); // piyasa: 1.6 Benzin Manuel, 1580 ilan
addEng("opel-astra", "Astra K", [["1.6 Twinport 115 HP", "Benzin", 115, 155, 1598, "5 İleri Manuel", 11.1, 190, 6.9, 0.95]]); // piyasa: 1.6 Benzin Manuel, 1580 ilan
addEng("opel-astra", "Astra H", [["1.4 Turbo 140 HP", "Benzin", 140, 200, 1364, "6 İleri Otomatik", 10.5, 200, 6.6, 1.04]]); // piyasa: 1.4 Benzin Otomatik, 1482 ilan
addEng("opel-astra", "Astra J", [["1.6 CDTI 136 HP Otomatik", "Dizel", 136, 320, 1598, "6 İleri Otomatik", 10.7, 205, 4.5, 1.15]]); // piyasa: 1.6 CDTI Dizel Otomatik, 1419 ilan
addEng("opel-astra", "Astra H", [["1.6 Twinport 115 HP Otomatik LPG", "Benzin/LPG", 115, 155, 1598, "6 İleri Otomatik", 11.8, 190, 7.3, 0.96]]); // piyasa: 1.6 Benzin+LPG Otomatik, 1372 ilan
addEng("opel-astra", "Astra H", [["1.4 Turbo 140 HP LPG", "Benzin/LPG", 140, 200, 1364, "6 İleri Otomatik", 10.5, 200, 6.6, 1]]); // piyasa: 1.4 Benzin+LPG Otomatik, 1106 ilan
addEng("opel-astra", "Astra J", [["1.4 Turbo 140 HP LPG", "Benzin/LPG", 140, 200, 1364, "6 İleri Otomatik", 10.5, 200, 6.6, 1]]); // piyasa: 1.4 Benzin+LPG Otomatik, 1106 ilan
addEng("opel-astra", "Astra K", [["1.4 Turbo 150 HP LPG", "Benzin/LPG", 150, 245, 1399, "6 İleri Otomatik", 9.6, 205, 5.7, 1.01]]); // piyasa: 1.4 Benzin+LPG Otomatik, 1106 ilan
addEng("opel-insignia", "Insignia A", [["1.6 CDTI 136 HP Otomatik", "Dizel", 136, 320, 1598, "6 İleri Otomatik", 11.6, 205, 4.7, 1.05]]); // piyasa: 1.6 CDTI Dizel Otomatik, 1410 ilan
addEng("opel-insignia", "Insignia A", [["1.6 Turbo 170 HP LPG", "Benzin/LPG", 170, 280, 1598, "6 İleri Manuel", 9.1, 220, 7.2, 0.91]]); // piyasa: 1.6 Benzin+LPG Manuel, 108 ilan
addEng("opel-insignia", "Insignia A", [["1.6 Turbo 170 HP", "Benzin", 170, 280, 1598, "6 İleri Manuel", 9.1, 220, 7.2, 0.95]]); // piyasa: 1.6 Benzin Manuel, 69 ilan
addEng("skoda-superb", "Superb 4", [["1.5 TSI 150 HP", "Benzin", 150, 250, 1498, "7 İleri DSG", 8.6, 220, 5.6, 1]]); // piyasa: 1.5 TSI Hybrid Benzin Otomatik, 1305 ilan
addEng("skoda-superb", "Superb 2", [["1.6 TDI 105 HP", "Dizel", 105, 250, 1598, "6 İleri Manuel", 11.9, 190, 4.3, 0.97]]); // piyasa: 1.6 TDI Dizel Manuel, 512 ilan
addEng("skoda-superb", "Superb 3", [["1.6 TDI 120 HP", "Dizel", 120, 250, 1598, "5 İleri Manuel", 9.9, 206, 4.1, 0.95]]); // piyasa: 1.6 TDI Dizel Manuel, 512 ilan
addEng("skoda-superb", "Superb 3", [["1.4 TSI 150 HP", "Benzin", 150, 250, 1395, "5 İleri Manuel", 8.1, 220, 5.1, 0.93]]); // piyasa: 1.4 TSI Benzin Manuel, 350 ilan
addEng("skoda-superb", "Superb 2", [["1.4 TSI 125 HP LPG", "Benzin/LPG", 125, 200, 1390, "6 İleri Manuel", 10.5, 200, 6.8, 0.91]]); // piyasa: 1.4 TSI Benzin+LPG Manuel, 59 ilan
addEng("skoda-superb", "Superb 3", [["1.4 TSI 150 HP LPG", "Benzin/LPG", 150, 250, 1395, "5 İleri Manuel", 8.1, 220, 5.1, 0.89]]); // piyasa: 1.4 TSI Benzin+LPG Manuel, 59 ilan
addEng("skoda-kodiaq", "Kodiaq 2", [["1.5 TSI 150 HP", "Benzin", 150, 250, 1498, "7 İleri DSG", 9.7, 200, 6.6, 1]]); // piyasa: 1.5 TSI Benzin Otomatik, 893 ilan
addEng("seat-leon", "Leon 2", [["1.6 TDI 105 HP Otomatik", "Dizel", 105, 250, 1598, "7 İleri DSG", 12.1, 190, 5, 1.1]]); // piyasa: 1.6 TDI Dizel Otomatik, 1001 ilan
addEng("seat-leon", "Leon 2", [["1.2 TSI 110 HP", "Benzin", 110, 175, 1197, "6 İleri Manuel", 9.8, 195, 5, 0.95]]); // piyasa: 1.2 TSI Benzin Manuel, 397 ilan
addEng("seat-leon", "Leon 3", [["1.2 TSI 110 HP Otomatik", "Benzin", 110, 175, 1197, "7 İleri DSG", 10.5, 195, 5.4, 1]]); // piyasa: 1.2 TSI Benzin Otomatik, 365 ilan
addEng("seat-leon", "Leon 4", [["1.5 TSI 150 HP", "Benzin", 150, 250, 1498, "7 İleri DSG", 8.3, 215, 5.2, 1.08]]); // piyasa: 1.5 Benzin Otomatik, 271 ilan
addEng("seat-ibiza", "Ibiza 4 (6J)", [["1.2 TSI 105 HP", "Benzin", 105, 175, 1197, "5 İleri Manuel", 9.3, 190, 4.8, 0.98]]); // piyasa: 1.2 TSI Benzin Manuel, 63 ilan
addEng("audi-a3", "A3 (8Y)", [["35 TFSI 150 HP", "Benzin", 150, 250, 1498, "7 İleri S tronic", 8.2, 224, 5, 1.1]]); // piyasa: 35 TFSI Benzin Otomatik, 3386 ilan
addEng("audi-a4", "A4 (B9)", [["2.0 TDI 143 HP Multitronic", "Dizel", 143, 320, 1968, "CVT", 9.4, 215, 5.4, 1.05]]); // piyasa: 2.0 TDI Dizel Otomatik, 976 ilan
addEng("audi-a4", "A4 (B8)", [["1.4 TFSI 150 HP", "Benzin", 150, 250, 1395, "7 İleri S tronic", 8.9, 210, 5.4, 0.95]]); // piyasa: 1.4 TFSI Benzin Otomatik, 890 ilan
addEng("audi-a6", "A6 (C8)", [["40 TDI 190 HP", "Dizel", 190, 400, 1968, "7 İleri S tronic", 7.7, 237, 4.6, 1.1]]); // piyasa: 40 TDI Dizel Otomatik, 2377 ilan
addEng("audi-a6", "A6 (C8)", [["2.0 TDI 140 HP Multitronic", "Dizel", 140, 320, 1968, "CVT", 10.3, 208, 6.3, 1]]); // piyasa: 2.0 TDI Dizel Otomatik, 681 ilan
addEng("bmw-5", "5 Serisi G60", [["520i 170 HP", "Benzin", 170, 210, 1995, "6 İleri Otomatik", 8.8, 228, 8.4, 1]]); // piyasa: 520i Benzin Otomatik, 8955 ilan
addEng("bmw-5", "5 Serisi G60", [["520d 177 HP", "Dizel", 177, 350, 1995, "6 İleri Otomatik", 8.3, 229, 5.7, 1.05]]); // piyasa: 520d Dizel Otomatik, 1271 ilan
addEng("bmw-5", "5 Serisi F10", [["520i 184 HP LPG", "Benzin/LPG", 184, 270, 1997, "8 İleri Otomatik", 7.9, 230, 6.4, 0.96]]); // piyasa: 520i Benzin+LPG Otomatik, 246 ilan
addEng("bmw-5", "5 Serisi G30", [["520i 170 HP LPG", "Benzin/LPG", 170, 290, 1998, "8 İleri Otomatik", 7.8, 230, 6.2, 0.93]]); // piyasa: 520i Benzin+LPG Otomatik, 246 ilan
addEng("bmw-1", "1 Serisi E87", [["116i 122 HP Otomatik", "Benzin", 122, 160, 1599, "6 İleri Otomatik", 10.9, 200, 6.9, 1.05]]); // piyasa: 116i Benzin Otomatik, 1749 ilan
addEng("bmw-1", "1 Serisi E87", [["116i 122 HP LPG", "Benzin/LPG", 122, 160, 1599, "6 İleri Otomatik", 10.9, 200, 6.9, 1.01]]); // piyasa: 116i Benzin+LPG Otomatik, 75 ilan
addEng("mercedes-a", "A Serisi W177", [["C200 4MATIC 204 HP", "Hibrit", 204, 300, 1496, "9G-Tronic", 7.1, 241, 6.8, 1.05]]); // piyasa: 200 Hibrit Otomatik, 140 ilan
addEng("mercedes-e", "E Serisi W214", [["E180 156 HP", "Benzin", 156, 250, 1595, "7G-Tronic", 9.7, 219, 6.4, 0.95]]); // piyasa: 180 Benzin Otomatik, 2778 ilan
addEng("mercedes-e", "E Serisi W212", [["E180 156 HP LPG", "Benzin/LPG", 156, 250, 1595, "7G-Tronic", 9.7, 219, 6.4, 0.91]]); // piyasa: 180 Benzin+LPG Otomatik, 248 ilan
addEng("mercedes-e", "E Serisi W213", [["E180 156 HP LPG", "Benzin/LPG", 156, 250, 1595, "9G-Tronic", 9, 223, 6.2, 0.91]]); // piyasa: 180 Benzin+LPG Otomatik, 248 ilan
addEng("citroen-c4", "C4 (2. nesil)", [["1.6 e-HDi 115 HP", "Dizel", 115, 270, 1560, "5 İleri Manuel", 11.2, 190, 3.9, 1]]); // piyasa: 1.6 Dizel Manuel, 54 ilan
addEng("nissan-qashqai", "Qashqai J12", [["1.3 DIG-T 160 HP", "Benzin", 160, 270, 1332, "7 İleri DCT", 9.9, 200, 6.2, 1.07]]); // piyasa: 1.3 Benzin Otomatik, 3376 ilan
addEng("nissan-qashqai", "Qashqai J11", [["1.3 DIG-T 158 HP mHEV Xtronic", "Hibrit", 158, 270, 1332, "CVT", 9.2, 200, 6.3, 1]]); // piyasa: 1.3 Hibrit Otomatik, 2160 ilan
addEng("nissan-juke", "Juke F15", [["1.6 117 HP LPG", "Benzin/LPG", 117, 158, 1598, "CVT", 11.5, 170, 6.3, 0.96]]); // piyasa: 1.6 Benzin+LPG Otomatik, 449 ilan
addEng("nissan-juke", "Juke F15", [["1.6 DIG-T 190 HP LPG", "Benzin/LPG", 190, 240, 1618, "6 İleri Manuel", 8, 215, 6.9, 1.11]]); // piyasa: 1.6 Benzin+LPG Manuel, 155 ilan
addEng("nissan-micra", "Micra K13", [["1.2 80 HP LPG", "Benzin/LPG", 80, 108, 1198, "CVT", 15.5, 165, 5.4, 0.99]]); // piyasa: 1.2 Benzin+LPG Otomatik, 173 ilan
addEng("kia-rio", "Rio (UB)", [["1.25 85 HP LPG", "Benzin/LPG", 85, 121, 1248, "5 İleri Manuel", 12.7, 172, 5.2, 0.91]]); // piyasa: 1.2 Benzin+LPG Manuel, 61 ilan
addEng("kia-rio", "Rio (YB)", [["1.2 MPI 84 HP LPG", "Benzin/LPG", 84, 122, 1248, "5 İleri Manuel", 13.1, 173, 5.3, 0.86]]); // piyasa: 1.2 Benzin+LPG Manuel, 61 ilan
addEng("kia-stonic", "Stonic", [["1.4 MPI 100 HP LPG", "Benzin/LPG", 100, 133, 1368, "6 İleri Otomatik", 13, 172, 6.4, 0.96]]); // piyasa: 1.4 MPI Benzin+LPG Otomatik, 317 ilan
addEng("chery-tiggo7", "Tiggo 7 Pro", [["1.6 TGDI 183 HP LPG", "Benzin/LPG", 183, 275, 1598, "7 İleri DCT", 8.9, 195, 7.5, 0.96]]); // piyasa: 1.6 TGDI Benzin+LPG Otomatik, 528 ilan
addEng("chery-tiggo8", "Tiggo 8 Pro", [["1.6 TGDI 183 HP LPG", "Benzin/LPG", 183, 275, 1598, "7 İleri DCT", 9.5, 195, 7.9, 0.96]]); // piyasa: 1.6 TGDI Benzin+LPG Otomatik, 464 ilan
addEng("volvo-xc60", "XC60 1", [["2.0 D4 190 HP Geartronic", "Dizel", 190, 400, 1969, "8 İleri Otomatik", 7.9, 230, 4.4, 1.1]]); // piyasa: 2.0 Dizel Otomatik, 346 ilan
addEng("volvo-xc60", "XC60 2", [["2.0 D4 190 HP Geartronic", "Dizel", 190, 400, 1969, "8 İleri Otomatik", 7.9, 230, 4.4, 1.1]]); // piyasa: 2.0 Dizel Otomatik, 346 ilan
addEng("hyundai-kona", "Kona 1", [["1.6 CRDi 136 HP", "Dizel", 136, 320, 1598, "7 İleri DCT", 11.4, 180, 5.3, 1.05]]); // piyasa: 1.6 CRDI Dizel Otomatik, 193 ilan
addEng("fiat-fiorino", "Fiorino", [["1.4 Fire 77 HP LPG", "Benzin/LPG", 77, 115, 1368, "5 İleri Manuel", 15.2, 156, 7, 0.86]]); // piyasa: 1.4 Benzin+LPG Manuel, 104 ilan
addEng("peugeot-rifter", "Rifter", [["1.6 BlueHDi 100 HP", "Dizel", 100, 254, 1560, "5 İleri Manuel", 12.8, 168, 4.6, 1.05]]); // piyasa: 1.6 BlueHDI Dizel Manuel, 164 ilan
addEng("citroen-berlingo", "Berlingo 3", [["1.6 BlueHDi 100 HP", "Dizel", 100, 254, 1560, "5 İleri Manuel", 12.8, 168, 4.6, 1.05]]); // piyasa: 1.6 BlueHDI Dizel Manuel, 101 ilan
addEng("ford-courier", "Tourneo Courier 2", [["1.0 EcoBoost 125 HP", "Benzin", 125, 200, 999, "6 İleri Manuel", 10.5, 180, 5.8, 1]]); // piyasa: 1.0 EcoBoost Benzin Manuel, 3724 ilan
addEng("ford-courier", "Tourneo Courier 1", [["1.6 TDCi 90 HP", "Dizel", 90, 215, 1560, "5 İleri Manuel", 12.8, 175, 4.6, 1.03]]); // piyasa: 1.6 TDCi Dizel Manuel, 2569 ilan
addEng("ford-courier", "Tourneo Courier 1", [["1.0 EcoBoost 100 HP Otomatik", "Benzin", 100, 170, 999, "7 İleri DCT", 13.9, 173, 5.9, 1]]); // piyasa: 1.0 EcoBoost Benzin Otomatik, 2128 ilan
addEng("ford-courier", "Tourneo Courier 1", [["1.0 EcoBoost 100 HP LPG", "Benzin/LPG", 100, 170, 999, "5 İleri Manuel", 13.2, 173, 5.5, 0.91]]); // piyasa: 1.0 EcoBoost Benzin+LPG Manuel, 1753 ilan
addEng("hyundai-i10", "i10 (IA)", [["1.0 66 HP Otomatik", "Benzin", 66, 95, 998, "4 İleri Otomatik", 15.6, 155, 5.1, 1]]); // piyasa: 1.0 Benzin Otomatik, 56 ilan
addEng("kia-picanto", "Picanto (JA)", [["1.0 MPI 67 HP Otomatik", "Benzin", 67, 96, 998, "4 İleri Otomatik", 15, 161, 4.8, 1]]); // piyasa: 1.0 Benzin Otomatik, 265 ilan
addEng("opel-mokka", "Mokka X", [["1.6 CDTI 136 HP Otomatik", "Dizel", 136, 320, 1598, "6 İleri Otomatik", 10.6, 191, 4.9, 1.1]]); // piyasa: 1.6 CDTI Dizel Otomatik, 138 ilan
addEng("opel-mokka", "Mokka X", [["1.4 Turbo 140 HP", "Benzin", 140, 200, 1364, "6 İleri Manuel", 10.4, 190, 6.7, 0.95]]); // piyasa: 1.4 Benzin Manuel, 84 ilan
addEng("opel-mokka", "Mokka X", [["1.4 Turbo 140 HP LPG", "Benzin/LPG", 140, 200, 1364, "6 İleri Otomatik", 10.9, 190, 7, 0.96]]); // piyasa: 1.4 Benzin+LPG Otomatik, 54 ilan
addEng("opel-grandland", "Grandland X", [["1.6 CDTI 136 HP", "Dizel", 136, 320, 1598, "6 İleri Otomatik", 9.9, 205, 4.4, 1.08]]); // piyasa: 1.6 Dizel Otomatik, 64 ilan
addEng("honda-crv", "CR-V 4", [["1.5 VTEC Turbo 193 HP", "Benzin", 193, 243, 1498, "CVT", 9.8, 210, 7.2, 1]]); // piyasa: 1.5 VTEC Benzin Otomatik, 128 ilan
addEng("honda-crv", "CR-V 6", [["1.5 VTEC Turbo 193 HP", "Benzin", 193, 243, 1498, "CVT", 9.8, 210, 7.2, 1]]); // piyasa: 1.5 VTEC Benzin Otomatik, 128 ilan
addEng("audi-q3", "Q3 (F3)", [["35 TFSI 150 HP", "Benzin", 150, 250, 1498, "7 İleri S tronic", 8.2, 224, 5, 1.1]]); // piyasa: 35 TFSI Benzin Otomatik, 464 ilan
addEng("chevrolet-aveo", "Aveo (T250)", [["1.4 94 HP LPG", "Benzin/LPG", 94, 130, 1399, "4 İleri Otomatik", 13, 170, 7.6, 0.98]]); // piyasa: 1.4 Benzin+LPG Otomatik, 173 ilan
addEng("chevrolet-aveo", "Aveo (T300)", [["1.4 100 HP LPG", "Benzin/LPG", 100, 130, 1398, "6 İleri Otomatik", 12.8, 170, 7.1, 1.01]]); // piyasa: 1.4 Benzin+LPG Otomatik, 173 ilan
addEng("chevrolet-aveo", "Aveo (T250)", [["1.4 101 HP LPG", "Benzin/LPG", 101, 131, 1399, "5 İleri Manuel", 11.4, 175, 6.6, 0.96]]); // piyasa: 1.4 Benzin+LPG Manuel, 171 ilan
addEng("hyundai-getz", "Getz", [["1.4 97 HP LPG", "Benzin/LPG", 97, 125, 1399, "4 İleri Otomatik", 13.8, 165, 7.2, 1.01]]); // piyasa: 1.4 Benzin+LPG Otomatik, 66 ilan
addEng("kia-cerato", "Cerato (YD)", [["1.6 MPI 128 HP LPG", "Benzin/LPG", 128, 157, 1591, "6 İleri Otomatik", 11, 195, 7, 0.96]]); // piyasa: 1.6 MPI Benzin+LPG Otomatik, 47 ilan
addEng("suzuki-vitara", "Vitara", [["1.4 Boosterjet Hybrid 129 HP Otomatik", "Hibrit", 129, 235, 1373, "6 İleri Robotize", 10.2, 190, 5.7, 1.08]]); // piyasa: 1.4 Hibrit Otomatik, 180 ilan
addEng("suzuki-vitara", "Vitara", [["1.6 120 HP Otomatik", "Benzin", 120, 156, 1586, "6 İleri Robotize", 11.7, 180, 6, 1]]); // piyasa: 1.6 Benzin Otomatik, 70 ilan
addEng("suzuki-vitara", "Vitara", [["1.6 120 HP LPG", "Benzin/LPG", 120, 156, 1586, "6 İleri Robotize", 11.7, 180, 6, 0.96]]); // piyasa: 1.6 Benzin+LPG Otomatik, 70 ilan
addEng("skoda-rapid", "Rapid", [["1.2 TSI 90 HP Otomatik", "Benzin", 90, 160, 1197, "7 İleri DSG", 12.6, 185, 5.6, 1]]); // piyasa: 1.2 TSI Benzin Otomatik, 84 ilan
addEng("skoda-rapid", "Rapid", [["1.4 TDI 90 HP", "Dizel", 90, 230, 1422, "5 İleri Manuel", 11.6, 183, 3.5, 1]]); // piyasa: 1.4 TDI Dizel Manuel, 65 ilan
addEng("skoda-rapid", "Rapid", [["1.0 TSI 115 HP", "Benzin", 115, 200, 999, "7 İleri DSG", 9.9, 202, 4.6, 0.97]]); // piyasa: 1.0 TSI Benzin Otomatik, 44 ilan
addEng("dacia-logan", "Logan 1", [["1.2 75 HP LPG", "Benzin/LPG", 75, 107, 1149, "5 İleri Manuel", 14.5, 162, 5.8, 0.93]]); // piyasa: 1.2 Benzin+LPG Manuel, 40 ilan
addEng("opel-crossland", "Crossland", [["1.2 Turbo 130 HP LPG", "Benzin/LPG", 130, 230, 1199, "6 İleri Otomatik", 9.9, 201, 5.9, 1.02]]); // piyasa: 1.2 Benzin+LPG Otomatik, 154 ilan
addEng("opel-crossland", "Crossland", [["1.5 Dizel 110 HP Otomatik", "Dizel", 110, 250, 1499, "6 İleri Otomatik", 11.5, 187, 4.8, 1.1]]); // piyasa: 1.5 Dizel Otomatik, 95 ilan
addEng("audi-q2", "Q2", [["1.6 TDI 105 HP", "Dizel", 105, 250, 1598, "7 İleri S tronic", 11.4, 190, 4.4, 1.05]]); // piyasa: 1.6 TDI Dizel Otomatik, 348 ilan
addEng("audi-q2", "Q2", [["1.0 TFSI 116 HP", "Benzin", 116, 200, 999, "7 İleri S tronic", 9.9, 206, 4.4, 0.95]]); // piyasa: 1.0 TFSI Benzin Otomatik, 97 ilan
addEng("audi-q5", "Q5 (FY)", [["2.0 TDI 170 HP quattro", "Dizel", 170, 350, 1968, "7 İleri S tronic", 9, 204, 6.1, 1]]); // piyasa: 2.0 TDI Dizel Otomatik, 53 ilan
addEng("hyundai-ix35", "ix35", [["1.6 GDI 135 HP LPG", "Benzin/LPG", 135, 164, 1591, "6 İleri Manuel", 11.3, 180, 6.6, 0.91]]); // piyasa: 1.6 GDI Benzin+LPG Manuel, 278 ilan
addEng("volvo-s60", "S60 (2. nesil)", [["1.6 D2 115 HP", "Dizel", 115, 270, 1560, "5 İleri Manuel", 11, 190, 4.1, 0.95]]); // piyasa: 1.6 Dizel Manuel, 54 ilan

// ---- Yıl yıl versiyon verisinden beygir varyantları ----
addEng("fiat-egea", "Egea (356)", [["1.6 Multijet 130 HP", "Dizel", 130, 320, 1598, "5 İleri Manuel", 9.6, 200, 4.3, 1.16]]); // versiyon: 1-6-multijet 130 hp Manuel Dizel, 16 versiyon
addEng("renault-clio", "Clio 3", [["1.2 16V 75 HP Otomatik", "Benzin", 75, 105, 1149, "4 İleri Otomatik", 13.9, 167, 6.3, 0.9]]); // versiyon: 1-2 75 hp Otomatik Benzin, 4 versiyon
addEng("renault-clio", "Clio 3", [["1.4 16V 100 HP LPG", "Benzin/LPG", 100, 129, 1390, "5 İleri Manuel", 12.4, 181, 7.6, 0.97]]); // versiyon: 1-4 100 hp Manuel Benzin+LPG, 2 versiyon
addEng("renault-clio", "Clio 3", [["1.5 dCi 70 HP", "Dizel", 70, 172, 1461, "5 İleri Manuel", 13.6, 166, 4.3, 1.01]]); // versiyon: 1-5-dci 70 hp Manuel Dizel, 4 versiyon
addEng("renault-clio", "Clio 3", [["1.6 16V 110 HP Otomatik LPG", "Benzin/LPG", 110, 149, 1598, "4 İleri Otomatik", 10.5, 194, 7.4, 0.95]]); // versiyon: 1-6 110 hp Otomatik Benzin+LPG, 7 versiyon
addEng("renault-clio", "Clio 3", [["1.6 16V 110 HP Otomatik", "Benzin", 110, 149, 1598, "4 İleri Otomatik", 10.5, 194, 7.4, 0.99]]); // versiyon: 1-6 110 hp Otomatik Benzin, 6 versiyon
addEng("renault-clio", "Clio 4", [["1.5 dCi 65 HP", "Dizel", 65, 179, 1461, "5 İleri Manuel", 15.6, 162, 3.5, 0.93]]); // versiyon: 1-5-dci 65 hp Manuel Dizel, 2 versiyon
addEng("renault-clio", "Clio 4", [["1.6 16V 110 HP Otomatik", "Benzin", 110, 151, 1598, "6 İleri EDC", 11, 190, 7.6, 0.95]]); // versiyon: 1-6 110 hp Otomatik Benzin, 3 versiyon
addEng("renault-clio", "Clio 4", [["1.2 TCe 120 HP", "Benzin", 120, 190, 1197, "5 İleri Manuel", 9.9, 199, 5.6, 1.08]]); // versiyon: 1-2 120 hp Manuel Benzin, 2 versiyon
addEng("renault-clio", "Clio 5", [["1.0 SCe 72 HP LPG", "Benzin/LPG", 72, 103, 999, "5 İleri Manuel", 16.1, 164, 5.3, 0.84]]); // versiyon: 1-0-sce 72 hp Manuel Benzin+LPG, 2 versiyon
addEng("renault-clio", "Clio 5", [["1.0 SCe 72 HP", "Benzin", 72, 103, 999, "5 İleri Manuel", 16.1, 164, 5.3, 0.88]]); // versiyon: 1-0-sce 72 hp Manuel Benzin, 3 versiyon
addEng("renault-clio", "Clio 5", [["1.0 TCe 100 HP", "Benzin", 100, 174, 999, "6 İleri Manuel", 11.5, 183, 5.3, 1.01]]); // versiyon: 1-0-tce 100 hp Manuel Benzin, 6 versiyon
addEng("renault-clio", "Clio 5", [["1.0 TCe 100 HP ECO-G (LPG) Otomatik LPG", "Benzin/LPG", 100, 170, 999, "CVT", 11.8, 183, 5.9, 1.02]]); // versiyon: 1-0-tce 100 hp Otomatik Benzin+LPG, 5 versiyon
addEng("renault-clio", "Clio 5", [["1.0 TCe 100 HP Otomatik", "Benzin", 100, 174, 999, "CVT", 11.5, 183, 5.7, 1.01]]); // versiyon: 1-0-tce 100 hp Otomatik Benzin, 9 versiyon
addEng("renault-clio", "Clio 5", [["1.2 TCe 115 HP Otomatik", "Benzin", 115, 184, 1197, "6 İleri EDC", 10.2, 197, 5.6, 1.06]]); // versiyon: 1-2-tce 115 hp Otomatik Benzin, 2 versiyon
addEng("renault-megane", "Megane 3 Sedan (Fluence)", [["1.4 16V 130 HP LPG", "Benzin/LPG", 130, 157, 1390, "5 İleri Manuel", 10.3, 194, 7.3, 0.98]]); // versiyon: 1-4 130 hp Manuel Benzin+LPG, 2 versiyon
addEng("renault-megane", "Megane 3 Sedan (Fluence)", [["1.6 dCi 130 HP 4x4", "Dizel", 130, 320, 1598, "6 İleri Manuel", 10.5, 190, 5, 1.06]]); // versiyon: 1-6-dci 130 hp Manuel Dizel, 3 versiyon
addEng("renault-megane", "Megane 4 Sedan", [["1.2 TCe 130 HP", "Benzin", 130, 205, 1197, "5 İleri Manuel", 10.2, 200, 5.6, 1.06]]); // versiyon: 1-2-tce 130 hp Manuel Benzin, 8 versiyon
addEng("renault-megane", "Megane 4 Sedan", [["1.5 dCi 90 HP", "Dizel", 90, 222, 1461, "6 İleri Manuel", 12.7, 181, 3.8, 0.98]]); // versiyon: 1-5-dci 90 hp Manuel Dizel, 8 versiyon
addEng("renault-megane", "Megane 4 Sedan", [["1.6 dCi 130 HP 4x4", "Dizel", 130, 320, 1598, "6 İleri Manuel", 10.5, 190, 5, 1.06]]); // versiyon: 1-6-dci 130 hp Manuel Dizel, 2 versiyon
addEng("toyota-corolla", "Corolla E150", [["1.4 D-4D 90 HP Otomatik", "Dizel", 90, 190, 1364, "Robotize", 12.3, 180, 5.3, 1.03]]); // versiyon: 1-4-d-4d 90 hp Otomatik Dizel, 10 versiyon
addEng("toyota-corolla", "Corolla E170", [["1.6 Valvematic 124 HP LPG", "Benzin/LPG", 124, 152, 1598, "6 İleri Manuel", 11.5, 192, 6.2, 0.94]]); // versiyon: 1-6 124 hp Manuel Benzin+LPG, 3 versiyon
addEng("toyota-corolla", "Corolla E210", [["1.8 Hybrid 122 HP Otomatik", "Hibrit", 122, 166, 1798, "e-CVT", 9.9, 174, 4.4, 1.1]]); // versiyon: 1-8-hybrid 122 hp Otomatik Hibrit, 32 versiyon
addEng("honda-civic", "Civic FD6 (8. nesil)", [["1.4 i-VTEC 100 HP", "Benzin", 100, 127, 1339, "5 İleri Manuel", 11.4, 180, 6, 1]]); // versiyon: 1-4 100 hp Manuel Benzin, 3 versiyon
addEng("honda-civic", "Civic FD6 (8. nesil)", [["1.8 i-VTEC 140 HP Otomatik LPG", "Benzin/LPG", 140, 172, 1798, "5 İleri Otomatik", 11, 199, 7.3, 1.03]]); // versiyon: 1-8 140 hp Otomatik Benzin+LPG, 2 versiyon
addEng("honda-civic", "Civic FB7 (9. nesil)", [["1.4 i-VTEC 100 HP LPG", "Benzin/LPG", 100, 127, 1339, "5 İleri Manuel", 11.4, 180, 6, 0.96]]); // versiyon: 1-4 100 hp Manuel Benzin+LPG, 4 versiyon
addEng("honda-civic", "Civic FB7 (9. nesil)", [["1.4 i-VTEC 100 HP", "Benzin", 100, 127, 1339, "5 İleri Manuel", 11.4, 180, 6, 1]]); // versiyon: 1-4 100 hp Manuel Benzin, 6 versiyon
addEng("honda-civic", "Civic FC5 (10. nesil)", [["1.5 VTEC Turbo 182 HP", "Benzin", 182, 220, 1498, "6 İleri Manuel", 8.3, 210, 6.3, 1.2]]); // versiyon: 1-5-vtec 182 hp Manuel Benzin, 3 versiyon
addEng("honda-civic", "Civic FC5 (10. nesil)", [["1.5 VTEC Turbo 129 HP Otomatik LPG", "Benzin/LPG", 129, 169, 1498, "CVT", 10.2, 193, 6, 1.04]]); // versiyon: 1-5-vtec 129 hp Otomatik Benzin+LPG, 3 versiyon
addEng("honda-civic", "Civic FE (11. nesil)", [["1.5 VTEC Turbo 182 HP Otomatik", "Benzin", 182, 239, 1498, "CVT", 8.6, 218, 6.7, 1.14]]); // versiyon: 1-5-vtec 182 hp Otomatik Benzin, 9 versiyon
addEng("vw-golf", "Golf 6 (Mk6)", [["1.4 TSI 121 HP", "Benzin", 121, 199, 1390, "5 İleri Manuel", 9.5, 200, 6.2, 1]]); // versiyon: 1-4-tsi 121 hp Manuel Benzin, 11 versiyon
addEng("vw-golf", "Golf 6 (Mk6)", [["1.4 TSI 158 HP Otomatik", "Benzin", 158, 247, 1390, "7 İleri DSG", 8.1, 213, 6.5, 1.1]]); // versiyon: 1-4-tsi 158 hp Otomatik Benzin, 3 versiyon
addEng("vw-golf", "Golf 6 (Mk6)", [["2.0 TSI GTI 255 HP Otomatik", "Benzin", 255, 359, 1984, "7 İleri DSG", 6, 248, 7.2, 1.35]]); // versiyon: 2-0-tsi 255 hp Otomatik Benzin, 2 versiyon
addEng("vw-golf", "Golf 6 (Mk6)", [["2.0 TSI GTI 227 HP Otomatik", "Benzin", 227, 327, 1984, "7 İleri DSG", 6.4, 241, 7.1, 1.3]]); // versiyon: 2-0-tsi 227 hp Otomatik Benzin, 2 versiyon
addEng("vw-golf", "Golf 7 (Mk7)", [["1.4 TSI 158 HP ACT Otomatik", "Benzin", 158, 276, 1395, "7 İleri DSG", 7.8, 219, 5, 1.11]]); // versiyon: 1-4-tsi 158 hp Otomatik Benzin, 2 versiyon
addEng("vw-golf", "Golf 7 (Mk7)", [["1.4 TSI 121 HP", "Benzin", 121, 195, 1395, "6 İleri Manuel", 9.3, 202, 5.1, 0.99]]); // versiyon: 1-4-tsi 121 hp Manuel Benzin, 7 versiyon
addEng("vw-golf", "Golf 7 (Mk7)", [["1.6 TDI 89 HP", "Dizel", 89, 212, 1598, "6 İleri Manuel", 11.6, 188, 3.8, 0.96]]); // versiyon: 1-6-tdi-bluemotion 89 hp Manuel Dizel, 6 versiyon
addEng("vw-golf", "Golf 7 (Mk7)", [["1.6 TDI 103 HP", "Dizel", 103, 237, 1598, "6 İleri Manuel", 10.6, 195, 3.9, 1.01]]); // versiyon: 1-6-tdi-bluemotion 103 hp Manuel Dizel, 6 versiyon
addEng("vw-golf", "Golf 7 (Mk7)", [["1.6 TDI 103 HP Otomatik", "Dizel", 103, 237, 1598, "7 İleri DSG", 10.6, 195, 4.3, 1.01]]); // versiyon: 1-6-tdi-bluemotion 103 hp Otomatik Dizel, 7 versiyon
addEng("vw-golf", "Golf 7 (Mk7)", [["2.0 TSI GTI 227 HP Otomatik", "Benzin", 227, 328, 1984, "7 İleri DSG", 6.5, 241, 7, 1.35]]); // versiyon: 2-0-tsi 227 hp Otomatik Benzin, 4 versiyon
addEng("vw-golf", "Golf 8 (Mk8)", [["1.5 TSI 148 HP Otomatik", "Benzin", 148, 247, 1498, "7 İleri DSG", 8.4, 215, 5, 1.09]]); // versiyon: 1-5-tsi 148 hp Otomatik Benzin, 13 versiyon
addEng("vw-golf", "Golf 8 (Mk8)", [["1.0 TSI 109 HP Otomatik", "Benzin", 109, 199, 999, "7 İleri DSG", 10.3, 202, 5.5, 0.93]]); // versiyon: 1-0-etsi 109 hp Otomatik Benzin, 8 versiyon
addEng("vw-golf", "Golf 8 (Mk8)", [["2.0 TSI GTI 241 HP Otomatik", "Benzin", 241, 343, 1984, "7 İleri DSG", 6.2, 244, 7.1, 1.35]]); // versiyon: 2-0-tsi 241 hp Otomatik Benzin, 3 versiyon
addEng("vw-golf", "Golf 8 (Mk8)", [["1.5 eTSI 114 HP Otomatik", "Hafif Hibrit", 114, 180, 1498, "7 İleri DSG", 10, 207, 5.2, 1]]); // versiyon: 1-5-etsi 114 hp Otomatik Hibrit, 5 versiyon
addEng("vw-golf", "Golf 8 (Mk8)", [["1.5 TSI 114 HP Otomatik", "Benzin", 114, 202, 1498, "7 İleri DSG", 9.8, 201, 4.8, 1.01]]); // versiyon: 1-5-etsi 114 hp Otomatik Benzin, 6 versiyon
addEng("vw-golf", "Golf 8 (Mk8)", [["1.5 TSI 114 HP", "Benzin", 114, 202, 1498, "6 İleri Manuel", 9.8, 201, 4.8, 1.01]]); // versiyon: 1-5-tsi 114 hp Manuel Benzin, 3 versiyon
addEng("vw-passat", "Passat B7", [["1.4 TSI 158 HP Otomatik", "Benzin", 158, 247, 1390, "7 İleri DSG", 8.8, 219, 6.7, 1.05]]); // versiyon: 1-4-tsi-bluemotion 158 hp Otomatik Benzin, 10 versiyon
addEng("vw-passat", "Passat B7", [["1.4 TSI 158 HP LPG", "Benzin/LPG", 158, 247, 1390, "6 İleri Manuel", 8.8, 219, 6.7, 1.01]]); // versiyon: 1-4-tsi-bluemotion 158 hp Manuel Benzin+LPG, 2 versiyon
addEng("vw-passat", "Passat B7", [["1.4 TSI 158 HP", "Benzin", 158, 247, 1390, "6 İleri Manuel", 8.8, 219, 6.7, 1.05]]); // versiyon: 1-4-tsi-bluemotion 158 hp Manuel Benzin, 8 versiyon
addEng("vw-passat", "Passat B7", [["1.4 TSI 148 HP", "Benzin", 148, 234, 1390, "6 İleri Manuel", 9.2, 215, 6.6, 1.02]]); // versiyon: 1-4-tsi-bluemotion 148 hp Manuel Benzin, 2 versiyon
addEng("vw-passat", "Passat B7", [["1.4 TSI 148 HP Otomatik", "Benzin", 148, 234, 1390, "7 İleri DSG", 9.2, 215, 7, 1.02]]); // versiyon: 1-4-tsi-bluemotion 148 hp Otomatik Benzin, 2 versiyon
addEng("vw-passat", "Passat B8", [["1.4 TSI 123 HP LPG", "Benzin/LPG", 123, 197, 1395, "6 İleri Manuel", 10, 207, 5.6, 0.92]]); // versiyon: 1-4-tsi-bluemotion 123 hp Manuel Benzin+LPG, 2 versiyon
addEng("vw-passat", "Passat B8", [["1.4 TSI 123 HP", "Benzin", 123, 197, 1395, "6 İleri Manuel", 10, 207, 5.6, 0.96]]); // versiyon: 1-4-tsi-bluemotion 123 hp Manuel Benzin, 11 versiyon
addEng("vw-passat", "Passat B8", [["1.6 TDI 103 HP Otomatik", "Dizel", 103, 222, 1598, "7 İleri DSG", 11.8, 198, 4.2, 0.95]]); // versiyon: 1-6 103 hp Otomatik Dizel, 5 versiyon
addEng("vw-passat", "Passat B8", [["1.6 TDI 103 HP", "Dizel", 103, 222, 1598, "6 İleri Manuel", 11.8, 198, 4.2, 0.95]]); // versiyon: 1-6 103 hp Manuel Dizel, 4 versiyon
addEng("vw-passat", "Passat B8", [["2.0 TDI 236 HP Otomatik", "Dizel", 236, 477, 1968, "7 İleri DSG", 6.8, 248, 4.9, 1.3]]); // versiyon: 2-0-tdi-bluemotion 236 hp Otomatik Dizel, 5 versiyon
addEng("vw-passat", "Passat B8", [["1.5 TSI 148 HP", "Benzin", 148, 247, 1498, "6 İleri Manuel", 8.8, 219, 5.4, 1.03]]); // versiyon: 1-5-tsi 148 hp Manuel Benzin, 2 versiyon
addEng("hyundai-i20", "i20 (PB)", [["1.4 100 HP LPG", "Benzin/LPG", 100, 137, 1396, "5 İleri Manuel", 12.6, 175, 6.9, 0.98]]); // versiyon: 1-4 100 hp Manuel Benzin+LPG, 6 versiyon
addEng("hyundai-i20", "i20 (PB)", [["1.4 CRDi 75 HP", "Dizel", 75, 191, 1396, "6 İleri Manuel", 13.9, 170, 4.1, 1.02]]); // versiyon: 1-4-crdi 75 hp Manuel Dizel, 3 versiyon
addEng("hyundai-i20", "i20 (PB)", [["1.4 100 HP", "Benzin", 100, 137, 1396, "5 İleri Manuel", 12.6, 175, 6.9, 1.02]]); // versiyon: 1-4 100 hp Manuel Benzin, 4 versiyon
addEng("hyundai-i20", "i20 (PB)", [["1.25 85 HP LPG", "Benzin/LPG", 85, 128, 1248, "5 İleri Manuel", 12.4, 172, 5.7, 0.91]]); // versiyon: 1-2 85 hp Manuel Benzin+LPG, 7 versiyon
addEng("hyundai-i20", "i20 (PB)", [["1.25 85 HP", "Benzin", 85, 128, 1248, "5 İleri Manuel", 12.4, 172, 5.7, 0.95]]); // versiyon: 1-2 85 hp Manuel Benzin, 8 versiyon
addEng("hyundai-i20", "i20 (GB)", [["1.0 T-GDI 120 HP Otomatik", "Benzin", 120, 200, 998, "7 İleri DCT", 9.7, 193, 5.2, 1.16]]); // versiyon: 1-0-t-gdi 120 hp Otomatik Benzin, 6 versiyon
addEng("hyundai-i20", "i20 (BC3)", [["1.0 T-GDI 90 HP Otomatik", "Benzin", 90, 158, 998, "7 İleri DCT", 12.5, 183, 5.2, 1.03]]); // versiyon: 1-0-t-gdi 90 hp Otomatik Benzin, 6 versiyon
addEng("hyundai-tucson", "Tucson (TL)", [["1.6 T-GDI 177 HP", "Benzin", 177, 265, 1591, "6 İleri Manuel", 9.1, 201, 7.7, 1.1]]); // versiyon: 1-6-t-gdi 177 hp Manuel Benzin, 6 versiyon
addEng("hyundai-tucson", "Tucson (NX4)", [["1.6 T-GDI 160 HP Otomatik", "Benzin", 160, 245, 1591, "7 İleri DCT", 9.7, 196, 7.6, 1.06]]); // versiyon: 1-6-t-gdi 160 hp Otomatik Benzin, 9 versiyon
addEng("hyundai-tucson", "Tucson (NX4)", [["1.6 T-GDI Hybrid 215 HP Otomatik", "Hibrit", 215, 332, 1598, "6 İleri Otomatik", 8.3, 190, 5.5, 1.12]]); // versiyon: 1-6-t-gdi 215 hp Otomatik Hibrit, 2 versiyon
addEng("ford-focus", "Focus 2", [["1.6 100 HP Otomatik", "Benzin", 100, 150, 1596, "4 İleri Otomatik", 11.9, 185, 7.4, 0.92]]); // versiyon: 1-6 100 hp Otomatik Benzin, 4 versiyon
addEng("ford-focus", "Focus 2", [["1.6 Ti-VCT 125 HP LPG", "Benzin/LPG", 125, 166, 1596, "5 İleri Manuel", 10.4, 197, 6.7, 0.96]]); // versiyon: 1-6 125 hp Manuel Benzin+LPG, 2 versiyon
addEng("ford-focus", "Focus 2", [["1.6 TDCi 110 HP", "Dizel", 110, 253, 1560, "5 İleri Manuel", 11.3, 184, 4.8, 1.11]]); // versiyon: 1-6-tdci 110 hp Manuel Dizel, 2 versiyon
addEng("ford-focus", "Focus 3", [["1.6 Ti-VCT 125 HP", "Benzin", 125, 159, 1596, "6 İleri Manuel", 11.9, 195, 6.6, 0.92]]); // versiyon: 1-6 125 hp Manuel Benzin, 52 versiyon
addEng("ford-focus", "Focus 3", [["1.0 EcoBoost 125 HP Otomatik", "Benzin", 125, 170, 999, "6 İleri Powershift", 11, 193, 5.4, 0.95]]); // versiyon: 1-0-ecoboost 125 hp Otomatik Benzin, 2 versiyon
addEng("ford-focus", "Focus 3", [["1.5 EcoBoost 123 HP", "Benzin", 123, 205, 1498, "6 İleri Manuel", 10.4, 197, 6.1, 1]]); // versiyon: 1-5 123 hp Manuel Benzin, 2 versiyon
addEng("ford-focus", "Focus 3", [["1.5 TDCi 120 HP", "Dizel", 120, 270, 1499, "6 İleri Manuel", 10.5, 195, 4.2, 1.05]]); // versiyon: 1-5-tdci 120 hp Manuel Dizel, 3 versiyon
addEng("ford-focus", "Focus 4", [["1.0 EcoBoost 125 HP Otomatik", "Benzin", 125, 170, 999, "6 İleri Otomatik", 10.6, 200, 5.8, 0.95]]); // versiyon: 1-0-ecoboost 125 hp Otomatik Benzin, 2 versiyon
addEng("ford-focus", "Focus 4", [["1.5 Ti-VCT 123 HP LPG", "Benzin/LPG", 123, 150, 1497, "6 İleri Manuel", 12.1, 190, 6.5, 0.91]]); // versiyon: 1-5 123 hp Manuel Benzin+LPG, 6 versiyon
addEng("ford-focus", "Focus 4", [["1.5 Ti-VCT 123 HP", "Benzin", 123, 150, 1497, "6 İleri Manuel", 12.1, 190, 6.5, 0.95]]); // versiyon: 1-5 123 hp Manuel Benzin, 7 versiyon
addEng("peugeot-208", "208 (1. nesil)", [["1.6 e-HDi 92 HP Otomatik", "Dizel", 92, 230, 1560, "6 İleri Otomatik", 11.5, 185, 4.2, 1.05]]); // versiyon: 1-6-hdi 92 hp Otomatik Dizel, 3 versiyon
addEng("peugeot-208", "208 (2. nesil)", [["1.2 PureTech 82 HP", "Benzin", 82, 127, 1199, "5 İleri Manuel", 12.5, 174, 5.5, 0.9]]); // versiyon: 1-2-puretech 82 hp Manuel Benzin, 2 versiyon
addEng("peugeot-3008", "3008 (1. nesil)", [["1.2 PureTech 130 HP", "Benzin", 130, 230, 1199, "5 İleri Manuel", 8.7, 208, 5.6, 1.12]]); // versiyon: 1-2-puretech 130 hp Manuel Benzin, 2 versiyon
addEng("peugeot-3008", "3008 (P84)", [["1.2 Hybrid 136 HP e-DCS6 Otomatik", "Hibrit", 136, 230, 1199, "6 İleri DCT", 8.9, 194, 4.4, 1.12]]); // versiyon: 1-2-mhev 136 hp Otomatik Hibrit, 2 versiyon
addEng("peugeot-3008", "3008 (P64)", [["1.2 PureTech 136 HP Otomatik", "Benzin", 136, 238, 1199, "8 İleri Otomatik", 8.5, 210, 5.6, 1.14]]); // versiyon: 1-2-mhev 136 hp Otomatik Benzin, 4 versiyon
addEng("peugeot-3008", "3008 (P64)", [["1.2 Hybrid 145 HP e-DCS6 Otomatik", "Hibrit", 145, 242, 1199, "6 İleri DCT", 9.8, 204, 5.5, 1.02]]); // versiyon: 1-2-mhev 145 hp Otomatik Hibrit, 8 versiyon
addEng("peugeot-3008", "3008 (P64)", [["1.2 PureTech 145 HP Otomatik", "Benzin", 145, 251, 1199, "8 İleri Otomatik", 8.2, 213, 5.7, 1.16]]); // versiyon: 1-2-mhev 145 hp Otomatik Benzin, 4 versiyon
addEng("dacia-duster", "Duster 2", [["1.5 dCi 95 HP", "Dizel", 95, 223, 1461, "6 İleri Manuel", 12.6, 163, 4.5, 1.03]]); // versiyon: 1-5-bluedci 95 hp Manuel Dizel, 4 versiyon
addEng("dacia-duster", "Duster 2", [["1.6 16V 115 HP", "Benzin", 115, 159, 1598, "5 İleri Manuel", 10.9, 169, 7.6, 0.96]]); // versiyon: 1-6 115 hp Manuel Benzin, 4 versiyon
addEng("dacia-duster", "Duster 2", [["1.0 TCe 100 HP", "Benzin", 100, 174, 999, "6 İleri Manuel", 11, 183, 5.3, 1.01]]); // versiyon: 1-0-tce 100 hp Manuel Benzin, 8 versiyon
addEng("dacia-duster", "Duster 2", [["1.3 TCe 150 HP LPG", "Benzin/LPG", 150, 250, 1332, "6 İleri Manuel", 9.7, 195, 6.2, 1.01]]); // versiyon: 1-3-tce 150 hp Manuel Benzin+LPG, 6 versiyon
addEng("dacia-duster", "Duster 2", [["1.3 TCe 150 HP", "Benzin", 150, 250, 1332, "6 İleri Manuel", 9.7, 195, 6.2, 1.05]]); // versiyon: 1-3-tce 150 hp Manuel Benzin, 9 versiyon
addEng("opel-corsa", "Corsa D", [["1.4 100 HP Otomatik LPG", "Benzin/LPG", 100, 136, 1364, "4 İleri Otomatik", 13.7, 175, 7.1, 1]]); // versiyon: 1-4 100 hp Otomatik Benzin+LPG, 14 versiyon
addEng("opel-corsa", "Corsa D", [["1.4 100 HP LPG", "Benzin/LPG", 100, 136, 1364, "5 İleri Manuel", 13.7, 175, 7.1, 1]]); // versiyon: 1-4 100 hp Manuel Benzin+LPG, 8 versiyon
addEng("opel-corsa", "Corsa D", [["1.4 100 HP Otomatik", "Benzin", 100, 136, 1364, "4 İleri Otomatik", 13.7, 175, 7.1, 1.04]]); // versiyon: 1-4 100 hp Otomatik Benzin, 15 versiyon
addEng("opel-corsa", "Corsa D", [["1.4 100 HP", "Benzin", 100, 136, 1364, "5 İleri Manuel", 13.7, 175, 7.1, 1.04]]); // versiyon: 1-4 100 hp Manuel Benzin, 9 versiyon
addEng("opel-corsa", "Corsa E", [["1.3 CDTI 75 HP", "Dizel", 75, 158, 1248, "5 İleri Manuel", 13.7, 170, 3.5, 0.97]]); // versiyon: 1-3-cdti 75 hp Manuel Dizel, 6 versiyon
addEng("opel-corsa", "Corsa E", [["1.4 100 HP Otomatik LPG", "Benzin/LPG", 100, 142, 1398, "5 İleri Otomatik", 13, 180, 5.7, 0.95]]); // versiyon: 1-4 100 hp Otomatik Benzin+LPG, 2 versiyon
addEng("opel-corsa", "Corsa F", [["1.2 Turbo 100 HP", "Benzin", 100, 205, 1199, "5 İleri Manuel", 10.7, 188, 5.7, 1]]); // versiyon: 1-2 100 hp Manuel Benzin, 4 versiyon
addEng("opel-corsa", "Corsa F", [["1.2 Hybrid 145 HP e-DCT6", "Hibrit", 145, 242, 1199, "6 İleri DCT", 8.6, 197, 4.4, 1.13]]); // versiyon: 1-2 145 hp Otomatik Hibrit, 2 versiyon
addEng("opel-corsa", "Corsa F", [["1.2 Hybrid 110 HP e-DCT6", "Hibrit", 110, 195, 1199, "6 İleri DCT", 10.1, 184, 4.3, 1.03]]); // versiyon: 1-2 110 hp Otomatik Hibrit, 2 versiyon
addEng("skoda-octavia", "Octavia 2 (1Z)", [["1.4 TSI 125 HP", "Benzin", 125, 204, 1390, "5 İleri Manuel", 9.8, 204, 6.2, 1.03]]); // versiyon: 1-4-tsi 125 hp Manuel Benzin, 3 versiyon
addEng("skoda-octavia", "Octavia 2 (1Z)", [["1.6 TDI 115 HP", "Dizel", 115, 269, 1598, "5 İleri Manuel", 10.8, 196, 4.5, 1.09]]); // versiyon: 1-6-tdi 115 hp Manuel Dizel, 2 versiyon
addEng("skoda-octavia", "Octavia 2 (1Z)", [["1.6 TDI 115 HP Otomatik", "Dizel", 115, 269, 1598, "7 İleri DSG", 10.8, 196, 4.9, 1.09]]); // versiyon: 1-6-tdi 115 hp Otomatik Dizel, 2 versiyon
addEng("skoda-octavia", "Octavia 3 (5E)", [["1.4 TSI 140 HP", "Benzin", 140, 237, 1395, "5 İleri Manuel", 8.5, 215, 5, 1.05]]); // versiyon: 1-4-tsi 140 hp Manuel Benzin, 2 versiyon
addEng("skoda-octavia", "Octavia 3 (5E)", [["1.2 TSI 110 HP", "Benzin", 110, 175, 1197, "5 İleri Manuel", 10.3, 196, 5, 0.95]]); // versiyon: 1-2-tsi 110 hp Manuel Benzin, 5 versiyon
addEng("skoda-octavia", "Octavia 4 (NX)", [["1.0 TSI 110 HP Otomatik", "Benzin", 110, 200, 999, "7 İleri DSG", 10.6, 203, 5.5, 0.93]]); // versiyon: 1-0-e-tec 110 hp Otomatik Benzin, 11 versiyon
addEng("skoda-octavia", "Octavia 4 (NX)", [["1.5 TSI 150 HP Otomatik", "Benzin", 150, 250, 1498, "7 İleri DSG", 8.5, 230, 5.8, 1]]); // versiyon: 1-5-e-tec 150 hp Otomatik Benzin, 21 versiyon
addEng("skoda-octavia", "Octavia 4 (NX)", [["2.0 TDI 200 HP Otomatik", "Dizel", 200, 456, 1968, "7 İleri DSG", 7.5, 244, 4.7, 1.25]]); // versiyon: 2-0-tdi 200 hp Otomatik Dizel, 3 versiyon
addEng("kia-sportage", "Sportage (SL)", [["2.0 CRDi 184 HP 4WD Otomatik", "Dizel", 184, 410, 1995, "6 İleri Otomatik", 9.7, 195, 7.6, 1.24]]); // versiyon: 2-0 184 hp Otomatik Dizel, 4 versiyon
addEng("kia-sportage", "Sportage QL", [["1.6 GDI 132 HP Otomatik LPG", "Benzin/LPG", 132, 161, 1591, "7 İleri DCT", 11.5, 181, 7.4, 0.86]]); // versiyon: 1-6-gdi 132 hp Otomatik Benzin+LPG, 7 versiyon
addEng("kia-sportage", "Sportage QL", [["1.6 GDI 132 HP Otomatik", "Benzin", 132, 161, 1591, "7 İleri DCT", 11.5, 181, 7.4, 0.9]]); // versiyon: 1-6-gdi 132 hp Otomatik Benzin, 11 versiyon
addEng("kia-sportage", "Sportage NQ5", [["1.6 T-GDI 136 HP 48V Otomatik", "Hafif Hibrit", 136, 231, 1598, "7 İleri DCT", 10.5, 181, 6.6, 0.97]]); // versiyon: 1-6-crdi 136 hp Otomatik Hibrit, 7 versiyon
addEng("kia-sportage", "Sportage NQ5", [["1.6 T-GDI 150 HP Otomatik", "Benzin", 150, 233, 1591, "7 İleri DCT", 10.1, 193, 7.3, 1.02]]); // versiyon: 1-6-t-gdi 150 hp Otomatik Benzin, 16 versiyon
addEng("kia-sportage", "Sportage NQ5", [["1.6 T-GDI 160 HP 48V Otomatik", "Hafif Hibrit", 160, 263, 1598, "7 İleri DCT", 9.5, 189, 6.8, 1.02]]); // versiyon: 1-6-t-gdi 160 hp Otomatik Hibrit, 6 versiyon
addEng("kia-sportage", "Sportage NQ5", [["1.6 T-GDI 160 HP Otomatik", "Benzin", 160, 245, 1591, "7 İleri DCT", 9.7, 196, 7.4, 1.05]]); // versiyon: 1-6-t-gdi 160 hp Otomatik Benzin, 7 versiyon
addEng("citroen-celysee", "C-Elysée", [["1.2 PureTech 72 HP LPG", "Benzin/LPG", 72, 106, 1199, "5 İleri Manuel", 15.4, 168, 5, 0.82]]); // versiyon: 1-2-vti 72 hp Manuel Benzin+LPG, 6 versiyon
addEng("citroen-celysee", "C-Elysée", [["1.2 PureTech 72 HP", "Benzin", 72, 106, 1199, "5 İleri Manuel", 15.4, 168, 5, 0.86]]); // versiyon: 1-2-vti 72 hp Manuel Benzin, 10 versiyon
addEng("citroen-celysee", "C-Elysée", [["1.6 VTi 115 HP", "Benzin", 115, 150, 1587, "5 İleri Manuel", 11.6, 188, 6.5, 1.05]]); // versiyon: 1-6-vti 115 hp Manuel Benzin, 2 versiyon
addEng("citroen-celysee", "C-Elysée", [["1.6 HDi 100 HP", "Dizel", 100, 246, 1560, "5 İleri Manuel", 10.8, 184, 4.2, 1.08]]); // versiyon: 1-6-bluehdi 100 hp Manuel Dizel, 2 versiyon
addEng("fiat-punto", "Grande Punto / Punto Evo", [["1.2 PureTech 65 HP", "Benzin", 65, 138, 1199, "6 İleri Manuel", 16.5, 156, 6, 0.81]]); // versiyon: 1-2 65 hp Manuel Benzin, 2 versiyon
addEng("fiat-punto", "Grande Punto / Punto Evo", [["1.4 105 HP", "Benzin", 105, 148, 1368, "5 İleri Manuel", 11, 178, 6.7, 1.07]]); // versiyon: 1-4 105 hp Manuel Benzin, 6 versiyon
addEng("fiat-punto", "Grande Punto / Punto Evo", [["1.3 Multijet 95 HP Otomatik", "Dizel", 95, 200, 1248, "5 İleri Robotize", 11.7, 180, 4.4, 1.08]]); // versiyon: 1-3-multijet 95 hp Otomatik Dizel, 2 versiyon
addEng("renault-captur", "Captur 1", [["1.5 dCi 90 HP", "Dizel", 90, 220, 1461, "5 İleri Manuel", 13.1, 170, 3.7, 1.08]]); // versiyon: 1-5-dci 90 hp Manuel Dizel, 13 versiyon
addEng("renault-captur", "Captur 2", [["1.3 TCe 130 HP Otomatik", "Benzin", 130, 235, 1333, "7 İleri EDC", 9.6, 193, 5.9, 1.04]]); // versiyon: 1-3-tce 130 hp Otomatik Benzin, 2 versiyon
addEng("renault-captur", "Captur 2", [["1.3 TCe 140 HP Otomatik", "Benzin", 140, 249, 1333, "7 İleri EDC", 9.2, 197, 6, 1.07]]); // versiyon: 1-3-tce 140 hp Otomatik Benzin, 12 versiyon
addEng("renault-captur", "Captur 2", [["1.3 TCe 155 HP Otomatik", "Hafif Hibrit", 155, 282, 1333, "7 İleri EDC", 9, 201, 6.1, 1.09]]); // versiyon: 1-3-tce 155 hp Otomatik Hibrit, 3 versiyon
addEng("dacia-sandero", "Sandero 1", [["1.6 MPI 85 HP LPG", "Benzin/LPG", 85, 122, 1598, "5 İleri Manuel", 11.9, 173, 7.1, 0.96]]); // versiyon: 1-6 85 hp Manuel Benzin+LPG, 2 versiyon
addEng("dacia-sandero", "Sandero 1", [["1.2 72 HP LPG", "Benzin/LPG", 72, 104, 1149, "5 İleri Manuel", 14.9, 160, 6.8, 0.91]]); // versiyon: 1-2 72 hp Manuel Benzin+LPG, 2 versiyon
addEng("dacia-sandero", "Sandero 2", [["1.5 dCi 75 HP", "Dizel", 75, 191, 1461, "5 İleri Manuel", 13.2, 167, 3.7, 0.99]]); // versiyon: 1-5-dci 75 hp Manuel Dizel, 3 versiyon
addEng("dacia-sandero", "Sandero 3", [["1.0 TCe 100 HP", "Benzin", 100, 155, 999, "5 İleri Manuel", 12.2, 177, 6, 1.04]]); // versiyon: 1-0-tce 100 hp Manuel Benzin, 2 versiyon
addEng("dacia-sandero", "Sandero 3", [["1.0 TCe 100 HP Otomatik", "Benzin", 100, 155, 999, "CVT", 12.2, 177, 6.4, 1.04]]); // versiyon: 1-0-tce 100 hp Otomatik Benzin, 2 versiyon
addEng("toyota-auris", "Auris 1", [["1.33 VVT-i 99 HP", "Benzin", 99, 128, 1329, "6 İleri Manuel", 13.1, 175, 5.9, 0.88]]); // versiyon: 1-3 99 hp Manuel Benzin, 3 versiyon
addEng("toyota-auris", "Auris 1", [["1.6 VVT-i 132 HP LPG", "Benzin/LPG", 132, 165, 1598, "5 İleri Manuel", 10, 198, 7.1, 0.98]]); // versiyon: 1-6 132 hp Manuel Benzin+LPG, 7 versiyon
addEng("toyota-auris", "Auris 1", [["1.6 VVT-i 132 HP", "Benzin", 132, 165, 1598, "5 İleri Manuel", 10, 198, 7.1, 1.02]]); // versiyon: 1-6 132 hp Manuel Benzin, 4 versiyon
addEng("toyota-yaris", "Yaris 2", [["1.3 VVT-i 99 HP", "Benzin", 99, 134, 1298, "5 İleri Manuel", 10.6, 176, 6, 1.05]]); // versiyon: 1-3 99 hp Manuel Benzin, 4 versiyon
addEng("toyota-yaris", "Yaris 2", [["1.3 VVT-i 99 HP Otomatik", "Benzin", 99, 134, 1298, "e-CVT", 10.6, 176, 6.4, 1.05]]); // versiyon: 1-3 99 hp Otomatik Benzin, 4 versiyon
addEng("toyota-yaris", "Yaris 3", [["1.5 Hybrid 75 HP Otomatik", "Hibrit", 75, 89, 1497, "e-CVT", 14, 154, 3.5, 1.02]]); // versiyon: 1-5-hybrid 75 hp Otomatik Hibrit, 10 versiyon
addEng("toyota-yaris", "Yaris 3", [["1.5 111 HP Otomatik LPG", "Benzin/LPG", 111, 136, 1496, "e-CVT", 11, 175, 5.5, 0.98]]); // versiyon: 1-5 111 hp Otomatik Benzin+LPG, 2 versiyon
addEng("toyota-yaris", "Yaris 3", [["1.5 125 HP Otomatik LPG", "Benzin/LPG", 125, 150, 1496, "e-CVT", 10.2, 180, 5.6, 1.03]]); // versiyon: 1-5 125 hp Otomatik Benzin+LPG, 2 versiyon
addEng("toyota-yaris", "Yaris 3", [["1.5 125 HP Otomatik", "Benzin", 125, 150, 1496, "e-CVT", 10.2, 180, 5.6, 1.07]]); // versiyon: 1-5 125 hp Otomatik Benzin, 4 versiyon
addEng("toyota-chr", "C-HR 1", [["1.8 Hybrid 140 HP Otomatik", "Hibrit", 140, 159, 1798, "e-CVT", 10.1, 176, 4.5, 1.05]]); // versiyon: 1-8-hybrid 140 hp Otomatik Hibrit, 3 versiyon
addEng("honda-jazz", "Jazz 2/3", [["1.4 i-VTEC 100 HP LPG", "Benzin/LPG", 100, 127, 1339, "6 İleri Manuel", 12, 182, 5.7, 0.96]]); // versiyon: 1-4 100 hp Manuel Benzin+LPG, 5 versiyon
addEng("honda-jazz", "Jazz 2/3", [["1.4 i-VTEC 100 HP", "Benzin", 100, 127, 1339, "6 İleri Manuel", 12, 182, 5.7, 1]]); // versiyon: 1-4 100 hp Manuel Benzin, 6 versiyon
addEng("honda-jazz", "Jazz 2/3", [["1.3 i-VTEC 102 HP Otomatik", "Benzin", 102, 123, 1318, "CVT", 11.2, 190, 5.4, 0.97]]); // versiyon: 1-3 102 hp Otomatik Benzin, 6 versiyon
addEng("honda-jazz", "Jazz e:HEV", [["1.5 e:HEV 109 HP Otomatik", "Hibrit", 109, 231, 1498, "e-CVT", 10.1, 170, 4.4, 0.96]]); // versiyon: 1-5 109 hp Otomatik Hibrit, 2 versiyon
addEng("vw-polo", "Polo 5 (6R)", [["1.4 74 HP LPG", "Benzin/LPG", 74, 118, 1390, "5 İleri Manuel", 13, 171, 5.9, 0.91]]); // versiyon: 1-4 74 hp Manuel Benzin+LPG, 10 versiyon
addEng("vw-polo", "Polo 5 (6R)", [["1.4 79 HP", "Benzin", 79, 125, 1390, "5 İleri Manuel", 12.5, 174, 5.9, 0.98]]); // versiyon: 1-4 79 hp Manuel Benzin, 2 versiyon
addEng("vw-polo", "Polo 5 (6R)", [["1.4 74 HP Otomatik", "Benzin", 74, 119, 1390, "7 İleri DSG", 13, 171, 6.2, 0.95]]); // versiyon: 1-4 74 hp Otomatik Benzin, 7 versiyon
addEng("vw-polo", "Polo 5 (6R)", [["1.4 TDI 74 HP", "Dizel", 74, 197, 1422, "5 İleri Manuel", 12.3, 173, 3.3, 0.98]]); // versiyon: 1-4-tdi 74 hp Manuel Dizel, 22 versiyon
addEng("vw-polo", "Polo 5 (6R)", [["1.2 TDI 68 HP", "Dizel", 68, 167, 1199, "5 İleri Manuel", 14.7, 169, 3.7, 0.99]]); // versiyon: 1-2-tdi 68 hp Manuel Dizel, 9 versiyon
addEng("vw-polo", "Polo 5 (6R)", [["1.2 68 HP Otomatik", "Benzin", 68, 109, 1198, "7 İleri DSG", 14.6, 164, 5.9, 0.87]]); // versiyon: 1-2-tsi 68 hp Otomatik Benzin, 3 versiyon
addEng("vw-polo", "Polo 5 (6R)", [["1.4 TDI 74 HP Otomatik", "Dizel", 74, 197, 1422, "7 İleri DSG", 12.3, 173, 3.7, 0.98]]); // versiyon: 1-4-tdi 74 hp Otomatik Dizel, 20 versiyon
addEng("vw-polo", "Polo 5 (6R)", [["1.2 TSI 89 HP", "Benzin", 89, 159, 1197, "5 İleri Manuel", 10.9, 183, 4.8, 1.05]]); // versiyon: 1-2-tsi 89 hp Manuel Benzin, 5 versiyon
addEng("vw-polo", "Polo 5 (6R)", [["1.0 TSI 94 HP", "Benzin", 94, 174, 999, "5 İleri Manuel", 10.9, 187, 5.4, 1]]); // versiyon: 1-0-tsi 94 hp Manuel Benzin, 2 versiyon
addEng("vw-polo", "Polo 5 (6R)", [["1.0 74 HP Otomatik", "Benzin", 74, 94, 999, "7 İleri DSG", 14.4, 171, 5.1, 0.93]]); // versiyon: 1-0-tsi 74 hp Otomatik Benzin, 2 versiyon
addEng("vw-polo", "Polo 6 (AW)", [["1.0 74 HP Otomatik", "Benzin", 74, 87, 999, "7 İleri DSG", 16.2, 172, 5.9, 0.86]]); // versiyon: 1-0-tsi 74 hp Otomatik Benzin, 4 versiyon
addEng("vw-jetta", "Jetta 5", [["1.4 TSI 121 HP", "Benzin", 121, 199, 1390, "5 İleri Manuel", 9.7, 203, 6.5, 1]]); // versiyon: 1-4-tsi 121 hp Manuel Benzin, 2 versiyon
addEng("vw-jetta", "Jetta 6", [["1.4 TSI 158 HP Otomatik", "Benzin", 158, 242, 1395, "7 İleri DSG", 8.3, 219, 5.6, 1.11]]); // versiyon: 1-4-tsi 158 hp Otomatik Benzin, 7 versiyon
addEng("vw-tiguan", "Tiguan 1", [["1.4 TSI 123 HP", "Benzin", 123, 205, 1390, "6 İleri Manuel", 10.8, 183, 7.6, 0.89]]); // versiyon: 1-4-tsi 123 hp Manuel Benzin, 5 versiyon
addEng("vw-tiguan", "Tiguan 1", [["1.6 TDI 114 HP", "Dizel", 114, 267, 1598, "5 İleri Manuel", 10.8, 194, 4.6, 1.05]]); // versiyon: 1-6-tdi 114 hp Manuel Dizel, 4 versiyon
addEng("vw-tiguan", "Tiguan 2", [["1.6 TDI 114 HP", "Dizel", 114, 267, 1598, "5 İleri Manuel", 10.8, 194, 4.6, 1.05]]); // versiyon: 1-6-tdi 114 hp Manuel Dizel, 12 versiyon
addEng("vw-troc", "T-Roc", [["1.5 eTSI 150 HP Otomatik", "Hafif Hibrit", 150, 250, 1498, "7 İleri DSG", 8.5, 224, 5.3, 1.08]]); // versiyon: 1-5-etsi 150 hp Otomatik Hibrit, 2 versiyon
addEng("vw-caddy", "Caddy 3", [["2.0 TDI 102 HP", "Dizel", 102, 251, 1968, "5 İleri Manuel", 13.2, 168, 5.9, 1.01]]); // versiyon: 2-0-tdi 102 hp Manuel Dizel, 25 versiyon
addEng("vw-caddy", "Caddy 3", [["2.0 TDI 102 HP Otomatik", "Dizel", 102, 251, 1968, "6 İleri DSG", 13.2, 168, 6.3, 1.01]]); // versiyon: 2-0-tdi 102 hp Otomatik Dizel, 27 versiyon
addEng("vw-caddy", "Caddy 3", [["1.0 TSI 102 HP", "Benzin", 102, 188, 999, "6 İleri Manuel", 10.4, 192, 4.7, 0.95]]); // versiyon: 1-0-tsi 102 hp Manuel Benzin, 2 versiyon
addEng("vw-caddy", "Caddy 5", [["2.0 TDI 122 HP", "Dizel", 122, 320, 1968, "6 İleri Manuel", 11.5, 182, 5.4, 1]]); // versiyon: 2-0-tdi 122 hp Manuel Dizel, 8 versiyon
addEng("hyundai-accent", "Accent Era", [["1.4 108 HP", "Benzin", 108, 136, 1399, "5 İleri Manuel", 11.3, 180, 6.5, 0.99]]); // versiyon: 1-4 108 hp Manuel Benzin, 2 versiyon
addEng("hyundai-accent", "Accent Era", [["1.4 109 HP Otomatik LPG", "Benzin/LPG", 109, 137, 1399, "4 İleri Otomatik", 11.2, 180, 6.9, 0.95]]); // versiyon: 1-4 109 hp Otomatik Benzin+LPG, 2 versiyon
addEng("hyundai-accent", "Accent Era", [["1.6 CRDi 128 HP Otomatik", "Dizel", 128, 248, 1582, "4 İleri Otomatik", 10.6, 193, 4.9, 1.06]]); // versiyon: 1-6-crdi 128 hp Otomatik Dizel, 2 versiyon
addEng("hyundai-accent", "Accent Blue", [["1.4 CVVT 109 HP Otomatik LPG", "Benzin/LPG", 109, 144, 1396, "4 İleri Otomatik", 10.9, 186, 6.5, 0.94]]); // versiyon: 1-4 109 hp Otomatik Benzin+LPG, 8 versiyon
addEng("hyundai-accent", "Accent Blue", [["1.4 CVVT 109 HP Otomatik", "Benzin", 109, 144, 1396, "4 İleri Otomatik", 10.9, 186, 6.5, 0.98]]); // versiyon: 1-4 109 hp Otomatik Benzin, 4 versiyon
addEng("hyundai-accent", "Accent Blue", [["1.4 CVVT 109 HP LPG", "Benzin/LPG", 109, 144, 1396, "5 İleri Manuel", 10.9, 186, 6.5, 0.94]]); // versiyon: 1-4 109 hp Manuel Benzin+LPG, 3 versiyon
addEng("hyundai-accent", "Accent Blue", [["1.4 CVVT 109 HP", "Benzin", 109, 144, 1396, "5 İleri Manuel", 10.9, 186, 6.5, 0.98]]); // versiyon: 1-4 109 hp Manuel Benzin, 3 versiyon
addEng("hyundai-accent", "Accent Blue", [["1.6 CRDi 128 HP Otomatik", "Dizel", 128, 248, 1582, "4 İleri Otomatik", 10.6, 193, 4.9, 1.06]]); // versiyon: 1-6-crdi 128 hp Otomatik Dizel, 12 versiyon
addEng("hyundai-accent", "Accent Blue", [["1.6 CRDi 128 HP", "Dizel", 128, 248, 1582, "5 İleri Manuel", 10.6, 193, 4.9, 1.06]]); // versiyon: 1-6-crdi 128 hp Manuel Dizel, 2 versiyon
addEng("hyundai-i30", "i30 (FD)", [["1.4 109 HP LPG", "Benzin/LPG", 109, 147, 1396, "5 İleri Manuel", 12, 179, 7, 1.01]]); // versiyon: 1-4 109 hp Manuel Benzin+LPG, 2 versiyon
addEng("hyundai-i30", "i30 (FD)", [["1.6 CVVT 122 HP Otomatik LPG", "Benzin/LPG", 122, 154, 1591, "6 İleri Otomatik", 10.8, 192, 7, 0.96]]); // versiyon: 1-6 122 hp Otomatik Benzin+LPG, 3 versiyon
addEng("hyundai-i30", "i30 (FD)", [["1.6 CRDi 90 HP", "Dizel", 90, 211, 1582, "5 İleri Manuel", 13.3, 177, 4.5, 1]]); // versiyon: 1-6-crdi 90 hp Manuel Dizel, 2 versiyon
addEng("hyundai-i30", "i30 (GD)", [["1.6 CVVT 135 HP Otomatik", "Benzin", 135, 172, 1591, "6 İleri Otomatik", 10.2, 198, 6.5, 1.01]]); // versiyon: 1-6-gdi 135 hp Otomatik Benzin, 9 versiyon
addEng("hyundai-i30", "i30 (GD)", [["1.6 CVVT 135 HP LPG", "Benzin/LPG", 135, 172, 1591, "6 İleri Manuel", 10.2, 198, 6.5, 0.97]]); // versiyon: 1-6-gdi 135 hp Manuel Benzin+LPG, 8 versiyon
addEng("hyundai-i30", "i30 (GD)", [["1.6 CVVT 135 HP", "Benzin", 135, 172, 1591, "6 İleri Manuel", 10.2, 198, 6.5, 1.01]]); // versiyon: 1-6-gdi 135 hp Manuel Benzin, 7 versiyon
addEng("hyundai-i30", "i30 (PD)", [["1.6 CRDi 136 HP Otomatik", "Dizel", 136, 319, 1598, "7 İleri DCT", 10.2, 200, 4.3, 1.17]]); // versiyon: 1-6-crdi 136 hp Otomatik Dizel, 4 versiyon
addEng("hyundai-i30", "i30 (PD)", [["1.5 T-GDI 140 HP 48V Otomatik", "Hafif Hibrit", 140, 228, 1482, "7 İleri DCT", 9.6, 203, 5.7, 1.03]]); // versiyon: 1-5-t-gdi-mhev 140 hp Otomatik Hibrit, 2 versiyon
addEng("hyundai-i30", "i30 (PD)", [["1.6 GDI 150 HP Otomatik", "Benzin", 150, 179, 1591, "7 İleri DCT", 10.8, 185, 7.4, 0.99]]); // versiyon: 1-6-t-gdi 150 hp Otomatik Benzin, 2 versiyon
addEng("hyundai-elantra", "Elantra (MD)", [["1.6 CVVT 132 HP LPG", "Benzin/LPG", 132, 162, 1591, "6 İleri Manuel", 11.3, 197, 6.9, 0.97]]); // versiyon: 1-6 132 hp Manuel Benzin+LPG, 9 versiyon
addEng("hyundai-elantra", "Elantra (MD)", [["1.6 CVVT 132 HP", "Benzin", 132, 162, 1591, "6 İleri Manuel", 11.3, 197, 6.9, 1.01]]); // versiyon: 1-6 132 hp Manuel Benzin, 4 versiyon
addEng("hyundai-bayon", "Bayon", [["1.0 T-GDI 90 HP Otomatik", "Benzin", 90, 158, 998, "7 İleri DCT", 12.5, 175, 5.5, 1.02]]); // versiyon: 1-0-t-gdi 90 hp Otomatik Benzin, 5 versiyon
addEng("ford-fiesta", "Fiesta 6", [["1.5 TDCi 75 HP", "Dizel", 75, 195, 1499, "6 İleri Manuel", 13.5, 170, 3.5, 1.01]]); // versiyon: 1-5-tdci 75 hp Manuel Dizel, 13 versiyon
addEng("ford-fiesta", "Fiesta 6", [["1.6 Ti-VCT 105 HP Otomatik", "Benzin", 105, 137, 1596, "6 İleri Powershift", 11.8, 189, 5.9, 0.96]]); // versiyon: 1-6 105 hp Otomatik Benzin, 14 versiyon
addEng("ford-fiesta", "Fiesta 6", [["1.1 85 HP", "Benzin", 85, 110, 1084, "5 İleri Manuel", 14.7, 172, 5.4, 0.9]]); // versiyon: 1-1 85 hp Manuel Benzin, 3 versiyon
addEng("ford-kuga", "Kuga 2", [["2.0 TDCi 163 HP Otomatik", "Dizel", 163, 396, 1997, "6 İleri Powershift", 9.5, 198, 5.2, 1.11]]); // versiyon: 2-0-tdci 163 hp Otomatik Dizel, 2 versiyon
addEng("ford-kuga", "Kuga 2", [["1.5 EcoBoost 182 HP Otomatik LPG", "Benzin/LPG", 182, 281, 1498, "6 İleri Otomatik", 9, 205, 7.6, 1]]); // versiyon: 1-5-ecoboost 182 hp Otomatik Benzin+LPG, 5 versiyon
addEng("ford-kuga", "Kuga 2", [["1.5 EcoBoost 182 HP Otomatik", "Benzin", 182, 281, 1498, "6 İleri Otomatik", 9, 205, 7.6, 1.04]]); // versiyon: 1-5-ecoboost 182 hp Otomatik Benzin, 10 versiyon
addEng("ford-kuga", "Kuga 2", [["1.5 EcoBoost 150 HP", "Benzin", 150, 240, 1498, "6 İleri Manuel", 10.1, 195, 7.4, 0.97]]); // versiyon: 1-5-ecoboost 150 hp Manuel Benzin, 2 versiyon
addEng("ford-kuga", "Kuga 3", [["1.5 EcoBoost 182 HP Otomatik", "Benzin", 182, 281, 1497, "8 İleri Otomatik", 8.6, 210, 7, 1]]); // versiyon: 1-5-ecoboost 182 hp Otomatik Benzin, 7 versiyon
addEng("ford-puma", "Puma", [["1.0 EcoBoost 125 HP Otomatik", "Benzin", 125, 204, 999, "6 İleri Otomatik", 10.7, 190, 6, 1.14]]); // versiyon: 1-0-ecoboost 125 hp Otomatik Benzin, 10 versiyon
addEng("ford-puma", "Puma", [["1.0 EcoBoost 155 HP Otomatik", "Benzin", 155, 243, 999, "6 İleri Otomatik", 9.4, 200, 6.2, 1.24]]); // versiyon: 1-0-ecoboost 155 hp Otomatik Benzin, 4 versiyon
addEng("ford-puma", "Puma", [["1.0 EcoBoost 95 HP", "Benzin", 95, 163, 999, "6 İleri Manuel", 12.6, 178, 5.8, 1.03]]); // versiyon: 1-0-ecoboost 95 hp Manuel Benzin, 2 versiyon
addEng("peugeot-301", "301", [["1.2 PureTech 72 HP", "Benzin", 72, 106, 1199, "5 İleri Manuel", 15.1, 169, 5, 0.86]]); // versiyon: 1-2-puretech 72 hp Manuel Benzin, 3 versiyon
addEng("peugeot-207", "207", [["1.4 VTi 90 HP Otomatik LPG", "Benzin/LPG", 90, 130, 1397, "4 İleri Otomatik", 12.6, 182, 6.4, 0.94]]); // versiyon: 1-4 90 hp Otomatik Benzin+LPG, 5 versiyon
addEng("peugeot-207", "207", [["1.4 VTi 90 HP Otomatik", "Benzin", 90, 130, 1397, "4 İleri Otomatik", 12.6, 182, 6.4, 0.98]]); // versiyon: 1-4 90 hp Otomatik Benzin, 5 versiyon
addEng("peugeot-308", "308 (T7)", [["1.6 VTi 156 HP Otomatik", "Benzin", 156, 198, 1598, "4 İleri Otomatik", 9.3, 208, 7.7, 1.05]]); // versiyon: 1-6-thp 156 hp Otomatik Benzin, 3 versiyon
addEng("peugeot-308", "308 (T9)", [["1.2 PureTech 82 HP", "Benzin", 82, 163, 1199, "5 İleri Manuel", 13.2, 175, 4.4, 0.84]]); // versiyon: 1-2-puretech 82 hp Manuel Benzin, 3 versiyon
addEng("peugeot-308", "308 (T9)", [["1.2 PureTech 130 HP", "Benzin", 130, 230, 1199, "5 İleri Manuel", 9.7, 206, 5.3, 1]]); // versiyon: 1-2-puretech 130 hp Manuel Benzin, 15 versiyon
addEng("peugeot-308", "308 (T9)", [["1.6 e-HDi 92 HP", "Dizel", 92, 227, 1560, "5 İleri Manuel", 13.4, 180, 3.7, 0.93]]); // versiyon: 1-6-hdi 92 hp Manuel Dizel, 8 versiyon
addEng("peugeot-2008", "2008 (1. nesil)", [["1.2 PureTech 110 HP", "Benzin", 110, 205, 1199, "5 İleri Manuel", 10.9, 188, 5, 1]]); // versiyon: 1-2-puretech 110 hp Manuel Benzin, 3 versiyon
addEng("peugeot-2008", "2008 (1. nesil)", [["1.5 BlueHDi 120 HP Otomatik", "Dizel", 120, 282, 1499, "8 İleri Otomatik", 10.1, 196, 4.3, 1.05]]); // versiyon: 1-5-bluehdi 120 hp Otomatik Dizel, 2 versiyon
addEng("peugeot-2008", "2008 (2. nesil)", [["1.2 PureTech 130 HP LPG", "Benzin/LPG", 130, 230, 1199, "6 İleri Manuel", 9.1, 200, 6, 0.96]]); // versiyon: 1-2-puretech 130 hp Manuel Benzin+LPG, 2 versiyon
addEng("peugeot-2008", "2008 (2. nesil)", [["1.2 PureTech 130 HP", "Benzin", 130, 230, 1199, "6 İleri Manuel", 9.1, 200, 6, 1]]); // versiyon: 1-2-puretech 130 hp Manuel Benzin, 20 versiyon
addEng("peugeot-2008", "2008 (2. nesil)", [["1.2 PureTech 155 HP", "Benzin", 155, 265, 1199, "6 İleri Manuel", 8.2, 209, 6.2, 1.07]]); // versiyon: 1-2-puretech 155 hp Manuel Benzin, 2 versiyon
addEng("peugeot-2008", "2008 (2. nesil)", [["1.5 BlueHDi 110 HP", "Dizel", 110, 263, 1499, "6 İleri Manuel", 10.6, 192, 4.3, 1.02]]); // versiyon: 1-5-bluehdi 110 hp Manuel Dizel, 2 versiyon
addEng("peugeot-2008", "2008 (2. nesil)", [["1.2 PureTech 145 HP Otomatik", "Benzin", 145, 251, 1199, "8 İleri Otomatik", 8.5, 206, 6.5, 1.04]]); // versiyon: 1-2-mhev 145 hp Otomatik Benzin, 4 versiyon
addEng("peugeot-2008", "2008 (2. nesil)", [["1.2 Hybrid 145 HP e-DCS6 Otomatik", "Hibrit", 145, 242, 1199, "6 İleri DCT", 9.2, 197, 5, 1.07]]); // versiyon: 1-2-mhev 145 hp Otomatik Hibrit, 4 versiyon
addEng("opel-astra", "Astra H", [["1.3 CDTI 90 HP Otomatik", "Dizel", 90, 200, 1248, "6 İleri Otomatik", 13.7, 175, 5.3, 1.05]]); // versiyon: 1-3-cdti 90 hp Otomatik Dizel, 6 versiyon
addEng("opel-astra", "Astra H", [["1.6 Twinport 115 HP Otomatik", "Benzin", 115, 155, 1598, "6 İleri Otomatik", 11.1, 190, 7.3, 0.95]]); // versiyon: 1-6 115 hp Otomatik Benzin, 9 versiyon
addEng("opel-astra", "Astra J", [["1.3 CDTI 90 HP Otomatik", "Dizel", 90, 182, 1248, "6 İleri Otomatik", 14.2, 173, 4.8, 1.01]]); // versiyon: 1-3-cdti 90 hp Otomatik Dizel, 7 versiyon
addEng("opel-astra", "Astra J", [["1.4 Turbo 140 HP", "Benzin", 140, 200, 1364, "5 İleri Manuel", 10.5, 200, 6.6, 1.04]]); // versiyon: 1-4 140 hp Manuel Benzin, 24 versiyon
addEng("opel-astra", "Astra J", [["1.4 Turbo 120 HP LPG", "Benzin/LPG", 120, 177, 1364, "5 İleri Manuel", 11.5, 192, 6.5, 0.95]]); // versiyon: 1-4 120 hp Manuel Benzin+LPG, 3 versiyon
addEng("opel-astra", "Astra J", [["1.4 Turbo 150 HP", "Benzin", 150, 211, 1364, "5 İleri Manuel", 10.1, 203, 6.7, 1.07]]); // versiyon: 1-4 150 hp Manuel Benzin, 3 versiyon
addEng("opel-astra", "Astra K", [["1.4 Turbo 140 HP LPG", "Benzin/LPG", 140, 232, 1399, "6 İleri Manuel", 10, 201, 5.6, 0.99]]); // versiyon: 1-4 140 hp Manuel Benzin+LPG, 5 versiyon
addEng("opel-astra", "Astra K", [["1.4 Turbo 140 HP Otomatik LPG", "Benzin/LPG", 140, 232, 1399, "6 İleri Otomatik", 10, 201, 6, 0.99]]); // versiyon: 1-4 140 hp Otomatik Benzin+LPG, 8 versiyon
addEng("opel-astra", "Astra K", [["1.4 Turbo 150 HP", "Benzin", 150, 245, 1399, "6 İleri Manuel", 9.6, 205, 5.7, 1.05]]); // versiyon: 1-4 150 hp Manuel Benzin, 3 versiyon
addEng("opel-astra", "Astra K", [["1.4 Turbo 140 HP", "Benzin", 140, 232, 1399, "6 İleri Manuel", 10, 201, 5.6, 1.03]]); // versiyon: 1-4 140 hp Manuel Benzin, 6 versiyon
addEng("opel-astra", "Astra K", [["1.4 Turbo 140 HP Otomatik", "Benzin", 140, 232, 1399, "6 İleri Otomatik", 10, 201, 6, 1.03]]); // versiyon: 1-4 140 hp Otomatik Benzin, 10 versiyon
addEng("opel-astra", "Astra K", [["1.6 CDTI 136 HP", "Dizel", 136, 320, 1598, "6 İleri Manuel", 9.9, 205, 4.4, 1.08]]); // versiyon: 1-6-cdti 136 hp Manuel Dizel, 9 versiyon
addEng("opel-astra", "Astra K", [["1.2 Turbo 110 HP", "Benzin", 110, 197, 1199, "6 İleri Manuel", 10.9, 201, 4.9, 0.95]]); // versiyon: 1-2 110 hp Manuel Benzin, 2 versiyon
addEng("opel-astra", "Astra K", [["1.2 Turbo 145 HP", "Benzin", 145, 246, 1199, "6 İleri Manuel", 9.3, 216, 5.1, 1.04]]); // versiyon: 1-2 145 hp Manuel Benzin, 2 versiyon
addEng("opel-astra", "Astra K", [["1.5 Dizel 122 HP Otomatik", "Dizel", 122, 285, 1499, "8 İleri Otomatik", 11, 205, 4.6, 1.03]]); // versiyon: 1-5 122 hp Otomatik Dizel, 6 versiyon
addEng("opel-insignia", "Insignia A", [["1.6 Turbo 115 HP LPG", "Benzin/LPG", 115, 208, 1598, "6 İleri Manuel", 12.1, 200, 7.1, 0.85]]); // versiyon: 1-6 115 hp Manuel Benzin+LPG, 4 versiyon
addEng("opel-insignia", "Insignia A", [["2.0 CDTI 130 HP Otomatik", "Dizel", 130, 298, 1956, "6 İleri Otomatik", 11.9, 199, 5.7, 0.98]]); // versiyon: 2-0-cdti 130 hp Otomatik Dizel, 6 versiyon
addEng("opel-insignia", "Insignia A", [["2.0 CDTI 195 HP Otomatik", "Dizel", 195, 411, 1956, "6 İleri Otomatik", 9.3, 221, 6.1, 1.13]]); // versiyon: 2-0-cdti 195 hp Otomatik Dizel, 2 versiyon
addEng("skoda-fabia", "Fabia 2", [["1.2 TSI 70 HP", "Benzin", 70, 128, 1197, "6 İleri Manuel", 12.9, 173, 4.9, 0.93]]); // versiyon: 1-2 70 hp Manuel Benzin, 9 versiyon
addEng("skoda-fabia", "Fabia 2", [["1.2 TSI 86 HP", "Benzin", 86, 151, 1197, "6 İleri Manuel", 11.4, 182, 5.1, 1]]); // versiyon: 1-2-tsi 86 hp Manuel Benzin, 2 versiyon
addEng("skoda-fabia", "Fabia 2", [["1.2 TSI 105 HP Otomatik", "Benzin", 105, 175, 1197, "Otomatik", 10.1, 192, 5.6, 1.05]]); // versiyon: 1-2-tsi 105 hp Otomatik Benzin, 2 versiyon
addEng("skoda-fabia", "Fabia 3", [["1.2 TSI 90 HP", "Benzin", 90, 150, 1197, "6 İleri Manuel", 10.6, 186, 4.7, 0.96]]); // versiyon: 1-2-tsi 90 hp Manuel Benzin, 4 versiyon
addEng("skoda-fabia", "Fabia 3", [["1.2 TSI 110 HP Otomatik", "Benzin", 110, 175, 1197, "7 İleri DSG", 9.4, 196, 5.2, 1.03]]); // versiyon: 1-2-tsi 110 hp Otomatik Benzin, 6 versiyon
addEng("skoda-fabia", "Fabia 4", [["1.5 TSI 150 HP Otomatik", "Benzin", 150, 250, 1498, "7 İleri DSG", 8.5, 230, 5.8, 1]]); // versiyon: 1-5-tsi 150 hp Otomatik Benzin, 3 versiyon
addEng("skoda-superb", "Superb 2", [["1.4 TSI 150 HP", "Benzin", 150, 232, 1390, "6 İleri Manuel", 9.4, 209, 7, 1.02]]); // versiyon: 1-4-tsi 150 hp Manuel Benzin, 2 versiyon
addEng("skoda-superb", "Superb 2", [["1.4 TSI 150 HP Otomatik", "Benzin", 150, 232, 1390, "7 İleri DSG", 9.4, 209, 7.4, 1.02]]); // versiyon: 1-4-tsi 150 hp Otomatik Benzin, 2 versiyon
addEng("skoda-superb", "Superb 2", [["1.6 TDI 120 HP", "Dizel", 120, 279, 1598, "6 İleri Manuel", 11.4, 196, 4.7, 1.07]]); // versiyon: 1-6-tdi 120 hp Manuel Dizel, 2 versiyon
addEng("skoda-superb", "Superb 2", [["1.6 TDI 120 HP Otomatik", "Dizel", 120, 279, 1598, "7 İleri DSG", 11.4, 196, 5.1, 1.07]]); // versiyon: 1-6-tdi 120 hp Otomatik Dizel, 2 versiyon
addEng("skoda-superb", "Superb 3", [["1.4 TSI 125 HP", "Benzin", 125, 217, 1395, "5 İleri Manuel", 9.6, 210, 5.3, 0.92]]); // versiyon: 1-4-tsi 125 hp Manuel Benzin, 3 versiyon
addEng("skoda-superb", "Superb 4", [["2.0 TDI 193 HP Otomatik", "Dizel", 193, 443, 1968, "7 İleri DSG", 7.8, 236, 5, 1.17]]); // versiyon: 2-0-tdi 193 hp Otomatik Dizel, 2 versiyon
addEng("skoda-kodiaq", "Kodiaq 1", [["1.4 TSI 125 HP LPG", "Benzin/LPG", 125, 217, 1395, "5 İleri Manuel", 10.8, 189, 6.8, 0.87]]); // versiyon: 1-4-tsi 125 hp Manuel Benzin+LPG, 2 versiyon
addEng("seat-leon", "Leon 3", [["1.4 TSI 140 HP", "Benzin", 140, 219, 1395, "6 İleri Manuel", 8.5, 211, 5.4, 1.07]]); // versiyon: 1-4-tsi 140 hp Manuel Benzin, 5 versiyon
addEng("seat-leon", "Leon 3", [["1.4 TSI 125 HP", "Benzin", 125, 200, 1395, "6 İleri Manuel", 9.1, 205, 5.3, 1.03]]); // versiyon: 1-4-tsi 125 hp Manuel Benzin, 5 versiyon
addEng("seat-leon", "Leon 3", [["1.6 TDI 105 HP Otomatik", "Dizel", 105, 241, 1598, "7 İleri DSG", 10.7, 190, 4.2, 1]]); // versiyon: 1-6-tdi 105 hp Otomatik Dizel, 5 versiyon
addEng("seat-leon", "Leon 3", [["1.4 TSI 150 HP", "Benzin", 150, 232, 1395, "6 İleri Manuel", 8.2, 215, 5.5, 1.1]]); // versiyon: 1-4 150 hp Manuel Benzin, 3 versiyon
addEng("seat-leon", "Leon 3", [["1.4 TSI 150 HP Otomatik", "Benzin", 150, 232, 1395, "7 İleri DSG", 8.2, 215, 5.9, 1.1]]); // versiyon: 1-4 150 hp Otomatik Benzin, 10 versiyon
addEng("seat-leon", "Leon 3", [["1.0 TSI 115 HP", "Benzin", 115, 200, 999, "6 İleri Manuel", 9.9, 200, 4.6, 1.02]]); // versiyon: 1-0 115 hp Manuel Benzin, 2 versiyon
addEng("seat-leon", "Leon 3", [["1.5 TSI 130 HP", "Benzin", 130, 223, 1498, "6 İleri Manuel", 9, 207, 5.1, 1.03]]); // versiyon: 1-5 130 hp Manuel Benzin, 2 versiyon
addEng("seat-leon", "Leon 4", [["1.0 TSI 110 HP Otomatik", "Benzin", 110, 200, 999, "7 İleri DSG", 9.8, 193, 5.4, 1.05]]); // versiyon: 1-0-etsi 110 hp Otomatik Benzin, 4 versiyon
addEng("seat-leon", "Leon 4", [["1.5 TSI 130 HP", "Benzin", 130, 223, 1498, "5 İleri Manuel", 9, 207, 5.1, 1.03]]); // versiyon: 1-5-tsi 130 hp Manuel Benzin, 2 versiyon
addEng("seat-ibiza", "Ibiza 4 (6J)", [["1.6 TDI 90 HP Otomatik", "Dizel", 90, 230, 1598, "7 İleri DSG", 11.4, 180, 4.6, 1.05]]); // versiyon: 1-6-tdi 90 hp Otomatik Dizel, 2 versiyon
addEng("seat-ibiza", "Ibiza 4 (6J)", [["1.2 TSI 90 HP", "Benzin", 90, 155, 1197, "5 İleri Manuel", 10.7, 183, 5, 0.98]]); // versiyon: 1-2-tsi 90 hp Manuel Benzin, 9 versiyon
addEng("seat-ibiza", "Ibiza 5 (KJ)", [["1.5 TSI 150 HP Otomatik", "Benzin", 150, 250, 1498, "7 İleri DSG", 8.3, 215, 5.2, 1.08]]); // versiyon: 1-5 150 hp Otomatik Benzin, 3 versiyon
addEng("audi-a3", "A3 (8P)", [["1.4 TFSI 123 HP", "Benzin", 123, 197, 1390, "5 İleri Manuel", 9.3, 202, 6, 1.02]]); // versiyon: 1-4-tfsi 123 hp Manuel Benzin, 7 versiyon
addEng("audi-a3", "A3 (8P)", [["1.8 TFSI 158 HP Multitronic Otomatik", "Benzin", 158, 248, 1798, "CVT", 8.7, 224, 7, 1]]); // versiyon: 1-8-tfsi 158 hp Otomatik Benzin, 2 versiyon
addEng("audi-a3", "A3 (8V)", [["1.4 TFSI 138 HP Otomatik", "Benzin", 138, 217, 1395, "7 İleri S tronic", 8.9, 213, 5.1, 1.04]]); // versiyon: 1-4-tfsi 138 hp Otomatik Benzin, 8 versiyon
addEng("audi-a3", "A3 (8V)", [["1.6 TDI 103 HP Otomatik", "Dizel", 103, 237, 1598, "7 İleri S tronic", 10.8, 200, 3.9, 1.01]]); // versiyon: 1-6-tdi 103 hp Otomatik Dizel, 33 versiyon
addEng("audi-a3", "A3 (8V)", [["1.4 TFSI 148 HP Otomatik", "Benzin", 148, 230, 1395, "7 İleri S tronic", 8.5, 217, 5.2, 1.06]]); // versiyon: 1-4-tfsi 148 hp Otomatik Benzin, 9 versiyon
addEng("audi-a3", "A3 (8V)", [["1.6 TDI 109 HP", "Dizel", 109, 248, 1598, "5 İleri Manuel", 10.5, 203, 3.9, 1.03]]); // versiyon: 1-6-tdi 109 hp Manuel Dizel, 3 versiyon
addEng("audi-a4", "A4 (B8)", [["2.0 TDI 161 HP Multitronic", "Dizel", 161, 352, 1968, "5 İleri Manuel", 8.8, 221, 5.5, 1.1]]); // versiyon: 2-0-tdi 161 hp Manuel Dizel, 2 versiyon
addEng("audi-a4", "A4 (B8)", [["2.0 TFSI 208 HP quattro Otomatik", "Benzin", 208, 346, 1984, "8 İleri Otomatik", 7.2, 221, 8.5, 1.01]]); // versiyon: 2-0-tfsi 208 hp Otomatik Benzin, 3 versiyon
addEng("audi-a4", "A4 (B8)", [["1.8 TFSI 118 HP Multitronic", "Benzin", 118, 198, 1798, "5 İleri Manuel", 10.3, 209, 6.7, 0.91]]); // versiyon: 1-8 118 hp Manuel Benzin, 2 versiyon
addEng("audi-a4", "A4 (B8)", [["1.8 TFSI 118 HP Multitronic Otomatik", "Benzin", 118, 198, 1798, "CVT", 10.3, 209, 7.1, 0.91]]); // versiyon: 1-8 118 hp Otomatik Benzin, 2 versiyon
addEng("audi-a4", "A4 (B8)", [["2.0 TDI 168 HP Multitronic Otomatik", "Dizel", 168, 364, 1968, "CVT", 8.6, 223, 5.9, 1.11]]); // versiyon: 2-0-tdi 168 hp Otomatik Dizel, 5 versiyon
addEng("audi-a4", "A4 (B9)", [["2.0 TDI 190 HP Multitronic Otomatik", "Dizel", 190, 404, 1968, "CVT", 7.9, 231, 5.7, 1.17]]); // versiyon: 2-0-tdi 190 hp Otomatik Dizel, 31 versiyon
addEng("audi-a6", "A6 (C6)", [["2.0 TDI 170 HP Multitronic Otomatik", "Dizel", 170, 375, 1968, "CVT", 9.2, 218, 6.5, 1.07]]); // versiyon: 2-0-tdi 170 hp Otomatik Dizel, 2 versiyon
addEng("audi-a6", "A6 (C7)", [["2.0 TDI 177 HP Otomatik", "Dizel", 177, 378, 1968, "7 İleri S tronic", 8.2, 233, 4.4, 0.98]]); // versiyon: 2-0-tdi 177 hp Otomatik Dizel, 3 versiyon
addEng("audi-a6", "A6 (C7)", [["2.0 TFSI 252 HP quattro Otomatik", "Benzin", 252, 404, 1984, "8 İleri Otomatik", 6.4, 232, 8.7, 1.09]]); // versiyon: 2-0-tfsi 252 hp Otomatik Benzin, 2 versiyon
addEng("citroen-c3", "C3 (2. nesil)", [["1.4 VTi 75 HP LPG", "Benzin/LPG", 75, 113, 1397, "5 İleri Manuel", 13.7, 174, 5.9, 0.84]]); // versiyon: 1-4 75 hp Manuel Benzin+LPG, 4 versiyon
addEng("citroen-c3", "C3 (2. nesil)", [["1.4 VTi 75 HP", "Benzin", 75, 113, 1397, "5 İleri Manuel", 13.7, 174, 5.9, 0.88]]); // versiyon: 1-4 75 hp Manuel Benzin, 3 versiyon
addEng("citroen-c3", "C3 (2. nesil)", [["1.6 VTi 120 HP Otomatik", "Benzin", 120, 160, 1598, "Otomatik", 10.8, 195, 7, 0.95]]); // versiyon: 1-6-vti 120 hp Otomatik Benzin, 3 versiyon
addEng("citroen-c3", "C3 (2. nesil)", [["1.2 PureTech 82 HP Otomatik", "Benzin", 82, 118, 1199, "Otomatik", 14.2, 174, 5.5, 0.9]]); // versiyon: 1-2-vti 82 hp Otomatik Benzin, 3 versiyon
addEng("citroen-c3", "C3 (2. nesil)", [["1.6 e-HDi 75 HP", "Dizel", 75, 196, 1560, "5 İleri Manuel", 12.8, 171, 3.7, 0.98]]); // versiyon: 1-6-bluehdi 75 hp Manuel Dizel, 2 versiyon
addEng("citroen-c3", "C3 (3. nesil)", [["1.6 HDi 75 HP", "Dizel", 75, 185, 1560, "5 İleri Manuel", 16, 155, 5.6, 0.95]]); // versiyon: 1-6-bluehdi 75 hp Manuel Dizel, 2 versiyon
addEng("citroen-c3", "C3 (3. nesil)", [["1.6 VTi 115 HP Otomatik", "Benzin", 115, 150, 1587, "6 İleri Otomatik", 11.6, 188, 6.5, 1.05]]); // versiyon: 1-6-vti 115 hp Otomatik Benzin, 4 versiyon
addEng("citroen-c4", "C4 (2. nesil)", [["1.4 VTi 95 HP", "Benzin", 95, 136, 1397, "5 İleri Manuel", 11.9, 185, 6.1, 0.95]]); // versiyon: 1-4-vti 95 hp Manuel Benzin, 3 versiyon
addEng("citroen-c4", "C4 (2. nesil)", [["1.6 e-HDi 92 HP", "Dizel", 92, 227, 1560, "5 İleri Manuel", 13.4, 180, 4.1, 0.98]]); // versiyon: 1-6-hdi 92 hp Manuel Dizel, 19 versiyon
addEng("citroen-c4", "C4 (2. nesil)", [["1.6 VTi 156 HP", "Benzin", 156, 198, 1598, "5 İleri Manuel", 9.2, 208, 6.9, 1.05]]); // versiyon: 1-6-thp 156 hp Manuel Benzin, 2 versiyon
addEng("citroen-c4", "C4 (2. nesil)", [["1.6 VTi 120 HP Otomatik", "Benzin", 120, 160, 1598, "6 İleri Robotize", 10.8, 195, 7, 0.95]]); // versiyon: 1-6-vti 120 hp Otomatik Benzin, 2 versiyon
addEng("citroen-c4", "C4 (2. nesil)", [["1.2 PureTech 130 HP Otomatik", "Benzin", 130, 230, 1199, "8 İleri Otomatik", 9.4, 200, 5.9, 1]]); // versiyon: 1-2-puretech 130 hp Otomatik Benzin, 2 versiyon
addEng("citroen-c4", "C4 (3. nesil)", [["1.2 PureTech 100 HP", "Benzin", 100, 188, 1199, "6 İleri Manuel", 11, 187, 5.7, 0.92]]); // versiyon: 1-2-puretech 100 hp Manuel Benzin, 2 versiyon
addEng("citroen-c4", "C4 (3. nesil)", [["1.2 Hybrid 145 HP e-DCS6 Otomatik", "Hibrit", 145, 242, 1199, "6 İleri DCT", 9.8, 193, 5.3, 1.11]]); // versiyon: 1-2-hybrid 145 hp Otomatik Hibrit, 3 versiyon
addEng("nissan-qashqai", "Qashqai J10", [["1.6 117 HP Otomatik LPG", "Benzin/LPG", 117, 158, 1598, "CVT", 11.8, 176, 7.4, 0.9]]); // versiyon: 1-6 117 hp Otomatik Benzin+LPG, 9 versiyon
addEng("nissan-qashqai", "Qashqai J10", [["1.6 117 HP Otomatik", "Benzin", 117, 158, 1598, "CVT", 11.8, 176, 7.4, 0.94]]); // versiyon: 1-6 117 hp Otomatik Benzin, 9 versiyon
addEng("nissan-qashqai", "Qashqai J11", [["1.2 DIG-T 115 HP Xtronic LPG", "Benzin/LPG", 115, 165, 1197, "6 İleri Manuel", 12.9, 173, 5.6, 0.91]]); // versiyon: 1-2 115 hp Manuel Benzin+LPG, 3 versiyon
addEng("nissan-juke", "Juke F15", [["1.6 117 HP", "Benzin", 117, 158, 1598, "6 İleri Manuel", 11.5, 170, 6.3, 1]]); // versiyon: 1-6 117 hp Manuel Benzin, 9 versiyon
addEng("kia-rio", "Rio (UB)", [["1.4 97 HP LPG", "Benzin/LPG", 97, 125, 1396, "5 İleri Manuel", 13.8, 170, 6.4, 0.95]]); // versiyon: 1-4 97 hp Manuel Benzin+LPG, 4 versiyon
addEng("kia-rio", "Rio (UB)", [["1.4 97 HP", "Benzin", 97, 125, 1396, "5 İleri Manuel", 13.8, 170, 6.4, 0.99]]); // versiyon: 1-4 97 hp Manuel Benzin, 3 versiyon
addEng("kia-rio", "Rio (UB)", [["1.4 97 HP Otomatik LPG", "Benzin/LPG", 97, 125, 1396, "4 İleri Otomatik", 13.8, 170, 6.8, 0.95]]); // versiyon: 1-4 97 hp Otomatik Benzin+LPG, 2 versiyon
addEng("kia-rio", "Rio (UB)", [["1.4 109 HP LPG", "Benzin/LPG", 109, 137, 1396, "5 İleri Manuel", 12.9, 175, 6.5, 0.99]]); // versiyon: 1-4 109 hp Manuel Benzin+LPG, 8 versiyon
addEng("kia-rio", "Rio (UB)", [["1.4 109 HP", "Benzin", 109, 137, 1396, "5 İleri Manuel", 12.9, 175, 6.5, 1.03]]); // versiyon: 1-4 109 hp Manuel Benzin, 3 versiyon
addEng("kia-rio", "Rio (YB)", [["1.4 MPI 109 HP Otomatik", "Benzin", 109, 143, 1368, "4 İleri Otomatik", 12.9, 179, 6.5, 1.03]]); // versiyon: 1-4 109 hp Otomatik Benzin, 2 versiyon
addEng("kia-ceed", "Ceed (ED)", [["1.6 CRDi 115 HP Otomatik", "Dizel", 115, 255, 1582, "Otomatik", 11.5, 188, 5.2, 1.05]]); // versiyon: 1-6-crdi 115 hp Otomatik Dizel, 10 versiyon
addEng("kia-ceed", "Ceed (ED)", [["1.6 CRDi 90 HP", "Dizel", 90, 211, 1582, "5 İleri Manuel", 13.3, 177, 4.6, 0.97]]); // versiyon: 1-6-crdi 90 hp Manuel Dizel, 4 versiyon
addEng("kia-ceed", "Ceed (ED)", [["1.6 CRDi 128 HP Otomatik", "Dizel", 128, 278, 1582, "Otomatik", 10.8, 193, 5.3, 1.09]]); // versiyon: 1-6-crdi 128 hp Otomatik Dizel, 7 versiyon
addEng("kia-ceed", "Ceed (JD)", [["1.6 CRDi 128 HP", "Dizel", 128, 285, 1582, "6 İleri Manuel", 11.3, 197, 4.4, 1.07]]); // versiyon: 1-6-crdi 128 hp Manuel Dizel, 2 versiyon
addEng("kia-ceed", "Ceed (CD)", [["1.6 CRDi 115 HP Otomatik", "Dizel", 115, 245, 1598, "7 İleri DCT", 11.7, 192, 4.3, 1.06]]); // versiyon: 1-6-crdi 115 hp Otomatik Dizel, 3 versiyon
addEng("kia-ceed", "Ceed (CD)", [["1.6 GDI Hybrid 136 HP Otomatik", "Hibrit", 136, 257, 1580, "6 İleri DCT", 11.3, 161, 4.4, 0.99]]); // versiyon: 1-6-crdi 136 hp Otomatik Hibrit, 3 versiyon
addEng("kia-stonic", "Stonic", [["1.0 T-GDI 120 HP Otomatik", "Benzin", 120, 200, 998, "7 İleri DCT", 10.2, 188, 5.8, 1.12]]); // versiyon: 1-0-t-gdi 120 hp Otomatik Benzin, 5 versiyon
addEng("volvo-xc40", "XC40", [["2.0 D4 150 HP Geartronic Otomatik", "Dizel", 150, 333, 1969, "8 İleri Otomatik", 9.1, 217, 4.3, 1.02]]); // versiyon: 2-0 150 hp Otomatik Dizel, 2 versiyon
addEng("volvo-xc60", "XC60 1", [["2.0 D4 163 HP Geartronic Otomatik", "Dizel", 163, 355, 1969, "8 İleri Otomatik", 8.7, 221, 4.3, 1.05]]); // versiyon: 2-0 163 hp Otomatik Dizel, 10 versiyon
addEng("hyundai-kona", "Kona 1", [["1.0 T-GDI 120 HP", "Benzin", 120, 172, 998, "6 İleri Manuel", 11.1, 190, 5.4, 0.95]]); // versiyon: 1-0-t-gdi 120 hp Manuel Benzin, 2 versiyon
addEng("hyundai-kona", "Kona 1", [["1.0 T-GDI 120 HP Otomatik", "Benzin", 120, 172, 998, "7 İleri DCT", 11.1, 190, 5.8, 0.95]]); // versiyon: 1-0-t-gdi 120 hp Otomatik Benzin, 5 versiyon
addEng("hyundai-kona", "Kona 1", [["1.6 T-GDI 198 HP 4WD Otomatik", "Benzin", 198, 290, 1591, "7 İleri DCT", 7.4, 216, 7.3, 1.09]]); // versiyon: 1-6-t-gdi 198 hp Otomatik Benzin, 3 versiyon
addEng("hyundai-kona", "Kona 2", [["1.6 T-GDI 170 HP Otomatik", "Benzin", 170, 257, 1591, "7 İleri DCT", 9.3, 199, 7.7, 1.08]]); // versiyon: 1-6-t-gdi 170 hp Otomatik Benzin, 2 versiyon
addEng("mazda-3", "Mazda 3 (BM)", [["1.5 Skyactiv-G 120 HP", "Benzin", 120, 174, 1496, "6 İleri Manuel", 10.4, 190, 5.3, 1.02]]); // versiyon: 1-5-skyactiv 120 hp Manuel Benzin, 3 versiyon
addEng("mazda-3", "Mazda 3 (BM)", [["1.5 Skyactiv-G 120 HP Otomatik", "Benzin", 120, 174, 1496, "6 İleri Otomatik", 10.4, 190, 5.7, 1.02]]); // versiyon: 1-5-skyactiv 120 hp Otomatik Benzin, 16 versiyon
addEng("mazda-3", "Mazda 3 (BM)", [["1.5 Skyactiv-D 105 HP Otomatik", "Dizel", 105, 270, 1499, "6 İleri Otomatik", 11, 185, 4.2, 1.08]]); // versiyon: 1-5-skyactiv 105 hp Otomatik Dizel, 9 versiyon
addEng("renault-kangoo", "Kangoo 3", [["1.5 Blue dCi 115 HP Otomatik", "Dizel", 115, 270, 1461, "7 İleri EDC", 12.8, 172, 5.8, 1.02]]); // versiyon: 1-5-bluedci 115 hp Otomatik Dizel, 2 versiyon
addEng("peugeot-rifter", "Rifter", [["1.5 BlueHDi 130 HP", "Dizel", 130, 300, 1499, "6 İleri Manuel", 10.5, 184, 5.2, 1.12]]); // versiyon: 1-5-bluehdi 130 hp Manuel Dizel, 10 versiyon
addEng("citroen-berlingo", "Berlingo 2", [["1.6 BlueHDi 115 HP", "Dizel", 115, 284, 1560, "5 İleri Manuel", 11.8, 174, 4.7, 1.11]]); // versiyon: 1-6-hdi 115 hp Manuel Dizel, 19 versiyon
addEng("citroen-berlingo", "Berlingo 3", [["1.5 BlueHDi 130 HP", "Dizel", 130, 300, 1499, "6 İleri Manuel", 10.5, 184, 5.2, 1.12]]); // versiyon: 1-5-bluehdi 130 hp Manuel Dizel, 18 versiyon
addEng("ford-courier", "Tourneo Courier 2", [["1.0 EcoBoost 100 HP", "Benzin", 100, 168, 999, "6 İleri Manuel", 12.6, 170, 5.9, 0.98]]); // versiyon: 1-0-ecoboost 100 hp Manuel Benzin, 3 versiyon
addEng("ford-connect", "Tourneo Connect 2", [["1.6 TDCi 115 HP", "Dizel", 115, 269, 1560, "5 İleri Manuel", 12.9, 171, 5.4, 1.04]]); // versiyon: 1-6-tdci 115 hp Manuel Dizel, 3 versiyon
addEng("ford-connect", "Tourneo Connect 2", [["1.5 TDCi 120 HP", "Dizel", 120, 270, 1499, "6 İleri Manuel", 12.5, 175, 5, 1.08]]); // versiyon: 1-5-tdci 120 hp Manuel Dizel, 9 versiyon
addEng("dacia-jogger", "Jogger", [["1.0 TCe 100 HP", "Benzin", 100, 185, 999, "6 İleri Manuel", 11.9, 179, 5.6, 0.97]]); // versiyon: 1-0 100 hp Manuel Benzin, 4 versiyon
addEng("dacia-lodgy", "Lodgy", [["1.6 SCe 110 HP LPG", "Benzin/LPG", 110, 154, 1598, "5 İleri Manuel", 11.9, 171, 7.7, 0.95]]); // versiyon: 1-6 110 hp Manuel Benzin+LPG, 2 versiyon
addEng("toyota-rav4", "RAV4 (XA40)", [["2.5 Hybrid 155 HP AWD Otomatik", "Hibrit", 155, 171, 2494, "e-CVT", 9.7, 170, 4.9, 1.04]]); // versiyon: 2-5-hybrid 155 hp Otomatik Hibrit, 2 versiyon
addEng("hyundai-i10", "i10 (AC3)", [["1.0 MPI 67 HP Otomatik", "Benzin", 67, 96, 998, "5 İleri Robotize", 14.6, 156, 5.2, 0.95]]); // versiyon: 1-0-mpi 67 hp Otomatik Benzin, 3 versiyon
addEng("hyundai-i10", "i10 (AC3)", [["1.2 MPI 79 HP", "Benzin", 79, 112, 1197, "5 İleri Manuel", 16.4, 168, 5.2, 1.02]]); // versiyon: 1-2-mpi 79 hp Manuel Benzin, 2 versiyon
addEng("kia-picanto", "Picanto (TA)", [["1.25 85 HP", "Benzin", 85, 121, 1248, "5 İleri Manuel", 13.4, 161, 5.7, 1.05]]); // versiyon: 1-2 85 hp Manuel Benzin, 3 versiyon
addEng("skoda-karoq", "Karoq", [["1.0 TSI 115 HP Otomatik", "Benzin", 115, 200, 999, "7 İleri DSG", 10.6, 187, 6, 0.92]]); // versiyon: 1-0-tsi 115 hp Otomatik Benzin, 2 versiyon
addEng("vw-tcross", "T-Cross", [["1.0 TSI 109 HP", "Benzin", 109, 199, 999, "5 İleri Manuel", 10.3, 193, 5.5, 1]]); // versiyon: 1-0-tsi 109 hp Manuel Benzin, 2 versiyon
addEng("vw-taigo", "Taigo", [["1.0 TSI 94 HP", "Benzin", 94, 177, 999, "5 İleri Manuel", 12, 184, 5.5, 0.95]]); // versiyon: 1-0-tsi 94 hp Manuel Benzin, 2 versiyon
addEng("vw-taigo", "Taigo", [["1.0 TSI 94 HP Otomatik", "Benzin", 94, 177, 999, "7 İleri DSG", 12, 184, 5.9, 0.95]]); // versiyon: 1-0-tsi 94 hp Otomatik Benzin, 8 versiyon
addEng("seat-arona", "Arona", [["1.6 TDI 95 HP Otomatik", "Dizel", 95, 250, 1598, "7 İleri DSG", 11.4, 180, 4.6, 1.02]]); // versiyon: 1-6-tdi 95 hp Otomatik Dizel, 5 versiyon
addEng("seat-ateca", "Ateca", [["1.4 TSI 150 HP Otomatik", "Benzin", 150, 232, 1390, "7 İleri DSG", 8.5, 215, 7, 1.07]]); // versiyon: 1-4 150 hp Otomatik Benzin, 6 versiyon
addEng("opel-mokka", "Mokka B", [["1.2 Hybrid 145 HP e-DCT6", "Hibrit", 145, 242, 1199, "6 İleri DCT", 8.6, 197, 4.4, 1.13]]); // versiyon: 1-2-hybrid 145 hp Otomatik Hibrit, 2 versiyon
addEng("opel-grandland", "Grandland X", [["1.6 CDTI 120 HP Otomatik", "Dizel", 120, 290, 1598, "6 İleri Otomatik", 10.7, 199, 4.3, 1.04]]); // versiyon: 1-6 120 hp Otomatik Dizel, 3 versiyon
addEng("nissan-xtrail", "X-Trail T33", [["1.5 e-Power 163 HP Otomatik", "Hibrit", 163, 277, 1497, "e-Power", 9.2, 161, 5.9, 0.93]]); // versiyon: 1-5 163 hp Otomatik Hibrit, 5 versiyon
addEng("citroen-c5ac", "C5 Aircross", [["1.2 Hybrid 145 HP e-DCS6 Otomatik", "Hibrit", 145, 242, 1199, "6 İleri DCT", 9.8, 193, 5.3, 1.11]]); // versiyon: 1-2-hybrid 145 hp Otomatik Hibrit, 4 versiyon
addEng("peugeot-5008", "5008 (P87)", [["1.6 PureTech 180 HP Otomatik", "Benzin", 180, 250, 1598, "8 İleri Otomatik", 8.2, 222, 6.5, 1.1]]); // versiyon: 1-6-puretech 180 hp Otomatik Benzin, 2 versiyon
addEng("peugeot-5008", "5008 (P87)", [["1.2 Hybrid 136 HP e-DCS6 Otomatik", "Hibrit", 136, 230, 1199, "6 İleri DCT", 8.9, 194, 4.4, 1.12]]); // versiyon: 1-2-mhev 136 hp Otomatik Hibrit, 3 versiyon
addEng("peugeot-5008", "5008 (P87)", [["1.2 Hybrid 145 HP e-DCS6 Otomatik", "Hibrit", 145, 242, 1199, "6 İleri DCT", 8.6, 197, 4.4, 1.15]]); // versiyon: 1-2-mhev 145 hp Otomatik Hibrit, 2 versiyon
addEng("renault-austral", "Austral", [["1.3 TCe 158 HP Otomatik", "Benzin", 158, 274, 1333, "7 İleri EDC", 8.5, 203, 6, 1.11]]); // versiyon: 1-3-hybrid 158 hp Otomatik Benzin, 4 versiyon
addEng("renault-austral", "Austral", [["1.3 TCe 150 HP mHEV Otomatik", "Hafif Hibrit", 150, 257, 1332, "CVT", 10.1, 202, 6.1, 0.98]]); // versiyon: 1-3-hybrid 150 hp Otomatik Hibrit, 4 versiyon
addEng("renault-kadjar", "Kadjar", [["1.2 TCe 130 HP Otomatik", "Benzin", 130, 205, 1197, "7 İleri EDC", 10.2, 200, 5.6, 1.06]]); // versiyon: 1-2-tce 130 hp Otomatik Benzin, 7 versiyon
addEng("renault-kadjar", "Kadjar", [["1.2 TCe 130 HP", "Benzin", 130, 205, 1197, "6 İleri Manuel", 10.2, 200, 5.6, 1.06]]); // versiyon: 1-2-tce 130 hp Manuel Benzin, 2 versiyon
addEng("renault-kadjar", "Kadjar", [["1.3 TCe 160 HP Otomatik", "Benzin", 160, 267, 1332, "7 İleri EDC", 9.6, 207, 6.1, 1.07]]); // versiyon: 1-3-tce 160 hp Otomatik Benzin, 3 versiyon
addEng("chevrolet-cruze", "Cruze", [["1.6 113 HP LPG", "Benzin/LPG", 113, 144, 1598, "5 İleri Manuel", 12.2, 186, 6.9, 0.93]]); // versiyon: 1-6 113 hp Manuel Benzin+LPG, 2 versiyon
addEng("chevrolet-cruze", "Cruze", [["1.4 140 HP", "Benzin", 140, 171, 1399, "5 İleri Manuel", 9.4, 190, 7, 1.14]]); // versiyon: 1-4 140 hp Manuel Benzin, 7 versiyon
addEng("chevrolet-cruze", "Cruze", [["2.0 VCDi 163 HP Otomatik", "Dizel", 163, 342, 1991, "6 İleri Otomatik", 8.5, 209, 6.1, 1.13]]); // versiyon: 2-0 163 hp Otomatik Dizel, 3 versiyon
addEng("chevrolet-cruze", "Cruze", [["2.0 VCDi 163 HP", "Dizel", 163, 342, 1991, "5 İleri Manuel", 8.5, 209, 6.1, 1.13]]); // versiyon: 2-0 163 hp Manuel Dizel, 2 versiyon
addEng("chevrolet-aveo", "Aveo (T300)", [["1.3 VCDi 75 HP", "Dizel", 75, 175, 1248, "5 İleri Manuel", 14.4, 162, 4.1, 1]]); // versiyon: 1-3 75 hp Manuel Dizel, 7 versiyon
addEng("kia-cerato", "Cerato (YD)", [["1.6 MPI 130 HP", "Benzin", 130, 159, 1591, "5 İleri Manuel", 10.9, 196, 7, 1.01]]); // versiyon: 1-6-mpi 130 hp Manuel Benzin, 2 versiyon
addEng("mitsubishi-lancer", "Lancer (CY)", [["1.5 109 HP Otomatik LPG", "Benzin/LPG", 109, 143, 1499, "CVT", 11.7, 185, 7.2, 0.93]]); // versiyon: 1-5 109 hp Otomatik Benzin+LPG, 2 versiyon
addEng("mitsubishi-lancer", "Lancer (CY)", [["1.5 109 HP Otomatik", "Benzin", 109, 143, 1499, "CVT", 11.7, 185, 7.2, 0.97]]); // versiyon: 1-5 109 hp Otomatik Benzin, 3 versiyon
addEng("suzuki-swift", "Swift (AZ/AZH)", [["1.2 90 HP Otomatik", "Benzin", 90, 114, 1242, "CVT", 12.6, 163, 5.4, 0.99]]); // versiyon: 1-2 90 hp Otomatik Benzin, 3 versiyon
addEng("suzuki-swift", "Swift (AZ/AZH)", [["1.2 83 HP Otomatik", "Benzin", 83, 107, 1242, "CVT", 13.2, 160, 5.3, 0.96]]); // versiyon: 1-2 83 hp Otomatik Benzin, 3 versiyon
addEng("suzuki-vitara", "Vitara", [["1.4 Boosterjet Hybrid 109 HP Otomatik", "Hafif Hibrit", 109, 206, 1373, "6 İleri Robotize", 10.5, 182, 5.6, 0.97]]); // versiyon: 1-4 109 hp Otomatik Hibrit, 3 versiyon
addEng("skoda-rapid", "Rapid", [["1.2 TSI 75 HP", "Benzin", 75, 139, 1197, "5 İleri Manuel", 13.3, 177, 5.1, 0.89]]); // versiyon: 1-2 75 hp Manuel Benzin, 5 versiyon
addEng("skoda-rapid", "Rapid", [["1.6 TDI 105 HP", "Dizel", 105, 261, 1598, "5 İleri Manuel", 10.8, 192, 4.2, 1.08]]); // versiyon: 1-6 105 hp Manuel Dizel, 10 versiyon
addEng("skoda-rapid", "Rapid", [["1.6 TDI 90 HP Otomatik", "Dizel", 90, 230, 1598, "7 İleri DSG", 11.9, 185, 4.5, 1.02]]); // versiyon: 1-6 90 hp Otomatik Dizel, 7 versiyon
addEng("skoda-rapid", "Rapid", [["1.2 TSI 110 HP", "Benzin", 110, 188, 1197, "5 İleri Manuel", 10.6, 195, 5.4, 1.02]]); // versiyon: 1-2-tsi 110 hp Manuel Benzin, 8 versiyon
addEng("skoda-rapid", "Rapid", [["1.6 TDI 120 HP", "Dizel", 120, 291, 1598, "5 İleri Manuel", 10, 199, 4.3, 1.13]]); // versiyon: 1-6-tdi 120 hp Manuel Dizel, 2 versiyon
addEng("skoda-rapid", "Rapid", [["1.0 TSI 95 HP Otomatik", "Benzin", 95, 172, 999, "7 İleri DSG", 11.1, 193, 4.5, 0.91]]); // versiyon: 1-0-tsi 95 hp Otomatik Benzin, 6 versiyon
addEng("seat-toledo", "Toledo 4", [["1.6 TDI 90 HP Otomatik", "Dizel", 90, 221, 1598, "7 İleri DSG", 11.4, 188, 4.4, 0.97]]); // versiyon: 1-6-tdi 90 hp Otomatik Dizel, 4 versiyon
addEng("dacia-logan", "Logan 2", [["1.5 dCi 75 HP", "Dizel", 75, 191, 1461, "5 İleri Manuel", 13.2, 167, 3.5, 1.02]]); // versiyon: 1-5-dci 75 hp Manuel Dizel, 3 versiyon
addEng("ford-mondeo", "Mondeo 4", [["1.6 Ti-VCT 160 HP", "Benzin", 160, 196, 1596, "5 İleri Manuel", 10, 213, 7.5, 1.04]]); // versiyon: 1-6-ecoboost 160 hp Manuel Benzin, 5 versiyon
addEng("ford-mondeo", "Mondeo 4", [["2.0 TDCi 163 HP Otomatik", "Dizel", 163, 362, 1997, "6 İleri Powershift", 8.9, 218, 5.9, 1.14]]); // versiyon: 2-0-tdci 163 hp Otomatik Dizel, 7 versiyon
addEng("ford-mondeo", "Mondeo 5", [["1.6 TDCi 115 HP", "Dizel", 115, 270, 1560, "6 İleri Manuel", 10.9, 193, 4.2, 1.03]]); // versiyon: 1-6-tdci 115 hp Manuel Dizel, 6 versiyon
addEng("ford-ranger", "Ranger (T6)", [["2.2 TDCi 150 HP 4x4", "Dizel", 150, 366, 2198, "6 İleri Manuel", 11.9, 172, 7.5, 0.98]]); // versiyon: 2-2-tdci 150 hp Manuel Dizel, 3 versiyon
addEng("ford-ranger", "Ranger (T6)", [["2.2 TDCi 150 HP 4x4 Otomatik", "Dizel", 150, 366, 2198, "6 İleri Otomatik", 11.9, 172, 7.9, 0.98]]); // versiyon: 2-2-tdci 150 hp Otomatik Dizel, 4 versiyon
addEng("ford-ranger", "Ranger (T6)", [["2.0 EcoBlue 170 HP 4x4 Otomatik", "Dizel", 170, 419, 1996, "10 İleri Otomatik", 10.9, 170, 7.8, 1.12]]); // versiyon: 2-0-ecoblue 170 hp Otomatik Dizel, 6 versiyon
addEng("ford-ranger", "Ranger (T6)", [["2.0 EcoBlue 170 HP 4x4", "Dizel", 170, 419, 1996, "6 İleri Manuel", 10.9, 170, 7.8, 1.12]]); // versiyon: 2-0-ecoblue 170 hp Manuel Dizel, 2 versiyon
addEng("ford-ranger", "Ranger (P703)", [["2.0 EcoBlue 170 HP 4x4 Otomatik", "Dizel", 170, 405, 1996, "10 İleri Otomatik", 11, 180, 8.4, 1]]); // versiyon: 2-0-ecoblue 170 hp Otomatik Dizel, 2 versiyon
addEng("toyota-hilux", "Hilux (AN120)", [["2.8 D-4D 177 HP 4x4 Otomatik", "Dizel", 177, 447, 2755, "6 İleri Otomatik", 10.9, 169, 8.6, 1.13]]); // versiyon: 2-8 177 hp Otomatik Dizel, 2 versiyon
addEng("toyota-yaris-cross", "Yaris Cross", [["1.5 Hybrid 130 HP Otomatik", "Hibrit", 130, 132, 1490, "e-CVT", 10.5, 175, 4.5, 1.04]]); // versiyon: 1-5-hybrid 130 hp Otomatik Hibrit, 2 versiyon
addEng("peugeot-508", "508 (1. nesil)", [["1.6 e-HDi 112 HP", "Dizel", 112, 270, 1560, "5 İleri Manuel", 12.6, 192, 4.4, 0.98]]); // versiyon: 1-6 112 hp Manuel Dizel, 8 versiyon
addEng("peugeot-508", "508 (1. nesil)", [["1.6 THP 156 HP", "Benzin", 156, 240, 1598, "5 İleri Manuel", 9.3, 210, 7.4, 1]]); // versiyon: 1-6-thp 156 hp Manuel Benzin, 3 versiyon
addEng("peugeot-508", "508 (1. nesil)", [["1.6 THP 120 HP Otomatik LPG", "Benzin/LPG", 120, 196, 1598, "6 İleri Otomatik", 10.9, 197, 7.1, 0.88]]); // versiyon: 1-6-vti 120 hp Otomatik Benzin+LPG, 2 versiyon
addEng("peugeot-508", "508 (1. nesil)", [["1.6 THP 120 HP Otomatik", "Benzin", 120, 196, 1598, "6 İleri Otomatik", 10.9, 197, 7.1, 0.92]]); // versiyon: 1-6-vti 120 hp Otomatik Benzin, 3 versiyon
addEng("peugeot-508", "508 (1. nesil)", [["1.6 BlueHDi 120 HP", "Dizel", 120, 300, 1560, "5 İleri Manuel", 11.2, 195, 4.2, 1.03]]); // versiyon: 1-6-hdi 120 hp Manuel Dizel, 9 versiyon
addEng("peugeot-508", "508 (2. nesil)", [["1.6 PureTech 225 HP Otomatik", "Benzin", 225, 300, 1598, "8 İleri Otomatik", 7.1, 243, 6, 1.14]]); // versiyon: 1-6-puretech 225 hp Otomatik Benzin, 3 versiyon
addEng("peugeot-408", "408 (P54)", [["1.2 PureTech 145 HP Otomatik", "Benzin", 145, 251, 1199, "8 İleri Otomatik", 9.7, 207, 6, 1.04]]); // versiyon: 1-2-mhev 145 hp Otomatik Benzin, 2 versiyon
addEng("peugeot-408", "408 (P54)", [["1.2 Hybrid 145 HP e-DCS6 Otomatik", "Hibrit", 145, 242, 1199, "6 İleri DCT", 9.8, 208, 5.4, 1.08]]); // versiyon: 1-2-mhev 145 hp Otomatik Hibrit, 7 versiyon
addEng("opel-crossland", "Crossland", [["1.2 Turbo 130 HP", "Benzin", 130, 230, 1199, "6 İleri Manuel", 9.9, 201, 5.9, 1.06]]); // versiyon: 1-2 130 hp Manuel Benzin, 4 versiyon
addEng("opel-crossland", "Crossland", [["1.5 Dizel 120 HP Otomatik", "Dizel", 120, 268, 1499, "6 İleri Otomatik", 10.3, 191, 4.9, 1.08]]); // versiyon: 1-5 120 hp Otomatik Dizel, 5 versiyon
addEng("vw-amarok", "Amarok 1", [["2.0 TDI 163 HP 4Motion", "Dizel", 163, 388, 1968, "6 İleri Manuel", 11.3, 179, 7.7, 0.97]]); // versiyon: 2-0-tdi 163 hp Manuel Dizel, 5 versiyon
addEng("vw-amarok", "Amarok 1", [["2.0 TDI 140 HP 4Motion", "Dizel", 140, 344, 1968, "6 İleri Manuel", 12.4, 172, 7.5, 0.92]]); // versiyon: 2-0-tdi 140 hp Manuel Dizel, 3 versiyon
addEng("vw-amarok", "Amarok 1", [["3.0 V6 TDI 204 HP 4Motion Otomatik", "Dizel", 204, 511, 2967, "8 İleri Otomatik", 8.4, 189, 7.9, 1.16]]); // versiyon: 3-0-tdi 204 hp Otomatik Dizel, 5 versiyon
addEng("vw-amarok", "Amarok 1", [["3.0 V6 TDI 258 HP 4Motion Otomatik", "Dizel", 258, 617, 2967, "8 İleri Otomatik", 7.3, 200, 8.2, 1.26]]); // versiyon: 3-0-tdi 258 hp Otomatik Dizel, 3 versiyon
addEng("renault-fluence", "Fluence", [["1.5 dCi 110 HP", "Dizel", 110, 240, 1461, "5 İleri Manuel", 11.9, 190, 4.6, 1.08]]); // versiyon: 1-5-dci 110 hp Manuel Dizel, 13 versiyon
addEng("ford-cmax", "C-Max 2", [["1.6 Ti-VCT 125 HP", "Benzin", 125, 159, 1596, "6 İleri Manuel", 12, 185, 6.8, 0.98]]); // versiyon: 1-6 125 hp Manuel Benzin, 6 versiyon
addEng("ford-cmax", "C-Max 2", [["1.5 EcoBoost 182 HP Otomatik", "Benzin", 182, 260, 1498, "6 İleri Otomatik", 8.7, 228, 6.5, 1.04]]); // versiyon: 1-5-ecoboost 182 hp Otomatik Benzin, 2 versiyon
addEng("ford-cmax", "C-Max 2", [["1.5 TDCi 120 HP", "Dizel", 120, 270, 1499, "6 İleri Manuel", 11.6, 185, 4.4, 1.07]]); // versiyon: 1-5-tdci 120 hp Manuel Dizel, 2 versiyon
addEng("vw-scirocco", "Scirocco 3", [["1.4 TSI 158 HP", "Benzin", 158, 238, 1390, "6 İleri Manuel", 8.1, 217, 6.4, 1]]); // versiyon: 1-4-tsi 158 hp Manuel Benzin, 10 versiyon
addEng("vw-scirocco", "Scirocco 3", [["1.4 TSI 121 HP Otomatik", "Benzin", 121, 199, 1390, "7 İleri DSG", 9.7, 200, 6.7, 0.92]]); // versiyon: 1-4-tsi 121 hp Otomatik Benzin, 2 versiyon
addEng("audi-a1", "A1 (8X)", [["1.6 TDI 89 HP Otomatik", "Dizel", 89, 228, 1598, "7 İleri S tronic", 11.5, 179, 4.2, 0.97]]); // versiyon: 1-6-tdi 89 hp Otomatik Dizel, 20 versiyon
addEng("audi-a1", "A1 (8X)", [["1.6 TDI 114 HP Otomatik", "Dizel", 114, 279, 1598, "7 İleri S tronic", 9.9, 191, 4.4, 1.06]]); // versiyon: 1-6-tdi 114 hp Otomatik Dizel, 5 versiyon
addEng("audi-q2", "Q2", [["1.4 TFSI 148 HP Otomatik", "Benzin", 148, 247, 1395, "7 İleri S tronic", 9, 209, 5.4, 0.95]]); // versiyon: 1-4-tfsi 148 hp Otomatik Benzin, 6 versiyon
addEng("audi-q2", "Q2", [["1.6 TDI 114 HP Otomatik", "Dizel", 114, 267, 1598, "7 İleri S tronic", 10.9, 194, 4.5, 1.08]]); // versiyon: 1-6-tdi 114 hp Otomatik Dizel, 12 versiyon
addEng("audi-q5", "Q5 (8R)", [["2.0 TDI 188 HP quattro Otomatik", "Dizel", 188, 380, 1968, "7 İleri S tronic", 8.5, 209, 6.2, 1.04]]); // versiyon: 2-0-tdi 188 hp Otomatik Dizel, 3 versiyon
addEng("audi-q5", "Q5 (FY)", [["2.0 TDI 188 HP quattro Otomatik", "Dizel", 188, 380, 1968, "7 İleri S tronic", 8.5, 209, 6.2, 1.04]]); // versiyon: 2-0-tdi 188 hp Otomatik Dizel, 2 versiyon
addEng("hyundai-ix35", "ix35", [["2.0 CRDi 184 HP 4x4 Otomatik", "Dizel", 184, 410, 1995, "6 İleri Otomatik", 10, 196, 7.6, 1.21]]); // versiyon: 2-0 184 hp Otomatik Dizel, 4 versiyon
addEng("hyundai-ix35", "ix35", [["2.0 CRDi 184 HP 4x4", "Dizel", 184, 410, 1995, "6 İleri Manuel", 10, 196, 7.6, 1.21]]); // versiyon: 2-0 184 hp Manuel Dizel, 3 versiyon
addEng("hyundai-santafe", "Santa Fe (DM)", [["2.0 CRDi 184 HP 4x4 Otomatik", "Dizel", 184, 452, 1995, "6 İleri Otomatik", 10.5, 200, 7.1, 1.08]]); // versiyon: 2-0-crdi 184 hp Otomatik Dizel, 3 versiyon
addEng("jeep-renegade", "Renegade", [["1.4 MultiAir 170 HP DDCT", "Benzin", 170, 269, 1368, "6 İleri DCT", 8.5, 191, 6.2, 1.07]]); // versiyon: 1-4-multiair 170 hp Otomatik Benzin, 2 versiyon
addEng("jeep-renegade", "Renegade", [["1.6 Multijet 120 HP Otomatik", "Dizel", 120, 320, 1598, "6 İleri DCT", 10.2, 178, 5, 1]]); // versiyon: 1-6-multijet 120 hp Otomatik Dizel, 10 versiyon
addEng("volvo-s60", "S60 (2. nesil)", [["2.0 D4 163 HP Geartronic Otomatik", "Dizel", 163, 355, 1969, "8 İleri Otomatik", 8.7, 221, 4.3, 1.05]]); // versiyon: 2-0 163 hp Otomatik Dizel, 3 versiyon
