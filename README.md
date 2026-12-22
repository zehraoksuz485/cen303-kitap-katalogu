# KitapRotası — Kişisel Kütüphane ve Kitap Keşif Platformu

**CEN303 Web Mobil Programlama — Final Projesi**

KitapRotası; 7 kategoride 50 kitaptan oluşan bir kataloğu keşfetmeyi, kişisel okuma durumunu, puanlarını, notlarını ve alıntılarını takip etmeyi, yıllık okuma hedefi koymayı ve topluluğa yeni kitap önermeyi sağlayan, tamamen istemci tarafında çalışan bir web uygulamasıdır. Kişisel veriler tarayıcının `localStorage` alanında saklanır; herhangi bir sunucu veya veritabanı gerekmez.

---

## Bağlantılar

| | |
|---|---|
| **Canlı Demo** | <https://zehraoksuz485.github.io/cen303-kitap-katalogu/> |
| **GitHub Deposu** | <https://github.com/zehraoksuz485/cen303-kitap-katalogu> |

---

## Kullanılan Teknolojiler

- **HTML5** — Semantik etiketler, erişilebilirlik (ARIA) nitelikleri
- **CSS3** — Tek harici stil dosyası, CSS değişkenleri, Flexbox, Grid, mobile-first medya sorguları, animasyonlar
- **JavaScript (ES6+, Vanilla)** — `async/await`, `fetch`, modüler fonksiyonlar, `localStorage`

> Projede **hiçbir harici kütüphane veya framework kullanılmamıştır** (jQuery, Bootstrap, React vb. yoktur). Yalnızca yazı tipleri için Google Fonts (Inter, Merriweather) bağlantısı ve kitap kapakları için Open Library kapak görselleri kullanılır; internet yoksa sistem yazı tipine ve yerleşik yazı tabanlı kapağa geri dönülür.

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
- **`file://` yedek veri desteği:** `index.html` doğrudan çift tıklanarak açıldığında tarayıcı `fetch` isteğini engellerse, `js/app.js` içindeki yerleşik `YEDEK_KITAPLAR` dizisi (JSON ile birebir aynı 50 kitap) kullanılır.
- **Erişilebilirlik:** `aria-label`, `aria-live`, `aria-pressed`, `aria-expanded`, Esc ile modal kapatma, odak yönetimi ve `prefers-reduced-motion` desteği.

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

`index.html` dosyasını çift tıklayarak tarayıcıda açabilirsiniz. Bu durumda sayfa `file://` protokolüyle açılır ve tarayıcılar genellikle yerel JSON dosyasına yapılan `fetch` isteğini engeller. Uygulama bunu yakalayarak otomatik olarak yerleşik `YEDEK_KITAPLAR` verisine geçer; tüm özellikler aynı şekilde çalışır.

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
| `<section>` | `index.html:29`, `index.html:65`, `index.html:167`, `katalog.html:34`, `katalog.html:137`, `oner.html:29`, `oner.html:78` |
| `<article>` | `index.html:104`, `index.html:114`, `index.html:124`; JS ile üretilen kartlar: `js/app.js:920`, `js/app.js:1110`, `js/app.js:1951` |
| `<footer>` | `index.html:177`, `katalog.html:145`, `oner.html:85` |
| Erişilebilir modal (`role="dialog"`, `aria-modal`) | `katalog.html:79` |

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

### 3. DOM, Mobil Menü ve Kalıcı Karanlık Mod

| Gereksinim | Dosya : Satır |
|---|---|
| `localStorage` okuma/yazma yardımcıları | `js/app.js:593` (`depodanOku`), `js/app.js:605` (`depoyaYaz`), `js/app.js:615`, `js/app.js:623` |
| Kalıcı karanlık mod (`classList.toggle` + `localStorage`) | `js/app.js:629-653` (`temayiBaslat`, toggle `634` ve `644`) |
| Mobil menü (`addEventListener` + `classList.toggle('acik')`) | `js/app.js:655-667` (`mobilMenuyuBaslat`, olay `663`, toggle `664`) |
| Sayfa başlatma (`DOMContentLoaded`) | `js/app.js:2105` |

