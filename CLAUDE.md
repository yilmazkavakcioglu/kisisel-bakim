# Kişisel Bakım — çalışma kuralları

Erkekler için bakım uygulaması. Düz HTML/CSS/JS, derleme yok. Kullanıcı Türkçe konuşur; yanıtlar kısa olsun.

## Yapı
- `js/data.js` tüm içerik (tarif, egzersiz, ipucu, rutin). İçerik işi sadece burada.
- `js/store.js` durum, `js/core.js` mantık, diğer `js/*.js` her ekran ayrı dosya.
- `css/style.css` tema (değişkenler en üstte). `sw.js` önbellek listesi: yeni dosya eklenirse oraya da ekle ve `CACHE` adını artır.

## Görev dağıtımı (koordinatör: ana oturum)
- **Haiku ajanı:** içerik ekleme (`data.js`), CSS/renk ayarı, metin ve README düzeltme.
- **Sonnet (ana oturum):** yeni özellik tasarımı, çok dosyalı değişiklik, hata ayıklama, yayınlama.
- Birbirinden bağımsız ve büyükçe işlerde ajanları paralel aç. Tek dosyalık küçük işi doğrudan yap (ajan açmak daha pahalı olabilir).
- Aynı dosyaya iki ajan yazmasın; işleri dosya bazında böl.
- Ajan çıktısını commit'ten önce incele ve tarayıcıda test et.

## Test
`python -m http.server 8765 --bind 127.0.0.1` ile sun, tarayıcıda dene, işin bitince sunucuyu kapat.
Telefon boyutu için 375x812 görünümü kullan. Konsolda hata olmamalı.
Tarayıcı paneli eski JS dosyasını önbellekten gösterebilir ("X is not a function" gibi hayalet hatalar): sunucuyu `Cache-Control: no-store` başlığıyla başlat ya da sayfayı yeniledikten sonra kontrol et.
Yeni `js/` dosyası eklenirse `index.html` ve `sw.js` listesine ekle; her yayında `sw.js` içindeki `CACHE` adını artır.

## Git
- Commit'i iş bitince yerelde at; GitHub'a `git push` için **her seferinde kullanıcıdan onay al**.
- Repo özel (private). Herkese açmak, yayınlamak ve hesap/ayar değişiklikleri için ayrıca onay iste.
- Token ya da şifreyi asla dosyaya yazma.

## Sınırlar
Bildirimler uygulama açıkken çalışır. Adım sayar yaklaşık sonuç verir. Tıbbi iddia yazma (detoks, kalori yaklaşık).
