'use strict';

const TEMA_ANAHTARI = 'kitaprotasi_tema';
const FAVORI_ANAHTARI = 'kitaprotasi_favoriler';
const ONERI_ANAHTARI = 'kitaprotasi_oneriler';
const VERI_YOLU = 'data/kitaplar.json';
const EPOSTA_DESENI = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const durum = {
  tumKitaplar: [],
  favoriler: [],
  aramaMetni: '',
  seciliKategori: 'Tümü',
  sadeceFavoriler: false,
  siralama: 'varsayilan',
  sonOdaklanan: null
};

function depodanOku(anahtar, varsayilanDeger) {
  try {
    const kayit = localStorage.getItem(anahtar);
    if (kayit === null) {
      return varsayilanDeger;
    }
    return JSON.parse(kayit);
  } catch (hata) {
    return varsayilanDeger;
  }
}

function depoyaYaz(anahtar, deger) {
  try {
    localStorage.setItem(anahtar, JSON.stringify(deger));
  } catch (hata) {
    // Depolama alanı dolu veya erişilemez ise sessizce geç
  }
}

function temaMetinOku() {
  try {
    return localStorage.getItem(TEMA_ANAHTARI);
  } catch (hata) {
    return null;
  }
}

function temaMetinYaz(deger) {
  try {
    localStorage.setItem(TEMA_ANAHTARI, deger);
  } catch (hata) {
    // Depolama erişilemez ise sessizce geç
  }
}

function temayiBaslat() {
  const temaBtn = document.getElementById('tema-btn');
  const kayitliTema = temaMetinOku();
  const karanlikBasla = kayitliTema === 'karanlik';

  document.body.classList.toggle('karanlik-mod', karanlikBasla);

  if (temaBtn) {
    temaBtn.textContent = karanlikBasla ? '☀️' : '🌙';
    temaBtn.setAttribute(
      'aria-label',
      karanlikBasla ? 'Açık temaya geç' : 'Karanlık temaya geç'
    );

    temaBtn.addEventListener('click', () => {
      const karanlikAktif = document.body.classList.toggle('karanlik-mod');
      temaBtn.textContent = karanlikAktif ? '☀️' : '🌙';
      temaBtn.setAttribute(
        'aria-label',
        karanlikAktif ? 'Açık temaya geç' : 'Karanlık temaya geç'
      );
      temaMetinYaz(karanlikAktif ? 'karanlik' : 'acik');
    });
  }
}

function mobilMenuyuBaslat() {
  const menuBtn = document.getElementById('menu-btn');
  const anaMenu = document.getElementById('ana-menu');

  if (!menuBtn || !anaMenu) {
    return;
  }

  menuBtn.addEventListener('click', () => {
    const acikMi = anaMenu.classList.toggle('acik');
    menuBtn.setAttribute('aria-expanded', String(acikMi));
  });
}

function favorileriYukle() {
  const kayitli = depodanOku(FAVORI_ANAHTARI, []);
  if (Array.isArray(kayitli)) {
    durum.favoriler = kayitli.map((id) => Number(id)).filter((id) => !Number.isNaN(id));
  } else {
    durum.favoriler = [];
  }
}

function favoriMi(kitapId) {
  return durum.favoriler.includes(Number(kitapId));
}

function favoriSayaclariniGuncelle() {
  const favoriSayisiEl = document.getElementById('favori-kitap-sayisi');
  if (favoriSayisiEl) {
    favoriSayisiEl.textContent = String(durum.favoriler.length);
  }

  const toplamSayisiEl = document.getElementById('toplam-kitap-sayisi');
  if (toplamSayisiEl && durum.tumKitaplar.length > 0) {
    toplamSayisiEl.textContent = String(durum.tumKitaplar.length);
  }
}

function favoriButonGorunumunuGuncelle(buton, aktifMi) {
  buton.classList.toggle('favoride', aktifMi);
  buton.setAttribute('aria-pressed', String(aktifMi));
  buton.textContent = aktifMi ? '♥ Favoride' : '♡ Favorilere Ekle';
}

