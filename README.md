# Kişisel Bakım

Erkekler için kişisel bakım uygulaması: cilt tipi testi, haftalık bakım seti, aylık takip,
fotoğraf günlüğü, ağız bakımı, detoks suları ve basit egzersizler.
Veriler tarayıcıda saklanır (localStorage + IndexedDB); sunucu gerekmez.

## Çalıştırma
`index.html` dosyasını tarayıcıda aç.

## Yapı
- `js/data.js` tüm içerik (rutinler, tarifler, egzersizler, ipuçları). İçerik eklemek için bu dosya yeterli.
- `js/store.js` durum ve fotoğraf deposu, `js/core.js` görev/seri/hatırlatıcı mantığı.
- `js/*.js` geri kalanı: her ekran ayrı dosya (home, plan, track, wellness, oral, profile).
- `css/style.css` tema (yeşil-mavi tonlar, renkler en üstteki değişkenlerde).

## Bilinen sınırlar
Hatırlatıcılar uygulama açıkken çalışır. Kapalıyken bildirim için PWA/sunucu gerekir.

## Telefona kurma (uygulama modu)
`manifest.json`, `sw.js` ve `icons/` hazır. Kurulum ve çevrimdışı çalışma için uygulamanın
https adresinden açılması gerekir (ör. GitHub Pages). Dosyadan açınca normal web sayfası gibi çalışır.
Spor takibi ayrı uygulamada olacak; burada sadece adım sayar ve basit egzersizler var.
