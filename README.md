# KitapRotası — Kişisel Kütüphane ve Kitap Keşif Platformu

**Proje Sahibi:** Zehra Öksüz  
**Öğrenci Numarası:** Teslim dosyasının adında (`AdSoyad_OgrenciNo.zip`) belirtilir; depo herkese açık olduğu için burada yer verilmemiştir.

**CEN303 Web Mobil Programlama — Final Projesi**

## Bağlantılar

| | |
|---|---|
| **Canlı Demo** | <https://zehraoksuz485.github.io/cen303-kitap-katalogu/> |
| **GitHub Deposu** | <https://github.com/zehraoksuz485/cen303-kitap-katalogu> |

---

KitapRotası; 7 kategoride 50 kitaptan oluşan bir kataloğu keşfetmeyi, kişisel okuma durumunu, puanlarını, notlarını ve alıntılarını takip etmeyi, yıllık okuma hedefi koymayı ve topluluğa yeni kitap önermeyi sağlayan, tamamen istemci tarafında çalışan bir web uygulamasıdır. Kişisel veriler tarayıcının `localStorage` alanında saklanır; herhangi bir sunucu veya veritabanı gerekmez.

---

## Kullanılan Teknolojiler

- **HTML5** — Semantik etiketler, erişilebilirlik (ARIA) nitelikleri
- **CSS3** — Tek harici stil dosyası, CSS değişkenleri, Flexbox, Grid, mobile-first medya sorguları, animasyonlar
- **JavaScript (ES6+, Vanilla)** — `async/await`, `fetch`, modüler fonksiyonlar, `localStorage`

