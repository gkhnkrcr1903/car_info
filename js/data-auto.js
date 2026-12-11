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
