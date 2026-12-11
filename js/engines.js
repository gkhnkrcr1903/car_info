/*
 * Motor ve şanzıman bilgi tabanı: kronik arızalar, arıza sıklığı ve olası masraflar.
 * Eşleştirme "<marka> <motor adı>" metni + model yılı ile yapılır (ilk eşleşen kayıt kullanılır).
 * freq: 1 = çok nadir arıza ... 5 = sık/kronik arıza.
 * costs: [kalem, min ₺, max ₺] — Aralık 2026, özel servis/yan sanayi alt sınır, yetkili servis üst sınır.
 * Kaynaklar: ADAC Pannenstatistik, TÜV Report, marka teknik servis bültenleri, Türk kullanıcı forumları
 * (donanimhaber, şikayetvar) ve usta görüşleri derlemesidir; kesin teşhis yerine ön bilgilendirme amaçlıdır.
 */
const ENGINE_KB = [
  // ---------------- Elektrik / hibrit ----------------
  { re: /Elektrik|Electric|kWh|e-208|e-2008|E-3008|ë-C3|ZS EV|Recharge 238|i5 eDrive|Togg|Tesla|BYD|RWD|AWD 4|Long Range/i, fuel: /Elektrik/, title: "Elektrik motoru + yüksek gerilim bataryası", freq: 1, life: "Motor 300.000 km+; batarya 8 yıl/160.000 km garantili, tipik kapasite kaybı %1–2/yıl",
    issues: ["Batarya sağlığı (SoH) %85 altına inerse menzil belirgin düşer", "12V akü zayıflığı araç başlatmama/uyarılara yol açar", "Şarj soketi ve dahili şarj cihazı (OBC) arızaları nadir de olsa pahalıdır", "Lastikler ağırlık ve anlık tork nedeniyle %20–30 hızlı aşınır"],
    costs: [["12V akü", 5000, 12000], ["Dahili şarj ünitesi (OBC)", 60000, 180000], ["Batarya modülü onarımı", 80000, 250000], ["Komple batarya (garanti dışı)", 450000, 1200000]],
    check: ["Batarya SoH raporu (servis/OBD) isteyin", "Hızlı şarj (DC) testi yapın", "Batarya garantisinin devrini teyit edin"] },
  { re: /Plug-in|PHEV|330e|T8 Recharge|Super Hybrid|CSH/i, title: "Plug-in hibrit sistem", freq: 3, life: "Benzinli motor 250.000 km; batarya 8 yıl garantili",
    issues: ["Hem içten yanmalı hem elektrik sisteminin bakım yükü bir arada", "Şarj edilmeden kullanılırsa tüketim benzinliden yüksek olur", "Yüksek gerilim kablo/şarj ünitesi arızaları", "İkinci elde alıcı kitlesi dar, fiyat kırılır"],
    costs: [["Şarj ünitesi (OBC)", 50000, 150000], ["Hibrit batarya modülü", 90000, 300000], ["Periyodik bakım", 12000, 30000]],
    check: ["Elektrikli menzil testi yapın", "Batarya garantisi ve servis kayıtları"] },
  { re: /Toyota .*(Hybrid|Hibrit)|Lexus|2\.5 FHEV/i, title: "Toyota tam hibrit (HSD, e-CVT)", freq: 1, life: "500.000 km'yi gören taksi örnekleri var; hibrit batarya genelde 10+ yıl",
    issues: ["Hibrit batarya soğutma fanı filtresi tıkanırsa batarya ömrü kısalır", "EGR soğutucusu / EGR valfi (2. nesil 1.8) kirlenmesi", "İnverter su pompası arızası (yaşlı örneklerde)", "Fren balataları geç biter ama kaliperler paslanabilir"],
    costs: [["Hibrit batarya (yenilenmiş)", 45000, 90000], ["Hibrit batarya (sıfır, yetkili)", 120000, 220000], ["İnverter pompası", 8000, 20000], ["EGR temizliği/değişimi", 6000, 25000]],
    check: ["Hibrit sistem arıza kayıtları (OBD)", "Batarya fanı ve filtresinin temizliği"] },
  { re: /Honda .*e:HEV|e:HEV/i, title: "Honda e:HEV (iki motorlu hibrit)", freq: 1, life: "Çok dayanıklı; 300.000 km+",
    issues: ["Yüksek devirde motor sesi (karakteristik, arıza değil)", "Ekran/multimedya yazılım hataları", "Hibrit batarya soğutma kanalı tozlanması"],
    costs: [["Hibrit batarya", 90000, 200000], ["Periyodik bakım", 8000, 18000]], check: ["Hibrit sistem kontrolü", "Yazılım güncellemeleri"] },
  { re: /e-Power|e-4ORCE/i, title: "Nissan e-Power (seri hibrit)", freq: 2, life: "Yeni teknoloji, uzun dönem veri sınırlı",
    issues: ["Benzin motoru jeneratör olarak sık devreye girer, ses yapar", "Uzun yolda tüketim beklentinin üzerinde", "Parça fiyatları yüksek"],
    costs: [["Hibrit batarya", 100000, 230000], ["Periyodik bakım", 9000, 20000]], check: ["Yazılım güncellemeleri", "Hibrit uyarı kayıtları"] },
  { re: /E-Tech Hybrid|Renault .*Hybrid/i, title: "Renault E-Tech hibrit (kavramasız çoklu mod şanzıman)", freq: 2, life: "Genelde sorunsuz; 2020 sonrası teknoloji",
    issues: ["Düşük hızda vites geçişlerinde sarsıntı (yazılım güncellemesiyle düzelir)", "12V akü bitmesi", "Multimedya donmaları"],
    costs: [["12V akü", 4500, 9000], ["Hibrit batarya", 80000, 180000]], check: ["Yazılım güncellemeleri yapılmış mı"] },
  { re: /Hybrid .*e-DC[ST]6|1\.2 Hybrid/i, title: "Stellantis 1.2 Hybrid (PureTech + e-DCS6)", freq: 3, life: "Yeni (2024+); PureTech zincirli yeni nesil",
    issues: ["e-DCS6 çift kavramalı hibrit şanzımanda yazılım kaynaklı sarsıntılar", "Yeni teknoloji: uzun vadeli parça fiyatı belirsiz", "Elektrik motoru entegre şanzıman pahalı"],
    costs: [["Şanzıman yazılım/adaptasyon", 3000, 8000], ["e-DCS6 kavrama", 45000, 90000]], check: ["Garantinin devamı", "Geri çağırma kayıtları"] },
  { re: /Hyundai .*Hybrid|Kia .*Hybrid|T-GDI Hybrid|1\.6 Hybrid 14|1\.6 Hybrid 140/i, title: "Hyundai/Kia 1.6 GDi/T-GDi hibrit", freq: 2, life: "Benzin motoru 250.000 km; batarya 8 yıl garantili",
    issues: ["GDi motorlarda emme supaplarında karbon birikmesi", "6 ileri DCT/otomatik geçişlerde hafif sarsıntı", "12V akü/şarj sorunları"],
    costs: [["Karbon temizliği", 6000, 15000], ["Hibrit batarya", 90000, 190000]], check: ["Batarya garanti süresi"] },

  // ---------------- PSA / Stellantis ----------------
  { re: /PureTech|1\.2 Turbo|1\.2 VTi/i, title: "1.2 PureTech (EB2) – yağ banyolu triger kayışı", freq: 5, life: "Kayış 2018-2023 üretimde 60–100 bin km'de dağılabiliyor",
    issues: ["Yağ içindeki triger kayışı parçalanır, yağ pompası süzgecini tıkar → motor yağsız kalır", "Yüksek yağ eksiltme (1.000 km'de 0,5–1 L)", "Vakum pompası/fren hidroliği hissinde azalma (kayış tozu)", "Bobin ve buji arızaları, tekleme", "Ateşleme/turbo boost hata kodları"],
    costs: [["Triger kayışı seti + yağ pompası süzgeci", 25000, 55000], ["Kayış koptuysa motor revizyonu", 120000, 250000], ["Vakum pompası", 8000, 18000], ["Bobin + buji takımı", 7000, 15000]],
    check: ["Triger kayışı değişim faturası isteyin (son 60.000 km)", "Yağ çubuğunda siyah kayış parçacığı var mı", "Yağ eksiltme sorusu", "Uzatılmış garanti/kampanya kapsamında mı"] },
  { re: /1\.6 (VTi|THP)|1\.6 Turbo 1[56]|1\.4 VTi/i, title: "PSA/BMW Prince motor (1.4/1.6 VTi, THP)", freq: 4, life: "Zincir 80–120 bin km'de esneyebilir",
    issues: ["Triger zinciri esnemesi ve gergi arızası (soğuk çalışmada şıkırtı)", "Yağ eksiltme", "Termostat/su pompası kaçakları", "Emme supaplarında karbon (THP)", "Yüksek basınç yakıt pompası (THP)"],
    costs: [["Triger zincir seti", 25000, 50000], ["Termostat + su pompası", 8000, 18000], ["Karbon temizliği", 6000, 15000]],
    check: ["Soğuk motorda ilk 3 sn zincir sesi", "Yağ tüketimi"] },
  { re: /BlueHDi|1\.5 Dizel/i, title: "1.5/1.6 BlueHDi (AdBlue'lu dizel)", freq: 3, life: "Blok 300.000 km; emisyon ekipmanları zayıf halka",
    issues: ["AdBlue pompası/depo ısıtıcı arızası (motor 1.100 km sonra çalışmaz uyarısı)", "DPF tıkanması (şehir içi kısa yol)", "1.5 BlueHDi'de eksantrik zinciri esnemesi (2018-2021)", "EGR valfi kirlenmesi"],
    costs: [["AdBlue depo + pompa", 25000, 70000], ["DPF temizliği / değişimi", 8000, 60000], ["Zincir seti (1.5)", 20000, 40000], ["EGR valfi", 9000, 22000]],
    check: ["AdBlue uyarısı geçmişi", "DPF doluluk oranı (OBD)", "Zincir sesi"] },
  { re: /HDi|e-HDi/i, title: "1.4/1.6 HDi dizel (Ford/PSA DV6)", freq: 3, life: "300.000 km; bakım ihmaline hassas",
    issues: ["Enjektör bakır pul kaçağı → karbon, kompresyon kaçağı", "Turbo yağ besleme süzgeci tıkanması → turbo arızası (yağ değişimi kritik)", "DPF/EOLYS katkı sıvısı (eski FAP sistemi)", "Debimetre ve EGR kirlenmesi"],
    costs: [["Turbo", 18000, 40000], ["Enjektör (adet)", 6000, 14000], ["DPF + katkı sıvısı", 10000, 45000], ["EGR", 8000, 18000]],
    check: ["Motor üstünde enjektör çevresinde kurum var mı", "Turbo yağ kaçağı/duman"] },

  // ---------------- Renault / Dacia / Nissan ----------------
  { re: /Blue dCi/i, title: "1.5 Blue dCi (K9K, AdBlue'lu)", freq: 2, life: "300.000 km+; Türkiye'nin en yaygın dizeli",
    issues: ["AdBlue sistemi sensör/pompa arızaları", "DPF tıkanması (kısa mesafe)", "EGR ve turbo aktüatörü kirlenmesi"],
    costs: [["AdBlue pompası", 15000, 40000], ["DPF temizliği / değişimi", 7000, 45000], ["Turbo", 15000, 32000], ["EGR", 6000, 15000]],
    check: ["DPF doluluk", "AdBlue uyarı geçmişi"] },
  { re: /dCi|A180d/i, title: "1.5 dCi (K9K)", freq: 3, life: "250.000–350.000 km; 2006-2010 kasada kol yatağı riski",
    issues: ["Kol yatağı sarması (özellikle 2006-2010, uzun yağ değişim aralığında)", "Enjektör arızası (Delphi → Continental geçişi sonrası azaldı)", "DPF tıkanması (110 HP)", "Turbo ve EGR", "Volan (çift kütleli) sesi"],
    costs: [["Kol yatağı + yağ pompası", 12000, 30000], ["Enjektör (adet)", 5000, 12000], ["Çift kütleli volan + debriyaj", 18000, 35000], ["Turbo", 15000, 30000]],
    check: ["Yağ değişimleri 10.000 km'de bir yapılmış mı", "Soğuk çalıştırmada metalik vuruntu", "Yağ basınç uyarısı"] },
  { re: /1\.6 dCi|R9M/i, title: "1.6 dCi (R9M)", freq: 2, life: "300.000 km",
    issues: ["EGR soğutucu", "Çift kütleli volan", "DPF"], costs: [["Volan + debriyaj", 20000, 40000], ["DPF", 10000, 45000]], check: ["DPF"] },
  { re: /1\.2 TCe|1\.2 DIG-T|TCe 120|TCe 130 4x4/i, title: "1.2 TCe / DIG-T (H5Ft)", freq: 4, life: "2013-2017 üretimde 60.000 km sonrası yağ yakma",
    issues: ["Ciddi yağ yakma (piston segmanları) → katalizör ve motor hasarı", "Zincir esnemesi", "Turbo wastegate sesi"],
    costs: [["Segman/piston revizyonu", 45000, 110000], ["Zincir seti", 15000, 30000], ["Katalitik konvertör", 15000, 40000]],
    check: ["Yağ tüketimi (1.000 km'de)", "Egzozdan mavi duman", "Garanti/kampanya kapsamında revizyon yapılmış mı"] },
  { re: /0\.9 TCe/i, title: "0.9 TCe (H4Bt) 3 silindir", freq: 3, life: "200.000 km",
    issues: ["Triger zinciri esnemesi", "Turbo ve bobin arızaları", "Yağ eksiltme (bazı örnekler)", "Motor takozu titreşimi"],
    costs: [["Zincir seti", 14000, 28000], ["Bobin (adet)", 2500, 5000], ["Turbo", 18000, 35000]], check: ["Rölantide titreşim", "Zincir sesi"] },
  { re: /1\.0 TCe|ECO-G|1\.3 TCe|1\.3 DIG-T|1\.0 DIG-T|1\.6 DIG-T/i, title: "1.0 / 1.3 TCe (HR10 / HR13) turbo benzin", freq: 2, life: "250.000 km",
    issues: ["1.3 TCe'de erken üretimde yağ eksiltme ve turbo sızıntısı", "LPG'li (ECO-G) versiyonlarda supap ayarı takibi", "Bobin/buji"],
    costs: [["Turbo", 20000, 40000], ["Bobin + buji", 6000, 12000], ["LPG kit bakımı", 3000, 6000]], check: ["Yağ tüketimi"] },
  { re: /SCe|(Renault|Dacia) .*1\.(2|4|6) |Dacia .*1\.0 |Dacia .*MPI/i, title: "Atmosferik Renault/Dacia benzin (SCe, K7M, K4M)", freq: 1, life: "300.000 km+; basit ve ucuz",
    issues: ["Bobin arızası (K4M 16V)", "Triger kayışı periyoduna uyulmazsa supap hasarı", "Termostat ve su pompası", "Motor takozları"],
    costs: [["Triger seti + su pompası", 7000, 15000], ["Bobin (adet)", 1500, 3500], ["Motor takozu", 2500, 6000]], check: ["Triger değişim kaydı"] },

  // ---------------- Fiat ----------------
  { re: /Multijet|CDTI 7[05]|CDTI 9[05]|1\.3 CDTI/i, title: "1.3 / 1.6 Multijet (Fiat/Opel dizel)", freq: 2, life: "300.000 km+",
    issues: ["1.3'te triger zinciri esnemesi (150.000 km+)", "DPF tıkanması ve yağ seviyesinin yükselmesi (yakıtla incelme)", "EGR valfi ve turbo aktüatörü", "Volan sesi (1.6)"],
    costs: [["Zincir seti (1.3)", 10000, 22000], ["DPF temizliği / değişimi", 7000, 40000], ["EGR", 5000, 12000], ["Turbo", 14000, 28000]],
    check: ["Yağ seviyesi MAX'ın üstünde mi (DPF rejenerasyon sorunu)", "Zincir sesi"] },
  { re: /T-Jet/i, title: "1.4 T-Jet turbo benzin", freq: 3, life: "200.000 km",
    issues: ["Turbo wastegate/aktüatör", "Silindir kapak contası (yüksek ısıl yük)", "LPG'li versiyonlarda supap oturması"],
    costs: [["Turbo", 15000, 30000], ["Kapak contası", 10000, 22000]], check: ["Soğutma suyu eksiltme"] },
  { re: /Fire|Firefly|E-Torq|Fiat .*1\.(2|4)|1\.6 16V 1(05|10)/i, title: "Fiat Fire / E.torQ / Firefly atmosferik benzin", freq: 1, life: "250.000 km+; Türkiye'de çok ucuz parça",
    issues: ["Termostat ve su pompası", "Bobin ve buji kabloları", "LPG'de supap ayarı ihmali", "Motor takozları"],
    costs: [["Triger seti + su pompası", 5000, 11000], ["Bobin", 1500, 3500], ["Termostat", 1200, 3000]], check: ["Triger kaydı", "LPG ruhsat kaydı"] },

  // ---------------- VW grubu ----------------
  { re: /TDI/i, years: [2006, 2009], title: "1.9 / 2.0 TDI pompa-enjektör (PD)", freq: 2, life: "400.000 km'ye çıkan sağlam blok",
    issues: ["Pompa-enjektör kablo/ünite arızası", "Çift kütleli volan", "2.0 TDI PD'de (2006-2008) yağ pompası tahrik mili ve silindir kapağı çatlağı", "EGR"],
    costs: [["Pompa-enjektör (adet)", 7000, 16000], ["Volan + debriyaj", 18000, 35000], ["Yağ pompası (2.0)", 12000, 25000]], check: ["Yağ basınç uyarısı (2.0 PD)", "Soğuk çalıştırma"] },
  { re: /1\.2 TDI/i, title: "1.2 TDI 3 silindir", freq: 3, life: "250.000 km",
    issues: ["Titreşim ve motor takozları", "DPF/EGR", "Enjektör"], costs: [["DPF", 10000, 40000], ["Takozlar", 5000, 12000]], check: ["Titreşim"] },
  { re: /TDI|40 TDI/i, title: "1.6 / 2.0 TDI common-rail (EA189 / EA288)", freq: 2, life: "350.000 km+",
    issues: ["EGR soğutucusu ve EGR valfi kirlenmesi", "DPF tıkanması (kısa yol)", "Intercooler'a yağ dolması / turbo", "Çift kütleli volan (manuel)", "EA189'da emisyon yazılım güncellemesi (2015 dizelgate) sonrası EGR yükü artışı"],
    costs: [["EGR valfi / soğutucu", 9000, 30000], ["DPF temizliği / değişimi", 8000, 50000], ["Turbo", 18000, 40000], ["Volan + debriyaj", 18000, 38000]],
    check: ["Dizelgate güncellemesi yapılmış mı", "DPF doluluk", "Debriyaj kavrama noktası"] },
  { re: /TSI|TFSI|1\.8 T /i, years: [2006, 2012], title: "1.2 / 1.4 TSI (EA111) ve 1.8/2.0 TFSI (EA888 Gen2)", freq: 4, life: "Zincir 60–120 bin km; EA888 Gen2 yağ yakma",
    issues: ["Triger zinciri esnemesi/atlaması → supap hasarı (EA111)", "Yağ yakma: 1.000 km'de 0,5–1 L (EA888 Gen2 segman)", "Turbo wastegate sesi", "Su pompası/termostat gövdesi kaçağı", "Karbon birikimi (direkt enjeksiyon)"],
    costs: [["Zincir seti + gergi", 18000, 40000], ["Segman revizyonu (EA888)", 45000, 100000], ["Turbo", 20000, 45000], ["Su pompası", 8000, 20000]],
    check: ["Soğuk çalıştırmada zincir sesi", "Yağ eksiltme", "Zincir değişim faturası"] },
  { re: /(Volkswagen|Škoda|Skoda|SEAT) .*1\.2 (60|70|75) HP/i, title: "1.2 6V/12V 3 silindir (EA111 MPI)", freq: 3, life: "200.000 km",
    issues: ["Triger zinciri esnemesi", "Bobin arızası", "Silindir kapak contası", "Titreşim"], costs: [["Zincir seti", 10000, 22000], ["Bobin", 2000, 4500]], check: ["Zincir sesi"] },
  { re: /TSI|TFSI|eTSI/i, title: "1.0 / 1.5 TSI-eTSI (EA211) ve EA888 Gen3+", freq: 2, life: "300.000 km; kayışlı EA211 çok daha sağlam",
    issues: ["1.5 TSI ilk üretimde (2017-2019) soğukta tutukluk/titreme ('kanguru') — yazılımla iyileşti", "Su pompası/termostat modülü kaçağı (plastik gövde)", "Benzin partikül filtresi (GPF) uyarısı", "Turbo wastegate sesi (1.0)"],
    costs: [["Su pompası/termostat modülü", 10000, 25000], ["Triger kayış seti (EA211)", 9000, 20000], ["Turbo", 20000, 45000]],
    check: ["Soğuk sabah kalkışında tutukluk", "Soğutma sıvısı eksiltme"] },
  { re: /FSI/i, title: "1.6 FSI direkt enjeksiyon", freq: 3, life: "200.000 km",
    issues: ["Emme supaplarında karbon birikmesi → tekleme", "Yüksek basınç pompası"], costs: [["Karbon temizliği", 6000, 14000], ["YB pompası", 9000, 20000]], check: ["Rölanti düzgünlüğü"] },
  { re: /(Volkswagen|Škoda|Skoda|SEAT|Audi) .*1\.(0|4|6) (7|8|9|10)\d HP/i, title: "VW atmosferik benzin (1.4 MPI / 1.6 MPI)", freq: 1, life: "300.000 km+",
    issues: ["Bobin ve buji", "Termostat", "1.6 8V'de yağ eksiltme (yaşlılarda)"], costs: [["Triger seti", 6000, 13000], ["Bobin", 2000, 4500]], check: ["Triger kaydı"] },

  { re: /^MG |Chery/, title: "MG / Chery 1.5 benzin", freq: 3, life: "Uzun dönem veri sınırlı",
    issues: ["Yetkili servis dışında parça bulmak zor", "Yazılım/elektronik hatalar", "Turbo (T-GDI)"], costs: [["Periyodik bakım", 8000, 16000], ["Turbo", 20000, 45000]], check: ["Garanti devri", "Servis ağına uzaklık"] },
  { re: /Fiat .*Hybrid/i, title: "1.5 Hybrid (Firefly turbo + 48V, 7 DCT)", freq: 2, life: "Yeni (2024+), uzun dönem veri sınırlı",
    issues: ["48V sistem ve DCT yazılım güncellemeleri", "Turbo"], costs: [["48V akü", 15000, 35000], ["Turbo", 18000, 35000]], check: ["Yazılım güncellemeleri"] },
  { re: /Peugeot .*1\.(4|6) \d+ HP|Citroën .*1\.(4|6) \d+ HP/i, title: "PSA TU/EC atmosferik benzin", freq: 2, life: "250.000 km",
    issues: ["Bobin paketi arızası", "Termostat gövdesi kaçağı", "Motor takozu", "Yağ eksiltme (yaşlılarda)"], costs: [["Bobin paketi", 2500, 6000], ["Triger seti", 6000, 13000]], check: ["Triger kaydı"] },
  { re: /Nissan .*(1\.2|1\.6|2\.0) \d+ HP/i, title: "Nissan atmosferik benzin (HR12/HR16/MR20)", freq: 2, life: "300.000 km",
    issues: ["Zincir gergisi sesi (yüksek km)", "Katalizör (MR20, yaşlılarda)", "Bobin"], costs: [["Zincir seti", 12000, 25000], ["Katalizör", 12000, 30000]], check: ["Soğuk çalıştırma sesi"] },
  { re: /Chevrolet .*VCDi/i, title: "Chevrolet VCDi dizel (GM/VM Motori)", freq: 3, life: "250.000 km", issues: ["Enjektör ve EGR", "Turbo", "Marka çekildiği için parça bulmak zorlaşıyor"], costs: [["Enjektör (adet)", 6000, 14000], ["Turbo", 16000, 35000]], check: ["Parça bulunurluğu"] },
  { re: /Chevrolet/i, title: "Chevrolet/Daewoo atmosferik benzin (E-TEC/Ecotec)", freq: 3, life: "200.000 km", issues: ["Termostat gövdesi ve yağ soğutucu contası kaçağı", "Triger kayışı gergisi (periyot kısa: 60.000 km)", "Bobin ve buji kabloları", "Marka çekildi: yedek parça ve servis zor"], costs: [["Triger seti + su pompası", 6000, 13000], ["Termostat/conta", 3000, 7000], ["Bobin", 2000, 5000]], check: ["Triger değişim kaydı", "Motor altında yağ kaçağı"] },
  { re: /Mitsubishi/i, title: "Mitsubishi MIVEC benzin", freq: 2, life: "300.000 km", issues: ["CVT (Jatco) aşınması", "Yüksek km'de zincir sesi", "Parça fiyatları yüksek"], costs: [["Zincir seti", 15000, 30000], ["CVT yağı", 4000, 9000]], check: ["CVT kayma/uğultu"] },
  { re: /Suzuki/i, title: "Suzuki K-serisi / Boosterjet benzin", freq: 1, life: "300.000 km+", issues: ["Çok az kronik sorun", "Hafif hibrit akü (SHVS) yaşlanması", "Boosterjet'te karbon birikimi (az)"], costs: [["Hibrit akü (12V/48V)", 6000, 20000], ["Bobin + buji", 3000, 7000]], check: ["Bakım kaydı"] },
  { re: /Renault .*2\.0 16V/i, title: "Renault 2.0 16V (F4R/M4R)", freq: 2, life: "250.000 km", issues: ["Bobin", "Triger kayışı periyodu", "Yüksek tüketim"], costs: [["Triger seti", 8000, 16000], ["Bobin (adet)", 2000, 4500]], check: ["Triger kaydı"] },
  { re: /Ford .*Hybrid/i, title: "Ford 2.0 / 2.5 tam hibrit (e-CVT)", freq: 2, life: "300.000 km", issues: ["Hibrit batarya soğutma", "Fren hissi (rejeneratif)", "Yazılım güncellemeleri"], costs: [["Hibrit batarya", 80000, 180000]], check: ["Hibrit sistem kontrolü"] },
  { re: /Mini .*(1\.6|1\.4)/i, title: "Mini 1.4/1.6 Prince (BMW-PSA)", freq: 4, life: "180.000 km", issues: ["Zincir gergisi ve zincir uzaması", "Yağ yakma", "Turbolu Cooper S'de karbon birikimi", "Termostat ve su pompası"], costs: [["Zincir seti", 15000, 35000], ["Su pompası + termostat", 7000, 15000]], check: ["Soğuk çalıştırmada zincir sesi", "Yağ tüketimi"] },
  { re: /Mini/i, title: "Mini B38/B48 (BMW) benzin", freq: 2, life: "250.000 km", issues: ["Motor takozu", "Termostat", "DCT yazılım/sarsıntı"], costs: [["Termostat", 6000, 12000], ["Motor takozu", 5000, 10000]], check: ["Bakım kaydı"] },
  { re: /Jeep .*(MultiAir|T4)/i, title: "Fiat/Jeep MultiAir & FireFly turbo benzin", freq: 3, life: "200.000 km", issues: ["MultiAir ünitesi (hidrolik aktüatör) arızası", "Yağ seviyesine hassas", "DDCT kavrama"], costs: [["MultiAir ünitesi", 20000, 45000], ["DDCT kavrama", 25000, 50000]], check: ["Rölantide tekleme", "Yağ değişim sıklığı"] },
  { re: /Nissan .*DIG-S/i, title: "Nissan 1.2 DIG-S kompresörlü benzin", freq: 3, life: "200.000 km", issues: ["Kompresör kavraması", "CVT (Jatco) aşınması"], costs: [["CVT revizyon", 35000, 80000]], check: ["CVT uğultusu"] },
  { re: /Opel 1\.8/i, title: "Opel 1.8 Ecotec benzin", freq: 3, life: "220.000 km", issues: ["Termostat gövdesi kaçağı", "Triger kayışı periyodu", "Yağ kaçağı"], costs: [["Triger seti", 7000, 14000], ["Termostat", 3000, 6000]], check: ["Triger kaydı"] },
  { re: /Ford 2\.0 145/i, title: "Ford 2.0 Duratec benzin", freq: 2, life: "250.000 km", issues: ["Motor takozu", "Bobin", "Yüksek tüketim"], costs: [["Bobin", 2500, 5000], ["Motor takozu", 3000, 7000]], check: ["Bakım kaydı"] },
  { re: /Volkswagen 1\.2 (60|68|70|75) HP/i, title: "VW 1.2 MPI/12V atmosferik benzin (3 silindir)", freq: 3, life: "200.000 km", issues: ["Zincir gergisi ve zincir uzaması (2006–2009)", "Bobin arızası", "Titreşim ve yağ yakma"], costs: [["Zincir seti", 9000, 18000], ["Bobin (adet)", 1500, 3500]], check: ["Soğuk çalıştırmada zincir sesi"] },
  // ---------------- Hyundai / Kia ----------------
  { re: /CRDi/i, title: "Hyundai/Kia CRDi dizel (U2 1.4/1.6/1.7, R 2.0)", freq: 2, life: "300.000 km",
    issues: ["DPF tıkanması", "Enjektör dönüş hattı ve enjektör arızası", "Turbo", "Çift kütleli volan (DCT/manuel)"],
    costs: [["Enjektör (adet)", 6000, 13000], ["DPF", 9000, 40000], ["Volan + debriyaj", 16000, 32000], ["Turbo", 15000, 32000]], check: ["DPF doluluk", "Soğuk çalıştırma"] },
  { re: /T-GDI|TGDI|T-GDi|1\.5 T-GDI/i, title: "Turbo GDi benzin (Hyundai/Kia/Chery)", freq: 3, life: "250.000 km",
    issues: ["Emme supaplarında karbon birikimi", "Yağ seviyesinin yakıtla incelmesi (kısa yol)", "Turbo wastegate aktüatörü", "Chery'de parça bulunurluğu ve servis tecrübesi sınırlı"],
    costs: [["Karbon temizliği", 6000, 15000], ["Turbo", 20000, 45000], ["Bobin + buji", 6000, 12000]], check: ["Yağ seviyesi/koku", "Rölanti titreşimi"] },
  { re: /GDI|GDi/i, title: "1.6 GDi (Gamma direkt enjeksiyon)", freq: 3, life: "200.000–250.000 km",
    issues: ["Karbon birikimi", "Yağ eksiltme ve piston segmanı (2011-2015)", "Motor vuruntusu (kol yatağı vakaları, ABD'de geri çağırma)"],
    costs: [["Karbon temizliği", 6000, 14000], ["Motor revizyonu", 60000, 140000]], check: ["Motor vuruntusu", "Yağ tüketimi"] },
  { re: /CVVT|MPI|Kappa|(Hyundai|Kia) .*(1\.(0|2|25|4|6)|2\.0) /i, title: "Hyundai/Kia atmosferik benzin (Kappa/Gamma MPI)", freq: 1, life: "300.000 km+",
    issues: ["Termostat", "Bobin", "Katalizör (yaşlılarda)", "Zincir sesi (çok yüksek km)"], costs: [["Bobin", 1800, 4000], ["Katalizör", 9000, 25000]], check: ["Rölanti düzgünlüğü"] },

  // ---------------- Toyota / Honda / Mazda ----------------
  { re: /D-4D/i, title: "1.4 D-4D dizel", freq: 2, life: "300.000 km",
    issues: ["Enjektör ve enjektör pulu", "DPF (2009+)", "Volan"], costs: [["Enjektör (adet)", 7000, 15000], ["DPF", 10000, 40000]], check: ["Soğuk çalıştırma"] },
  { re: /Toyota|VVT-i|Valvematic|1\.33/i, title: "Toyota atmosferik benzin (VVT-i, Valvematic)", freq: 1, life: "400.000 km+",
    issues: ["1.33 (1NR) ve eski 1.6'da hafif yağ eksiltme", "Su pompası", "Valvematic motor arızası (nadir)"],
    costs: [["Su pompası", 5000, 11000], ["Bobin", 2000, 4500]], check: ["Yağ tüketimi"] },
  { re: /VTEC Turbo/i, title: "1.5 VTEC Turbo", freq: 2, life: "300.000 km",
    issues: ["Soğuk iklim + kısa yolda yağa yakıt karışması (yağ seviyesi yükselir)", "Klima kondenseri (10. nesil Civic)"],
    costs: [["Klima kondenseri", 9000, 20000], ["Periyodik bakım", 7000, 15000]], check: ["Yağ seviyesi ve benzin kokusu"] },
  { re: /i-VTEC|Honda/i, title: "Honda i-VTEC atmosferik", freq: 1, life: "400.000 km+",
    issues: ["Supap ayarı (40.000 km'de kontrol)", "Motor takozları (titreşim)", "Klima kompresörü (8./9. nesil)"],
    costs: [["Supap ayarı", 3000, 6000], ["Motor takozu", 3000, 7000], ["Klima kompresörü", 15000, 35000]], check: ["Klima soğutması", "Rölanti titreşimi"] },
  { re: /Mazda|Skyactiv/i, title: "Mazda Skyactiv-G", freq: 1, life: "350.000 km+",
    issues: ["Emme supaplarında hafif karbon", "Start-stop akü arızası (i-ELOOP)"], costs: [["Start-stop akü", 6000, 12000], ["Karbon temizliği", 5000, 11000]], check: ["Akü sağlığı"] },

  // ---------------- Ford ----------------
  { re: /1\.0 EcoBoost/i, title: "1.0 EcoBoost (3 silindir)", freq: 4, life: "Yağ banyolu kayış (2018+) ve soğutma hortumu sorunlu",
    issues: ["Soğutma sıvısı hortumu çatlaması → motor aşırı ısınma ve silindir kapağı hasarı (2012-2015)", "Yağ banyolu triger kayışı aşınması ve yağ pompası tıkanması (2018+)", "Turbo wastegate", "mHEV'de 48V sistem uyarıları"],
    costs: [["Soğutma hortumu + termostat", 4000, 10000], ["Islak kayış seti", 22000, 45000], ["Silindir kapağı/motor revizyonu", 60000, 140000], ["Turbo", 18000, 38000]],
    check: ["Soğutma sıvısı eksiltme", "Hortum değişimi (Ford kampanyası) yapılmış mı", "Kayış değişim kaydı"] },
  { re: /1\.5 EcoBoost|1\.6 EcoBoost|Duratec|Ti-VCT|Ford .*1\.(1|25|4|6) \d+ HP/i, title: "Ford Duratec Ti-VCT / 1.5 EcoBoost", freq: 2, life: "300.000 km (Ti-VCT); EcoBoost 250.000 km",
    issues: ["Ti-VCT'de VCT solenoid ve termostat", "1.5 EcoBoost'ta silindir kapağı soğutma çatlağı (nadir)", "Bobin"], costs: [["VCT solenoid", 3000, 7000], ["Termostat", 3000, 6000]], check: ["Rölanti düzgünlüğü"] },
  { re: /TDCi|EcoBlue|Ford .*Bi-Turbo/i, title: "Ford TDCi / EcoBlue dizel", freq: 3, life: "250.000–300.000 km",
    issues: ["1.6 TDCi: turbo yağ süzgeci, enjektör pulu (PSA DV6 ortak)", "1.5 TDCi/EcoBlue: DPF ve EGR", "2.0 TDCi: çift kütleli volan, enjektör", "EcoBlue: AdBlue sistemi"],
    costs: [["Turbo", 16000, 35000], ["Enjektör (adet)", 6000, 14000], ["DPF", 9000, 45000], ["Volan + debriyaj", 18000, 35000]], check: ["Turbo yağ kaçağı", "DPF"] },

  // ---------------- Opel (eski) ----------------
  { re: /Twinport|Opel .*1\.(2|4|6) \d+ HP/i, title: "Opel Twinport / Ecotec atmosferik", freq: 3, life: "250.000 km",
    issues: ["Termostat gövdesi ve yağ soğutucu contası kaçağı", "Twinport kelebeği arızası (çekiş düşüklüğü)", "Triger kayışı gergisi", "Bobin modülü"],
    costs: [["Yağ soğutucu contası", 4000, 9000], ["Twinport aktüatörü", 5000, 12000], ["Bobin modülü", 3000, 7000]], check: ["Motor altında yağ kaçağı"] },
  { re: /1\.4 Turbo|Opel .*Turbo/i, title: "Opel 1.4 Turbo (A14NET)", freq: 3, life: "220.000 km",
    issues: ["PCV valfi ve yağ ayırıcısı", "Turbo yağ hattı kaçağı", "Termostat"], costs: [["PCV/yağ ayırıcı", 3500, 8000], ["Turbo", 18000, 35000]], check: ["Rölanti ıslık sesi"] },
  { re: /CDTI/i, title: "Opel 1.6 / 2.0 CDTI", freq: 3, life: "250.000 km",
    issues: ["EGR ve DPF", "2.0 CDTI'de çift kütleli volan ve enjektör", "Turbo"], costs: [["DPF", 10000, 45000], ["Volan", 15000, 30000], ["Turbo", 16000, 35000]], check: ["DPF"] },

  // ---------------- BMW ----------------
  { re: /BMW .*(d )|BMW .*\d{3}d /i, years: [2006, 2014], title: "BMW N47 dizel (arkadan zincirli)", freq: 4, life: "Zincir 120–200 bin km'de kopma riski",
    issues: ["Motor arkasındaki triger zinciri esnemesi/kopması (motor indirilmeden değişmez)", "Swirl flap (girdap klapesi) kırılması", "EGR soğutucusu", "Turbo"],
    costs: [["Triger zinciri (motor indirmeli)", 45000, 90000], ["Swirl flap iptali/değişimi", 8000, 18000], ["EGR soğutucu", 12000, 30000]],
    check: ["Motor arkasından tıkırtı/ıslık", "Zincir değişim faturası"] },
  { re: /BMW .*(d )|BMW .*\d{3}d /i, title: "BMW B47 dizel", freq: 2, life: "300.000 km+",
    issues: ["EGR soğutucusu (geri çağırma)", "DPF/AdBlue", "Turbo"], costs: [["EGR soğutucu", 12000, 30000], ["DPF", 15000, 60000]], check: ["Geri çağırma kayıtları"] },
  { re: /BMW .*(i |i5)/i, years: [2006, 2015], title: "BMW N43/N46/N13/N20 benzin", freq: 4, life: "200.000 km; zincir ve yağ kaçakları",
    issues: ["N20/N13: zincir kılavuzu kırılması → motor hasarı", "N43: bobin ve enjektör (piezo) arızaları", "Valvetronic motoru ve vakum pompası yağ kaçakları", "Su pompası (elektrikli) arızası"],
    costs: [["Zincir + kılavuz seti", 35000, 70000], ["Elektrikli su pompası", 15000, 30000], ["Bobin + enjektör", 12000, 35000], ["Yağ filtresi gövdesi contası", 4000, 9000]],
    check: ["Zincir sesi", "Yağ kaçağı", "Soğutma uyarı geçmişi"] },
  { re: /BMW .*(i |i5)/i, title: "BMW B38/B48 modüler benzin", freq: 2, life: "300.000 km",
    issues: ["Yağ filtresi gövdesi ve karter contası kaçağı", "Elektrikli su pompası", "Bobin/buji"], costs: [["Su pompası", 15000, 30000], ["Conta kaçakları", 5000, 15000]], check: ["Yağ kaçağı"] },

  // ---------------- Mercedes ----------------
  { re: /Kompressor|CGI|Mercedes.*(C180|C200|E200|E180) 15|Mercedes.*C200 184/i, years: [2006, 2014], title: "Mercedes M271 (Kompressor / CGI)", freq: 4, life: "Zincir ve eksantrik dişlisi 100–150 bin km",
    issues: ["Triger zinciri esnemesi ve eksantrik ayar dişlisi (çalıştırmada takırtı)", "Eksantrik mıknatısı (solenoid) yağ kaçırma → beyne yağ yürümesi", "Kompresör kayışı/kavrama", "Termostat"],
    costs: [["Zincir + dişliler", 35000, 70000], ["Eksantrik mıknatısı", 4000, 9000], ["Termostat", 4000, 9000]], check: ["Soğuk çalıştırmada 2–3 sn takırtı", "Mıknatıs soketinde yağ"] },
  { re: /CDI/i, title: "Mercedes OM651 2.1 CDI", freq: 3, life: "350.000 km; enjektör ve zincir dikkat",
    issues: ["Delphi piezo enjektör çatlaması (2009-2011)", "Triger zinciri gergisi", "EGR ve swirl flap", "Turbo hortumu"],
    costs: [["Enjektör (adet)", 9000, 20000], ["Zincir seti", 30000, 60000], ["EGR", 10000, 25000]], check: ["Enjektör değişim kaydı", "Soğuk çalıştırma"] },
  { re: /Mercedes.*\d{3}d|C200d|C220d|E200d|E220d/i, title: "Mercedes OM654 / OM626 dizel", freq: 2, life: "350.000 km+",
    issues: ["AdBlue/SCR sistemi sensörleri", "DPF (kısa yol)", "Elektronik modüller"], costs: [["AdBlue pompası", 18000, 45000], ["DPF", 20000, 70000]], check: ["AdBlue uyarı geçmişi"] },
  { re: /Mercedes|A180|A200/i, title: "Mercedes M274/M264/M282 benzin", freq: 2, life: "300.000 km",
    issues: ["M274'te eksantrik ayar solenoidi ve zincir gergisi", "M282 (1.33) ilk üretimde soğuk çalıştırma şikayetleri", "48V EQ Boost marş-alternatör uyarıları"],
    costs: [["Eksantrik solenoidi", 5000, 12000], ["48V marş-alternatör", 35000, 75000]], check: ["Soğuk çalıştırma sesi"] },

  // ---------------- Diğer ----------------
  { re: /Volvo/, title: "Volvo Drive-E (2.0 dört silindir)", freq: 2, life: "300.000 km",
    issues: ["D4: EGR/DPF ve turbo", "T5: yağ eksiltme (2016-2018 bazı)", "B3/B5: 48V mild hybrid uyarıları"], costs: [["DPF", 15000, 55000], ["Turbo", 25000, 55000]], check: ["Yağ tüketimi"] },
];

