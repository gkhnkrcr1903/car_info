# Araç Öneri Rehberi

Sıfır ve ikinci el fiyat tahmini, teknik özellikler, satılabilirlik ve **"bu fiyata alınır mı?"** analizi sunan statik web uygulaması. Araçlar yan yana karşılaştırılabilir.

## Özellikler
- Kasa tipi ve yakıt tipi filtresi + marka → model → model yılı (2006+) → motor/şanzıman seçimi (25+ marka, 80+ model)
- Ortalama ikinci el değeri (yaş, km ve motora göre) + adil fiyat aralığı
- Sıfır liste fiyatı (halen satılıyorsa) veya güncel nesil muadili
- İlan fiyatı girilince fırsat / makul / pahalı değerlendirmesi ve pazarlık önerisi
- Satılabilirlik, güvenilirlik, parça/servis maliyeti puanları; artı/eksiler
- Model yılına göre değer grafiği
- Seçilen yıla ait kasanın görseli (Wikipedia / Wikimedia Commons)
- Detaylı karşılaştırma tablosu (en iyi değer ★), "sadece farklar" filtresi ve genel öneri

## Çalıştırma
Derleme gerekmez. `index.html` dosyasını herhangi bir statik sunucuda yayınlayın (GitHub Pages, Netlify, Vercel vb.):
```
python -m http.server 8000
```

## Fiyat güncelleme
- Güncel fiyatlar `data/prices.json` dosyasındadır (`entryPrice` = sıfır başlangıç fiyatı, `scale` = ikinci el piyasa çarpanı, `sources` = kaynaklar).
- Sitedeki **⟳ Güncelle** butonu bu dosyayı GitHub'daki son halinden çeker, Wikipedia açıklamalarını ve görselleri yeniler. Yani JSON'u güncelleyip pushlamanız, siteyi yeniden yayınlamadan tüm ziyaretçilere yeni fiyatı ulaştırır.
- Profil önerileri: yaş aralığı + kullanım tercihleri (şehir, uzun yol, aile, ekonomi, performans, değer koruma, bozuk yol, prestij) + bütçe.

## Veriyi güncelleme
Tüm araçlar ve fiyatlar `js/data.js` içindedir. Fiyatlar **tahminidir** (Aralık 2026); `base`, `newPrice`, `dep` alanlarını güncel piyasaya göre düzenleyin. Yeni model eklemek için mevcut bir girdiyi kopyalamanız yeterli.

> Bilgilendirme amaçlıdır; satın almadan önce ekspertiz yaptırın.

## Tramer, arıza ve kaynaklar
- **Tramer / hasar:** Her araçta tramer tutarı, boyalı/değişen parça ve ağır hasar/pert bilgisi girilebilir; adil değer, piyasa bandı, karar ve pazarlık buna göre düşer. Öneri bölümünde "hasar kaydı kabulü" seçilebilir.
- **Motor & şanzıman:** `js/engines.js` her motor/şanzıman için kronik arızaları, arıza sıklığını (1–5), olası masraf aralıklarını ve alırken kontrol listesini içerir; risk, öneri puanını ve pazarlık rezervini etkiler.
- **Kaynaklar:** `data/prices.json` içindeki kaynaklar tür (ikinci el, sıfır, tramer, arıza, teknik) ve tarihe göre "Canlı / Güncel / Yakın tarihli / Eski" olarak gösterilir. sahibinden.com, arabam.com ve otoplus'ta seçilen araç için ilan araması bağlantısı verilir.

## Güncelleme butonu
"Güncelle" her veri setini ayrı ayrı yeniler: fiyat ve kaynak listesi (GitHub'daki `data/prices.json`), model/motor listesi ve arıza bilgi tabanı (GitHub'daki sürümle karşılaştırma), Wikipedia açıklamaları ve Commons fotoğraflarının erişilebilirliği. Sonuçlar, veri tarihi ve son kontrol zamanı Kaynaklar bölümündeki "Veri setleri ve güncellik" tablosunda gösterilir. Veri tarihleri `data/prices.json` > `datasets` alanından gelir.

## İkinci el fiyat kalibrasyonu
`data/market.json`, OtoKarar ilan endeksinden alınan model/yıl bazında hasarsız ilan medyanlarını (medyan, aralık, ortanca km, versiyon sayısı) içerir. Değerleme önce bu medyanı esas alır, motor farkını (kasadaki medyan motora göre) ve kilometre farkını (o yılın ortanca km'sine göre) uygular. Verisi olmayan model/yıllarda formül sonucu, verisi olan modellerden hesaplanan yaşa göre düzeltme katsayısıyla piyasaya yaklaştırılır. Veriyi yenilemek için:

```
python tools/fetch_market.py <model-listesi.json> [--merge]
```

## Piyasadan otomatik motor/şanzıman seçenekleri
`data/market.json` her model için piyasada görülen motor/yakıt/şanzıman kombinasyonlarını (yıl aralığı, ilan sayısı, fiyat aralığı) da tutar; bu tablo araç kartında ve öneri detayında gösterilir. Uygulamada olmayan ve en az 40 ilanla görülen kombinasyonlar `node tools/build_engines.js` ile `js/data-auto.js` dosyasına eklenir (teknik değerler aynı motorun uygulamadaki eşinden alınır).

## Donanım paketleri
`js/trims.js` marka/model ve yıla göre Türkiye pazarındaki paketleri (Joy/Touch/Icon, Trendline/Comfortline/Highline, Easy/Urban/Lounge, Vision/Dream/Flame…) tutar. Paket fiyat farkları `python tools/fetch_trims.py` ile OtoKarar model-yıl sayfalarındaki versiyon fiyatlarından hesaplanır (aynı motor/yakıt/şanzıman grubunun medyanına oran; `data/market.json` → `trims`). Verisi olmayan modellerde seviyeye göre tahmini fark (-%5 … +%10) kullanılır; paket bilinmiyorsa ortalama fiyat.

## Yıl yıl versiyon (motor + paket) fiyatları
`data/versions.json` her model-yıl için ilandaki tüm versiyonları (motor, paket, beygir, şanzıman, yakıt, kasa, fiyat) tutar (`python tools/fetch_versions.py`, ~1,5 saat). Paket listesi seçilen yılın kendi versiyonlarından gelir; fiyat, seçilen motor (+ paket) için versiyon ilan fiyatına dayanır. `node tools/build_engines.js` bu veriden eksik beygir varyantlarını da ekler; `node tools/check_prices.js` motor/paket bazında fiyat sapmasını raporlar.
