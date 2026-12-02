# Mektup Gönder

Mektubu yaz, zarfı ve kâğıdı seç, **açılan zarf** olarak mail uygulamanla paylaş. Hesap, sunucu ve otomatik gönderim yok; hiçbir şey saklanmaz.

## Yayınlama (GitHub Pages)
1. GitHub'da yeni bir **Public** depo aç.
2. Bu klasörün **içindeki** her şeyi (fonts klasörü dahil) depoya yükle.
3. Settings → Pages → Branch: `main`, klasör: `/ (root)` → Save.
4. Birkaç dakika sonra `https://kullaniciadin.github.io/depo-adi/` açılır.

## Android'e kurma
Adresi Chrome'da aç, ⋮ menüsünden **"Uygulamayı yükle"** (ya da "Ana ekrana ekle") de.

## Göndermek
Uygulamanın en altında dört biçim var. Telefonda paylaşma menüsü açılır, **Gmail**'i seç; dosya ek olarak eklenir. Alıcı adresi panoya kopyalanır, alıcı kutusuna yapıştır.

| Biçim | Ne olur |
|---|---|
| 🎬 **GIF** (önerilen) | Zarf açılır, mektup çıkar. Mailde kendiliğinden oynar, her telefonda çalışır. |
| 🌐 **HTML** | Dokununca (ya da kendiliğinden) açılan, efektli sayfa. Alıcı dosyayı tarayıcıda açar. |
| 📄 **PDF** | 3 sayfa: kapalı zarf, açık zarf, mektup. PDF kendi başına hareket edemez. |
| 🖼️ **PNG** | Zarf ve mektup tek resim. |

Önizlemenin altındaki **▶ Zarf açılışını izle** düğmesi, HTML'in alıcıda nasıl görüneceğini gösterir.

## Gmail taslağı (isteğe bağlı, tek dokunuşa en yakın yol)
Sağ üstteki ⚙️ ile bir kerelik kurulum yaparsan (kendi ücretsiz Google istemci kimliğin) GIF/HTML/PDF/PNG doğrudan Gmail hesabında **ekli taslak** olarak hazırlanır; GIF ve PNG mailin içinde görünür. Gmail'i açıp Gönder'e basarsın. Kurulum adımları ⚙️ penceresinde yazılı. Kurmazsan paylaşma menüsü yolu çalışmaya devam eder.

## Fotoğraf, takvim, tarih
- **📷 Fotoğraf ekle:** mektubun altına polaroid gibi yerleşir, GIF/HTML/PDF/PNG'nin hepsinde görünür.
- **📅 Takvime hatırlat:** seçtiğin zamanda telefonun seni uyarır (uygulama kendiliğinden göndermez).
- **Tarih:** mektubun üstüne istediğin tarihi yazabilirsin.

## Çevrimdışı
Bir kez açtıktan sonra internet olmadan da açılır ve dosya hazırlayabilirsin. Yeni sürüm yüklenince internet varken otomatik güncellenir. Sayfanın en altındaki **Sürüm** satırı hangi sürümde olduğunu gösterir.

## Zamanlı gönderim
Uygulama zamanlama yapmaz. Gmail'de gönder düğmesinin yanındaki ⋮ → **Gönderimi zamanla** ile mailin gideceği günü seçebilirsin.

## İçerik
22 zarf, 13 kâğıt, 4 yazı tipi, 24 mühür, 7 açılış efekti (kalp, konfeti, yıldız, çiçek, kelebek, kar), 130'dan fazla emoji ve ayraç, kendi emojini yapma, 10 hazır mektup şablonu, ilham soruları, istediğin tarihi yazabilme.