function favoriDegistir(kitapId) {
  const sayisalId = Number(kitapId);
  const indeks = durum.favoriler.indexOf(sayisalId);

  if (indeks === -1) {
    durum.favoriler.push(sayisalId);
  } else {
    durum.favoriler.splice(indeks, 1);
  }

  depoyaYaz(FAVORI_ANAHTARI, durum.favoriler);

  const aktifMi = favoriMi(sayisalId);
  const eslesenButonlar = document.querySelectorAll(
    `.favori-btn[data-kitap-id="${sayisalId}"]`
  );
  eslesenButonlar.forEach((btn) => favoriButonGorunumunuGuncelle(btn, aktifMi));

  favoriSayaclariniGuncelle();

  if (durum.sadeceFavoriler && document.getElementById('kitap-listesi')) {
    kataloguFiltreleVeListele();
  }
}

function onerileriOku() {
  const kayitli = depodanOku(ONERI_ANAHTARI, []);
  return Array.isArray(kayitli) ? kayitli : [];
}

function oneriKatalogNesnesineDonustur(oneri, indeks) {
  return {
    id: Number(oneri.id) || 1000 + indeks,
    baslik: oneri.baslik || '',
    yazar: oneri.yazar || '',
    kategori: oneri.kategori || 'Dünya Klasikleri',
    yil: Number(oneri.yil) || new Date().getFullYear(),
    sayfa: Number(oneri.sayfa) || 0,
    puan: Number(oneri.puan) || 4.5,
    kapak: typeof oneri.kapak === 'string' ? oneri.kapak : '',
    ozet: oneri.not || oneri.ozet || '',
    toplulukOnerisi: true
  };
}

async function kitaplariGetir() {
  const yanit = await fetch(VERI_YOLU);
  if (!yanit.ok) {
    throw new Error(`Kitap verisi yüklenemedi (HTTP ${yanit.status}).`);
  }

  const veriler = await yanit.json();
  if (!Array.isArray(veriler)) {
    throw new Error('Kitap verisi beklenen dizi biçiminde değil.');
  }

  const toplulukOnerileri = onerileriOku().map(oneriKatalogNesnesineDonustur);
  return [...veriler, ...toplulukOnerileri];
}

function yedekKapakOlustur(kitap) {
  const yedek = document.createElement('div');
  yedek.className = 'kapak-yedek';

  const kategoriEl = document.createElement('span');
  kategoriEl.className = 'kapak-yedek-kategori';
  kategoriEl.textContent = kitap.kategori;

  const baslikEl = document.createElement('strong');
  baslikEl.className = 'kapak-yedek-baslik';
  baslikEl.textContent = kitap.baslik;

  const yazarEl = document.createElement('span');
  yazarEl.className = 'kapak-yedek-yazar';
  yazarEl.textContent = kitap.yazar;

  yedek.append(kategoriEl, baslikEl, yazarEl);
  return yedek;
}

function kapakAlaniOlustur(kitap) {
  const sarici = document.createElement('div');
  sarici.className = 'kart-kapak-sarici';

  if (kitap.kapak && kitap.kapak.trim() !== '') {
    const gorsel = document.createElement('img');
    gorsel.src = kitap.kapak;
    gorsel.alt = `${kitap.baslik} - ${kitap.yazar} kitap kapağı`;
    gorsel.loading = 'lazy';

    gorsel.addEventListener('error', () => {
      sarici.replaceChildren(yedekKapakOlustur(kitap));
    });

    sarici.appendChild(gorsel);
  } else {
    sarici.appendChild(yedekKapakOlustur(kitap));
  }

  return sarici;
}