### 4. Asenkron Veri Çekme ve `file://` Yedek Veri

| Gereksinim | Dosya : Satır |
|---|---|
| `async function kitaplariGetir()` | `js/app.js:850` |
| `try` bloğu ve `await fetch(VERI_YOLU)` | `js/app.js:853-854` |
| `if (!yanit.ok)` HTTP hata kontrolü | `js/app.js:855` |
| `await yanit.json()` ve dizi doğrulaması | `js/app.js:859-862` |
| `catch` → `YEDEK_KITAPLAR` yedeğine geçiş | `js/app.js:865-870` |
| `YEDEK_KITAPLAR` dizisi (50 kitap) | `js/app.js:24` |
| Sayfa düzeyinde `try/catch` ile hata mesajı | `js/app.js:1215-1234` (ana sayfa), `js/app.js:1705-1716` (katalog) |

### 5. Güvenli DOM Üretimi

| Gereksinim | Dosya : Satır |
|---|---|
| `createElement` + `textContent` ile kitap kartı | `js/app.js:919-1011` (`kitapKartiOlustur`) |
| Yedek kapak ve kapak alanı | `js/app.js:877` (`yedekKapakOlustur`), `js/app.js:897` (`kapakAlaniOlustur`) |
| `DocumentFragment` ile toplu ekleme | `js/app.js:1165`, `js/app.js:1224`, `js/app.js:1301`, `js/app.js:1609`, `js/app.js:2002` |
| `replaceChildren` ile içerik yenileme | `js/app.js:1170`, `js/app.js:1229`, `js/app.js:1329`, `js/app.js:1614`, `js/app.js:2007` |
| Modal içeriği `textContent` ile doldurma | `js/app.js:1368-1372` |

> Projede `innerHTML`, `insertAdjacentHTML`, `eval`, `document.write` ve `var` **kullanılmamıştır**.

### 6. Çoklu Filtreleme, Türkçe Sıralama ve Olay Delegasyonu

| Gereksinim | Dosya : Satır |
|---|---|
| Çoklu filtre (kategori + favori + okuma durumu + arama) | `js/app.js:1558-1588` (`kataloguFiltreleVeListele`) |
| Türkçe küçük harf araması (`toLocaleLowerCase('tr-TR')`) | `js/app.js:1565`, `js/app.js:1577-1578` |
| Türkçe sıralama (`localeCompare(..., 'tr')`) | `js/app.js:1592` |
| Olay delegasyonu (`closest`) — benzer kitap kartları | `js/app.js:1441-1442` |
| Olay delegasyonu (`closest`) — form hata alanı | `js/app.js:1883` |
| Modal içi kitap geçişi ve en üste kaydırma (`scrollTop = 0`) | `js/app.js:1398-1401` |

### 7. Form Doğrulama ve XSS Güvenli Öneri Listesi

| Gereksinim | Dosya : Satır |
|---|---|
| Öneri formu (`novalidate`, HTML doğrulama nitelikleri) | `oner.html:33-75` |
| "Öneren Kişi (Ad veya Rumuz)" alanı | `oner.html:62-64` |
| Alan bazlı doğrulama kuralları | `js/app.js:1903-1948` (`alaniDogrula`; öneren adı kuralı `1927`) |
| Hata mesajı ve `aria-invalid` yönetimi | `js/app.js:1882` (`alanHatasiAyarla`) |
| `submit` olayında `preventDefault()` | `js/app.js:2046-2047` |
| Öneriyi `localStorage`'a kaydetme | `js/app.js:2090` |
| Öneri kartını `textContent` ile güvenli üretme | `js/app.js:1950-1983` (`oneriKartiOlustur`) |
| Önerileri listeleme | `js/app.js:1985` (`onerileriListele`) |
| Alıntı formu `preventDefault()` | `js/app.js:1515-1516` |

### 8. Karakter Testi Sayfası (`test.html`)

