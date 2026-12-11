# AraçRehber – Araç Bilgi ve Karşılaştırma

Sıfır ve ikinci el fiyat tahmini, teknik özellikler, satılabilirlik ve **"bu fiyata alınır mı?"** analizi sunan statik web uygulaması. Aynı anda **3 araca kadar** karşılaştırma yapılabilir.

## Özellikler
- Marka → model → model yılı → motor/şanzıman seçimi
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

## Veriyi güncelleme
Tüm araçlar ve fiyatlar `js/data.js` içindedir. Fiyatlar **tahminidir** (Aralık 2026); `base`, `newPrice`, `dep` alanlarını güncel piyasaya göre düzenleyin. Yeni model eklemek için mevcut bir girdiyi kopyalamanız yeterli.

> Bilgilendirme amaçlıdır; satın almadan önce ekspertiz yaptırın.