function kitapKartiOlustur(kitap) {
  const kart = document.createElement('article');
  kart.className = 'kitap-karti';

  const kapakSarici = kapakAlaniOlustur(kitap);

  const govde = document.createElement('div');
  govde.className = 'kart-govde';

  const kategoriEtiketi = document.createElement('span');
  kategoriEtiketi.className = 'kategori-etiketi';
  kategoriEtiketi.textContent = kitap.toplulukOnerisi
    ? `${kitap.kategori} • Öneri`
    : kitap.kategori;

  const baslik = document.createElement('h3');
  baslik.className = 'kart-baslik';
  baslik.textContent = kitap.baslik;

  const yazar = document.createElement('p');
  yazar.className = 'kart-yazar yazar';
  yazar.textContent = kitap.yazar;

  const meta = document.createElement('div');
  meta.className = 'kart-meta kitap-meta';

  const yilSayfa = document.createElement('span');
  yilSayfa.textContent =
    kitap.sayfa > 0
      ? `${kitap.yil} • ${kitap.sayfa} sayfa`
      : `${kitap.yil} • Topluluk Önerisi`;

  const puan = document.createElement('span');
  puan.className = 'kart-puan';
  puan.textContent = `★ ${Number(kitap.puan).toFixed(1)}`;

  meta.append(yilSayfa, puan);
  govde.append(kategoriEtiketi, baslik, yazar, meta);

  const eylemler = document.createElement('div');
  eylemler.className = 'kart-eylemler';

  const detayBtn = document.createElement('button');
  detayBtn.type = 'button';
  detayBtn.className = 'detay-btn';
  detayBtn.textContent = 'Detaylar';
  detayBtn.addEventListener('click', () => {
    const modal = document.getElementById('detay-modal');
    if (modal) {
      modalAc(kitap);
    } else {
      window.location.href = `katalog.html?kitap=${encodeURIComponent(kitap.id)}`;
    }
  });

  const favoriBtn = document.createElement('button');
  favoriBtn.type = 'button';
  favoriBtn.className = 'favori-btn';
  favoriBtn.setAttribute('data-kitap-id', String(kitap.id));
  favoriButonGorunumunuGuncelle(favoriBtn, favoriMi(kitap.id));
  favoriBtn.addEventListener('click', () => favoriDegistir(kitap.id));

  eylemler.append(detayBtn, favoriBtn);
  kart.append(kapakSarici, govde, eylemler);

  return kart;
}

function durumMesajiGoster(eleman, metin, hataMi = false) {
  if (!eleman) {
    return;
  }
  eleman.textContent = metin;
  eleman.classList.toggle('durum-hata', hataMi);
}

/* Ana Sayfa Mantığı */
async function anaSayfayiBaslat() {
  const listeEl = document.getElementById('one-cikan-listesi');
  if (!listeEl) {
    return;
  }

  const durumEl = document.getElementById('anasayfa-durum');
  durumMesajiGoster(durumEl, 'Haftanın seçkisi yükleniyor...');
  favoriSayaclariniGuncelle();

  try {
    durum.tumKitaplar = await kitaplariGetir();
    favoriSayaclariniGuncelle();

    const secki = [...durum.tumKitaplar]
      .sort((a, b) => Number(b.puan) - Number(a.puan))
      .slice(0, 6);

    const parca = document.createDocumentFragment();
    secki.forEach((kitap) => {
      parca.appendChild(kitapKartiOlustur(kitap));
    });

    listeEl.replaceChildren(parca);
    durumMesajiGoster(
      durumEl,
      `Katalogdaki en yüksek puanlı ${secki.length} eser listeleniyor.`
    );
  } catch (hata) {
    durumMesajiGoster(
      durumEl,
      'Kitaplar yüklenirken bir sorun oluştu. Lütfen sayfayı bir yerel sunucu üzerinden açtığınızdan emin olun.',
      true
    );
  }
}

/* Modal Yönetimi (Katalog Sayfası) */
function modalAc(kitap) {
  const modal = document.getElementById('detay-modal');
  const kapakAlani = document.getElementById('modal-kapak-alani');
  const baslik = document.getElementById('modal-baslik');
  const yazar = document.getElementById('modal-yazar');
  const meta = document.getElementById('modal-meta');
  const ozet = document.getElementById('modal-ozet');
  const kapatBtn = document.getElementById('modal-kapat');

  if (!modal || !kapakAlani || !baslik || !yazar || !meta || !ozet) {
    return;
  }

  durum.sonOdaklanan = document.activeElement;

  if (kitap.kapak && kitap.kapak.trim() !== '') {
    const gorsel = document.createElement('img');
    gorsel.src = kitap.kapak;
    gorsel.alt = `${kitap.baslik} kapak görseli`;
    gorsel.addEventListener('error', () => {
      kapakAlani.replaceChildren(yedekKapakOlustur(kitap));
    });
    kapakAlani.replaceChildren(gorsel);
  } else {
    kapakAlani.replaceChildren(yedekKapakOlustur(kitap));
  }

  baslik.textContent = kitap.baslik;
  yazar.textContent = kitap.yazar;
  const sayfaBilgisi = kitap.sayfa > 0 ? `${kitap.sayfa} sayfa` : 'Topluluk Önerisi';
  meta.textContent = `${kitap.kategori} • ${kitap.yil} • ${sayfaBilgisi} • ★ ${Number(kitap.puan).toFixed(1)}`;
  ozet.textContent = kitap.ozet;

  modal.classList.remove('gizli');
  if (kapatBtn) {
    kapatBtn.focus();
  }
}

