# Erken Okumalar: ortak çalışma notu

Bu depo tek gerçek kaynaktır. Hangi oturum (sohbet sekmesi, bulut görevi) çalışırsa çalışsın önce bu dosyayı, sonra yayin/hafta-plani.md dosyasını oku.

## Roller
Kural: okuma yazıları yalnızca içerik oturumunda yazılır. Altyapı oturumu yazı yazmaz, konu seçmez, kuyruğa yazı eklemez; yazı sorunu görürse içerik oturumuna iletilmesi için Emrah'a söyler.

- İçerik oturumu: yazıları araştırır, yazar, yayin/ altına koyar, yayin/kuyruk.json'a ekler.
- Altyapı ve tasarım oturumu (1 Aralık 2026'dan itibaren Claude Code'daki "Erken_okumalar" masaüstü oturumu, gh erişimi var): tasarım, style.css, home.css, iş akışları (notify, email, fetch-images, yayin-kuyrugu), GitHub Actions kontrolü.

## Ana sayfa (Sabah Masası, v8)
- index.html'deki `ol.list` kaynak listedir ve gizlidir; kuyruk betiği yeni `<li>` kartını buraya ekler, arsiv.html de bu listeyi okur. Biçimi değiştirme.
- Önceki iki günün yanında koyu "Rastgele" kartı: ana sayfada görünmeyen okumalardan (bugün, iki gün ve 8 satır dışındakiler) karışık sırayla, 5 saniyede bir yana kayarak değişir; imleç üstündeyken de durmaz (sahibinin kararı).
- Bugün bloğu tam genişlikte "sinematik kapak": `#sm-today` `<header>` ile `<main>` arasında durur; fotoğraf (`min-height:clamp(520px,72vh,700px)`) imlece tepki vermez, yalnızca açılış efekti, yavaş yakınlaşma ve kaydırma paralaksı var. Konu etiketleri ve krem Young Serif başlık fotoğrafın üstünde sol altta (`.sm-cover`, `figure.sm-hero` içinde); sarı okuma kartı (`.sm-panel`) fotoğrafın sağ altına düz asılıdır (eğiklik yok; koyu ofset gölge, içinde özet ve "Okumaya başla"). "Son okuma · dk" etiketi yok. ≤1020 px'te kart akışta fotoğrafın alt kenarına biner. Hero görselleri `imagesizes`/`sizes="100vw"` kullanır.
- Sayfadaki betik listeden üç bölüm kurar: üstte bugünün kapağı, altında önceki iki gün, sonra "Önceki sabahlar" (8 satır; konu seçilince o konudaki tüm okumalar). Üst çubukta "Rastgele oku" bugünkü dışındaki tüm okumalardan seçer.
- Site adı "Erken Okumalar" (1 Aralık 2026'dan önce "Claude ile Erken Okumalar"). Yeni metinlerde, başlıklarda ve araclar/build.py'de bu ad kullanılır.
- Ortak görünüm style.css'in sonundaki "v8 Sabah Masası" katmanında: üst çubuk, konu kareleri, okuma sayfası, arşiv ve abone sayfaları. Ana sayfaya özel kısımlar (bugün bloğu ve efektleri) home.css'te. Yazı: Young Serif (başlık) + Figtree (metin). Konu renkleri k0–k5, konular okuma sayısına göre sıralanıp sırayla renk alır; okuma sayfalarında site.js etiketleri aynı renklerle boyar.
- Logo: sarı kare üzerinde açık kitaptan doğan güneş amblemi (vektörel, doğuş ve ışın hareketi; hareketi azaltmada sabit) ve site adı **Bodoni Moda** ile: "Erken" düz, "Okumalar" italik, sonunda sarı kare nokta; "Okumalar" harfleri sırayla takla atar. Amblemi ve harfleri site.js her `.sm-mark` / `.sm-name` için kurar, stiller style.css'te. Sekme simgesi aynı amblemin sade hâli; okuma sayfalarında sekme simgesini site.js ekler.
- Okuma sayfalarının üst çubuğunu site.js ekler (sayfada `.sm-top` yoksa); eski `.hero` bandı gizlidir ama sayfada kalmalı (sayaç ona bakıyor).
- Kapak fotoğrafları kapaklar.json'dan gelir (okuma sayfasındaki ilk `figure.photo` görseli). ensure_og.py her çalıştığında bu dosyayı yeniler; listede olmayan okumanın fotoğrafını sayfa kendisi okuma sayfasından bulur.
- Kartlar fotoğrafların küçük kopyalarını kullanır: images/kucuk/ (en fazla 900 px). fetch-images.yml yeni fotoğraf indirince scripts/make_thumbs.py ile üretir; küçük kopya yoksa sayfa tam boy fotoğrafa döner.
- Ana sayfadaki "bugün" bloğu yüksek çözünürlüklü kopyayı kullanır: images/genis/ (2400 px, kaynaktan w=2400 ile indirilir). İçerik oturumu fotoğraf seçerken kaynağın en az 2400 px genişlikte olmasına dikkat etmeli; yatay (manzara) fotoğraflar bu blokta en iyi görünür.
- Bugün bloğu duyarlı WebP kullanır (`images/genis/<ad>-960.webp`, `-1440.webp`, `-2400.webp`; make_thumbs.py üretir, geniş JPEG yedek kalır). `index.html` betiği `<picture>` kurar; WebP yoksa geniş JPEG'e, o da yoksa kökteki orijinale düşer. Ana sayfa `<head>`'indeki hero preload'u (`imagesrcset`, `imagesizes="100vw"`) ensure_og.py bugünün kapağına göre yazar.
- Rastgele kartı beklemeden 5 saniyede bir değişir; üzerine gelince durmaz (sahibinin kararı). Kart içindeki bağlantı odaklanınca (`:focus-within`) ve `.sm-rc-pause` düğmesiyle durur. "Hareketi azalt" açıkken zaten dönmez.
- Yazı tipi sayfa `<head>`'indeki Google Fonts `<link>`'i ile yüklenir (Figtree + Young Serif + marka için Bodoni Moda; style.css'te `@import` yok). Yeni/şablon sayfada bu link ve preconnect'ler bulunmalı.
- Yazıların başlık/özet/ilk fotoğrafından üretilen og/twitter, canonical, RSS keşfi, JSON-LD, `og:image:alt`, kapaklar.json ve `sitemap.xml` ensure_og.py'den gelir; `yayin/*.html` kaynak kopyalarında da aynı blok (kök adrese işaret eder) tazelenir. `araclar/build.py` şablonun og/preload bloğunu dışarıda bırakır, yayında ensure_og.py ekler. Ana sayfa/arşiv/abone meta description'ı site sloganıyla uyumludur; retag süre sayılarını günceller.
- `404.html` GitHub Pages'te eksik adreslerde açılır; bağlantıları ve style.css yolu mutlak `/erken-okumalar/...` olmalı, `noindex`'tir (ensure_og/ensure_site_js dokunmaz, sitemap'te yok). `robots.txt` yayin/ dizinini taramaya kapatır.
- Mobilde (≤680 px) üst çubukta yalnız "Abone ol" ve "Rastgele oku" görünür (hedef yüksekliği 44 px); ≤900 px ana sayfada sağ sütun (konular/bağlantılar) satırların üstüne geçer; ≤350 px site adı görsel olarak gizlenir (ekran okuyucuda kalır). Okuma sayfalarının imza satırında da görünür RSS bağlantısı var.
- style.css, home.css veya site.js değişince tüm sayfalardaki `?v=` değerini birlikte artır (yayin/ altındaki sayfalar ve 404.html dahil).
- Tasarım dili (Aralık 2026, üçüncü tur): `:root` v8'de hareket/derinlik token'ları (`--ease`, `--dur-1`, `--sh-1/2/3`). Amblemde güneş doğuşu ve ışın dönüşü var. Bugün kapağı açılışta hafifçe 3D aralanır (hero/panel rotateY), panelde yumuşak gradyan ve iç gölge, "Okumaya başla" butonu basılabilir ofset gölgeli. Önceki iki gün kartları fareyle en fazla ~2° eğilir (yalnız `hover:hover` + ince işaretçi; hareketi azaltmada kapalı). Rastgele kartı sarı ofset gölgeli, geçişte hafif rotateY ile kayar. Okuma sayfalarında kapak fotoğrafı scroll'da hafif paralaks yapar (`site.js`, hareketi azaltmada kapalı). 404'te sağda eğik kâğıt yığını (`.sm-404-scene`) var. OG kartı mark'ında ışık katmanı ve yumuşak gölge var (`templates/og-card.html` değişince og-image.yml `images/og.png`'yi yeniler).
- Bulut görevleri: her sabah 07:45'te yayin-kuyrugu.yml iş akışını başlatır; Pazar 10:17'de haftalık konu sorusu gelir.

## Yayın akışı
1. Yazı gövdesi yazılır, araclar/build.py ile sayfa derlenir (OKUMA_CIKTI ortam değişkeni çıktı klasörü).
2. Derlenen sayfa yayin/<slug>.html olarak konur, fotoğraf images.json'a eklenir.
3. yayin/kuyruk.json'a kayıt eklenir (slug, file, title, desc, tags, date_card, pub, rfc).
4. scripts/yayin_kuyrugu.py zamanı gelen yazıyı kök dizine kopyalar, ana sayfa kartını ve feed.xml öğesini ekler. feed.xml değişince notify.yml ve email.yml tetiklenir.

## Çakışmayı önleme
- Push'tan önce git pull --rebase origin main.
- Bir oturum başka oturumun dosyasını (özellikle iş akışlarını) değiştirecekse önce commit geçmişine bak.
- Kuyruk betiği idempotent: akışta olan slug'a dokunmaz.

## Okuma süresi
- 1 Aralık 2026'dan itibaren okumalar 7 dakikalık (~1.500-1.600 kelime). Öncesi 13 dakika (~2.800 kelime), eski sayfalar olduğu gibi kalır.
- Süre kod tarafında otomatik: kuyruk kaydında "dk" alanı yoksa pub tarihi 1 Aralık 2026 İstanbul gününden sonraysa 7, değilse 13 sayılır. Kayıtta "dk" varsa o geçerlidir.
- Etkilenen yerler: sayfa etiketi (araclar/build.py `dk=` parametresi), ana sayfa kartı ve feed açıklaması (scripts/yayin_kuyrugu.py), Telegram ve e-posta (süreyi feed açıklamasından okur), site sloganı (kuyruk betiği index, arşiv, abone ve feed kanal açıklamasını son yayımlanan okumanın süresine göre günceller; ensure_og.py bağlantı önizlemesini aynı şekilde).
- Yeni yazı derlerken Aralık'tan itibaren `build(..., dk=7)` verilir.

## Açık konular
- GitHub'ın zamanlayıcısı (schedule) denendi, güvenilir değil: 13 Kasım işi 8 saat geç geldi, 14 Kasım'daki zamanlı çalıştırmalar atlandı. Asıl tetikleyici 07:45 bulut görevi. Zamanlayıcı bir gün geç çalışsa da kuyruk betiği idempotent olduğu için zarar vermez.
