'use strict';

const TEMA_ANAHTARI = 'kitaprotasi_tema';
const FAVORI_ANAHTARI = 'kitaprotasi_favoriler';
const ONERI_ANAHTARI = 'kitaprotasi_oneriler';
const DURUM_ANAHTARI = 'kitaprotasi_durumlar';
const PUAN_ANAHTARI = 'kitaprotasi_puanlar';
const ALINTI_ANAHTARI = 'kitaprotasi_alintilar';
const HEDEF_ANAHTARI = 'kitaprotasi_hedef';
const VARSAYILAN_HEDEF = 12;
const GECERLI_DURUMLAR = ['Okuyacağım', 'Okuyorum', 'Okudum'];
const VERI_YOLU = 'data/kitaplar.json';
const EPOSTA_DESENI = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const KATEGORI_TEMALARI = {
  'Tümü': 'tumu',
  'Dünya Klasikleri': 'klasikler',
  'Türk Edebiyatı': 'turk-edebiyati',
  'Bilim Kurgu & Fantastik': 'fantastik',
  'Tarih & Biyografi': 'tarih',
  'Felsefe & Psikoloji': 'felsefe',
  'Bilim & Teknoloji': 'bilim',
  'Kişisel Gelişim': 'kisisel-gelisim'
};

const durum = {
  tumKitaplar: [],
  favoriler: [],
  okumaDurumlari: {},
  kisiselPuanlar: {},
  alintilar: [],
  yillikHedef: VARSAYILAN_HEDEF,
  aramaMetni: '',
  seciliKategori: 'Tümü',
  seciliDurum: 'Tümü',
  sadeceFavoriler: false,
  siralama: 'varsayilan',
  aktifModalKitap: null,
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

function kisiselVerileriYukle() {
  const kayitliFavoriler = depodanOku(FAVORI_ANAHTARI, []);
  durum.favoriler = Array.isArray(kayitliFavoriler)
    ? kayitliFavoriler.map((id) => Number(id)).filter((id) => !Number.isNaN(id))
    : [];

  const kayitliDurumlar = depodanOku(DURUM_ANAHTARI, {});
  if (kayitliDurumlar && typeof kayitliDurumlar === 'object' && !Array.isArray(kayitliDurumlar)) {
    const temizDurumlar = {};
    Object.entries(kayitliDurumlar).forEach(([anahtar, deger]) => {
      if (GECERLI_DURUMLAR.includes(deger)) {
        temizDurumlar[String(anahtar)] = deger;
      }
    });
    durum.okumaDurumlari = temizDurumlar;
  } else {
    durum.okumaDurumlari = {};
  }

  const kayitliPuanlar = depodanOku(PUAN_ANAHTARI, {});
  if (kayitliPuanlar && typeof kayitliPuanlar === 'object' && !Array.isArray(kayitliPuanlar)) {
    const temizPuanlar = {};
    Object.entries(kayitliPuanlar).forEach(([anahtar, kayit]) => {
      if (kayit && typeof kayit === 'object') {
        const puanSayi = Number(kayit.puan);
        const gecerliPuan =
          Number.isInteger(puanSayi) && puanSayi >= 1 && puanSayi <= 5 ? puanSayi : 0;
        const notMetni = typeof kayit.not === 'string' ? kayit.not : '';
        if (gecerliPuan > 0 || notMetni !== '') {
          temizPuanlar[String(anahtar)] = { puan: gecerliPuan, not: notMetni };
        }
      }
    });
    durum.kisiselPuanlar = temizPuanlar;
  } else {
    durum.kisiselPuanlar = {};
  }

  const kayitliAlintilar = depodanOku(ALINTI_ANAHTARI, []);
  durum.alintilar = Array.isArray(kayitliAlintilar)
    ? kayitliAlintilar.filter(
        (oge) =>
          oge &&
          typeof oge === 'object' &&
          typeof oge.alinti === 'string' &&
          oge.alinti.trim() !== ''
      )
    : [];

  const kayitliHedef = Number(depodanOku(HEDEF_ANAHTARI, VARSAYILAN_HEDEF));
  durum.yillikHedef =
    Number.isInteger(kayitliHedef) && kayitliHedef >= 1 && kayitliHedef <= 365
      ? kayitliHedef
      : VARSAYILAN_HEDEF;
}

function kitapDurumuGetir(kitapId) {
  return durum.okumaDurumlari[String(kitapId)] || '';
}

function kitapDurumuAyarla(kitapId, yeniDurum) {
  const anahtar = String(kitapId);
  if (!yeniDurum || durum.okumaDurumlari[anahtar] === yeniDurum) {
    delete durum.okumaDurumlari[anahtar];
  } else if (GECERLI_DURUMLAR.includes(yeniDurum)) {
    durum.okumaDurumlari[anahtar] = yeniDurum;
  }
  depoyaYaz(DURUM_ANAHTARI, durum.okumaDurumlari);
}

function kisiselPuanGetir(kitapId) {
  return durum.kisiselPuanlar[String(kitapId)] || { puan: 0, not: '' };
}

function kisiselPuanKaydet(kitapId, yeniPuan) {
  const anahtar = String(kitapId);
  const mevcut = kisiselPuanGetir(kitapId);
  const gecerliPuan = yeniPuan >= 1 && yeniPuan <= 5 ? yeniPuan : 0;

  if (gecerliPuan === 0 && mevcut.not === '') {
    delete durum.kisiselPuanlar[anahtar];
  } else {
    durum.kisiselPuanlar[anahtar] = { puan: gecerliPuan, not: mevcut.not };
  }
  depoyaYaz(PUAN_ANAHTARI, durum.kisiselPuanlar);
}

function kisiselNotKaydet(kitapId, yeniNot) {
  const anahtar = String(kitapId);
  const mevcut = kisiselPuanGetir(kitapId);
  const temizNot = yeniNot.trim();

  if (mevcut.puan === 0 && temizNot === '') {
    delete durum.kisiselPuanlar[anahtar];
  } else {
    durum.kisiselPuanlar[anahtar] = { puan: mevcut.puan, not: temizNot };
  }
  depoyaYaz(PUAN_ANAHTARI, durum.kisiselPuanlar);
}

function durumRozetSinifiGetir(okumaDurumu) {
  if (okumaDurumu === 'Okuyacağım') {
    return 'durum-rozeti-okuyacagim';
  }
  if (okumaDurumu === 'Okuyorum') {
    return 'durum-rozeti-okuyorum';
  }
  if (okumaDurumu === 'Okudum') {
    return 'durum-rozeti-okudum';
  }
  return '';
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
  rutinIstatistikleriniGuncelle();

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

  const etiketSatiri = document.createElement('div');
  etiketSatiri.className = 'kart-etiketler';

  const kategoriEtiketi = document.createElement('span');
  kategoriEtiketi.className = 'kategori-etiketi';
  kategoriEtiketi.textContent = kitap.toplulukOnerisi
    ? `${kitap.kategori} • Öneri`
    : kitap.kategori;
  etiketSatiri.appendChild(kategoriEtiketi);

  const okumaDurumu = kitapDurumuGetir(kitap.id);
  if (okumaDurumu) {
    const durumRozeti = document.createElement('span');
    durumRozeti.className = `durum-rozeti ${durumRozetSinifiGetir(okumaDurumu)}`;
    durumRozeti.textContent = okumaDurumu;
    etiketSatiri.appendChild(durumRozeti);
  }

  const baslik = document.createElement('h3');
  baslik.className = 'kart-baslik';
  baslik.textContent = kitap.baslik;

  const yazar = document.createElement('p');
  yazar.className = 'kart-yazar yazar';
  yazar.textContent = kitap.yazar;

  govde.append(etiketSatiri, baslik, yazar);

  const kisiselKayit = kisiselPuanGetir(kitap.id);
  if (kisiselKayit.puan > 0) {
    const kisiselPuanEl = document.createElement('p');
    kisiselPuanEl.className = 'kisisel-puan-etiketi';
    kisiselPuanEl.textContent = `Senin Puanın: ★ ${kisiselKayit.puan}/5`;
    govde.appendChild(kisiselPuanEl);
  }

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
  govde.appendChild(meta);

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

/* Ana Sayfa: Canlı Okuma Hedefi, İstatistikler ve Alıntı Defteri */
function favoriTurHesapla() {
  if (durum.tumKitaplar.length === 0) {
    return 'Henüz belirlenmedi';
  }

  const kategoriSayaclari = {};
  durum.tumKitaplar.forEach((kitap) => {
    const okunduMu = kitapDurumuGetir(kitap.id) === 'Okudum';
    const favori = favoriMi(kitap.id);
    if (okunduMu || favori) {
      kategoriSayaclari[kitap.kategori] = (kategoriSayaclari[kitap.kategori] || 0) + 1;
    }
  });

  const siraliTurler = Object.entries(kategoriSayaclari).sort((a, b) => b[1] - a[1]);
  return siraliTurler.length > 0 ? siraliTurler[0][0] : 'Henüz belirlenmedi';
}

function rutinIstatistikleriniGuncelle() {
  const okudumSayisiEl = document.getElementById('okudum-sayisi');
  const okuyorumSayisiEl = document.getElementById('okuyorum-sayisi');
  const okuyacagimSayisiEl = document.getElementById('okuyacagim-sayisi');
  const hedefDegerEl = document.getElementById('hedef-deger');
  const hedefYuzdeEl = document.getElementById('hedef-yuzde-metni');
  const hedefDolguEl = document.getElementById('hedef-cubuk-dolgu');
  const favoriTurEl = document.getElementById('favori-tur-degeri');

  if (!okudumSayisiEl && !hedefDegerEl) {
    return;
  }

  const degerler = Object.values(durum.okumaDurumlari);
  const okudumSayisi = degerler.filter((d) => d === 'Okudum').length;
  const okuyorumSayisi = degerler.filter((d) => d === 'Okuyorum').length;
  const okuyacagimSayisi = degerler.filter((d) => d === 'Okuyacağım').length;

  if (okudumSayisiEl) {
    okudumSayisiEl.textContent = String(okudumSayisi);
  }
  if (okuyorumSayisiEl) {
    okuyorumSayisiEl.textContent = String(okuyorumSayisi);
  }
  if (okuyacagimSayisiEl) {
    okuyacagimSayisiEl.textContent = String(okuyacagimSayisi);
  }

  const hedef = durum.yillikHedef;
  const yuzde = hedef > 0 ? Math.min(100, Math.round((okudumSayisi / hedef) * 100)) : 0;

  if (hedefDegerEl) {
    hedefDegerEl.textContent = String(hedef);
  }
  if (hedefYuzdeEl) {
    hedefYuzdeEl.textContent = `${okudumSayisi} / ${hedef} kitap (%${yuzde})`;
  }
  if (hedefDolguEl) {
    hedefDolguEl.style.setProperty('--hedef-yuzde', `${yuzde}%`);
  }
  if (favoriTurEl) {
    favoriTurEl.textContent = favoriTurHesapla();
  }
}

async function metniPanoyaKopyala(metin, buton) {
  const oncekiMetin = buton.textContent;
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(metin);
      buton.textContent = 'Kopyalandı ✓';
    } else {
      buton.textContent = 'Pano Desteklenmiyor';
    }
  } catch (hata) {
    buton.textContent = 'Kopyalanamadı';
  }

  window.setTimeout(() => {
    buton.textContent = oncekiMetin;
  }, 1600);
}