function modalKapat() {
  const modal = document.getElementById('detay-modal');
  if (!modal || modal.classList.contains('gizli')) {
    return;
  }

  modal.classList.add('gizli');
  if (durum.sonOdaklanan && typeof durum.sonOdaklanan.focus === 'function') {
    durum.sonOdaklanan.focus();
  }
  durum.sonOdaklanan = null;
}

function modaliBaslat() {
  const modal = document.getElementById('detay-modal');
  const kapatBtn = document.getElementById('modal-kapat');

  if (!modal) {
    return;
  }

  if (kapatBtn) {
    kapatBtn.addEventListener('click', modalKapat);
  }

  modal.addEventListener('click', (olay) => {
    if (olay.target === modal) {
      modalKapat();
    }
  });

  document.addEventListener('keydown', (olay) => {
    if (olay.key === 'Escape' && !modal.classList.contains('gizli')) {
      modalKapat();
    }
  });
}

/* Katalog Sayfası Mantığı */
function kataloguFiltreleVeListele() {
  const listeEl = document.getElementById('kitap-listesi');
  const durumEl = document.getElementById('katalog-durum');
  if (!listeEl) {
    return;
  }

  const aranan = durum.aramaMetni.trim().toLocaleLowerCase('tr-TR');

  const filtrelenmis = durum.tumKitaplar.filter((kitap) => {
    const kategoriEslesiyor =
      durum.seciliKategori === 'Tümü' || kitap.kategori === durum.seciliKategori;
    const favoriEslesiyor = !durum.sadeceFavoriler || favoriMi(kitap.id);
    const baslikKucuk = kitap.baslik.toLocaleLowerCase('tr-TR');
    const yazarKucuk = kitap.yazar.toLocaleLowerCase('tr-TR');
    const aramaEslesiyor =
      aranan === '' || baslikKucuk.includes(aranan) || yazarKucuk.includes(aranan);

    return kategoriEslesiyor && favoriEslesiyor && aramaEslesiyor;
  });

  const sirali = [...filtrelenmis].sort((a, b) => {
    if (durum.siralama === 'baslik-artan') {
      return a.baslik.localeCompare(b.baslik, 'tr');
    }
    if (durum.siralama === 'puan-azalan') {
      return Number(b.puan) - Number(a.puan);
    }
    if (durum.siralama === 'yil-azalan') {
      return Number(b.yil) - Number(a.yil);
    }
    return Number(a.id) - Number(b.id);
  });

  if (sirali.length === 0) {
    listeEl.replaceChildren();
    durumMesajiGoster(durumEl, 'Aramanızla eşleşen kitap bulunamadı.');
    return;
  }

  const parca = document.createDocumentFragment();
  sirali.forEach((kitap) => {
    parca.appendChild(kitapKartiOlustur(kitap));
  });

  listeEl.replaceChildren(parca);
  durumMesajiGoster(durumEl, `Toplam ${sirali.length} kitap listeleniyor.`);
}