const GEARBOX_KB = [
  { re: /Elektrik/, on: "fuel", title: "Tek oranlı redüktör", freq: 1, issues: ["Pratikte arıza yapmaz; yağ kontrolü yeterli"], costs: [["Redüktör yağı", 2000, 5000]] },
  { re: /e-CVT|e:HEV|e-Power/, title: "e-CVT / hibrit güç bölüşüm ünitesi", freq: 1, issues: ["Mekanik debriyaj ve kayış yok; en sorunsuz otomatiklerden", "Yağ değişimi 100.000 km'de önerilir"], costs: [["Şanzıman yağı", 3000, 7000]] },
  { re: /Powershift/, title: "Ford Powershift (DPS6 kuru çift kavrama)", freq: 5, issues: ["Kavrama yağlanması → titreme ve kayma", "TCM (şanzıman beyni) arızası", "Çatal keçesi kaçağı", "Ford'un uzatılmış garanti kampanyası konusu"], costs: [["Kavrama seti + keçeler", 30000, 60000], ["TCM modülü", 20000, 45000]] },
  { re: /Dualogic|Easytronic|Robotize|MMT|ETG6|Multidrive(?! S)|5 İleri Robotize/, title: "Robotize manuel (tek kavrama)", freq: 4, issues: ["Vites geçişlerinde gecikme ve baş sallama", "Hidrolik ünite/aktüatör arızası", "Kavrama hızlı aşınır"], costs: [["Aktüatör/hidrolik ünite", 15000, 40000], ["Debriyaj + adaptasyon", 15000, 30000]] },
  { re: /7 İleri (DSG|S tronic)/, small: true, title: "7 ileri DSG/S tronic kuru kavrama (DQ200)", freq: 4, issues: ["Mekatronik ünite arızası (hidrolik basınç)", "Kavrama titremesi (dur-kalk trafiğinde)", "Volan sesi"], costs: [["Mekatronik (onarım/değişim)", 25000, 80000], ["Kavrama seti", 30000, 60000]] },
  { re: /DSG|S tronic/, title: "DSG/S tronic ıslak kavrama (DQ250/DQ381)", freq: 2, issues: ["60.000 km'de yağ değişimi şart; ihmalde mekatronik", "Düşük hızda hafif vuruntu"], costs: [["DSG yağ + filtre", 7000, 15000], ["Mekatronik", 30000, 80000]] },
  { re: /7 İleri EDC/, title: "Renault 7 ileri EDC (ıslak)", freq: 2, issues: ["Yazılım kaynaklı geçiş sarsıntısı", "Yağ değişimi önerilir"], costs: [["Yağ değişimi", 5000, 10000], ["Beyin/aktüatör", 20000, 45000]] },
  { re: /EDC|X-?Tronic.*EDC/, title: "Renault 6 ileri EDC (kuru, Getrag DC4)", freq: 3, issues: ["Kavrama aşınması ve kalkışta titreme", "Aktüatör/çatal arızası", "Yokuşta geri kayma hissi"], costs: [["Kavrama seti", 22000, 45000], ["Aktüatör", 12000, 30000]] },
  { re: /7G-DCT/, title: "Mercedes 7G-DCT (Getrag ıslak)", freq: 3, issues: ["Soğukta sert geçiş ve yazılım şikayetleri", "Valf gövdesi / TCU arızası (2013-2016)"], costs: [["Valf gövdesi/TCU", 35000, 80000], ["Yağ + filtre", 6000, 12000]] },
  { re: /e-DC[ST]6/, title: "Stellantis e-DCS6 hibrit çift kavrama", freq: 3, issues: ["Yeni ünite; yazılım güncellemeleriyle sarsıntılar azalıyor", "Uzun dönem veri sınırlı"], costs: [["Kavrama", 45000, 90000]] },
  { re: /DCT/, title: "Çift kavramalı DCT (Hyundai/Kia/Fiat/BMW/Ford)", freq: 3, issues: ["Kuru kavramalı tiplerde dur-kalkta ısınma uyarısı ve titreme", "Kavrama aktüatörü", "Fiat C635 DDCT genelde sağlam"], costs: [["Kavrama seti", 25000, 50000], ["Aktüatör/TCU", 15000, 40000]] },
  { re: /Multitronic/, title: "Audi Multitronic (zincirli CVT)", freq: 4, issues: ["Zincir/varyatör aşınması, sarsıntı ve kayma", "TCU arızası (geri vites/sport kilitlenmesi)"], costs: [["Multitronic revizyonu", 45000, 110000], ["TCU", 20000, 45000]] },
  { re: /CVT|X-?Tronic|Xtronic|IVT|Multidrive S/, title: "CVT (sürekli değişken şanzıman)", freq: 3, issues: ["Jatco (Renault/Nissan) CVT'lerde kayış/rulman uğultusu ve titreme", "Yağ değişimi 60.000 km'de (çoğu üretici 'ömürlük' dese de)", "Toyota/Honda/Hyundai CVT'leri belirgin şekilde daha dayanıklı"], costs: [["CVT yağı", 4000, 9000], ["CVT revizyonu", 45000, 110000]] },
  { re: /EAT8|8 İleri Otomatik|AT8|9G|8G/, title: "Tork konvertörlü 8 ileri otomatik (Aisin/ZF)", freq: 1, issues: ["Çok sağlam; 100.000 km'de yağ değişimi ömrü uzatır", "Yazılım güncellemesi ile geçişler iyileşir"], costs: [["Yağ + filtre", 8000, 18000]] },
  { re: /EAT6|6 İleri Otomatik|Otomatik/, title: "Tork konvertörlü klasik otomatik", freq: 2, issues: ["Eski 4 ileri ünitelerde (DP0/AL4) valf gövdesi ve basınç sensörü arızası", "Yağ değişimi ihmalinde sert geçiş", "Genelde uzun ömürlü"], costs: [["Yağ değişimi", 5000, 12000], ["Valf gövdesi/solenoid", 12000, 35000]] },
  { re: /Manuel/, title: "Manuel şanzıman", freq: 1, issues: ["Debriyaj seti 120–180 bin km", "Dizellerde çift kütleli volan sesi", "Senkromeç aşınması (zor vites girişi) yaşlılarda"], costs: [["Debriyaj seti", 8000, 18000], ["Çift kütleli volan (dizel)", 12000, 25000]] },
];