function alintiSil(alintiId) {
  durum.alintilar = durum.alintilar.filter((oge) => oge.id !== alintiId);
  depoyaYaz(ALINTI_ANAHTARI, durum.alintilar);
  alintiDefteriniListele();
}

function alintiOgesiOlustur(kayit) {
  const kart = document.createElement('article');
  kart.className = 'alinti-oge';

  const soz = document.createElement('blockquote');
  soz.className = 'alinti-soz';
  soz.textContent = `“${kayit.alinti}”`;

  const kaynak = document.createElement('p');
  kaynak.className = 'alinti-kaynak';
  kaynak.textContent = kayit.sayfa
    ? `${kayit.kitapBaslik} • s. ${kayit.sayfa}`
    : kayit.kitapBaslik;

  const eylemler = document.createElement('div');
  eylemler.className = 'alinti-eylemler';

  const kopyalaBtn = document.createElement('button');
  kopyalaBtn.type = 'button';
  kopyalaBtn.className = 'alinti-islem-btn';
  kopyalaBtn.textContent = 'Kopyala';
  const panoyaMetin = kayit.sayfa
    ? `"${kayit.alinti}" — ${kayit.kitapBaslik} (s. ${kayit.sayfa})`
    : `"${kayit.alinti}" — ${kayit.kitapBaslik}`;
  kopyalaBtn.addEventListener('click', () => {
    metniPanoyaKopyala(panoyaMetin, kopyalaBtn);
  });

  const silBtn = document.createElement('button');
  silBtn.type = 'button';
  silBtn.className = 'alinti-islem-btn alinti-sil-btn';
  silBtn.textContent = 'Sil';
  silBtn.addEventListener('click', () => alintiSil(kayit.id));

  eylemler.append(kopyalaBtn, silBtn);
  kart.append(soz, kaynak, eylemler);

  return kart;
}

