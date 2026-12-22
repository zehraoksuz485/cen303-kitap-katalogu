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

> Projede **hiçbir harici kütüphane veya framework kullanılmamıştır** (jQuery, Bootstrap, React vb. yoktur). Dış kaynaklar yalnızca Google Fonts ve Open Library kapak görselleridir; ayrıntılar [Kullanılan API ve Dış Kaynaklar](#kullanılan-api-ve-dış-kaynaklar) bölümündedir.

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
| **Open Library Covers** (`covers.openlibrary.org`) | 50 kitabın 42'sinin kapak görseli doğrudan görsel adresiyle yüklenir. Uygun kapağı bulunmayan 8 kitapta yerleşik yazılı kapak gösterilir. | Yerleşik yazılı kapak gösterilir. |
| **Google Fonts** (`fonts.googleapis.com`) | Inter ve Merriweather yazı tipleri. | Sistem yazı tipi kullanılır. |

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
- **`file://` yedek veri desteği:** `index.html` doğrudan çift tıklanarak açıldığında tarayıcı `fetch` isteğini engellerse, `js/app.js` içindeki yerleşik `YEDEK_KITAPLAR` dizisi (JSON ile birebir aynı 50 kitap) kullanılır ve ekranda "Canlı veri yüklenemedi; yedek kitap listesi gösteriliyor." uyarısı görünür.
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

`index.html` dosyasını çift tıklayarak tarayıcıda açabilirsiniz. Bu durumda sayfa `file://` protokolüyle açılır ve tarayıcılar genellikle yerel JSON dosyasına yapılan `fetch` isteğini engeller. Uygulama bunu yakalayarak otomatik olarak yerleşik `YEDEK_KITAPLAR` verisine geçer ve bunu sayfada kısa bir uyarıyla bildirir; diğer özellikler çalışmaya devam eder.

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
| `<header>` | `index.html:14`, `katalog.html:14`, `oner.html:14` |
| `<nav>` | `index.html:15` (ana menü), `index.html:40` (kategori kısayolları), `katalog.html:15`, `oner.html:15` |
| `<main>` | `index.html:28`, `katalog.html:28`, `oner.html:28` |
| `<section>` | `index.html:29`, `index.html:65`, `index.html:167`, `katalog.html:34`, `katalog.html:138`, `oner.html:29`, `oner.html:78` |
| `<article>` | `index.html:104`, `index.html:114`, `index.html:124`; JS ile üretilen kartlar: `js/app.js:953`, `js/app.js:1143`, `js/app.js:2016` |
| `<footer>` | `index.html:177`, `katalog.html:145`, `oner.html:85` |
| Erişilebilir modal (`role="dialog"`, `aria-modal`) | `katalog.html:80` |
| Hata metinlerinin alanlara bağlanması (`aria-describedby`) | `oner.html:36`, `oner.html:42`, `oner.html:48`, `oner.html:63`, `oner.html:69` |

### 2. Tek Harici CSS (`css/style.css`)

| Gereksinim | Dosya : Satır |
|---|---|
| `box-sizing: border-box` (evrensel sıfırlama) | `css/style.css:1-3` |
| `:root` CSS değişkenleri | `css/style.css:5` |
| `body.karanlik-mod` değişken geçersiz kılma | `css/style.css:35` |
| Flexbox (navigasyon) | `css/style.css:163-167` (`.navigasyon`), `css/style.css:222` (`#ana-menu`) |
| Grid (kitap/öneri ızgarası, modal) | `css/style.css:606-611` (`.kitap-izgarasi`), `css/style.css:993-1010` (`.modal-icerik`), `css/style.css:1234` (`.benzer-kitaplar-izgara`) |
| `@media (min-width: 600px)` | `css/style.css:2025` |
| `@media (min-width: 1024px)` | `css/style.css:2107` |
| `@media (min-width: 600px) and (max-width: 719px)` (dar tablette 4 bağlantılı menüyü tek satırda tutar) | `css/style.css:2786-2799` |
| Yedek tipografik kapak (`.kapak-yedek`) | `css/style.css:655-693` |
| Kategori SVG sahneleri (`body[data-kategori-tema]`) | `css/style.css:2135-2402` |
| Modal katmanı ve kaydırma kilidi | `css/style.css:978`, `css/style.css:2880` |
| İkincil buton (`.btn-ikincil`) | `css/style.css:2886` |
| Kategori sahnelerinde yazı kontrastı | `css/style.css:2913-2923` |

### 3. DOM, Mobil Menü ve Kalıcı Karanlık Mod

| Gereksinim | Dosya : Satır |
|---|---|
| `localStorage` okuma/yazma yardımcıları | `js/app.js:594` (`depodanOku`), `js/app.js:606` (`depoyaYaz`), `js/app.js:618`, `js/app.js:626` |
| Kalıcı karanlık mod (`classList.toggle` + `localStorage`) | `js/app.js:632-656` (`temayiBaslat`, toggle `637` ve `647`) |
| Mobil menü (`addEventListener` + `classList.toggle('acik')`) | `js/app.js:658-670` (`mobilMenuyuBaslat`, olay `666`, toggle `667`) |
| Sayfa başlatma (`DOMContentLoaded`) | `js/app.js:2177` |

### 4. Asenkron Veri Çekme ve `file://` Yedek Veri

| Gereksinim | Dosya : Satır |
|---|---|
| `async function kitaplariGetir()` | `js/app.js:864` |
| `try` bloğu ve `await fetch(VERI_YOLU)` | `js/app.js:867-868` |
| `if (!yanit.ok)` HTTP hata kontrolü | `js/app.js:869` |
| `await yanit.json()` ve dizi doğrulaması | `js/app.js:873-876` |
| `catch` → `YEDEK_KITAPLAR` yedeğine geçiş | `js/app.js:880-885` |
| `YEDEK_KITAPLAR` dizisi (50 kitap) | `js/app.js:24` |
| Sayfa düzeyinde `try/catch` ile hata mesajı | `js/app.js:1248-1268` (ana sayfa), `js/app.js:1769-1781` (katalog) |
| Yedek veri kullanıldığında ekrandaki uyarı | `js/app.js:893` (`yedekVeriUyarisiniGuncelle`), `js/app.js:1250`, `js/app.js:1771` |

### 5. Güvenli DOM Üretimi

| Gereksinim | Dosya : Satır |
|---|---|
| `createElement` + `textContent` ile kitap kartı | `js/app.js:952-1044` (`kitapKartiOlustur`) |
| Yedek kapak ve kapak alanı | `js/app.js:910` (`yedekKapakOlustur`), `js/app.js:930` (`kapakAlaniOlustur`) |
| `DocumentFragment` ile toplu ekleme | `js/app.js:1198`, `js/app.js:1258`, `js/app.js:1335`, `js/app.js:1673`, `js/app.js:2067` |
| `replaceChildren` ile içerik yenileme | `js/app.js:1203`, `js/app.js:1263`, `js/app.js:1363`, `js/app.js:1678`, `js/app.js:2072` |
| Modal içeriği `textContent` ile doldurma | `js/app.js:1413-1417` |

> Projede `innerHTML`, `insertAdjacentHTML`, `eval`, `document.write` ve `var` **kullanılmamıştır**.

### 6. Çoklu Filtreleme, Türkçe Sıralama ve Olay Delegasyonu

| Gereksinim | Dosya : Satır |
|---|---|
| Çoklu filtre (kategori + favori + okuma durumu + arama) | `js/app.js:1622-1652` (`kataloguFiltreleVeListele`) |
| Türkçe küçük harf araması (`toLocaleLowerCase('tr-TR')`) | `js/app.js:1629`, `js/app.js:1641-1642` |
| Türkçe sıralama (`localeCompare(..., 'tr')`) | `js/app.js:1656` |
| Olay delegasyonu (`closest`) — benzer kitap kartları | `js/app.js:1490-1491` |
| Olay delegasyonu (`closest`) — form hata alanı | `js/app.js:1948` |
| Modal içi kitap geçişi ve en üste kaydırma (`scrollTop = 0`) | `js/app.js:1446-1449` |
| Modal açıkken arka planı `inert` yapma ve kaydırmayı kilitleme | `js/app.js:1366` (`modalArkaPlaniniAyarla`), kapanışta geri alma `js/app.js:1463` |

### 7. Form Doğrulama ve XSS Güvenli Öneri Listesi

| Gereksinim | Dosya : Satır |
|---|---|
| Öneri formu (`novalidate`, HTML doğrulama nitelikleri) | `oner.html:33-75` |
| "Öneren Kişi (Ad veya Rumuz)" alanı | `oner.html:62-64` |
| Alan bazlı doğrulama kuralları | `js/app.js:1968-2013` (`alaniDogrula`; öneren adı kuralı `1992`) |
| Hata mesajı ve `aria-invalid` yönetimi | `js/app.js:1947` (`alanHatasiAyarla`) |
| `submit` olayında `preventDefault()` | `js/app.js:2111-2112` |
| Öneriyi `localStorage`'a kaydetme; kayıt başarısızsa formu koruyup hata gösterme | `js/app.js:2155-2162` |
| Öneri kartını `textContent` ile güvenli üretme | `js/app.js:2015-2048` (`oneriKartiOlustur`) |
| Önerileri listeleme | `js/app.js:2050` (`onerileriListele`) |
| Alıntı formu `preventDefault()` | `js/app.js:1571-1572` |

### 8. Karakter Testi Sayfası (`test.html`)

| Gereksinim | Dosya : Satır |
|---|---|
| Menü bağlantısı (her sayfada) | `index.html:22`, `katalog.html:22`, `oner.html:22`, `test.html:22` (`aria-current="page"`) |
| Semantik yapı (`main`, `section`, `header`, `article`, `footer`) | `test.html:28`, `test.html:29`, `test.html:30`, `test.html:59`, `test.html:75` |
| Erişilebilir ilerleme çubuğu (`role="progressbar"`) | `test.html:45` |
| Yalnızca test sayfasında çalışan izole blok | `js/app.js:2188-2529` |
| 4 karakter (gerçek kitap `id`'lerine bağlı) ve 10 soru | `js/app.js:2191` (`TEST_KARAKTERLERI`), `js/app.js:2222` (`TEST_SORULARI`) |
| `localStorage` kayıt/okuma (`try/catch`) | `js/app.js:2344` (`testSonucunuKaydet`), `js/app.js:2358` (`testSonucunuOku`) |
| Canlı ilerleme (`Soru X / 10`) | `js/app.js:2390` (`testIlerlemesiniGuncelle`) |
| Şıkları `createElement` + `DocumentFragment` + `replaceChildren` ile üretme | `js/app.js:2402-2436` (`testSorusunuGoster`) |
| Sonuç hesaplama ve sonuç kartı (`katalog.html?kitap=ID`) | `js/app.js:2438` (`testSonucunuHesapla`), `js/app.js:2459`, `js/app.js:2472` |
| Olay delegasyonu (`closest`) ve Geri butonu | `js/app.js:2489-2490`, `js/app.js:2512` |
| `.test-` önekli stiller (Glassmorphism, karanlık mod, 600px) | `css/style.css:2424-2783` (`.test-kart` `2470`, karanlık mod `2627`, `2673-2687`, `@media (min-width: 600px)` `2750`) |
| Klavye odağı (`:focus-visible`) | `css/style.css:2567`, `css/style.css:2603` |

### 9. Topluluk Önerisini Silme (`katalog.html`)

| Gereksinim | Dosya : Satır |
|---|---|
| Önerinin ayırt edilmesi (`toplulukOnerisi: true`) ve depolama anahtarı | `js/app.js:860`, `js/app.js:5` (`kitaprotasi_oneriler`) |
| Kart ve modal butonunun eklenmesi (yalnızca önerilerde) | `js/app.js:1037-1040`, `js/app.js:1929-1944` |
| İki aşamalı onay ve `aria-label` | `js/app.js:1886-1927` (`oneriSilButonuOlustur`) |
| Öneriyi `localStorage`'dan silme (`try/catch`) | `js/app.js:1816-1831` (`oneriyiDepodanSil`) |
| Bağlı kişisel kayıtları temizleme | `js/app.js:1833-1852` (`oneriyeBagliKayitlariTemizle`) |
| Liste, sayı, modal ve odağın anında güncellenmesi | `js/app.js:1854-1884` (`oneriyiSil`) |
| "Öneri silindi" bildirimi (`role="status"`) | `js/app.js:1795`, `js/app.js:1807` |
| `.oneri-sil-` önekli stiller | `css/style.css:2801-2877` |

---

## Ekran Görüntüleri

> Ekran görüntüleri daha sonra eklenecektir.

### Masaüstü

| Ana Sayfa | Katalog | Kitap Öner | Karakter Testi |
|---|---|---|---|
| _(görsel eklenecek)_ | _(görsel eklenecek)_ | _(görsel eklenecek)_ | _(görsel eklenecek)_ |

### Mobil

| Ana Sayfa | Katalog | Kitap Öner | Karakter Testi |
|---|---|---|---|
| _(görsel eklenecek)_ | _(görsel eklenecek)_ | _(görsel eklenecek)_ | _(görsel eklenecek)_ |

---

## Yapay Zekâ Kullanım Beyanı

Bu projenin geliştirilme sürecinde yapay zekâ araçlarından destek alınmıştır:

| Araç | Kullanıldığı dosya / özellik | Nasıl kullanıldı |
|---|---|---|
| **Claude Code** | `test.html`, `js/app.js` (`test` önekli işlevler), `css/style.css` (`.test-` stilleri) | Karakter testinin sorularını, puanlamasını, sonuç kartını ve stillerini yazma |
| **Claude Code** | `js/app.js` ve `css/style.css` (`oneriSil`, `.oneri-sil-`) | İki aşamalı "Öneriyi Sil" özelliğini yazma |
| **Claude Code** | `css/style.css`, `js/app.js`, `katalog.html`, `oner.html`, `data/kitaplar.json` | Kod denetimi ve hata düzeltme: dar tablet menüsü, modal katmanı ve odağı, veri/kayıt hata mesajları, sahne kontrastı, hatalı kapak kayıtları |
| **Claude Code** | `README.md` | Belgeyi düzenleme ve satır numaralarını dosyalarla eşleştirme |
| **Antigravity IDE** ve **Gemini** | Projenin genelinde kod, SVG sahneleri (`img/sahneler/`) ve arayüz | Kod geliştirme, hata ayıklama ve arayüz tasarımı aşamalarında yardım alma |

- Yapay zekâ ile üretilen veya önerilen tüm kodlar tarafımdan incelenmiş, tarayıcıda test edilmiş ve güvenlik kontrollerinden geçirilmiştir (`innerHTML`/`eval` kullanılmaması, kullanıcı girdilerinin yalnızca `textContent` ile yazılması, satır içi stil/olay kodu bulunmaması, `node --check` sözdizimi kontrolü).
- Proje yapısı, özellik kararları ve son içerik sorumluluğu proje sahibine aittir.

---

© 2026 KitapRotası — CEN303 Web Mobil Programlama Final Projesi
