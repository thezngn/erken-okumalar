# Haftalık yayın planı (Erken Okumalar)

Her gün 07:45 İstanbul (feed pubDate 04:45 UTC) bir Türkçe okuma. Süre: 30 Kasım'a kadar 13 dakika (~2.800 kelime), **1 Aralık 2026'dan itibaren 7 dakika (~1.500-1.600 kelime)**. Kısa yazıda grafik sayısı 2-3, bölümler (sözlük, "Kaynaklar çelişiyor", "Bu yazının sınırları") kısa tutulur ama kalkmaz.

| Gün | Tema |
|---|---|
| Pazartesi | Kişisel gelişim |
| Salı | Tarih, devlet tarihleri |
| Çarşamba | AB ülke ekonomisi, sıra: Almanya (18 Kas), Fransa (25 Kas), İspanya, Hollanda, Polonya, Yunanistan |
| Perşembe | Kelime ve eşya kökeni |
| Cuma | Uzay |
| Cumartesi | Saatler ve spor otomobiller |
| Pazar | Serbest / güncel |

## Konu seçimi
- Emrah'a konular haftada bir kez, Pazar günü sorulur (sonraki Salı ve Perşembe-Pazar için; Çarşamba ülke sırasına göre sabit).
- Cevap gelmezse plan kendiliğinden sürer: her tema için listenin ilk önerisi alınır.
- 16 Kas Pzt: Uyku ve öğrenme (yayın kuyruğunda). 18 Kas Çar: Almanya.

## Yayın düzeni
- Yazı yayin/<slug>.html olarak yazılır, yayin/kuyruk.json'a eklenir (pub, rfc, tags, date_card). scripts/yayin_kuyrugu.py zamanı gelince sayfayı, kartı ve feed öğesini ekler.
- Her sabah 07:45'te bulut görevi yayin-kuyrugu.yml iş akışını başlatır; GitHub zamanlayıcısı yedek.
- Notify (Telegram) ve email iş akışları feed.xml push'uyla tetiklenir.

## Yazı kuralları
- Her şey Türkçe. Bildiğim ama doğrulamadığım bilgiler yazıda işaretlenir. "O Gün" etiketi yok, tarihe bağlı konular az.
- Orijinal satır içi SVG infografikler (en az 2-3), Pexels/Unsplash lisanslı, insan (ünlü) içermeyen fotoğraf (images.json + fetch-images iş akışı).
- Bölümler: veri notu, "Kaynaklar çelişiyor", "Bu yazının sınırları", kaynak listesi.
- turkish-anti-ai-skill taraması: "Yani", "X değil, Y", em-dash, "aslında" vb. temizlenir.

## Bu haftanın konuları (Emrah, 15 Kasım Pazar günü seçti)
- Sal 17 Kas: Boltzmann Beyni Paradoksu (kuyrukta)
- Çar 18 Kas: Almanya ekonomisi (kuyrukta)
- Per 19 Kas: Maaş ve tuz (kuyrukta)
- Cum 20 Kas: Porsche 911'in tarihi (Emrah'ın seçimi, tema uzaydı)
- Cmt 21 Kas: Boylam sorunu ve deniz kronometresi
- Paz 22 Kas: Veri merkezleri ve elektrik tüketimi

## Gelecek haftanın konuları (22 Kasım Pazar sorusu, cevap gelmedi, varsayılanlar alındı)
- Pzt 23 Kas: Karar yorgunluğu (Emrah seçti, içerik oturumunda yazıldı, kuyrukta)
- Sal 24 Kas: Venedik Cumhuriyeti (kuyrukta)
- Çar 25 Kas: Fransa ekonomisi (kuyrukta)
- Per 26 Kas: Kahve, kelime yolculuğu (kuyrukta)
- Cum 27 Kas: Voyager 1 ve 2 (kuyrukta)
- Cmt 28 Kas: McLaren F1 (varsayılan Kuvars krizi quartz-krizi.html olarak zaten yayında olduğundan 2. öneri alındı)
- Paz 29 Kas: Kuzey Deniz Yolu (kuyrukta)
- Not: Kuzey Deniz Yolu fotoğrafının fotoğrafçı adı ve sayfa URL'si doğrulanamadı (images.json "DOĞRULANAMADI"); fotoğraflar fetch-images iş akışıyla inecek.