async function katalogSayfasiniBaslat() {
  const listeEl = document.getElementById('kitap-listesi');
  if (!listeEl) {
    return;
  }

  const durumEl = document.getElementById('katalog-durum');
  const aramaKutusu = document.getElementById('arama-kutusu');
  const kategoriGrubu = document.getElementById('kategori-filtreleri');
  const favoriFiltreBtn = document.getElementById('favori-filtre-btn');
  const siralaSecici = document.getElementById('sirala-secici');

  modaliBaslat();
  durumMesajiGoster(durumEl, 'Kitap kataloğu yükleniyor...');

  if (aramaKutusu) {
    aramaKutusu.addEventListener('input', (olay) => {
      durum.aramaMetni = olay.target.value;
      kataloguFiltreleVeListele();
    });
  }

  if (kategoriGrubu) {
    const kategoriButonlari = kategoriGrubu.querySelectorAll('button[data-kategori]');
    kategoriButonlari.forEach((buton) => {
      buton.addEventListener('click', () => {
        durum.seciliKategori = buton.getAttribute('data-kategori') || 'Tümü';
        kategoriButonlari.forEach((digerBtn) => {
          const secili = digerBtn === buton;
          digerBtn.classList.toggle('aktif', secili);
          digerBtn.setAttribute('aria-pressed', String(secili));
        });
        kataloguFiltreleVeListele();
      });
    });
  }

  if (favoriFiltreBtn) {
    favoriFiltreBtn.addEventListener('click', () => {
      durum.sadeceFavoriler = !durum.sadeceFavoriler;
      favoriFiltreBtn.setAttribute('aria-pressed', String(durum.sadeceFavoriler));
      kataloguFiltreleVeListele();
    });
  }

  if (siralaSecici) {
    siralaSecici.addEventListener('change', (olay) => {
      durum.siralama = olay.target.value;
      kataloguFiltreleVeListele();
    });
  }

  try {
    durum.tumKitaplar = await kitaplariGetir();
    kataloguFiltreleVeListele();

    const urlParametreleri = new URLSearchParams(window.location.search);
    const seciliId = Number(urlParametreleri.get('kitap'));
    if (!Number.isNaN(seciliId) && seciliId > 0) {
      const hedefKitap = durum.tumKitaplar.find((k) => Number(k.id) === seciliId);
      if (hedefKitap) {
        modalAc(hedefKitap);
      }
    }
  } catch (hata) {
    durumMesajiGoster(
      durumEl,
      'Katalog verisi yüklenirken bir hata oluştu. Lütfen sayfayı bir yerel sunucu üzerinden çalıştırın.',
      true
    );
  }
}

/* Kitap Öner Sayfası Mantığı */
function alanHatasiAyarla(alan, hataMesaji) {
  const grup = alan.closest('.form-grubu');
  const hataAlani = grup ? grup.querySelector('.hata-metni') : null;

  if (hataMesaji) {
    alan.classList.add('hatali');
    alan.setAttribute('aria-invalid', 'true');
    if (hataAlani) {
      hataAlani.textContent = hataMesaji;
    }
    return false;
  }

  alan.classList.remove('hatali');
  alan.removeAttribute('aria-invalid');
  if (hataAlani) {
    hataAlani.textContent = '';
  }
  return true;
}

function alaniDogrula(alan) {
  const deger = alan.value.trim();

  if (alan.id === 'kitap-adi') {
    if (deger.length < 2) {
      return alanHatasiAyarla(alan, 'Kitap adı en az 2 karakter olmalıdır.');
    }
    return alanHatasiAyarla(alan, '');
  }

  if (alan.id === 'yazar-adi') {
    if (deger.length < 2) {
      return alanHatasiAyarla(alan, 'Yazar adı en az 2 karakter olmalıdır.');
    }
    return alanHatasiAyarla(alan, '');
  }

  if (alan.id === 'oneri-kategori') {
    if (deger === '') {
      return alanHatasiAyarla(alan, 'Lütfen bir kategori seçiniz.');
    }
    return alanHatasiAyarla(alan, '');
  }

  if (alan.id === 'kullanici-eposta') {
    if (!EPOSTA_DESENI.test(deger)) {
      return alanHatasiAyarla(alan, 'Lütfen geçerli bir e-posta adresi giriniz.');
    }
    return alanHatasiAyarla(alan, '');
  }

  if (alan.id === 'oneri-notu') {
    if (deger.length < 10 || deger.length > 300) {
      return alanHatasiAyarla(
        alan,
        'Öneri notu 10 ile 300 karakter arasında olmalıdır.'
      );
    }
    return alanHatasiAyarla(alan, '');
  }

  return true;
}

function oneriKartiOlustur(oneri) {
  const kart = document.createElement('article');
  kart.className = 'oneri-karti';

  const kategoriEtiketi = document.createElement('span');
  kategoriEtiketi.className = 'kategori-etiketi';
  kategoriEtiketi.textContent = oneri.kategori;

  const baslik = document.createElement('h3');
  baslik.textContent = oneri.baslik;

  const yazar = document.createElement('p');
  yazar.className = 'oneri-yazar';
  yazar.textContent = oneri.yazar;

  const notMetni = document.createElement('p');
  notMetni.className = 'oneri-not';
  notMetni.textContent = oneri.not;

  const altBilgi = document.createElement('div');
  altBilgi.className = 'oneri-alt';

  const gonderen = document.createElement('span');
  gonderen.textContent = `Öneren: ${oneri.eposta}`;

  const tarih = document.createElement('span');
  tarih.textContent = oneri.tarih || '';

  altBilgi.append(gonderen, tarih);
  kart.append(kategoriEtiketi, baslik, yazar, notMetni, altBilgi);

  return kart;
}