const FREQ_TEXT = ["", "Çok düşük", "Düşük", "Orta", "Yüksek", "Çok yüksek"];

function engineInfo(car, eng, year) {
  const txt = `${car.brand} ${eng.name} ${eng.fuel}`;
  const byYear = (k) => !k.years || (year >= k.years[0] && year <= k.years[1]);
  let motor = ENGINE_KB.find(k => (k.fuel ? k.fuel.test(eng.fuel) : k.re.test(txt)) && byYear(k));
  if (!motor) {
    const f = eng.fuel;
    motor = /Dizel/.test(f) ? { title: "Dizel motor (genel)", freq: 3, life: "250.000–300.000 km", issues: ["DPF, EGR, enjektör ve turbo dizellerin ortak masraf kalemleri", "Kısa mesafe kullanımda DPF tıkanır"], costs: [["DPF", 9000, 45000], ["Turbo", 15000, 35000], ["Enjektör (adet)", 6000, 14000]], check: ["DPF doluluk"] }
      : { title: "Benzinli motor (genel)", freq: 2, life: "250.000 km+", issues: ["Bobin/buji, termostat ve su pompası tipik masraflar", "Direkt enjeksiyonlularda karbon birikimi"], costs: [["Bobin + buji", 4000, 10000], ["Su pompası", 5000, 12000]], check: ["Rölanti"] };
  }
  const tTxt = eng.trans;
  let gear = GEARBOX_KB.find(g => g.on === "fuel" ? g.re.test(eng.fuel) : g.re.test(tTxt) && (!g.small || (eng.cc && eng.cc < 1700)));
  if (!gear && /Hibrit/.test(eng.fuel)) gear = GEARBOX_KB[1];
  if (!gear) gear = GEARBOX_KB[GEARBOX_KB.length - 1];
  // LPG ek bilgisi
  const extra = /LPG/.test(eng.fuel) ? { title: "LPG sistemi", issues: ["Supap ve supap yuvası aşınması (supap ayarı 40–60 bin km)", "Regülatör/enjektör bakımı", "Tank muayenesi ve ruhsat kaydı"], costs: [["LPG kit bakımı", 3000, 6000], ["Supap ayarı", 3000, 7000], ["Regülatör", 5000, 10000]] } : null;
  const risk = Math.max(motor.freq, gear.freq);
  // olası kronik masraf rezervi: en pahalı iki kalemin ortalaması × risk olasılığı
  const all = [...motor.costs, ...gear.costs].map(c => (c[1] + c[2]) / 2).sort((a, b) => b - a);
  const reserve = Math.round(((all[0] || 0) * [0, 0.08, 0.15, 0.3, 0.5, 0.7][risk] + (all[1] || 0) * 0.2) / 1000) * 1000;
  return { motor, gear, extra, risk, reserve };
}