## 22 Kasım kararı (Emrah)
- Pazar 10:17 görevi yalnızca konu sorusu sorar ve önerileri iletir (Pazartesi dahil). Yazıları içerik oturumu yazar. 22 Kasım'da görev cevap gelmeyince 6 yazıyı kendisi yazmıştı, Emrah bunları kabul etti.

## 1 Aralık kararı (Emrah)
- Felsefe konulu yazılar da çıkacak (etiket "Felsefe"). Gün/tema ayrımı Emrah'la Pazar sorusunda netleşir.
- Per 3 Ara: Yunus Emre'nin dolap metaforu (Felsefe, kuyrukta). Çay (cha/te) yazısı buna yer açmak için kaydı, yeni tarih Pazar sorusunda sorulur.

## 1 Aralık kararı 2 (Emrah)
- Per 3 Ara: Çay (cha/te) kuyrukta. Dolap yazısı (yunus-emre-dolap.html) yayına alınmadı, yayin/ altında hazır bekliyor.
- Kuyruktaki her yazı yayın saatinde güncel siteyle uyumlu olmalı: yazılar güncel şablonla (araclar/build.py) derlenir, tasarım değişince yayından önce yeniden derlenir. Önizleme dosyasına site.js de gömülür (üst çubuk görünsün diye).

## 7-13 Aralık haftası (1 Aralık, Emrah: "Hepsinin ilk önerileri güzel. Bütün yazıları hazırla ve kuyruğa al.")
- Kategoriler: Felsefe, Tarih ve kelime kökeni, Bilim ve uzay. Çarşamba Hollanda ekonomisi.
- Cum 4 Ara Plüton, Cmt 5 Ara Daytona ve Paul Newman, Paz 6 Ara Bitcoin ve elektrik: kuyrukta.
- Pzt 7 Ara: Theseus'un Gemisi (Felsefe, kuyrukta)
- Sal 8 Ara: Fermi paradoksu (kuyrukta)
- Çar 9 Ara: Hollanda ekonomisi (kuyrukta)
- Per 10 Ara: Lale çılgınlığı (kuyrukta)
- Cum 11 Ara: Hubble gerilimi (kuyrukta)
- Cmt 12 Ara: Stoacılık (Felsefe, kuyrukta)
- Paz 13 Ara: Saat neden 60 dakika (Kelime kökeni, kuyrukta)
- Not: Hubble (6498997), Stoacılık (15186534) ve 60'lık (6133070) fotoğraflarının Pexels sayfaları bu oturumda açılamadı; fetch-images iş akışı indirecek, içerik görsel olarak kontrol edilmeli.

## 14-20 Aralık haftası (5 Aralık, Emrah seçti)
- Kategoriler: Felsefe, Tarih ve devletler, Bilim ve uzay, Kelime ve eşya kökeni. Çarşamba Polonya.
- Pzt 14 Ara: Platon'un mağara alegorisi (Felsefe)
- Sal 15 Ara: Hansa Birliği (Tarih ve devletler)
- Çar 16 Ara: Polonya ekonomisi
- Per 17 Ara: Anahtar ve kilit (Kelime ve eşya kökeni)
- Cum 18 Ara: Karanlık madde (Bilim ve uzay)
- Cmt 19 Ara: Moğol İmparatorluğu'nun yönetimi (Tarih ve devletler)
- Paz 20 Ara: Trolley problemi (Felsefe)