function alintiDefteriniListele() {
  const listeEl = document.getElementById('alinti-defteri-listesi');
  const durumEl = document.getElementById('alinti-durum');
  if (!listeEl) {
    return;
  }

  if (durum.alintilar.length === 0) {
    listeEl.replaceChildren();
    durumMesajiGoster(
      durumEl,
      'Henüz kayıtlı alıntınız yok. Katalogdaki bir kitabın detayından beğendiğiniz cümleleri kaydedebilirsiniz.'
    );
    return;
  }

  const parca = document.createDocumentFragment();
  durum.alintilar.slice(0, 8).forEach((kayit) => {
    parca.appendChild(alintiOgesiOlustur(kayit));
  });

  listeEl.replaceChildren(parca);
  durumMesajiGoster(
    durumEl,
    `Defterinizde toplam ${durum.alintilar.length} alıntı kayıtlı.`
  );
}

function hedefKontrolleriniBaslat() {
  const azaltBtn = document.getElementById('hedef-azalt-btn');
  const artirBtn = document.getElementById('hedef-artir-btn');

  if (azaltBtn) {
    azaltBtn.addEventListener('click', () => {
      if (durum.yillikHedef > 1) {
        durum.yillikHedef -= 1;
        depoyaYaz(HEDEF_ANAHTARI, durum.yillikHedef);
        rutinIstatistikleriniGuncelle();
      }
    });
  }

  if (artirBtn) {
    artirBtn.addEventListener('click', () => {
      if (durum.yillikHedef < 365) {
        durum.yillikHedef += 1;
        depoyaYaz(HEDEF_ANAHTARI, durum.yillikHedef);
        rutinIstatistikleriniGuncelle();
      }
    });
  }
}