> Projede **hiçbir harici kütüphane veya framework kullanılmamıştır** (jQuery, Bootstrap, React vb. yoktur). Tek dış kaynak Google Fonts yazı tipleridir; dış görsel kullanılmaz. Ayrıntılar [Kullanılan API ve Dış Kaynaklar](#kullanılan-api-ve-dış-kaynaklar) bölümündedir.

---

## Sayfalar

| Sayfa | Ne işe yarar? |
|---|---|
| **Ana Sayfa** (`index.html`) | En yüksek puanlı 6 kitaptan oluşan haftanın seçkisini, okuma istatistiklerini, yıllık okuma hedefini ve Alıntı Defteri'ni gösterir. |
| **Katalog** (`katalog.html`) | 50 kitabı ve topluluk önerilerini listeler; arama, filtreleme ve sıralama sunar. Detay penceresinde okuma durumu, puan, not, alıntı ve benzer kitaplar yer alır. |
| **Kitap Öner** (`oner.html`) | Doğrulamalı öneri formunu ve gönderilen topluluk önerilerini içerir. |
| **Karakter Testi** (`test.html`) | 10 soruluk "Hangi Kitap Karakterisin?" testini ve sonuca uygun kitabın bağlantısını sunar. |

---

## Kullanılan API ve Dış Kaynaklar

Projede API anahtarı gerektiren bir servis kullanılmaz. Kitap verisi, projenin kendi `data/kitaplar.json` dosyasından Fetch API ile okunur.

| Kaynak | Kullanım | Erişilemezse |
|---|---|---|
| **Google Fonts** (`fonts.googleapis.com`) | Inter ve Merriweather yazı tipleri. | Sistem yazı tipi kullanılır. |

**Kitap kapakları:** Dış kitap kapağı bağlantıları (Open Library) kaldırılmıştır. 50 kitabın ve topluluk önerilerinin kapakları; kategori, başlık ve yazar bilgisinden JavaScript ile üretilen HTML öğeleri ve CSS degradeleriyle, projeye özgü tipografik tasarım olarak oluşturulur (`yedekKapakOlustur` ve `.kapak-yedek`). Böylece kapaklar internet bağlantısı olmadan da görünür.

---

## Proje Özellikleri

- **7 kategoride 50 kitap:** Dünya Klasikleri (8), Türk Edebiyatı (8), Bilim Kurgu & Fantastik (7), Tarih & Biyografi (7), Felsefe & Psikoloji (7), Bilim & Teknoloji (7), Kişisel Gelişim (6). Her kitabın özeti projeye özgü olarak yazılmıştır.
- **7 modüler SVG kategori sahnesi:** Katalogda kategori seçildiğinde sayfa arka planı, o kategoriye ait SVG sahnesi (`img/sahneler/`) ve renk temasıyla değişir.
- **Okuma durumu takibi:** Her kitap için *Okuyacağım / Okuyorum / Okudum* durumu atanır; katalog bu duruma göre filtrelenebilir.
- **1–5 yıldız kişisel puan ve kişisel not:** Detay penceresinden kitaba kendi puanınızı verip okuma notunuzu kaydedebilirsiniz.
- **Alıntı Defteri:** Detay penceresinden sayfa numarasıyla birlikte alıntı kaydedilir; ana sayfada listelenir, panoya kopyalanabilir veya silinebilir.
- **Canlı yıllık okuma hedefi:** Ana sayfada artırılıp azaltılabilen hedef, "Okudum" sayısına göre anlık ilerleme çubuğu ve yüzde gösterir; favori tür otomatik hesaplanır.
- **İsimle kitap öneri formu:** Öneriler doğrulandıktan sonra kaydedilir, topluluk listesinde ve katalogda "Öneri" etiketiyle görünür.
- **İki aşamalı "Öneriyi Sil":** Yalnızca topluluk önerisi olan kitapların katalog kartında ve detay penceresinde görünür; ilk tıklamada "Emin misin?" sorulur, 3,5 saniye içinde ikinci kez tıklanırsa öneri ve ona bağlı favori, okuma durumu, puan, not ve alıntı kayıtları silinir. Orijinal 50 kitap silinemez.
- **Modal içi benzer kitap önerileri:** Detay penceresinin altındaki "Bunu Okuduysan Bunları da Sevebilirsin" bölümü aynı kategorideki en yüksek puanlı kitapları önerir; tıklanınca pencere kapanmadan yeni kitaba geçilir ve içerik en üste kaydırılır.
- **"Hangi Kitap Karakterisin?" testi (`test.html`):** 10 soruluk, 4 şıklı kişilik testi; canlı ilerleme çubuğu (`Soru X / 10`), Geri butonu ve katalogdaki gerçek kitaplara bağlı 4 karakter sonucu (Gandalf → #9, Edmond Dantès → #25, Feride → #28, Paul Atreides → #7). Sonuç kartından kitap katalogda açılır, sonuç panoya kopyalanır veya test yeniden çözülür; son sonuç `localStorage`'da saklanır.
- **Arama, filtreleme ve sıralama:** Başlık/yazar araması, kategori, okuma durumu ve favori filtreleri birlikte çalışır; başlığa (Türkçe alfabetik), puana veya yıla göre sıralanabilir.
- **Favoriler:** Kitaplar favorilere eklenir, sayaç ana sayfada güncellenir.
- **Kalıcı karanlık mod:** Tema tercihi `localStorage` ile hatırlanır.
- **`file://` yedek veri desteği:** `index.html` doğrudan çift tıklanarak açıldığında tarayıcı `fetch` isteğini engellerse, `js/app.js` içindeki yerleşik `YEDEK_KITAPLAR` dizisi (JSON ile birebir aynı 50 kitap) kullanılır ve ekranda "Yerel mod: yedek kitap listesi gösteriliyor." yazan yumuşak bir bilgi rozeti görünür.
- **Türkçe / İngilizce arayüz (`TR / EN`):** Üst menüdeki düğme dört sayfanın arayüzünü, form ve durum mesajlarını ve karakter testi sorularını sayfa yenilenmeden çevirir. Tercih `localStorage`'da saklanır ve sayfalar arasında korunur. Kitap adları, yazarlar, özetler ve kullanıcının yazdığı metinler çevrilmez.
- **Hareketli ana sayfa arka planı:** Yavaşça süzülen ve renk değiştiren ışık küreleri yalnızca CSS ile çizilir; tıklamaları engellemez, karanlık moda uyar ve `prefers-reduced-motion` tercihinde durur.
- **Erişilebilirlik:** `aria-label`, `aria-live`, `aria-pressed`, `aria-expanded`, Esc ile modal kapatma, modal açıkken arka planın `inert` yapılması, form hatalarının `aria-describedby` ile alanlara bağlanması ve `prefers-reduced-motion` desteği.

### Gizlilik notu: Öneri formunda e-posta yerine "Öneren Kişi"

Öneri formunda kullanıcıdan e-posta adresi **istenmez**. Öneriler herkese açık listede gösterildiği için, kullanıcı gizliliğini korumak amacıyla e-posta alanı yerine **"Öneren Kişi (Ad veya Rumuz)"** alanı tercih edilmiştir. Bu alan zorunludur ve **en az 2 karakter** olmalıdır; doğrulama hem HTML (`required`, `minlength="2"`) hem de JavaScript tarafında yapılır.

---

## Kurulum ve Çalıştırma

Proje derleme veya paket kurulumu gerektirmez.

### Yöntem 1 — Yerel HTTP sunucusu ile (önerilen)

Veriler `data/kitaplar.json` dosyasından `fetch` ile yüklenir. Proje klasöründe aşağıdaki komutlardan birini çalıştırın:

```bash
# Python 3
python -m http.server 8000

# veya Node.js
npx serve .
```

Ardından tarayıcıda `http://localhost:8000` adresini açın. VS Code kullanıyorsanız **Live Server** eklentisiyle `index.html` dosyasını açmanız da yeterlidir.

### Yöntem 2 — Doğrudan `index.html` dosyasına çift tıklayarak

`index.html` dosyasını çift tıklayarak tarayıcıda açabilirsiniz. Bu durumda sayfa `file://` protokolüyle açılır ve tarayıcılar genellikle yerel JSON dosyasına yapılan `fetch` isteğini engeller. Uygulama bunu yakalayarak otomatik olarak yerleşik `YEDEK_KITAPLAR` verisine geçer ve bunu sayfada küçük bir bilgi rozetiyle bildirir; diğer özellikler çalışmaya devam eder.

---

## Klasör ve Dosya Yapısı

```
cen303-kitap-katalogu/
├── index.html              # Ana sayfa: vitrin, haftanın seçkisi, okuma rutini, hedef, alıntı defteri
├── katalog.html            # Katalog: arama, filtreler, sıralama, detay modalı, benzer kitaplar
├── oner.html               # Kitap öner formu ve topluluk önerileri
├── test.html               # "Hangi Kitap Karakterisin?" 10 soruluk kişilik testi
├── README.md
├── css/
│   └── style.css           # Tek harici stil dosyası (mobile-first, karanlık mod, kategori temaları)
├── js/
│   └── app.js              # Tüm uygulama mantığı (Vanilla JS) ve YEDEK_KITAPLAR verisi
├── data/
│   └── kitaplar.json       # 50 kitaplık katalog verisi
└── img/
    ├── index-masaustu.png   # README ekran görüntüleri: masaüstü (1280×720)
    ├── katalog-masaustu.png
    ├── oner-masaustu.png
    ├── test-masaustu.png
    ├── index-mobil.png      # README ekran görüntüleri: mobil (375×812)
    ├── katalog-mobil.png
    ├── oner-mobil.png
    ├── test-mobil.png
    └── sahneler/           # 7 modüler SVG kategori sahnesi
        ├── bilim.svg
        ├── fantastik.svg
        ├── felsefe.svg
        ├── kisisel-gelisim.svg
        ├── klasikler.svg
        ├── tarih.svg
        └── turk-edebiyati.svg
```

---

## Teknik Gereksinimler — Dosya ve Satır Numarası Karşılıkları

Aşağıdaki satır numaraları depodaki güncel dosyalardan alınmıştır.

### 1. Semantik HTML5

| Gereksinim | Dosya : Satır |
|---|---|
| `<meta name="viewport">` | `index.html:5`, `katalog.html:5`, `oner.html:5` |
| `<script src="js/app.js" defer>` | `index.html:11`, `katalog.html:11`, `oner.html:11` |
| `<header>` | `index.html:21`, `katalog.html:14`, `oner.html:14` |
| `<nav>` | `index.html:22` (ana menü), `index.html:53` (kategori kısayolları), `katalog.html:15`, `oner.html:15` |
| `<main>` | `index.html:40`, `katalog.html:33`, `oner.html:33` |
| `<section>` | `index.html:41`, `index.html:78`, `index.html:180`, `katalog.html:39`, `katalog.html:143`, `oner.html:34`, `oner.html:83` |
| `<article>` | `index.html:117`, `index.html:127`, `index.html:137`; JS ile üretilen kartlar: `js/app.js:1573`, `js/app.js:1766`, `js/app.js:2633` |
| `<footer>` | `index.html:190`, `katalog.html:150`, `oner.html:90` |
| Anlamlı `alt` metinli görsel (yerel SVG) | `index.html:43`, stil `css/style.css:2943` |
| Erişilebilir modal (`role="dialog"`, `aria-modal`) | `katalog.html:85` |
| Hata metinlerinin alanlara bağlanması (`aria-describedby`) | `oner.html:41`, `oner.html:47`, `oner.html:53`, `oner.html:68`, `oner.html:74` |

### 2. Tek Harici CSS (`css/style.css`)

| Gereksinim | Dosya : Satır |
|---|---|
| `box-sizing: border-box` (evrensel sıfırlama) | `css/style.css:1-3` |
| `:root` CSS değişkenleri | `css/style.css:5` |
| `body.karanlik-mod` değişken geçersiz kılma | `css/style.css:35` |
| Flexbox (navigasyon) | `css/style.css:163-167` (`.navigasyon`), `css/style.css:222` (`#ana-menu`) |
| Grid (kitap/öneri ızgarası, modal) | `css/style.css:606-611` (`.kitap-izgarasi`), `css/style.css:993-1011` (`.modal-icerik`), `css/style.css:1235` (`.benzer-kitaplar-izgara`) |
| `@media (min-width: 600px)` | `css/style.css:2026` |
| `@media (min-width: 1024px)` | `css/style.css:2108` |
| `@media (min-width: 600px) and (max-width: 719px)` (dar tablette 4 bağlantılı menüyü tek satırda tutar) | `css/style.css:2788-2801` |
| Tipografik kitap kapağı (`.kapak-yedek`) | `css/style.css:655-693` |
| Kategori SVG sahneleri (`body[data-kategori-tema]`) | `css/style.css:2136-2404` |
| Modal katmanı ve kaydırma kilidi | `css/style.css:978`, `css/style.css:2882` |
| İkincil buton (`.btn-ikincil`) | `css/style.css:2888` |
| Kategori sahnelerinde yazı kontrastı | `css/style.css:2930-2940`, `css/style.css:3182-3191` |

### 3. DOM, Mobil Menü ve Kalıcı Karanlık Mod

| Gereksinim | Dosya : Satır |
|---|---|
| `localStorage` okuma/yazma yardımcıları | `js/app.js:1220` (`depodanOku`), `js/app.js:1232` (`depoyaYaz`), `js/app.js:1244`, `js/app.js:1252` |
| Kalıcı karanlık mod (`classList.toggle` + `localStorage`) | `js/app.js:1258-1276` (`temayiBaslat`, toggle `1263` ve `1270`) |
| Mobil menü (`addEventListener` + `classList.toggle('acik')`) | `js/app.js:1278-1290` (`mobilMenuyuBaslat`, olay `1286`, toggle `1287`) |
| Sayfa başlatma (`DOMContentLoaded`) | `js/app.js:2786` |

### 4. Asenkron Veri Çekme ve `file://` Yedek Veri

| Gereksinim | Dosya : Satır |
|---|---|
| `async function kitaplariGetir()` | `js/app.js:1484` |
| `try` bloğu ve `await fetch(VERI_YOLU)` | `js/app.js:1487-1488` |
| `if (!yanit.ok)` HTTP hata kontrolü | `js/app.js:1489` |
| `await yanit.json()` ve dizi doğrulaması | `js/app.js:1493-1496` |
| `catch` → `YEDEK_KITAPLAR` yedeğine geçiş | `js/app.js:1500-1505` |
| `YEDEK_KITAPLAR` dizisi (50 kitap) | `js/app.js:25` |
| Sayfa düzeyinde `try/catch` ile hata mesajı | `js/app.js:1871-1888` (ana sayfa), `js/app.js:2390-2402` (katalog) |
| Yedek veri kullanıldığında ekrandaki uyarı | `js/app.js:1513` (`yedekVeriUyarisiniGuncelle`), `js/app.js:1873`, `js/app.js:2392` |

### 5. Güvenli DOM Üretimi

| Gereksinim | Dosya : Satır |
|---|---|
| `createElement` + `textContent` ile kitap kartı | `js/app.js:1572-1664` (`kitapKartiOlustur`) |
| Tipografik kapak ve kapak alanı | `js/app.js:1530` (`yedekKapakOlustur`), `js/app.js:1550` (`kapakAlaniOlustur`) |
| `DocumentFragment` ile toplu ekleme | `js/app.js:1824`, `js/app.js:1881`, `js/app.js:1950`, `js/app.js:2294`, `js/app.js:2681` |
| `replaceChildren` ile içerik yenileme | `js/app.js:1829`, `js/app.js:1886`, `js/app.js:1978`, `js/app.js:2299`, `js/app.js:2686` |
| Modal içeriği `textContent` ile doldurma | `js/app.js:2028-2036` |

> Projede `innerHTML`, `insertAdjacentHTML`, `eval`, `document.write` ve `var` **kullanılmamıştır**.

### 6. Çoklu Filtreleme, Türkçe Sıralama ve Olay Delegasyonu

| Gereksinim | Dosya : Satır |
|---|---|
| Çoklu filtre (kategori + favori + okuma durumu + arama) | `js/app.js:2243-2273` (`kataloguFiltreleVeListele`) |
| Türkçe küçük harf araması (`toLocaleLowerCase('tr-TR')`) | `js/app.js:2250`, `js/app.js:2262-2263` |
| Türkçe sıralama (`localeCompare(..., 'tr')`) | `js/app.js:2277` |
| Olay delegasyonu (`closest`) — benzer kitap kartları | `js/app.js:2111-2112` |
| Olay delegasyonu (`closest`) — form hata alanı | `js/app.js:2565` |
| Modal içi kitap geçişi ve en üste kaydırma (`scrollTop = 0`) | `js/app.js:2067-2070` |
| Modal açıkken arka planı `inert` yapma ve kaydırmayı kilitleme | `js/app.js:1981` (`modalArkaPlaniniAyarla`), kapanışta geri alma `js/app.js:2084` |

### 7. Form Doğrulama ve XSS Güvenli Öneri Listesi

| Gereksinim | Dosya : Satır |
|---|---|
| Öneri formu (`novalidate`, HTML doğrulama nitelikleri) | `oner.html:38-80` |
| "Öneren Kişi (Ad veya Rumuz)" alanı | `oner.html:67-69` |
| Alan bazlı doğrulama kuralları | `js/app.js:2585-2630` (`alaniDogrula`; öneren adı kuralı `2609`) |
| Hata mesajı ve `aria-invalid` yönetimi | `js/app.js:2564` (`alanHatasiAyarla`) |
| `submit` olayında `preventDefault()` | `js/app.js:2722-2723` |
| Öneriyi `localStorage`'a kaydetme; kayıt başarısızsa formu koruyup hata gösterme | `js/app.js:2766-2772` |
| Öneri kartını `textContent` ile güvenli üretme | `js/app.js:2632-2665` (`oneriKartiOlustur`) |
| Önerileri listeleme | `js/app.js:2667` (`onerileriListele`) |
| Alıntı formu `preventDefault()` | `js/app.js:2192-2193` |

### 8. Karakter Testi Sayfası (`test.html`)

| Gereksinim | Dosya : Satır |
|---|---|
| Menü bağlantısı (her sayfada) | `index.html:29`, `katalog.html:22`, `oner.html:22`, `test.html:22` (`aria-current="page"`) |
| Semantik yapı (`main`, `section`, `header`, `article`, `footer`) | `test.html:33`, `test.html:34`, `test.html:35`, `test.html:64`, `test.html:80` |
| Erişilebilir ilerleme çubuğu (`role="progressbar"`) | `test.html:50` |
| Yalnızca test sayfasında çalışan izole blok | `js/app.js:2798-3151` |
| 4 karakter (gerçek kitap `id`'lerine bağlı) ve 10 soru | `js/app.js:2801` (`TEST_KARAKTERLERI`), `js/app.js:2828` (`TEST_SORULARI`) |
| `localStorage` kayıt/okuma (`try/catch`) | `js/app.js:2950` (`testSonucunuKaydet`), `js/app.js:2964` (`testSonucunuOku`) |
| Canlı ilerleme (`Soru X / 10`) | `js/app.js:2998` (`testIlerlemesiniGuncelle`) |
| Şıkları `createElement` + `DocumentFragment` + `replaceChildren` ile üretme | `js/app.js:3015-3049` (`testSorusunuGoster`) |
| Sonuç hesaplama ve sonuç kartı (`katalog.html?kitap=ID`) | `js/app.js:3051` (`testSonucunuHesapla`), `js/app.js:3072`, `js/app.js:3086` |
| Olay delegasyonu (`closest`) ve Geri butonu | `js/app.js:3103-3104`, `js/app.js:3126` |
| `.test-` önekli stiller (Glassmorphism, karanlık mod, 600px) | `css/style.css:2426-2785` (`.test-kart` `2472`, karanlık mod `2629`, `2675-2689`, `@media (min-width: 600px)` `2752`) |
| Klavye odağı (`:focus-visible`) | `css/style.css:2569`, `css/style.css:2605` |

### 9. Topluluk Önerisini Silme (`katalog.html`)

| Gereksinim | Dosya : Satır |
|---|---|
| Önerinin ayırt edilmesi (`toplulukOnerisi: true`) ve depolama anahtarı | `js/app.js:1480`, `js/app.js:6` (`kitaprotasi_oneriler`) |
| Kart ve modal butonunun eklenmesi (yalnızca önerilerde) | `js/app.js:1657-1660`, `js/app.js:2546-2561` |
| İki aşamalı onay ve `aria-label` | `js/app.js:2503-2544` (`oneriSilButonuOlustur`) |
| Öneriyi `localStorage`'dan silme (`try/catch`) | `js/app.js:2433-2448` (`oneriyiDepodanSil`) |
| Bağlı kişisel kayıtları temizleme | `js/app.js:2450-2469` (`oneriyeBagliKayitlariTemizle`) |
| Liste, sayı, modal ve odağın anında güncellenmesi | `js/app.js:2471-2501` (`oneriyiSil`) |
| "Öneri silindi" bildirimi (`role="status"`) | `js/app.js:2412`, `js/app.js:2424` |
| `.oneri-sil-` önekli stiller | `css/style.css:2803-2879` |

### 10. Türkçe / İngilizce Dil Desteği (dört sayfa)

| Gereksinim | Dosya : Satır |
|---|---|
| `TR / EN` düğmesi (`aria-label`, `aria-pressed`) | `index.html:31`, `katalog.html:24`, `oner.html:24`, `test.html:24` |
| `CEVIRILER` sözlüğü (iki dilde aynı 235 anahtar) | `js/app.js:579` |
| Tercihi `localStorage`'da saklama (`kitaprotasi_dil`, `try/catch`) | `js/app.js:1100` (`dilOku`), `js/app.js:1108` (`dilYaz`) |
| `data-i18n*` anahtarlarını çevirme ve öğeye bağlama | `js/app.js:1117` (`cevir`), `js/app.js:1137` (`ceviriBagla`) |
| Sayfa yenilenmeden dil değiştirme ve `<html lang>` güncelleme | `js/app.js:1171` (`diliUygula`), `js/app.js:1182` (`diliBaslat`) |
| Düğme stili ve dar ekran düzeni | `css/style.css:2954`, `css/style.css:2982` |

### 11. Ana Sayfa Hareketli Arka Planı

| Gereksinim | Dosya : Satır |
|---|---|
| Süsleme katmanı (`aria-hidden="true"`) | `index.html:14` |
| Sabit katman (`pointer-events: none`, `z-index: -1`) | `css/style.css:3067` |
| Yalnızca `transform` ve `opacity` kullanan animasyonlar | `css/style.css:3153`, `css/style.css:3162` |
| Karanlık mod küre renkleri | `css/style.css:3133` |
| `prefers-reduced-motion: reduce` ile animasyonu durdurma | `css/style.css:3171` |
| Yedek veri bilgi rozeti | `css/style.css:2905` |

---

## Ekran Görüntüleri

### Masaüstü

| Ana Sayfa | Katalog | Kitap Öner | Karakter Testi |
|---|---|---|---|
| ![Ana Sayfa Masaüstü](img/index-masaustu.png) | ![Katalog Masaüstü](img/katalog-masaustu.png) | ![Kitap Öner Masaüstü](img/oner-masaustu.png) | ![Karakter Testi Masaüstü](img/test-masaustu.png) |

### Mobil

| Ana Sayfa | Katalog | Kitap Öner | Karakter Testi |
|---|---|---|---|
| ![Ana Sayfa Mobil](img/index-mobil.png) | ![Katalog Mobil](img/katalog-mobil.png) | ![Kitap Öner Mobil](img/oner-mobil.png) | ![Karakter Testi Mobil](img/test-mobil.png) |

---

## Yapay Zekâ Kullanım Beyanı

Bu projenin geliştirilme sürecinde yapay zekâ araçlarından destek alınmıştır:

| Araç | Kullanıldığı dosya / özellik | Nasıl kullanıldı |
|---|---|---|
| **Claude Code** | `test.html`, `js/app.js` (`test` önekli işlevler), `css/style.css` (`.test-` stilleri) | Karakter testinin sorularını, puanlamasını, sonuç kartını ve stillerini yazma |
| **Claude Code** | `js/app.js` ve `css/style.css` (`oneriSil`, `.oneri-sil-`) | İki aşamalı "Öneriyi Sil" özelliğini yazma |
| **Claude Code** | `css/style.css`, `js/app.js`, `katalog.html`, `oner.html`, `data/kitaplar.json` | Kod denetimi ve hata düzeltme: dar tablet menüsü, modal katmanı ve odağı, veri/kayıt hata mesajları, sahne kontrastı, hatalı kapak kayıtları |
| **Claude Code** | `js/app.js` (`CEVIRILER`, `dil` işlevleri), `css/style.css` (`.aurora`, `#dil-btn`), dört HTML sayfası | TR / EN dil desteğini, İngilizce çevirileri ve hareketli arka planı yazma |
| **Claude Code** | `README.md` | Belgeyi düzenleme ve satır numaralarını dosyalarla eşleştirme |
| **Claude Code** | `data/kitaplar.json`, `js/app.js`, `index.html`, `css/style.css`, `img/*.png` | Dış kapak bağlantılarını kaldırıp tipografik kapaklara geçme, ana sayfaya yerel SVG görseli ekleme, modal ve kategori sahnelerindeki kontrastı düzeltme, README ekran görüntülerini alma ve otomatik tarayıcı testlerini çalıştırma |
| **Antigravity IDE** ve **Gemini** | Projenin genelinde kod, SVG sahneleri (`img/sahneler/`) ve arayüz | Kod geliştirme, hata ayıklama ve arayüz tasarımı aşamalarında yardım alındı. Ayrıca kod ve arayüz incelemesi, jüri/denetim prompt'larının hazırlanması, teknik kontrol (yasaklı API, dış bağlantı, erişilebilirlik ve kontrast değerlendirmesi), hata senaryolarının analizi ve teslim/dokümantasyon sürecinin planlanması aşamalarında danışmanlık ve kontrol desteği alındı. Üretilen öneriler proje sahibi tarafından yerel sunucuda test edilip doğrulanarak uygulandı. |

- Yapay zekâ ile üretilen veya önerilen tüm kodlar tarafımdan incelenmiş, tarayıcıda test edilmiş ve güvenlik kontrollerinden geçirilmiştir (`innerHTML`/`eval` kullanılmaması, kullanıcı girdilerinin yalnızca `textContent` ile yazılması, satır içi stil/olay kodu bulunmaması, `node --check` sözdizimi kontrolü).
- Proje yapısı, özellik kararları ve son içerik sorumluluğu proje sahibine aittir.

---

© 2026 KitapRotası — CEN303 Web Mobil Programlama Final Projesi