## Yeni (son sürüm)
- **Mektuplarım**: yazdığın mektupları adıyla bu telefonda kaydet, sonra aç / güncelle / sil. (Veriler yalnızca bu tarayıcıda durur; tarayıcı verisini silersen gider.)
- **Gmail taslağında birden çok dosya**: Gmail taslağı modunda "Taslağa ayrıca ekle" düğmeleriyle GIF'in yanına PDF / HTML / PNG de eklenir.
- **HTML dosyasında "🖨️ PDF / Yazdır"**: mektup açılınca alıcı kendi telefonundan PDF olarak kaydedebilir.
- Google girişinde "Erişim engellendi / Hata 403" görürsen: Google Cloud → Google Auth Platform → Hedef kitle → Test kullanıcıları'na kendi Gmail adresini ekle.
- GitHub'a **tüm dosyaları** (yeni olanlar dahil) yükle; eksik kalırsa eski sürüm görünür. En altta "Sürüm" etiketinden kontrol edebilirsin.

## Bu sürümde ek olarak
- **Mektuplarım → Yedek indir / Yedekten yükle**: mektupların ve fotoğrafların tek dosyada yedeği. Telefon değişirse ya da tarayıcı verisi silinirse geri yüklenir. 5'ten fazla mektup olunca arama kutusu çıkar.
- **Gmail ayarında 🔌 Bağlantıyı dene**: Google'a giriş yapar, küçük bir deneme taslağı oluşturup hemen siler. Kurulum doğru mu diye tek dokunuşla anlarsın; sorun varsa nedenini Türkçe yazar.

## Bu sürümde ek içerik
- **Zarflar:** 22 → 40 (Orkide, Antep Fıstığı, Gümüş, Mor Gece, Ay Işığı, Mercan, Lacivert, Kahve, Gül Kurusu, Zümrüt, Limon, Kiremit, Buz, Pudra, Bahar, Ekose, Balon, Tarçın…).
- **Kâğıtlar:** 13 → 30 (Çiçekli, Yapraklı, Puantiyeli, Ekose, Ay ışığı, Deniz, Şeftali, Kraft, Parşömen, Bordo, Zümrüt, Gökkuşağı, Mermer, Altın, Pudra, Bulutlu…).
- **Yazı tipleri:** 4 → 19 (Zarif el, Davetiye, Parisienne, Pacifico, Lobster, Kalem, Defter, Tükenmez, Karalama, İnce el, Edebi, Roman, Daktilo 2, Yuvarlak, Tatlı sade). Hepsi uygulamayla birlikte gelir, internet gerekmez. Dışarı verilen HTML yalnızca seçtiğin yazı tipini içerir.
- **Efektler:** 7 → 17 (Balonlar, Sonbahar, Yağmur, Gece, Havai fişek, Gül yaprağı, Tatlılar, Deniz, Sihir, Güvercin).
- **Şablonlar:** 10 → 24 (Evlilik teklifi, Ramazan/Kurban Bayramı, Mübarek geceler, Anneler/Babalar Günü, Mezuniyet, Başarılar, Nöbetin kolay geçsin, Geçmiş olsun, İlk buluşmamız, Sürpriz, Barışalım, Yeni evimiz).
- **Emoji:** 6 yeni sekme (Seyahat, Hobi, Eller, Sağlık, Bayram, Simge) ve daha çok ayraç; mühürler 24 → 42.

## Bu sürümde düzeltilenler
- Zarf/kâğıt/yazı tipi listelerinde seçim yapınca liste artık başa kaymıyor (40 zarfla bu çok can sıkıcıydı). Emoji sekmeleri de aynı şekilde.
- Gmail taslağında Google girişi, uzun mektup uyarısından önce açılıyor; yavaş telefonda "pencere açılamadı" olmaz.
- Mektuplarım'da kaydetmediğin yazı varken başka mektup açarsan önce soruyor; 40 mektup dolunca uyarıyor.
- Bozuk ya da eski sürümden kalan kayıtlar uygulamayı açılmaz hâle getirmiyor.
- Çevrimdışı mod, GitHub'a bir dosya eksik yüklense bile kalan dosyalarla çalışıyor.
- Mektup sınırı (8000 karakter) emoji eklerken de aşılmıyor.