async function anaSayfayiBaslat() {
  const listeEl = document.getElementById('one-cikan-listesi');
  if (!listeEl) {
    return;
  }

  const durumEl = document.getElementById('anasayfa-durum');
  durumMesajiGoster(durumEl, 'Haftanın seçkisi yükleniyor...');
  favoriSayaclariniGuncelle();
  hedefKontrolleriniBaslat();
  rutinIstatistikleriniGuncelle();
  alintiDefteriniListele();

  try {
    durum.tumKitaplar = await kitaplariGetir();
    favoriSayaclariniGuncelle();
    rutinIstatistikleriniGuncelle();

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
function modalDurumButonlariniGuncelle(seciliDurum) {
  const durumButonlari = document.querySelectorAll('#modal-durum-butonlari .modal-durum-btn');
  durumButonlari.forEach((btn) => {
    const aktifMi = btn.getAttribute('data-durum') === seciliDurum;
    btn.classList.toggle('aktif', aktifMi);
    btn.setAttribute('aria-pressed', String(aktifMi));
  });
}

function modalYildizlariGuncelle(puan) {
  const yildizButonlari = document.querySelectorAll('#modal-yildizlar .yildiz-btn');
  const puanMetniEl = document.getElementById('modal-puan-metni');

  yildizButonlari.forEach((btn) => {
    const deger = Number(btn.getAttribute('data-yildiz'));
    const aktifDolu = deger <= puan;
    const tamSecili = deger === puan;
    btn.classList.toggle('secili', aktifDolu);
    btn.setAttribute('aria-pressed', String(tamSecili));
  });

  if (puanMetniEl) {
    puanMetniEl.textContent =
      puan > 0 ? `Senin Puanın: ★ ${puan}/5` : 'Henüz puanlanmadı';
  }
}

function modalBildirimGoster(eleman, metin, hataMi = false) {
  if (!eleman) {
    return;
  }
  eleman.textContent = metin;
  eleman.classList.toggle('basarili', !hataMi && metin !== '');
  eleman.classList.toggle('hatali', hataMi && metin !== '');
}

function modalAc(kitap) {
  const modal = document.getElementById('detay-modal');
  const kapakAlani = document.getElementById('modal-kapak-alani');
  const baslik = document.getElementById('modal-baslik');
  const yazar = document.getElementById('modal-yazar');
  const meta = document.getElementById('modal-meta');
  const ozet = document.getElementById('modal-ozet');
  const kapatBtn = document.getElementById('modal-kapat');
  const notGirdisi = document.getElementById('kisisel-not-girdisi');
  const notBildirim = document.getElementById('modal-not-bildirim');
  const alintiMetni = document.getElementById('alinti-metni');
  const alintiSayfa = document.getElementById('alinti-sayfa');
  const alintiBildirim = document.getElementById('modal-alinti-bildirim');

  if (!modal || !kapakAlani || !baslik || !yazar || !meta || !ozet) {
    return;
  }

  durum.aktifModalKitap = kitap;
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

  const mevcutDurum = kitapDurumuGetir(kitap.id);
  modalDurumButonlariniGuncelle(mevcutDurum);

  const mevcutKisisel = kisiselPuanGetir(kitap.id);
  modalYildizlariGuncelle(mevcutKisisel.puan);

  if (notGirdisi) {
    notGirdisi.value = mevcutKisisel.not;
  }
  modalBildirimGoster(notBildirim, '');

  if (alintiMetni) {
    alintiMetni.value = '';
  }
  if (alintiSayfa) {
    alintiSayfa.value = '';
  }
  modalBildirimGoster(alintiBildirim, '');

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
  durum.aktifModalKitap = null;
  if (durum.sonOdaklanan && typeof durum.sonOdaklanan.focus === 'function') {
    durum.sonOdaklanan.focus();
  }
  durum.sonOdaklanan = null;
}

function modaliBaslat() {
  const modal = document.getElementById('detay-modal');
  const kapatBtn = document.getElementById('modal-kapat');
  const durumGrubu = document.getElementById('modal-durum-butonlari');
  const yildizGrubu = document.getElementById('modal-yildizlar');
  const notKaydetBtn = document.getElementById('kisisel-not-kaydet');
  const notGirdisi = document.getElementById('kisisel-not-girdisi');
  const notBildirim = document.getElementById('modal-not-bildirim');
  const alintiFormu = document.getElementById('modal-alinti-formu');
  const alintiMetni = document.getElementById('alinti-metni');
  const alintiSayfa = document.getElementById('alinti-sayfa');
  const alintiBildirim = document.getElementById('modal-alinti-bildirim');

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

  if (durumGrubu) {
    durumGrubu.querySelectorAll('.modal-durum-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!durum.aktifModalKitap) {
          return;
        }
        const secilen = btn.getAttribute('data-durum');
        kitapDurumuAyarla(durum.aktifModalKitap.id, secilen);
        modalDurumButonlariniGuncelle(kitapDurumuGetir(durum.aktifModalKitap.id));
        kataloguFiltreleVeListele();
      });
    });
  }

  if (yildizGrubu) {
    yildizGrubu.querySelectorAll('.yildiz-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!durum.aktifModalKitap) {
          return;
        }
        const secilenYildiz = Number(btn.getAttribute('data-yildiz'));
        const mevcut = kisiselPuanGetir(durum.aktifModalKitap.id).puan;
        const yeniPuan = mevcut === secilenYildiz ? 0 : secilenYildiz;
        kisiselPuanKaydet(durum.aktifModalKitap.id, yeniPuan);
        modalYildizlariGuncelle(yeniPuan);
        kataloguFiltreleVeListele();
      });
    });
  }

  if (notKaydetBtn && notGirdisi) {
    notKaydetBtn.addEventListener('click', () => {
      if (!durum.aktifModalKitap) {
        return;
      }
      kisiselNotKaydet(durum.aktifModalKitap.id, notGirdisi.value);
      const temiz = notGirdisi.value.trim();
      modalBildirimGoster(
        notBildirim,
        temiz === '' ? 'Kişisel not temizlendi.' : 'Kişisel notunuz kaydedildi.'
      );
    });
  }

  if (alintiFormu && alintiMetni) {
    alintiFormu.addEventListener('submit', (olay) => {
      olay.preventDefault();
      if (!durum.aktifModalKitap) {
        return;
      }

      const metin = alintiMetni.value.trim();
      if (metin === '') {
        modalBildirimGoster(alintiBildirim, 'Lütfen boş olmayan bir alıntı yazınız.', true);
        alintiMetni.focus();
        return;
      }

      const sayfaDegeri = alintiSayfa ? Number(alintiSayfa.value) : 0;
      const gecerliSayfa =
        Number.isInteger(sayfaDegeri) && sayfaDegeri > 0 ? sayfaDegeri : null;

      const yeniAlinti = {
        id: Date.now(),
        kitapId: durum.aktifModalKitap.id,
        kitapBaslik: durum.aktifModalKitap.baslik,
        yazar: durum.aktifModalKitap.yazar,
        alinti: metin,
        sayfa: gecerliSayfa,
        tarih: new Date().toLocaleDateString('tr-TR')
      };

      durum.alintilar.unshift(yeniAlinti);
      depoyaYaz(ALINTI_ANAHTARI, durum.alintilar);

      alintiMetni.value = '';
      if (alintiSayfa) {
        alintiSayfa.value = '';
      }
      modalBildirimGoster(
        alintiBildirim,
        'Alıntınız Alıntı Defterine kaydedildi.'
      );
    });
  }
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
    const kitapDurumu = kitapDurumuGetir(kitap.id);
    const okumaDurumuEslesiyor =
      durum.seciliDurum === 'Tümü' ||
      (durum.seciliDurum === 'Durum Atanmamış'
        ? kitapDurumu === ''
        : kitapDurumu === durum.seciliDurum);
    const baslikKucuk = kitap.baslik.toLocaleLowerCase('tr-TR');
    const yazarKucuk = kitap.yazar.toLocaleLowerCase('tr-TR');
    const aramaEslesiyor =
      aranan === '' || baslikKucuk.includes(aranan) || yazarKucuk.includes(aranan);

    return (
      kategoriEslesiyor &&
      favoriEslesiyor &&
      okumaDurumuEslesiyor &&
      aramaEslesiyor
    );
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