| Gereksinim | Dosya : Satır |
|---|---|
| Menü bağlantısı (her sayfada) | `index.html:22`, `katalog.html:22`, `oner.html:22`, `test.html:22` (`aria-current="page"`) |
| Semantik yapı (`main`, `section`, `header`, `article`, `footer`) | `test.html:28`, `test.html:29`, `test.html:30`, `test.html:59`, `test.html:75` |
| Erişilebilir ilerleme çubuğu (`role="progressbar"`) | `test.html:45` |
| Yalnızca test sayfasında çalışan izole blok | `js/app.js:2116-2457` |
| 4 karakter (gerçek kitap `id`'lerine bağlı) ve 10 soru | `js/app.js:2119` (`TEST_KARAKTERLERI`), `js/app.js:2150` (`TEST_SORULARI`) |
| `localStorage` kayıt/okuma (`try/catch`) | `js/app.js:2272` (`testSonucunuKaydet`), `js/app.js:2286` (`testSonucunuOku`) |
| Canlı ilerleme (`Soru X / 10`) | `js/app.js:2318` (`testIlerlemesiniGuncelle`) |
| Şıkları `createElement` + `DocumentFragment` + `replaceChildren` ile üretme | `js/app.js:2330-2364` (`testSorusunuGoster`) |
| Sonuç hesaplama ve sonuç kartı (`katalog.html?kitap=ID`) | `js/app.js:2366` (`testSonucunuHesapla`), `js/app.js:2387`, `js/app.js:2400` |
| Olay delegasyonu (`closest`) ve Geri butonu | `js/app.js:2417-2418`, `js/app.js:2440` |
| `.test-` önekli stiller (Glassmorphism, karanlık mod, 600px) | `css/style.css:2424-2783` (`.test-kart` `2470`, karanlık mod `2627`, `2673-2688`, `@media (min-width: 600px)` `2750`) |
| Klavye odağı (`:focus-visible`) | `css/style.css:2567`, `css/style.css:2603` |

### 9. Topluluk Önerisini Silme (`katalog.html`)

| Gereksinim | Dosya : Satır |
|---|---|
| Önerinin ayırt edilmesi (`toplulukOnerisi: true`) ve depolama anahtarı | `js/app.js:846`, `js/app.js:5` (`kitaprotasi_oneriler`) |
| Kart ve modal butonunun eklenmesi (yalnızca önerilerde) | `js/app.js:1004-1007`, `js/app.js:1864-1879` |
| İki aşamalı onay ve `aria-label` | `js/app.js:1821-1862` (`oneriSilButonuOlustur`) |
| Öneriyi `localStorage`'dan silme (`try/catch`) | `js/app.js:1751-1766` (`oneriyiDepodanSil`) |
| Bağlı kişisel kayıtları temizleme | `js/app.js:1768-1787` (`oneriyeBagliKayitlariTemizle`) |
| Liste, sayı, modal ve odağın anında güncellenmesi | `js/app.js:1789-1819` (`oneriyiSil`) |
| "Öneri silindi" bildirimi (`role="status"`) | `js/app.js:1730`, `js/app.js:1742` |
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

- **Antigravity IDE**, **Claude Code** ve **Gemini** araçları; kod geliştirme, hata ayıklama, SVG sahneleri ve arayüz tasarımı ile dokümantasyon (README) hazırlama aşamalarında yardımcı olarak kullanılmıştır.
- Yapay zekâ ile üretilen veya önerilen tüm kodlar tarafımdan incelenmiş, tarayıcıda test edilmiş ve güvenlik kontrollerinden geçirilmiştir (`innerHTML`/`eval` kullanılmaması, kullanıcı girdilerinin yalnızca `textContent` ile yazılması, satır içi stil/olay kodu bulunmaması, `node --check` sözdizimi kontrolü).
- Proje yapısı, özellik kararları ve son içerik sorumluluğu proje sahibine aittir.

---

© 2026 KitapRotası — CEN303 Web Mobil Programlama Final Projesi