function onerileriListele() {
  const listeEl = document.getElementById('oneri-listesi');
  const durumEl = document.getElementById('oneri-durum');
  if (!listeEl) {
    return;
  }

  const oneriler = onerileriOku();
  if (oneriler.length === 0) {
    listeEl.replaceChildren();
    durumMesajiGoster(
      durumEl,
      'Henüz topluluk önerisi bulunmuyor. İlk kitabı siz önerin!'
    );
    return;
  }

  const parca = document.createDocumentFragment();
  oneriler.forEach((oneri) => {
    parca.appendChild(oneriKartiOlustur(oneri));
  });

  listeEl.replaceChildren(parca);
  durumMesajiGoster(
    durumEl,
    `Topluluk tarafından paylaşılan ${oneriler.length} kitap önerisi listeleniyor.`
  );
}

function oneriSayfasiniBaslat() {
  const form = document.getElementById('oneri-formu');
  if (!form) {
    return;
  }

  const kitapAdiAlani = document.getElementById('kitap-adi');
  const yazarAdiAlani = document.getElementById('yazar-adi');
  const kategoriAlani = document.getElementById('oneri-kategori');
  const epostaAlani = document.getElementById('kullanici-eposta');
  const notAlani = document.getElementById('oneri-notu');
  const bildirimAlani = document.getElementById('form-bildirim');

  const formAlanlari = [
    kitapAdiAlani,
    yazarAdiAlani,
    kategoriAlani,
    epostaAlani,
    notAlani
  ].filter(Boolean);

  formAlanlari.forEach((alan) => {
    const olayAdi = alan.tagName === 'SELECT' ? 'change' : 'input';
    alan.addEventListener(olayAdi, () => {
      if (alan.classList.contains('hatali')) {
        alaniDogrula(alan);
      }
    });
  });

  onerileriListele();

  form.addEventListener('submit', (olay) => {
    olay.preventDefault();

    let ilkHataliAlan = null;
    let formGecerli = true;

    formAlanlari.forEach((alan) => {
      const gecerli = alaniDogrula(alan);
      if (!gecerli) {
        formGecerli = false;
        if (!ilkHataliAlan) {
          ilkHataliAlan = alan;
        }
      }
    });

    if (!formGecerli) {
      if (bildirimAlani) {
        bildirimAlani.className = 'hatali';
        bildirimAlani.textContent = 'Lütfen formdaki hatalı alanları düzeltiniz.';
      }
      if (ilkHataliAlan) {
        ilkHataliAlan.focus();
      }
      return;
    }

    const yeniOneri = {
      id: Date.now(),
      baslik: kitapAdiAlani.value.trim(),
      yazar: yazarAdiAlani.value.trim(),
      kategori: kategoriAlani.value,
      eposta: epostaAlani.value.trim(),
      not: notAlani.value.trim(),
      tarih: new Date().toLocaleDateString('tr-TR'),
      yil: new Date().getFullYear(),
      sayfa: 0,
      puan: 4.5,
      kapak: '',
      toplulukOnerisi: true
    };

    const mevcutOneriler = onerileriOku();
    mevcutOneriler.unshift(yeniOneri);
    depoyaYaz(ONERI_ANAHTARI, mevcutOneriler);

    form.reset();
    formAlanlari.forEach((alan) => alanHatasiAyarla(alan, ''));

    if (bildirimAlani) {
      bildirimAlani.className = 'basarili';
      bildirimAlani.textContent =
        'Teşekkürler! Kitap öneriniz kaydedildi ve listeye eklendi.';
    }

    onerileriListele();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  temayiBaslat();
  mobilMenuyuBaslat();
  favorileriYukle();

  anaSayfayiBaslat();
  katalogSayfasiniBaslat();
  oneriSayfasiniBaslat();
});