function kategoriTemasiniUygula(kategori) {
  const temaAnahtari = KATEGORI_TEMALARI[kategori] || 'tumu';
  document.body.setAttribute('data-kategori-tema', temaAnahtari);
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
  const durumFiltresi = document.getElementById('durum-filtresi');
  const siralaSecici = document.getElementById('sirala-secici');

  modaliBaslat();
  durumMesajiGoster(durumEl, 'Kitap kataloğu yükleniyor...');

  if (aramaKutusu) {
    aramaKutusu.addEventListener('input', (olay) => {
      durum.aramaMetni = olay.target.value;
      kataloguFiltreleVeListele();
    });
  }

  const urlParametreleri = new URLSearchParams(window.location.search);
  const urlKategori = urlParametreleri.get('kategori');

  if (kategoriGrubu) {
    const kategoriButonlari = kategoriGrubu.querySelectorAll('button[data-kategori]');
    if (urlKategori) {
      const eslesenButon = Array.from(kategoriButonlari).find(
        (btn) => btn.getAttribute('data-kategori') === urlKategori
      );
      if (eslesenButon) {
        durum.seciliKategori = urlKategori;
        kategoriButonlari.forEach((digerBtn) => {
          const secili = digerBtn === eslesenButon;
          digerBtn.classList.toggle('aktif', secili);
          digerBtn.setAttribute('aria-pressed', String(secili));
        });
      }
    }

    kategoriTemasiniUygula(durum.seciliKategori);

    kategoriButonlari.forEach((buton) => {
      buton.addEventListener('click', () => {
        durum.seciliKategori = buton.getAttribute('data-kategori') || 'Tümü';
        kategoriButonlari.forEach((digerBtn) => {
          const secili = digerBtn === buton;
          digerBtn.classList.toggle('aktif', secili);
          digerBtn.setAttribute('aria-pressed', String(secili));
        });
        kategoriTemasiniUygula(durum.seciliKategori);
        kataloguFiltreleVeListele();
      });
    });
  } else {
    kategoriTemasiniUygula(durum.seciliKategori);
  }

  if (favoriFiltreBtn) {
    favoriFiltreBtn.addEventListener('click', () => {
      durum.sadeceFavoriler = !durum.sadeceFavoriler;
      favoriFiltreBtn.setAttribute('aria-pressed', String(durum.sadeceFavoriler));
      kataloguFiltreleVeListele();
    });
  }

  if (durumFiltresi) {
    durumFiltresi.addEventListener('change', (olay) => {
      durum.seciliDurum = olay.target.value;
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
  kisiselVerileriYukle();

  anaSayfayiBaslat();
  katalogSayfasiniBaslat();
  oneriSayfasiniBaslat();
});