### Doğrulanamayan notlar (14-20 Aralık seti)
- Hansa Birliği fotoğrafı (Pexels 915698): fotoğrafçı doğrulanamadı, images.json'da "DOĞRULANAMADI" yazılı.
- Fotoğrafçısı doğrulanan: Mağara (Tsvetoslav Hristov), Polonya (Julia Volk), Anahtar (Shantanu Kumar), Karanlık madde ("Pixabay" hesabı), Moğol (zhg spark), Trolley (Sleurink .JPEG).
- Karanlık madde yazısı Eylül 2026 LZ sonucunu yalnızca üç kurum duyurusundan aktarıyor; makale okunmadı.

## 21-31 Aralık planı (5 Aralık, Emrah seçti)
- Kategoriler: Felsefe, Tarih ve devletler, Bilim ve uzay, Kelime ve eşya kökeni. Çarşambalar Emrah'ın seçtiği AB ülkeleri.
- Pzt 21 Ara: Rawls'un cehalet perdesi (Felsefe)
- Sal 22 Ara: Çola Devleti ve Hint Okyanusu ticareti (Tarih ve devletler)
- Çar 23 Ara: İsveç ekonomisi
- Per 24 Ara: Takvim, ay isimlerinin kökeni (Kelime ve eşya kökeni)
- Cum 25 Ara: Carrington Olayı ve güneş fırtınaları (Bilim ve uzay)
- Cmt 26 Ara: Cenova ve bankacılığın doğuşu (Tarih ve devletler)
- Paz 27 Ara: Epiküros (Felsefe)
- Pzt 28 Ara: Entropi ve zamanın oku (Bilim ve uzay)
- Sal 29 Ara: Habsburg İmparatorluğu'nun çok dilli yönetimi (Tarih ve devletler)
- Çar 30 Ara: Yunanistan ekonomisi
- Per 31 Ara: Mum ve ışık, kandil/lamba/fener kelimeleri (Kelime ve eşya kökeni)
- 31 Aralık için yılbaşı temalı özel yazı istenmedi, normal akış.

## Doğrulanamayan notlar (21-31 Aralık seti, 5 Aralık'ta yazıldı)
- Birçok kaynak yalnızca arama özeti olarak okundu, sayfaların tamamı okunmadı.
- İsveç: 16 Aralık Riksbank kararı yazıdaki rakamları değiştirebilir.
- Çola: vergi oranları bir Scribd notundan geliyor.
- Rawls ve Epiküros: Stanford Encyclopedia sayfaları arama özeti olarak okundu. Kyriai Doxai sayısı doğrulanmadı. Epiküros'ta doğrudan alıntı yok.
- Takvim: Nişanyan madde sayfaları görülmedi, popüler siteler yalnızca çelişkiyi göstermek için kullanıldı.
- Carrington: fotoğraf (Pexels 16309468) lisansı ve kişi içermediği sayfadan doğrulanmadı. Maliyet ve olasılık tahminleri çok geniş aralıkta (on yılda %0,46 ile %12).
- Cenova: Scriba kartüleri sayıları (1.306 akit, yaklaşık %80 societas) bir bloga dayanıyor. Fugger florini ile Centurione dükası karşılaştırılamaz.
- Entropi: tahminler farklı birimlerde (bit ve k_B), log10 değerleri kendi hesabım.
- Habsburg: Languagehat blogu (80 kelime, beşte bir kuralı) ikincil kaynak. 1910/1911 sayım tarihi tutarsız.
- Yunanistan: farklı kurumların ve farklı tarihlerin tahminleri karışık. 17 Kasım 2026 Komisyon sonbahar tahmini son veri.
- Mum ve ışık: Nişanyan sayfaları okunamadı, kökenler Wiktionary ve TDV özetlerine dayanıyor. Aydınlatma verimi ikincil derleme (Nordhaus'un özgün çalışması görülmedi). Bazı kaynak bağlantıları doğrulanmadığı için adla anıldı.
- Tüm fotoğraflarda kişi bulunmadığı sayfa açıklamalarından anlaşıldı, görsel olarak doğrulanmadı.
