'use strict';

const TEMA_ANAHTARI = 'kitaprotasi_tema';
const DIL_ANAHTARI = 'kitaprotasi_dil';
const FAVORI_ANAHTARI = 'kitaprotasi_favoriler';
const ONERI_ANAHTARI = 'kitaprotasi_oneriler';
const DURUM_ANAHTARI = 'kitaprotasi_durumlar';
const PUAN_ANAHTARI = 'kitaprotasi_puanlar';
const ALINTI_ANAHTARI = 'kitaprotasi_alintilar';
const HEDEF_ANAHTARI = 'kitaprotasi_hedef';
const VARSAYILAN_HEDEF = 12;
const GECERLI_DURUMLAR = ['Okuyacağım', 'Okuyorum', 'Okudum'];
const VERI_YOLU = 'data/kitaplar.json';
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

const YEDEK_KITAPLAR = [
  {
    id: 1,
    baslik: 'Suç ve Ceza',
    yazar: 'Fyodor Dostoyevski',
    kategori: 'Dünya Klasikleri',
    yil: 1866,
    sayfa: 687,
    puan: 4.9,
    kapak: '',
    ozet: 'Yoksulluk içinde yaşayan hukuk öğrencisi Raskolnikov, üstün bireylerin ahlaki sınırları aşabileceğine inanarak işlediği cinayetin ardından derin bir vicdan muhasebesine sürüklenir. Suçluluk duygusuyla örülen psikolojik gerilim, insan ruhunun en karanlık ve en kırılgan köşelerini gözler önüne serer. Kefaret ve merhamet arayışını etkileyici bir anlatımla işleyen roman, edebiyat tarihinin en güçlü karakter çözümlemelerinden birini sunar.'
  },
  {
    id: 2,
    baslik: '1984',
    yazar: 'George Orwell',
    kategori: 'Dünya Klasikleri',
    yil: 1949,
    sayfa: 328,
    puan: 4.9,
    kapak: '',
    ozet: 'Sürekli gözetim altında tutulan totaliter Okyanusya toplumunda Winston Smith, geçmişi ve gerçeği yeniden yazan rejime karşı kendi zihninde sessiz bir direniş başlatır. Dilin daraltıldığı, düşüncenin suç sayıldığı bu karanlık düzende bireysel özgürlük arayışı ağır bedeller doğurur. Orwell, otoriterleşmenin ve propaganda mekanizmalarının toplumsal hafızayı nasıl şekillendirdiğini sarsıcı bir öngörüyle anlatır.'
  },
  {
    id: 3,
    baslik: 'Sefiller',
    yazar: 'Victor Hugo',
    kategori: 'Dünya Klasikleri',
    yil: 1862,
    sayfa: 1463,
    puan: 4.8,
    kapak: '',
    ozet: 'Bir somun ekmek çaldığı için yıllarca kürek mahkûmu edilen Jean Valjean, tahliyesinin ardından gördüğü beklenmedik bir iyilikle hayatını baştan kurmaya karar verir. On dokuzuncu yüzyıl Fransa\'sının toplumsal adaletsizlikleri, yoksulluğu ve devrim sancıları arasında farklı sınıflardan karakterlerin kaderleri kesişir. Roman, katı yasa anlayışı ile insan vicdanı arasındaki çatışmayı destansı bir solukla ele alır.'
  },
  {
    id: 4,
    baslik: 'Kürk Mantolu Madonna',
    yazar: 'Sabahattin Ali',
    kategori: 'Türk Edebiyatı',
    yil: 1943,
    sayfa: 160,
    puan: 4.9,
    kapak: '',
    ozet: 'Dış dünyaya kapalı ve sessiz bir memur olan Raif Efendi\'nin ölümünün ardından ortaya çıkan siyah kaplı defteri, gençlik yıllarında Berlin\'de yaşadığı derin aşkı gün yüzüne çıkarır. Bir sanat galerisindeki otoportre ile başlayan tanışıklık, iki yalnız ruhun kırılgan bağını unutulmaz bir hikâyeye dönüştürür. Eser, insanın iç dünyasında sakladığı duyguları ve yanlış anlaşılmaların bıraktığı kalıcı izleri sade bir duyarlılıkla aktarır.'
  },
  {
    id: 5,
    baslik: 'Saatleri Ayarlama Enstitüsü',
    yazar: 'Ahmet Hamdi Tanpınar',
    kategori: 'Türk Edebiyatı',
    yil: 1961,
    sayfa: 382,
    puan: 4.8,
    kapak: '',
    ozet: 'Hayri İrdal\'ın anıları üzerinden ilerleyen roman, geleneksel yaşam biçimi ile hızlı modernleşme arasında sıkışıp kalan toplumun bürokratik yapısını ince bir ironiyle hicveder. Hiçbir somut üretime dayanmayan kurmaca bir kurumun giderek devleşmesi, dönemin zihniyet çatışmalarını görünür kılar. Tanpınar, zaman kavramı etrafında kurduğu bu özgün anlatıda hem güldüren hem de düşündüren bir kültür eleştirisi ortaya koyar.'
  },
  {
    id: 6,
    baslik: 'İnce Memed',
    yazar: 'Yaşar Kemal',
    kategori: 'Türk Edebiyatı',
    yil: 1955,
    sayfa: 436,
    puan: 4.9,
    kapak: '',
    ozet: 'Çukurova\'nın bereketli topraklarında Abdi Ağa\'nın zulmüne boyun eğmeyen genç Memed, sevdiği kızı ve köylülerini korumak için Toros dağlarına çıkar. Adalet arayışı zamanla tüm yörede yankı uyandıran bir başkaldırıya dönüşürken, doğanın görkemi anlatıya ayrı bir canlılık katar. Yaşar Kemal, Anadolu insanının direncini ve onur mücadelesini şiirsel bir halk diliyle ölümsüzleştirir.'
  },
  {
    id: 7,
    baslik: 'Dune',
    yazar: 'Frank Herbert',
    kategori: 'Bilim Kurgu & Fantastik',
    yil: 1965,
    sayfa: 712,
    puan: 4.8,
    kapak: '',
    ozet: 'Evrendeki en değerli madde olan baharatın tek kaynağı çöl gezegeni Arrakis\'in yönetimi Atreides Hanedanı\'na devredildiğinde, genç Paul Atreides kendini amansız bir siyasi komplonun ortasında bulur. Gezegenin zorlu ekolojisi ve yerli halkı Fremenlerin kadim kültürü, Paul\'ün kaderini kökten değiştirir. Herbert; ekoloji, din, güç dengeleri ve insan evrimini ustalıkla harmanlayarak modern bilim kurgunun temel taşlarından birini yaratır.'
  },
  {
    id: 8,
    baslik: 'Vakıf',
    yazar: 'Isaac Asimov',
    kategori: 'Bilim Kurgu & Fantastik',
    yil: 1951,
    sayfa: 255,
    puan: 4.7,
    kapak: '',
    ozet: 'Matematikçi Hari Seldon, geliştirdiği psikotarih bilimi sayesinde Galaktik İmparatorluk\'un kaçınılmaz çöküşünü ve ardından gelecek otuz bin yıllık karanlık çağı önceden hesaplar. Bu yıkım sürecini kısaltmak ve insanlığın bilgi birikimini korumak amacıyla galaksinin ucunda bir Vakıf kurulur. Asimov, kaba kuvvet yerine bilimsel öngörünün, ticaretin ve diplomasinin tarihin akışını nasıl yönlendirebileceğini sürükleyici bir kurguyla işler.'
  },
  {
    id: 9,
    baslik: 'Yüzüklerin Efendisi: Yüzük Kardeşliği',
    yazar: 'J.R.R. Tolkien',
    kategori: 'Bilim Kurgu & Fantastik',
    yil: 1954,
    sayfa: 492,
    puan: 5.0,
    kapak: '',
    ozet: 'Shire\'ın huzurlu topraklarında yaşayan hobbit Frodo Baggins, Orta Dünya\'nın kaderini belirleyecek Tek Yüzük\'ü yok etme görevini üstlenmek zorunda kalır. Farklı ırklardan dokuz yol arkadaşının oluşturduğu Kardeşlik, Karanlık Lord Sauron\'un güçlerine karşı tehlikelerle dolu bir yolculuğa çıkar. Tolkien, kendi mitolojisi ve dilleriyle inşa ettiği bu evrende dostluk, fedakârlık ve umut temalarını görkemli bir biçimde işler.'
  },
  {
    id: 10,
    baslik: 'Nutuk',
    yazar: 'Mustafa Kemal Atatürk',
    kategori: 'Tarih & Biyografi',
    yil: 1927,
    sayfa: 589,
    puan: 5.0,
    kapak: '',
    ozet: 'Mustafa Kemal Atatürk, 1919\'da Samsun\'a çıkışından Cumhuriyet\'in ilanına ve sonrasındaki inkılaplara uzanan kritik dönemi resmi belgeler eşliğinde birinci ağızdan anlatır. Millî Mücadele\'nin askerî, siyasi ve diplomatik safhalarını tüm ayrıntılarıyla aktaran eser, yeni bir devletin kuruluş felsefesini ortaya koyar. Tarihî bir birinci el kaynak niteliği taşıyan bu hitabe, bağımsızlık iradesinin ve çağdaşlaşma hedefinin temel belgesidir.'
  },
  {
    id: 11,
    baslik: 'Sapiens: Hayvanlardan Tanrılara',
    yazar: 'Yuval Noah Harari',
    kategori: 'Tarih & Biyografi',
    yil: 2011,
    sayfa: 456,
    puan: 4.7,
    kapak: '',
    ozet: 'Homo sapiens\'in sıradan bir canlı türünden gezegenin egemen gücüne dönüşme serüveni Bilişsel, Tarım ve Bilimsel Devrimler ekseninde incelenir. Ortak kurgular etrafında büyük kitleler hâlinde iş birliği yapabilme becerisinin para, imparatorluk ve din gibi kavramları nasıl doğurduğu anlatılır. Harari, insanlık tarihine alışılmışın dışında sorular yönelterek bugünkü uygarlığımızı eleştirel bir mercekle değerlendirir.'
  },
  {
    id: 12,
    baslik: 'Tüfek, Mikrop ve Çelik',
    yazar: 'Jared Diamond',
    kategori: 'Tarih & Biyografi',
    yil: 1997,
    sayfa: 528,
    puan: 4.6,
    kapak: '',
    ozet: 'Farklı kıtalardaki insan topluluklarının tarih boyunca neden birbirinden çok farklı hızlarda geliştiği sorusuna coğrafi ve çevresel etkenler üzerinden yanıt aranır. Evcilleştirilebilir bitki ve hayvan türlerinin dağılımı ile kıta eksenlerinin yönelimi, tarımın yayılmasını ve teknolojik birikimi doğrudan belirlemiştir. Diamond, biyoloji ve antropolojiden yararlanarak dünya tarihindeki güç eşitsizliklerinin biyolojik değil ekolojik kökenli olduğunu savunur.'
  },
  {
    id: 13,
    baslik: 'İnsanın Anlam Arayışı',
    yazar: 'Viktor E. Frankl',
    kategori: 'Felsefe & Psikoloji',
    yil: 1946,
    sayfa: 165,
    puan: 4.8,
    kapak: '',
    ozet: 'İkinci Dünya Savaşı sırasında toplama kamplarında hayatta kalmayı başaran psikiyatr Viktor Frankl, yaşadığı ağır koşullardaki gözlemlerini geliştirmiş olduğu logoterapi kuramıyla birleştirir. En umutsuz anlarda bile insanın acısına bir anlam yükleyebildiği ölçüde ayakta kalabileceğini çarpıcı örneklerle gösterir. Eser, özgür irade, sorumluluk ve içsel direnç üzerine yazılmış en ilham verici psikoloji metinlerinden biridir.'
  },
  {
    id: 14,
    baslik: 'Böyle Buyurdu Zerdüşt',
    yazar: 'Friedrich Nietzsche',
    kategori: 'Felsefe & Psikoloji',
    yil: 1883,
    sayfa: 354,
    puan: 4.6,
    kapak: '',
    ozet: 'Uzun yıllar dağlarda inzivaya çekilen bilge Zerdüşt, edindiği yeni değerleri insanlarla paylaşmak üzere kente iner ve alışılmış kalıpları sarsan konuşmalar yapar. Nietzsche; üstinsan, bengi dönüş ve güç istenci gibi temel kavramlarını alegorik ve şiirsel bir üslupla okuyucuya sunar. Kitap, bireyin kendi değerlerini yaratma cesaretini ve geleneksel ahlak anlayışına yönelik köklü sorgulamayı merkeze alır.'
  },
  {
    id: 15,
    baslik: 'Hızlı ve Yavaş Düşünme',
    yazar: 'Daniel Kahneman',
    kategori: 'Felsefe & Psikoloji',
    yil: 2011,
    sayfa: 528,
    puan: 4.7,
    kapak: '',
    ozet: 'Nobel ödüllü psikolog Daniel Kahneman, insan zihninin karar alma süreçlerini hızlı ve sezgisel çalışan Sistem 1 ile yavaş ve analitik çalışan Sistem 2 üzerinden açıklar. Günlük yaşamda mantıklı davrandığımızı sanırken bilişsel önyargıların ve zihinsel kestirmelerin yargılarımızı nasıl yanılttığını deneylerle kanıtlar. Eser, hem bireysel kararlarımızı hem de davranışsal ekonominin temellerini anlamak için kapsamlı bir rehber sunar.'
  },
  {
    id: 16,
    baslik: 'Kozmos',
    yazar: 'Carl Sagan',
    kategori: 'Bilim & Teknoloji',
    yil: 1980,
    sayfa: 354,
    puan: 4.9,
    kapak: '',
    ozet: 'Carl Sagan, yıldızların doğuşundan Dünya\'daki yaşamın evrimine, Antik İskenderiye Kütüphanesi\'nden uzay sondalarına kadar bilimin büyük yolculuğunu büyüleyici bir dille anlatır. Evrendeki yerimizi sorgularken astronomi, fizik, biyoloji ve tarih arasında güçlü köprüler kurar. Bilimsel merakı herkes için erişilebilir ve heyecan verici kılan kitap, evrene duyulan hayranlığı derinleştirir.'
  },
  {
    id: 17,
    baslik: 'Zamanın Kısa Tarihi',
    yazar: 'Stephen Hawking',
    kategori: 'Bilim & Teknoloji',
    yil: 1988,
    sayfa: 241,
    puan: 4.7,
    kapak: '',
    ozet: 'Evrenin başlangıcı, genişlemesi, kara delikler ve zamanın doğası gibi karmaşık fizik konuları teknik denklemlere boğulmadan sade bir dille ele alınır. Hawking, görelilik kuramı ile kuantum mekaniğini birleştirme çabasının modern kozmolojiyi nasıl şekillendirdiğini adım adım açıklar. Uzay ve zamanın sınırlarına dair temel soruları merak eden okurlar için ufuk açıcı bir popüler bilim klasiğidir.'
  },
  {
    id: 18,
    baslik: 'Bencil Gen',
    yazar: 'Richard Dawkins',
    kategori: 'Bilim & Teknoloji',
    yil: 1976,
    sayfa: 352,
    puan: 4.6,
    kapak: '',
    ozet: 'Richard Dawkins, doğal seçilimin temel biriminin bireyler veya türler değil, kendini kopyalamaya çalışan genler olduğu tezini çarpıcı doğa gözlemleriyle savunur. Canlılar dünyasındaki fedakârlık, iş birliği ve rekabet davranışlarının evrimsel mekanizmalarını gen merkezli bir bakış açısıyla açıklar. Biyoloji literatüründe mem kavramını da ilk kez ortaya atan eser, evrim düşüncesine yepyeni bir perspektif kazandırır.'
  },
  {
    id: 19,
    baslik: 'Atomik Alışkanlıklar',
    yazar: 'James Clear',
    kategori: 'Kişisel Gelişim',
    yil: 2018,
    sayfa: 322,
    puan: 4.8,
    kapak: '',
    ozet: 'Büyük dönüşümlerin anlık kararlar yerine her gün yapılan yüzde birlik küçük iyileştirmelerin birikimiyle gerçekleştiği bilimsel bulgular ışığında gösterilir. İyi alışkanlıkları görünür, çekici, kolay ve tatmin edici hâle getiren pratik dört aşamalı bir sistem sunulur. Clear, hedeflerden ziyade sürdürülebilir sistemler kurmanın uzun vadeli başarıda neden belirleyici olduğunu somut örneklerle açıklar.'
  },
  {
    id: 20,
    baslik: 'Etkili İnsanların 7 Alışkanlığı',
    yazar: 'Stephen R. Covey',
    kategori: 'Kişisel Gelişim',
    yil: 1989,
    sayfa: 374,
    puan: 4.6,
    kapak: '',
    ozet: 'Kısa vadeli teknikler yerine dürüstlük, sorumluluk ve empati gibi kalıcı ilkelere dayanan karakter etiğini merkeze alan bütünsel bir yaklaşım sunulur. Bireyin bağımlılıktan bağımsızlığa ve oradan da sağlıklı karşılıklı bağımlılığa uzanan gelişim süreci yedi temel ilke üzerinden ele alınır. Hem kişisel yaşamda hem de ekip çalışmasında etki alanını büyütmek isteyenler için zamansız bir başucu kaynağıdır.'
  },
  {
    id: 21,
    baslik: 'Akış: Mutluluk Bilimi',
    yazar: 'Mihaly Csikszentmihalyi',
    kategori: 'Kişisel Gelişim',
    yil: 1990,
    sayfa: 317,
    puan: 4.5,
    kapak: '',
    ozet: 'Pozitif psikolojinin öncülerinden Mihaly Csikszentmihalyi, insanın yaptığı işe tamamen odaklanıp zaman duygusunu yitirdiği en verimli ve doyurucu zihin hâlini akış kavramıyla tanımlar. Beceri düzeyi ile zorluk derecesi arasındaki dengenin günlük yaşamda ve çalışma hayatında nasıl kurulabileceği uzun yıllara dayanan araştırmalarla açıklanır. Kitap, gerçek tatminin dışsal ödüllerden değil anlamlı bir uğraş içinde kurulan içsel düzenden doğduğunu gösterir.'
  },
  {
    id: 22,
    baslik: 'Savaş ve Barış',
    yazar: 'Lev Tolstoy',
    kategori: 'Dünya Klasikleri',
    yil: 1869,
    sayfa: 1225,
    puan: 4.9,
    kapak: '',
    ozet: 'Napolyon\'un Rusya seferi sırasında Rus aristokrasisinin kaderlerini izleyen destansı roman, cephedeki kaosu ve salonlardaki entrikaları aynı ustalıkla dokur. Pierre Bezuhov, Andrey Bolkonskiy ve Nataşa Rostova\'nın yaşamları üzerinden tarihin akışında bireyin yerini sorgular. Tolstoy, savaşın yıkıcılığı ile günlük hayatın sade anlamı arasındaki derin gerilimi unutulmaz bir panoramada sunar.'
  },
  {
    id: 23,
    baslik: 'Dönüşüm',
    yazar: 'Franz Kafka',
    kategori: 'Dünya Klasikleri',
    yil: 1915,
    sayfa: 88,
    puan: 4.7,
    kapak: '',
    ozet: 'Sabah uyandığında kendini dev bir böceğe dönüşmüş bulan gezgin satıcı Gregor Samsa, yeni bedeninden çok işine geç kalmanın telaşına düşer. Ailesinin zamanla yabancılaşan bakışları altında küçük odasına hapsedilen Gregor, modern insanın yalnızlığını ve ekonomik fayda üzerine kurulu ilişkileri görünür kılar. Kafka, gerçeküstü bir başlangıcı soğukkanlı ve çarpıcı bir psikolojik gözleme dönüştürür.'
  },
  {
    id: 24,
    baslik: 'Madame Bovary',
    yazar: 'Gustave Flaubert',
    kategori: 'Dünya Klasikleri',
    yil: 1857,
    sayfa: 368,
    puan: 4.6,
    kapak: '',
    ozet: 'Taşra kasabasındaki tekdüze evliliğinden sıkılan Emma Bovary, romantik romanlarda okuduğu görkemli tutkuları gerçek hayatta yakalamaya çalışır. Hayalleri ile çevresinin sığ gerçekliği arasındaki uçurum derinleştikçe hem duygusal hem de maddi bir yıkıma sürüklenir. Flaubert, kusursuz gözlem gücü ve nesnel üslubuyla gerçekçi roman geleneğinin dönüm noktalarından birini kurar.'
  },
  {
    id: 25,
    baslik: 'Monte Kristo Kontu',
    yazar: 'Alexandre Dumas',
    kategori: 'Dünya Klasikleri',
    yil: 1844,
    sayfa: 1152,
    puan: 4.9,
    kapak: '',
    ozet: 'Haksız bir komployla zindana atılan genç denizci Edmond Dantes, on dört yıllık esaretin ardından bilge bir mahkûmun yardımıyla özgürlüğüne ve büyük bir hazineye kavuşur. Gizemli bir soylu kimliğiyle Paris sosyetesine dönerek hayatından çalanlardan sabırla hesap sorar. Dumas, macera, adalet ve bağışlama temalarını soluk kesici bir kurgu içinde birleştirir.'
  },
  {
    id: 26,
    baslik: 'Hayvan Çiftliği',
    yazar: 'George Orwell',
    kategori: 'Dünya Klasikleri',
    yil: 1945,
    sayfa: 152,
    puan: 4.8,
    kapak: '',
    ozet: 'İnsan sahiplerine karşı ayaklanıp eşitlikçi bir düzen kuran çiftlik hayvanları, zamanla yeni yöneticilerin güç tutkusuna yenik düşer. Masalsı bir fabl biçiminde ilerleyen anlatı, devrimci ideallerin nasıl yeni baskı mekanizmalarına dönüşebileceğini keskin bir yergiyle gösterir. Orwell, propaganda dilinin hakikati çarpıtma gücünü her dönem için geçerli bir uyarıyla ortaya koyar.'
  },
  {
    id: 27,
    baslik: 'Tutunamayanlar',
    yazar: 'Oğuz Atay',
    kategori: 'Türk Edebiyatı',
    yil: 1972,
    sayfa: 724,
    puan: 4.9,
    kapak: '',
    ozet: 'Yakın arkadaşı Selim Işık\'ın intiharının ardındaki izleri süren mühendis Turgut Özben, toplumun yerleşik kalıplarıyla uyuşamayan bireylerin iç dünyasına doğru derin bir yolculuğa çıkar. Bilinç akışı, parodi ve iç seslerle örülen çok katmanlı yapı, Türk romanında biçimsel sınırları kökten genişletir. Atay, aydın bunalımını ve yabancılaşmayı ince bir ironi ve sarsıcı bir duyarlılıkla işler.'
  },
  {
    id: 28,
    baslik: 'Çalıkuşu',
    yazar: 'Reşat Nuri Güntekin',
    kategori: 'Türk Edebiyatı',
    yil: 1922,
    sayfa: 406,
    puan: 4.8,
    kapak: '',
    ozet: 'İstanbul\'daki nişanlısının ihanetini öğrenen genç ve idealist öğretmen Feride, hayatını yeniden kurmak için Anadolu\'nun farklı kasaba ve köylerine atanmayı seçer. Görev yaptığı her yerde karşılaştığı zorluklara, önyargılara ve yoksulluğa karşı yılmadan mücadele eder. Günlük biçiminde ilerleyen roman, Cumhuriyet öncesi Anadolu toplumunu sıcak ve içten bir gözlemle yansıtır.'
  },
  {
    id: 29,
    baslik: 'Aşk-ı Memnu',
    yazar: 'Halit Ziya Uşaklıgil',
    kategori: 'Türk Edebiyatı',
    yil: 1900,
    sayfa: 480,
    puan: 4.7,
    kapak: '',
    ozet: 'İstanbul Boğazı\'ndaki görkemli bir yalıda yaşanan yasak tutku, karakterlerin geçmişten taşıdığı kırgınlıklar ve toplumsal beklentilerle çatışır. Bihter\'in içsel çıkmazları, Adnan Bey\'in dingin dünyası ve Behlül\'ün kararsızlığı adım adım geri dönülmez bir sona doğru ilerler. Uşaklıgil, psikolojik derinliği ve güçlü mekân tasvirleriyle modern Türk romanının ilk büyük başyapıtlarından birine imza atar.'
  },
  {
    id: 30,
    baslik: 'Yaban',
    yazar: 'Yakup Kadri Karaosmanoğlu',
    kategori: 'Türk Edebiyatı',
    yil: 1932,
    sayfa: 214,
    puan: 4.6,
    kapak: '',
    ozet: 'Birinci Dünya Savaşı\'nda kolunu kaybeden eski subay Ahmet Celal, Millî Mücadele yıllarında emir erinin Orta Anadolu\'daki köyüne sığınır. Aydın ile köylü arasındaki derin kültürel ve tarihsel kopukluğu kendi yalnızlığı üzerinden acı bir gerçekçilikle deneyimler. Anı defteri kurgusuyla yazılan eser, dönemin toplumsal yapısına yönelik en cesur sorgulamalardan biridir.'
  },
  {
    id: 31,
    baslik: 'Puslu Kıtalar Atlası',
    yazar: 'İhsan Oktay Anar',
    kategori: 'Türk Edebiyatı',
    yil: 1995,
    sayfa: 238,
    puan: 4.9,
    kapak: '',
    ozet: 'On yedinci yüzyıl İstanbul\'unun esrarengiz sokaklarında geçen anlatı, rüyalarla gerçeğin sınırlarını silen Uzun İhsan Efendi ve oğlu Bünyamin\'in serüvenlerini izler. Düşünce tarihi, Osmanlı gündelik yaşamı ve masalsı efsaneler benzersiz bir dil işçiliğiyle harmanlanır. Anar, varoluşun anlamını ve dünyanın bir düş olup olmadığını eğlenceli olduğu kadar felsefi bir kurguyla sorgular.'
  },
  {
    id: 32,
    baslik: 'Fahrenheit 451',
    yazar: 'Ray Bradbury',
    kategori: 'Bilim Kurgu & Fantastik',
    yil: 1953,
    sayfa: 208,
    puan: 4.8,
    kapak: '',
    ozet: 'Kitapların yasaklandığı ve itfaiyecilerin yangın söndürmek yerine evlerde bulunan eserleri yaktığı bir gelecekte itfaiyeci Guy Montag görevini sorgulamaya başlar. Ekranların düşünceyi uyuşturduğu toplumda yasaklı bir kitabı kurtarmasıyla birlikte hayatı geri dönülmez biçimde değişir. Bradbury, sansüre ve kültürel yüzeyselleşmeye karşı hafızayı ve okuma tutkusunu savunan şiirsel bir distopya kurar.'
  },
  {
    id: 33,
    baslik: 'Cesur Yeni Dünya',
    yazar: 'Aldous Huxley',
    kategori: 'Bilim Kurgu & Fantastik',
    yil: 1932,
    sayfa: 272,
    puan: 4.7,
    kapak: '',
    ozet: 'İnsanların kuluçka merkezlerinde genetik olarak sınıflara ayrıldığı ve mutluluk haplarıyla duygusal acıdan arındırıldığı gelecek toplumunda bireysellik ortadan kalkmıştır. Doğal dünyanın kurallarıyla büyümüş Vahşi John\'un bu yapay cennetle karşılaşması, istikrar ile özgürlük arasındaki bedeli gözler önüne serer. Huxley, teknolojinin insan doğasını şekillendirme gücünü çarpıcı bir toplumsal öngörüyle tartışır.'
  },
  {
    id: 34,
    baslik: 'Yerdeniz Büyücüsü',
    yazar: 'Ursula K. Le Guin',
    kategori: 'Bilim Kurgu & Fantastik',
    yil: 1968,
    sayfa: 216,
    puan: 4.8,
    kapak: '',
    ozet: 'Adalarla bezeli Yerdeniz dünyasında olağanüstü büyü yeteneğine sahip genç Ged, kibrinin yol açtığı bir hatayla karanlık bir gölgeyi serbest bırakır. Kendisini kovalayan bu gölgeyle yüzleşmek için uçsuz bucaksız denizlerde tehlikeli bir olgunlaşma yolculuğuna çıkar. Le Guin, gerçek gücün doğaya hükmetmekte değil kendi gölgeni kabullenip dengeyi korumakta yattığını anlatır.'
  },
  {
    id: 35,
    baslik: 'Üç Cisim Problemi',
    yazar: 'Cixin Liu',
    kategori: 'Bilim Kurgu & Fantastik',
    yil: 2008,
    sayfa: 416,
    puan: 4.7,
    kapak: '',
    ozet: 'Çin Kültür Devrimi yıllarında uzaya gönderilen gizli bir radyo sinyali, üç güneşli kararsız bir yıldız sisteminde yaşayan gelişmiş bir uygarlığın dikkatini çeker. Dünya\'daki bilim insanlarının açıklayamadığı gizemli olaylar ve sanal gerçeklik simülasyonu, yaklaşan kozmik karşılaşmanın ipuçlarını verir. Cixin Liu, sert bilim kurgu kuramlarını insanlığın varoluşsal ikilemleriyle büyük ölçekli bir gerilimde birleştirir.'
  },
  {
    id: 36,
    baslik: 'Steve Jobs',
    yazar: 'Walter Isaacson',
    kategori: 'Tarih & Biyografi',
    yil: 2011,
    sayfa: 656,
    puan: 4.7,
    kapak: '',
    ozet: 'Kırkı aşkın görüşme ve yüzlerce tanıklıkla hazırlanan kapsamlı biyografi, kişisel bilgisayar ve mobil tasarım devrimine yön veren Steve Jobs\'un inişli çıkışlı yaşamını aktarır. Mükemmeliyetçilik tutkusu, tasarım ile mühendisliği buluşturma vizyonu ve zorlu kişiliği tüm yönleriyle dengeli biçimde ele alınır. Isaacson, teknoloji tarihini değiştiren ürünlerin arkasındaki yaratıcı gerilimi canlı bir dille anlatır.'
  },
  {
    id: 37,
    baslik: 'Osmanlı İmparatorluğu Klasik Çağ',
    yazar: 'Halil İnalcık',
    kategori: 'Tarih & Biyografi',
    yil: 1973,
    sayfa: 272,
    puan: 4.9,
    kapak: '',
    ozet: 'Dünyaca ünlü tarihçi Halil İnalcık, Osmanlı Devleti\'nin 1300–1600 yılları arasındaki yükselişini idari kurumlar, ekonomi, hukuk sistemi ve toplumsal düzen ekseninde inceler. Tımar yapısından lonca örgütlenmesine, merkez yönetiminden kültür yaşamına kadar imparatorluğun işleyiş ilkelerini arşiv belgelerine dayanarak açıklar. Tarih meraklıları ve araştırmacılar için temel başvuru niteliğinde berrak bir sentez sunar.'
  },
  {
    id: 38,
    baslik: 'Dünya Tarihi',
    yazar: 'E.H. Gombrich',
    kategori: 'Tarih & Biyografi',
    yil: 1936,
    sayfa: 360,
    puan: 4.7,
    kapak: '',
    ozet: 'Taş Devri\'nden yirminci yüzyıla uzanan insanlık serüveni, tarih bilgisini kuru tarih ezberinden kurtarıp canlı bir hikâye anlatımına dönüştürür. Farklı uygarlıkların, inançların, sanatların ve buluşların birbirini nasıl etkilediği her yaştan okurun keyifle izleyebileceği bir akıcılıkla aktarılır. Gombrich, geçmişi anlamaya çalışırken empati ve eleştirel bakış açısının önemini vurgular.'
  },
  {
    id: 39,
    baslik: 'İpek Yolları',
    yazar: 'Peter Frankopan',
    kategori: 'Tarih & Biyografi',
    yil: 2015,
    sayfa: 672,
    puan: 4.6,
    kapak: '',
    ozet: 'Dünya tarihini yalnızca Batı merkezli okumak yerine Akdeniz\'den Çin\'e uzanan kadim ticaret ve kültür koridorunu anlatının odağına yerleştirir. İpek, baharat, dinler, salgınlar ve fikirlerin bu yollar boyunca nasıl taşınıp imparatorlukların kaderini değiştirdiğini gösterir. Frankopan, antik çağlardan günümüz jeopolitiğine uzanan geniş bir tarihsel çerçeve sunar.'
  },
  {
    id: 40,
    baslik: 'Kendime Düşünceler',
    yazar: 'Marcus Aurelius',
    kategori: 'Felsefe & Psikoloji',
    yil: 180,
    sayfa: 184,
    puan: 4.9,
    kapak: '',
    ozet: 'Roma İmparatoru Marcus Aurelius\'un sefer çadırlarında yalnızca kendi ruhunu disipline etmek için tuttuğu notlar, Stoacı felsefenin en içten metinlerinden birini oluşturur. Kontrol edebildiğimiz düşünceler ile dış dünyanın geçiciliği arasındaki ayrımı hatırlatarak dinginlik ve erdem öğütler. Aradan geçen yüzyıllara rağmen stres, görev bilinci ve iç huzur üzerine zamansız bir rehberliğini korur.'
  },
  {
    id: 41,
    baslik: 'Sofie\'nin Dünyası',
    yazar: 'Jostein Gaarder',
    kategori: 'Felsefe & Psikoloji',
    yil: 1991,
    sayfa: 528,
    puan: 4.8,
    kapak: '',
    ozet: 'On dört yaşındaki Sofie\'nin posta kutusunda bulduğu gizemli mektuplar, Antik Yunan\'dan modern çağa uzanan heyecan verici bir felsefe yolculuğunu başlatır. Merak duygusunu merkeze alan gizemli anlatı, Sokrates\'ten Kant\'a kadar büyük düşünürlerin temel sorularını roman kurgusu içinde anlaşılır kılar. Gaarder, felsefeyi akademik duvarların dışına çıkarıp herkes için merak uyandırıcı bir serüvene dönüştürür.'
  },
  {
    id: 42,
    baslik: 'Toplum Sözleşmesi',
    yazar: 'Jean-Jacques Rousseau',
    kategori: 'Felsefe & Psikoloji',
    yil: 1762,
    sayfa: 168,
    puan: 4.6,
    kapak: '',
    ozet: 'Meşru siyasi otoritenin kaba kuvvete değil yurttaşların özgür iradeyle kurduğu ortak uzlaşıya dayanması gerektiğini savunan klasik siyaset felsefesi eseri. Genel irade, halk egemenliği ve yurttaşlık hakları gibi kavramları berrak bir akıl yürütmeyle temellendirir. Aydınlanma düşüncesine ve modern demokrasi kuramlarına yön veren temel metinler arasında yer alır.'
  },
  {
    id: 43,
    baslik: 'Sevme Sanatı',
    yazar: 'Erich Fromm',
    kategori: 'Felsefe & Psikoloji',
    yil: 1956,
    sayfa: 160,
    puan: 4.7,
    kapak: '',
    ozet: 'Psikanalist Erich Fromm, sevginin yalnızca rastlantısal bir duygu değil özen, sorumluluk, saygı ve bilgi gerektiren öğrenilebilir bir sanat olduğunu savunur. Tüketim toplumunun insan ilişkilerini nesneleştiren yapısına karşı gerçek yakınlığın ve olgunlaşmanın koşullarını inceler. Kendini tanımayı ve başkalarına içtenlikle bağlanmayı derinlemesine düşündüren yalın bir psikoloji klasiğidir.'
  },
  {
    id: 44,
    baslik: 'Türlerin Kökeni',
    yazar: 'Charles Darwin',
    kategori: 'Bilim & Teknoloji',
    yil: 1859,
    sayfa: 502,
    puan: 4.8,
    kapak: '',
    ozet: 'Charles Darwin, yıllar süren doğa gözlemleri ve Beagle yolculuğundaki bulgularına dayanarak canlı çeşitliliğinin doğal seçilim yoluyla nasıl evrildiğini açıklar. Ortak ata fikrini ve çevresel uyum mekanizmalarını sabırlı örneklerle kanıtlayarak modern biyolojinin temellerini atar. Bilimsel düşünce tarihinde doğaya bakışımızı kökten dönüştüren kurucu başyapıtlardan biridir.'
  },
  {
    id: 45,
    baslik: 'Gödel, Escher, Bach',
    yazar: 'Douglas Hofstadter',
    kategori: 'Bilim & Teknoloji',
    yil: 1979,
    sayfa: 777,
    puan: 4.8,
    kapak: '',
    ozet: 'Matematikçi Kurt Gödel\'in eksiklik teoremi, ressam M.C. Escher\'in imkânsız çizimleri ve besteci J.S. Bach\'ın fügleri üzerinden insan bilincinin ve yapay zekânın doğası incelenir. Öz-gönderimli sistemlerin ve garip döngülerin anlamsız sembollerden nasıl zihin üretebileceği yaratıcı diyaloglarla anlatılır. Bilgisayar bilimi, mantık ve sanatı buluşturan eşsiz bir entelektüel keşif kitabıdır.'
  },
  {
    id: 46,
    baslik: 'Temiz Kod',
    yazar: 'Robert C. Martin',
    kategori: 'Bilim & Teknoloji',
    yil: 2008,
    sayfa: 464,
    puan: 4.7,
    kapak: '',
    ozet: 'Yazılım geliştirmenin yalnızca çalışan kod yazmaktan ibaret olmadığını, başka geliştiricilerin kolayca okuyup sürdürebileceği yalın tasarım ilkeleri gerektirdiğini anlatır. Anlamlı isimlendirme, küçük tek amaçlı fonksiyonlar ve düzenli yeniden yapılandırma pratikleri gerçek vaka örnekleriyle gösterilir. Mesleki zanaat bilincini pekiştirmek isteyen her yazılımcı için temel bir mühendislik rehberidir.'
  },
  {
    id: 47,
    baslik: 'Evren Avucunda',
    yazar: 'Christophe Galfard',
    kategori: 'Bilim & Teknoloji',
    yil: 2015,
    sayfa: 432,
    puan: 4.6,
    kapak: '',
    ozet: 'Teorik fizikçi Christophe Galfard, okuyucuyu bir düşünce yolculuğuna çıkararak Ay yüzeyinden kara deliklerin ufkuna ve atom altı parçacıkların tuhaf dünyasına götürür. Görelilik, kuantum mekaniği ve kozmoloji kavramları tek bir matematiksel formül kullanılmadan görsel bir hayal gücüyle açıklanır. Modern fiziğin büyük sorularını herkesin anlayabileceği sürükleyici bir anlatıya dönüştürür.'
  },
  {
    id: 48,
    baslik: 'Pürdikkat',
    yazar: 'Cal Newport',
    kategori: 'Kişisel Gelişim',
    yil: 2016,
    sayfa: 296,
    puan: 4.7,
    kapak: '',
    ozet: 'Sürekli bildirimlerle bölünen dijital çalışma ortamında dikkati dağıtmadan derinleşebilme becerisinin neden giderek daha değerli hâle geldiğini inceler. Yüzeysel işlerle derin çalışmayı birbirinden ayırarak zihinsel kapasiteyi koruyan uygulanabilir rutinler önerir. Üretkenliği hızlanmakta değil odaklanmış zaman blokları inşa etmekte arayanlar için pratik bir yol haritası sunar.'
  },
  {
    id: 49,
    baslik: 'Zihin Yapısı',
    yazar: 'Carol S. Dweck',
    kategori: 'Kişisel Gelişim',
    yil: 2006,
    sayfa: 320,
    puan: 4.6,
    kapak: '',
    ozet: 'Psikolog Carol Dweck, zekâ ve yeteneğin doğuştan sabit kaldığına inanan sabit zihin yapısı ile çaba ve öğrenmeyle gelişebileceğini gören gelişim odaklı zihin yapısını karşılaştırır. Eğitimden spora, iş hayatından ikili ilişkilere kadar başarısızlık karşısındaki tutumlarımızın sonuçları nasıl belirlediğini araştırmalarla gösterir. Hataları bir tehdit değil öğrenme fırsatı olarak görmeyi sağlayan kalıcı bir perspektif kazandırır.'
  },
  {
    id: 50,
    baslik: 'Dört Anlaşma',
    yazar: 'Don Miguel Ruiz',
    kategori: 'Kişisel Gelişim',
    yil: 1997,
    sayfa: 160,
    puan: 4.5,
    kapak: '',
    ozet: 'Kadim Toltek bilgeliğinden ilham alan eser, insanın zihninde taşıdığı sınırlayıcı inançları geride bırakması için dört sade yaşam ilkesi önerir. Sözüne sadık kalmak, hiçbir şeyi kişisel algılamamak, varsayımda bulunmamak ve her zaman elinden gelenin en iyisini yapmak günlük ilişkileri dönüştürür. Yalın anlatımıyla içsel özgürlüğü ve zihinsel berraklığı destekleyen pratik bir kılavuzdur.'
  }
];

/* Dil Desteği: TR / EN sözlüğü ve çeviri yardımcıları */
const CEVIRILER = {
  tr: {
    // Sayfa başlıkları
    'sayfa.ana': 'KitapRotası | Ana Sayfa',
    'sayfa.katalog': 'KitapRotası | Kitap Kataloğu',
    'sayfa.oner': 'KitapRotası | Kitap Öner',
    'sayfa.test': 'KitapRotası | Karakter Testi',
    // Ortak menü ve alt bilgi
    'menu.etiket': 'Ana menü',
    'menu.dugme': 'Menüyü aç veya kapat',
    'menu.ana': 'Ana Sayfa',
    'menu.katalog': 'Katalog',
    'menu.oner': 'Kitap Öner',
    'menu.test': 'Karakter Testi',
    'menu.dil': 'TR / EN: İngilizce görünüm',
    'menu.temaKaranlik': 'Karanlık temaya geç',
    'menu.temaAcik': 'Açık temaya geç',
    'altBilgi.metin': '© 2026 KitapRotası — CEN303 Web Mobil Programlama Final Projesi',
    // Kategoriler ve okuma durumları
    'kategori.tumu': 'Tümü',
    'kategori.klasikler': 'Dünya Klasikleri',
    'kategori.turk-edebiyati': 'Türk Edebiyatı',
    'kategori.fantastik': 'Bilim Kurgu & Fantastik',
    'kategori.tarih': 'Tarih & Biyografi',
    'kategori.felsefe': 'Felsefe & Psikoloji',
    'kategori.bilim': 'Bilim & Teknoloji',
    'kategori.kisisel-gelisim': 'Kişisel Gelişim',
    'durum.okuyacagim': 'Okuyacağım',
    'durum.okuyorum': 'Okuyorum',
    'durum.okudum': 'Okudum',
    'genel.metin': '{metin}',
    // Ana sayfa
    'ana.vitrinEtiket': 'Öne çıkan vitrin',
    'ana.gorselAlt': 'Dolunayın altında, denizin ortasında ışıkları yanan Kız Kulesi ve kuleye uzanan aydınlık yol',
    'ana.siginak': 'Kişisel Okuma Sığınağınız',
    'ana.aciklama': 'Satırların arasında zamana meydan okuyan hikâyelerle buluşun; klasiklerden yıldızlara uzanan kişisel okuma yolculuğunuz burada başlar.',
    'ana.kesfet': 'Kataloğu Keşfet',
    'ana.kisayollar': 'Hızlı kategori kısayolları',
    'ana.klasikAlt': 'Edebiyatın zamansız başyapıtları',
    'ana.bilimKurgu': 'Bilim Kurgu',
    'ana.bilimKurguAlt': 'Uzak galaksiler ve yeni evrenler',
    'ana.felsefeAlt': 'İnsan zihni ve anlam arayışı',
    'ana.posta': 'Haftanın Okuma Postası',
    'ana.postaAlt': 'Posta kutumuzdan sizin için özenle seçilen yüksek puanlı eserler zarflarından çıkıyor.',
    'ana.yukleniyor': 'Haftanın seçkisi yükleniyor...',
    'ana.secki': 'Katalogdaki en yüksek puanlı {sayi} eser listeleniyor.',
    'ana.hata': 'Kitaplar yüklenirken bir sorun oluştu. Lütfen sayfayı bir yerel sunucu üzerinden açtığınızdan emin olun.',
    // Okuma rutini
    'rutin.etiket': 'Okuma Rutinim ve Kütüphane İstatistikleri',
    'rutin.baslik': 'Okuma Rutinim',
    'rutin.aciklama': 'Kişisel arşivinizdeki okuma durumları, yıllık hedefiniz ve favori seçimleriniz.',
    'rutin.toplam': 'Toplam Kitap',
    'rutin.kategori': 'Farklı Kategori',
    'rutin.favori': 'Favori Kitaplarım',
    'rutin.sayaclar': 'Okuma durumu sayaçları',
    'rutin.hedef': 'Yıllık Okuma Hedefim',
    'rutin.hedefAzalt': 'Yıllık hedefi azalt',
    'rutin.hedefArtir': 'Yıllık hedefi artır',
    'rutin.hedefYuzde': '{okunan} / {hedef} kitap (%{yuzde})',
    'rutin.favoriTur': 'Favori Türün:',
    'rutin.belirsiz': 'Henüz belirlenmedi',
    // Alıntı defteri ve pano
    'alinti.defter': 'Alıntı Defterim',
    'alinti.bos': 'Henüz kayıtlı alıntınız yok. Katalogdaki bir kitabın detayından beğendiğiniz cümleleri kaydedebilirsiniz.',
    'alinti.toplam': 'Defterinizde toplam {sayi} alıntı kayıtlı.',
    'alinti.kaynak': '{kitap} • s. {sayfa}',
    'alinti.kopya': '"{alinti}" — {kitap} (s. {sayfa})',
    'alinti.kopyala': 'Kopyala',
    'alinti.sil': 'Sil',
    'pano.kopyalandi': 'Kopyalandı ✓',
    'pano.desteklenmiyor': 'Pano Desteklenmiyor',
    'pano.hata': 'Kopyalanamadı',
    // Kitap kartı
    'kart.oneriEtiketi': '{kategori} • Öneri',
    'kart.puanin': 'Senin Puanın: ★ {puan}/5',
    'kart.sayfa': '{yil} • {sayfa} sayfa',
    'kart.topluluk': '{yil} • Topluluk Önerisi',
    'kart.detaylar': 'Detaylar',
    'kart.favoride': '♥ Favoride',
    'kart.favoriEkle': '♡ Favorilere Ekle',
    'kart.kapakAlt': '{baslik} - {yazar} kitap kapağı',
    'veri.yerelMod': 'Yerel mod: yedek kitap listesi gösteriliyor.',
    // Katalog
    'katalog.baslik': 'Kitap Kataloğu',
    'katalog.aciklama': 'Kategorilere göre filtreleyin, kitap veya yazar arayın ve beğendiğiniz eserleri favorilerinize ekleyin.',
    'katalog.filtreEtiket': 'Arama ve Filtreleme',
    'katalog.ara': 'Kitap veya Yazar Ara',
    'katalog.araOrnek': 'Kitap adı veya yazar yazın...',
    'katalog.kategoriler': 'Kategori filtreleri',
    'katalog.favorilerim': 'Favorilerim',
    'katalog.durum': 'Okuma Durumu:',
    'katalog.durumEtiket': 'Okuma durumuna göre filtrele',
    'katalog.atanmamis': 'Durum Atanmamış',
    'katalog.sirala': 'Sırala:',
    'katalog.varsayilan': 'Varsayılan',
    'katalog.siraBaslik': 'Başlığa Göre (A-Z)',
    'katalog.siraPuan': 'Puana Göre (Azalan)',
    'katalog.siraYil': 'Yıla Göre (Azalan)',
    'katalog.yukleniyor': 'Kitap kataloğu yükleniyor...',
    'katalog.bulunamadi': 'Aramanızla eşleşen kitap bulunamadı.',
    'katalog.toplam': 'Toplam {sayi} kitap listeleniyor.',
    'katalog.hata': 'Katalog verisi yüklenirken bir hata oluştu. Lütfen sayfayı bir yerel sunucu üzerinden çalıştırın.',
    // Kitap detay penceresi
    'modal.kapat': 'Pencereyi kapat',
    'modal.meta': '{kategori} • {yil} • {sayfa} sayfa • ★ {puan}',
    'modal.metaTopluluk': '{kategori} • {yil} • Topluluk Önerisi • ★ {puan}',
    'modal.kisisel': 'Kişisel okuma takibi ve notlar',
    'modal.durum': 'Okuma Durumu',
    'modal.durumSecimi': 'Okuma durumu seçimi',
    'modal.puan': 'Kişisel Puanım',
    'modal.puansiz': 'Henüz puanlanmadı',
    'modal.yildizlar': 'Kişisel yıldız puanı',
    'modal.yildiz1': '1 yıldız ver',
    'modal.yildiz2': '2 yıldız ver',
    'modal.yildiz3': '3 yıldız ver',
    'modal.yildiz4': '4 yıldız ver',
    'modal.yildiz5': '5 yıldız ver',
    'modal.not': 'Kişisel Okuma Notum',
    'modal.notOrnek': 'Bu kitap hakkındaki kişisel notunuzu yazın...',
    'modal.notKaydet': 'Notu Kaydet',
    'modal.notKaydedildi': 'Kişisel notunuz kaydedildi.',
    'modal.notTemizlendi': 'Kişisel not temizlendi.',
    'modal.notHata': 'Not kaydedilemedi. Tarayıcı depolama alanını kontrol edip tekrar deneyin.',
    'modal.alinti': 'Bu Kitaptan Alıntı Kaydet',
    'modal.alintiOrnek': 'Beğendiğiniz alıntı cümlesini yazın...',
    'modal.sayfa': 'Sayfa',
    'modal.istegeBagli': 'İsteğe bağlı',
    'modal.alintiKaydet': 'Alıntıyı Kaydet',
    'modal.alintiKaydedildi': 'Alıntınız Alıntı Defterine kaydedildi.',
    'modal.alintiBos': 'Lütfen boş olmayan bir alıntı yazınız.',
    'modal.alintiHata': 'Alıntı kaydedilemedi. Tarayıcı depolama alanını kontrol edip tekrar deneyin.',
    'modal.benzerEtiket': 'Benzer kitap önerileri',
    'modal.benzer': 'Bunu Okuduysan Bunları da Sevebilirsin',
    // Topluluk önerisini silme
    'sil.dugme': 'Öneriyi Sil',
    'sil.onay': 'Emin misin?',
    'sil.dugmeEtiket': '{baslik} önerisini sil',
    'sil.onayEtiket': 'Emin misin? {baslik} önerisini silmek için tekrar bas',
    'sil.tamam': 'Öneri silindi',
    'sil.hata': 'Öneri silinemedi. Tarayıcı depolamasına erişilemiyor.',
    // Kitap öner
    'oner.baslik': 'Yeni Kitap Öner',
    'oner.aciklama': 'Kataloğa eklenmesini istediğiniz kitapları aşağıdaki formu kullanarak paylaşabilirsiniz.',
    'oner.kitap': 'Kitap Adı',
    'oner.kitapOrnek': 'Örn. Beyaz Geceler',
    'oner.kitapHata': 'Kitap adı en az 2 karakter olmalıdır.',
    'oner.yazar': 'Yazar Adı',
    'oner.yazarOrnek': 'Örn. Fyodor Dostoyevski',
    'oner.yazarHata': 'Yazar adı en az 2 karakter olmalıdır.',
    'oner.kategori': 'Kategori',
    'oner.kategoriSec': 'Kategori seçiniz...',
    'oner.kategoriHata': 'Lütfen bir kategori seçiniz.',
    'oner.oneren': 'Öneren Kişi (Ad veya Rumuz)',
    'oner.onerenOrnek': 'Örn. Ayşe Yılmaz',
    'oner.onerenHata': 'Öneren kişi adı en az 2 karakter olmalıdır.',
    'oner.not': 'Öneri Notu',
    'oner.notOrnek': 'Bu kitabı neden önerdiğinizi kısaca yazın (10-300 karakter)...',
    'oner.notHata': 'Öneri notu 10 ile 300 karakter arasında olmalıdır.',
    'oner.gonder': 'Öneriyi Gönder',
    'oner.formHata': 'Lütfen formdaki hatalı alanları düzeltiniz.',
    'oner.kayitHata': 'Öneri kaydedilemedi. Tarayıcı depolama alanını kontrol edip tekrar deneyin.',
    'oner.basarili': 'Teşekkürler! Kitap öneriniz kaydedildi ve listeye eklendi.',
    'oner.topluluk': 'Topluluktan Gelen Öneriler',
    'oner.bos': 'Henüz topluluk önerisi bulunmuyor. İlk kitabı siz önerin!',
    'oner.toplam': 'Topluluk tarafından paylaşılan {sayi} kitap önerisi listeleniyor.',
    'oner.gonderen': 'Öneren: {isim}',
    'oner.anonim': 'Anonim',
    // Karakter testi arayüzü
    'test.etiket': '10 Soruluk Kişilik Testi',
    'test.baslik': 'Hangi Kitap Karakterisin?',
    'test.aciklama': 'Okuma alışkanlıklarından hayallerine kadar 10 eğlenceli soruyu yanıtla, sana en çok benzeyen kitap karakterini keşfet.',
    'test.girisEtiket': 'Teste başlangıç',
    'test.giris': 'Her soruda sana en yakın gelen şıkkı seç. Doğru ya da yanlış cevap yok; istediğin zaman geri dönüp cevabını değiştirebilirsin.',
    'test.basla': 'Teste Başla',
    'test.sorularEtiket': 'Test soruları',
    'test.ilerlemeEtiket': 'Test ilerlemesi',
    'test.ilerleme': 'Soru {no} / {toplam}',
    'test.ilerlemeDeger': '{toplam} sorudan {sayi} tanesi cevaplandı',
    'test.geri': '← Geri',
    'test.geriEtiket': 'Geri: Önceki soruya dön',
    'test.sonucEtiket': 'Test sonucu',
    'test.senin': 'Senin karakterin',
    'test.incele': 'Kitabı Katalogda İncele',
    'test.kopyala': 'Sonucu Kopyala',
    'test.tekrar': 'Testi Tekrar Çöz',
    'test.sonSonuc': 'Son sonucun: {ad} — {unvan}',
    'test.sonSonucTarih': 'Son sonucun: {ad} — {unvan} ({tarih})',
    'test.kitabi': 'Kitabı: {baslik} — {yazar}',
    'test.kitapYok': 'Bu karakterin kitabı katalogda yer alıyor.',
    'test.kitapAdiYok': 'Katalogdaki kitabı',
    'test.paylasim': 'KitapRotası Karakter Testi sonucum: {ad} — {unvan} ({kitap}). Sen hangi kitap karakterisin?',
    // Karakterler
    'test.bilge.unvan': 'Bilge Yol Gösterici',
    'test.bilge.aciklama': 'Sabırlı, meraklı ve sakinsin. İnsanlar zor anlarında sana gelir; çünkü sen yalnızca cevap vermez, doğru soruyu da sordurursun. Acele etmezsin ama her zaman tam zamanında ortaya çıkarsın.',
    'test.stratejist.unvan': 'Sabırlı Stratejist',
    'test.stratejist.aciklama': 'Planlı, dikkatli ve kararlısın. Hedefini bir kez belirlediğinde adım adım ilerler, kimsenin fark etmediği ayrıntıları görürsün. En büyük gücün sabrın ve soğukkanlılığın.',
    'test.ozgur.unvan': 'Özgür Ruhlu Maceracı',
    'test.ozgur.aciklama': 'Cesur, içten ve kıpır kıpırsın. Kalıplara sığmaz, yeni yerleri ve insanları keşfetmeyi seversin. Düştüğünde bile gülümseyerek ayağa kalkmayı bilirsin.',
    'test.vizyoner.unvan': 'Geleceği Gören Vizyoner',
    'test.vizyoner.aciklama': 'Büyük resmi görür, yarını bugünden düşünürsün. Sorumluluk almaktan çekinmez, çevrendekilere yön verirsin. Hayallerin büyük ama ayakların yere basıyor.',
    // Karakter testi soruları ve şıkları
    'test.s1': 'Plansız bir cumartesi sabahı uyandın. İlk ne yaparsın?',
    'test.s1.a': 'Çayımı demleyip yarım kalan kitabıma dönerim.',
    'test.s1.b': 'Haftanın yapılacaklar listesini çıkarıp sırayla bitiririm.',
    'test.s1.c': 'Çantamı kapıp hiç gitmediğim bir semte giderim.',
    'test.s1.d': 'Yıllardır kafamda olan projeye ilk adımı atarım.',
    'test.s2': 'Arkadaş grubunda genelde hangi roldesin?',
    'test.s2.a': 'Planı yapan, rezervasyonu ayarlayan kişi.',
    'test.s2.b': '"Beş yıl sonra ne yapıyor olacağız?" diye soran kişi.',
    'test.s2.c': 'Herkesin dertleştiği, akıl danışılan kişi.',
    'test.s2.d': 'Ortamı neşelendiren, ani fikirler atan kişi.',
    'test.s3': 'Bir kitapçıda kaybolsan hangi rafın önünde bulunursun?',
    'test.s3.a': 'Gezi yazıları ve macera romanları.',
    'test.s3.b': 'Felsefe kitapları ve eski efsaneler.',
    'test.s3.c': 'Bilim kurgu ve geleceğin bilimi.',
    'test.s3.d': 'Polisiye ve gerilim.',
    'test.s4': 'Biri sana haksızlık etti. Tepkin ne olur?',
    'test.s4.a': 'Unutmam; doğru zamanı bekler, hesabını sakince sorarım.',
    'test.s4.b': 'Anında söylerim, içimde tutamam.',
    'test.s4.c': 'Büyük resimde bunu bir ders olarak görür, yoluma bakarım.',
    'test.s4.d': 'Önce sakinleşir, neden böyle davrandığını anlamaya çalışırım.',
    'test.s5': 'Bir günlüğüne süper gücün olsa hangisini seçerdin?',
    'test.s5.a': 'Geleceği görebilmek.',
    'test.s5.b': 'Bir anda istediğim şehre ışınlanmak.',
    'test.s5.c': 'Herkesin bir sonraki hamlesini önceden bilmek.',
    'test.s5.d': 'Geçmişte yazılmış her kitabı okumuş olmak.',
    'test.s6': 'Zor bir sınav haftası geldi. Nasıl çalışırsın?',
    'test.s6.a': 'Konuyu gerçekten anlayana kadar derinlemesine okurum.',
    'test.s6.b': 'Son gece kahve ve müzikle çalışma maratonuna girerim.',
    'test.s6.c': 'Dakika dakika plan yapar, takvime sadık kalırım.',
    'test.s6.d': 'Hangi konuların önemli olduğunu sezip onlara odaklanırım.',
    'test.s7': 'Hayalindeki ev nerede?',
    'test.s7.a': 'Denize bakan, gizli geçitleri olan eski bir köşkte.',
    'test.s7.b': 'Çölün ortasında, yıldızları izleyen bir gözlemevinde.',
    'test.s7.c': 'Ormanın kenarında, kütüphanesi olan taş bir kulübede.',
    'test.s7.d': 'Her yıl başka bir ülkede, küçük bir çatı katında.',
    'test.s8': 'Hangi söz sana en çok yakışır?',
    'test.s8.a': '"Kalbinin sesi en iyi pusulandır."',
    'test.s8.b': '"Yarını bugünden kuran kazanır."',
    'test.s8.c': '"Acele eden yolda kalır."',
    'test.s8.d': '"Sabır, en keskin kılıçtır."',
    'test.s9': 'Bir grup projesinde işler ters gitti. Ne yaparsın?',
    'test.s9.a': 'Projenin asıl amacını hatırlatıp ekibe yeniden yön veririm.',
    'test.s9.b': 'Herkesi toplayıp sakince ne öğrendiğimizi konuşuruz.',
    'test.s9.c': 'Hemen B planını devreye sokarım; zaten hazırdı.',
    'test.s9.d': 'Moralimi bozmadan yaratıcı bir çıkış yolu ararım.',
    'test.s10': 'Bir kitabın son sayfasını kapattığında ne hissedersin?',
    'test.s10.a': 'Karakterlerle vedalaşmanın burukluğunu.',
    'test.s10.b': 'Olay örgüsünü kafamda yeniden çözme isteğini.',
    'test.s10.c': '"Ya devamı böyle olsaydı?" diye yeni kurgular kurmayı.',
    'test.s10.d': 'Yeni bir şey öğrenmiş olmanın huzurunu.'
  },
  en: {
    // Sayfa başlıkları
    'sayfa.ana': 'KitapRotası | Home',
    'sayfa.katalog': 'KitapRotası | Book Catalog',
    'sayfa.oner': 'KitapRotası | Suggest a Book',
    'sayfa.test': 'KitapRotası | Character Quiz',
    // Ortak menü ve alt bilgi
    'menu.etiket': 'Main menu',
    'menu.dugme': 'Open or close the menu',
    'menu.ana': 'Home',
    'menu.katalog': 'Catalog',
    'menu.oner': 'Suggest a Book',
    'menu.test': 'Character Quiz',
    'menu.dil': 'TR / EN: English view',
    'menu.temaKaranlik': 'Switch to dark theme',
    'menu.temaAcik': 'Switch to light theme',
    'altBilgi.metin': '© 2026 KitapRotası — CEN303 Web and Mobile Programming Final Project',
    // Kategoriler ve okuma durumları
    'kategori.tumu': 'All',
    'kategori.klasikler': 'World Classics',
    'kategori.turk-edebiyati': 'Turkish Literature',
    'kategori.fantastik': 'Sci-Fi & Fantasy',
    'kategori.tarih': 'History & Biography',
    'kategori.felsefe': 'Philosophy & Psychology',
    'kategori.bilim': 'Science & Technology',
    'kategori.kisisel-gelisim': 'Personal Growth',
    'durum.okuyacagim': 'To Read',
    'durum.okuyorum': 'Reading',
    'durum.okudum': 'Finished',
    'genel.metin': '{metin}',
    // Ana sayfa
    'ana.vitrinEtiket': 'Featured showcase',
    'ana.gorselAlt': 'The Maiden\'s Tower with its lights on in the middle of the sea under a full moon, and a bright path leading to it',
    'ana.siginak': 'Your Personal Reading Haven',
    'ana.aciklama': 'Meet stories that stand the test of time; your personal reading journey, from the classics to the stars, begins here.',
    'ana.kesfet': 'Explore the Catalog',
    'ana.kisayollar': 'Quick category shortcuts',
    'ana.klasikAlt': 'Timeless masterpieces of literature',
    'ana.bilimKurgu': 'Science Fiction',
    'ana.bilimKurguAlt': 'Distant galaxies and new universes',
    'ana.felsefeAlt': 'The human mind and the search for meaning',
    'ana.posta': 'Reading Mail of the Week',
    'ana.postaAlt': 'Highly rated books, carefully picked for you, are coming out of their envelopes.',
    'ana.yukleniyor': 'Loading this week\'s selection...',
    'ana.secki': 'Showing the top {sayi} highest-rated books in the catalog.',
    'ana.hata': 'Something went wrong while loading the books. Please make sure you open the page through a local server.',
    // Okuma rutini
    'rutin.etiket': 'My Reading Routine and Library Statistics',
    'rutin.baslik': 'My Reading Routine',
    'rutin.aciklama': 'Reading statuses, yearly goal and favorite picks from your personal archive.',
    'rutin.toplam': 'Total Books',
    'rutin.kategori': 'Categories',
    'rutin.favori': 'My Favorite Books',
    'rutin.sayaclar': 'Reading status counters',
    'rutin.hedef': 'My Yearly Reading Goal',
    'rutin.hedefAzalt': 'Decrease yearly goal',
    'rutin.hedefArtir': 'Increase yearly goal',
    'rutin.hedefYuzde': '{okunan} / {hedef} books ({yuzde}%)',
    'rutin.favoriTur': 'Your Favorite Genre:',
    'rutin.belirsiz': 'Not determined yet',
    // Alıntı defteri ve pano
    'alinti.defter': 'My Quote Notebook',
    'alinti.bos': 'You have no saved quotes yet. You can save sentences you like from a book\'s details in the catalog.',
    'alinti.toplam': 'Quotes saved in your notebook: {sayi}',
    'alinti.kaynak': '{kitap} • p. {sayfa}',
    'alinti.kopya': '"{alinti}" — {kitap} (p. {sayfa})',
    'alinti.kopyala': 'Copy',
    'alinti.sil': 'Delete',
    'pano.kopyalandi': 'Copied ✓',
    'pano.desteklenmiyor': 'Clipboard Not Supported',
    'pano.hata': 'Could Not Copy',
    // Kitap kartı
    'kart.oneriEtiketi': '{kategori} • Suggestion',
    'kart.puanin': 'Your Rating: ★ {puan}/5',
    'kart.sayfa': '{yil} • {sayfa} pages',
    'kart.topluluk': '{yil} • Community Suggestion',
    'kart.detaylar': 'Details',
    'kart.favoride': '♥ In Favorites',
    'kart.favoriEkle': '♡ Add to Favorites',
    'kart.kapakAlt': '{baslik} - {yazar} book cover',
    'veri.yerelMod': 'Local mode: showing fallback book list.',
    // Katalog
    'katalog.baslik': 'Book Catalog',
    'katalog.aciklama': 'Filter by category, search for a book or author, and add the works you like to your favorites.',
    'katalog.filtreEtiket': 'Search and Filters',
    'katalog.ara': 'Search for a Book or Author',
    'katalog.araOrnek': 'Type a book title or author...',
    'katalog.kategoriler': 'Category filters',
    'katalog.favorilerim': 'My Favorites',
    'katalog.durum': 'Reading Status:',
    'katalog.durumEtiket': 'Filter by reading status',
    'katalog.atanmamis': 'No Status',
    'katalog.sirala': 'Sort:',
    'katalog.varsayilan': 'Default',
    'katalog.siraBaslik': 'By Title (A-Z)',
    'katalog.siraPuan': 'By Rating (High to Low)',
    'katalog.siraYil': 'By Year (Newest First)',
    'katalog.yukleniyor': 'Loading the book catalog...',
    'katalog.bulunamadi': 'No books match your search.',
    'katalog.toplam': 'Books listed: {sayi}',
    'katalog.hata': 'An error occurred while loading the catalog data. Please run the page through a local server.',
    // Kitap detay penceresi
    'modal.kapat': 'Close the window',
    'modal.meta': '{kategori} • {yil} • {sayfa} pages • ★ {puan}',
    'modal.metaTopluluk': '{kategori} • {yil} • Community Suggestion • ★ {puan}',
    'modal.kisisel': 'Personal reading tracker and notes',
    'modal.durum': 'Reading Status',
    'modal.durumSecimi': 'Reading status selection',
    'modal.puan': 'My Rating',
    'modal.puansiz': 'Not rated yet',
    'modal.yildizlar': 'Personal star rating',
    'modal.yildiz1': 'Give 1 star',
    'modal.yildiz2': 'Give 2 stars',
    'modal.yildiz3': 'Give 3 stars',
    'modal.yildiz4': 'Give 4 stars',
    'modal.yildiz5': 'Give 5 stars',
    'modal.not': 'My Reading Note',
    'modal.notOrnek': 'Write your personal note about this book...',
    'modal.notKaydet': 'Save Note',
    'modal.notKaydedildi': 'Your personal note has been saved.',
    'modal.notTemizlendi': 'Personal note cleared.',
    'modal.notHata': 'The note could not be saved. Check your browser storage and try again.',
    'modal.alinti': 'Save a Quote from This Book',
    'modal.alintiOrnek': 'Write the quote you liked...',
    'modal.sayfa': 'Page',
    'modal.istegeBagli': 'Optional',
    'modal.alintiKaydet': 'Save Quote',
    'modal.alintiKaydedildi': 'Your quote has been saved to the Quote Notebook.',
    'modal.alintiBos': 'Please write a quote first.',
    'modal.alintiHata': 'The quote could not be saved. Check your browser storage and try again.',
    'modal.benzerEtiket': 'Similar book recommendations',
    'modal.benzer': 'If You Read This, You May Also Like',
    // Topluluk önerisini silme
    'sil.dugme': 'Delete Suggestion',
    'sil.onay': 'Are you sure?',
    'sil.dugmeEtiket': 'Delete Suggestion: {baslik}',
    'sil.onayEtiket': 'Are you sure? Press again to delete the suggestion {baslik}',
    'sil.tamam': 'Suggestion deleted',
    'sil.hata': 'The suggestion could not be deleted. Browser storage is not accessible.',
    // Kitap öner
    'oner.baslik': 'Suggest a New Book',
    'oner.aciklama': 'Use the form below to share books you would like to see in the catalog.',
    'oner.kitap': 'Book Title',
    'oner.kitapOrnek': 'E.g. White Nights',
    'oner.kitapHata': 'The book title must be at least 2 characters long.',
    'oner.yazar': 'Author Name',
    'oner.yazarOrnek': 'E.g. Fyodor Dostoevsky',
    'oner.yazarHata': 'The author name must be at least 2 characters long.',
    'oner.kategori': 'Category',
    'oner.kategoriSec': 'Select a category...',
    'oner.kategoriHata': 'Please select a category.',
    'oner.oneren': 'Suggested By (Name or Nickname)',
    'oner.onerenOrnek': 'E.g. Jane Smith',
    'oner.onerenHata': 'The name must be at least 2 characters long.',
    'oner.not': 'Suggestion Note',
    'oner.notOrnek': 'Briefly explain why you suggest this book (10-300 characters)...',
    'oner.notHata': 'The suggestion note must be between 10 and 300 characters.',
    'oner.gonder': 'Submit Suggestion',
    'oner.formHata': 'Please correct the invalid fields in the form.',
    'oner.kayitHata': 'The suggestion could not be saved. Check your browser storage and try again.',
    'oner.basarili': 'Thank you! Your book suggestion has been saved and added to the list.',
    'oner.topluluk': 'Suggestions from the Community',
    'oner.bos': 'There are no community suggestions yet. Be the first to suggest a book!',
    'oner.toplam': 'Community suggestions listed: {sayi}',
    'oner.gonderen': 'Suggested by: {isim}',
    'oner.anonim': 'Anonymous',
    // Karakter testi arayüzü
    'test.etiket': '10-Question Personality Quiz',
    'test.baslik': 'Which Book Character Are You?',
    'test.aciklama': 'Answer 10 fun questions, from your reading habits to your dreams, and discover the book character most like you.',
    'test.girisEtiket': 'Quiz introduction',
    'test.giris': 'Pick the option closest to you in each question. There are no right or wrong answers; you can go back and change your answer at any time.',
    'test.basla': 'Start the Quiz',
    'test.sorularEtiket': 'Quiz questions',
    'test.ilerlemeEtiket': 'Quiz progress',
    'test.ilerleme': 'Question {no} / {toplam}',
    'test.ilerlemeDeger': '{sayi} of {toplam} questions answered',
    'test.geri': '← Back',
    'test.geriEtiket': 'Back: Return to the previous question',
    'test.sonucEtiket': 'Quiz result',
    'test.senin': 'Your character',
    'test.incele': 'View the Book in the Catalog',
    'test.kopyala': 'Copy the Result',
    'test.tekrar': 'Take the Quiz Again',
    'test.sonSonuc': 'Your last result: {ad} — {unvan}',
    'test.sonSonucTarih': 'Your last result: {ad} — {unvan} ({tarih})',
    'test.kitabi': 'Book: {baslik} — {yazar}',
    'test.kitapYok': 'This character\'s book is in the catalog.',
    'test.kitapAdiYok': 'book in the catalog',
    'test.paylasim': 'My KitapRotası Character Quiz result: {ad} — {unvan} ({kitap}). Which book character are you?',
    // Karakterler
    'test.bilge.unvan': 'The Wise Guide',
    'test.bilge.aciklama': 'You are patient, curious and calm. People come to you in hard times, because you don\'t just give answers, you help them ask the right question. You never rush, yet you always turn up right on time.',
    'test.stratejist.unvan': 'The Patient Strategist',
    'test.stratejist.aciklama': 'You are organized, careful and determined. Once you set a goal, you move step by step and notice details nobody else sees. Your greatest strengths are your patience and composure.',
    'test.ozgur.unvan': 'The Free-Spirited Adventurer',
    'test.ozgur.aciklama': 'You are brave, sincere and full of energy. You don\'t fit into molds and love discovering new places and people. Even when you fall, you know how to get up with a smile.',
    'test.vizyoner.unvan': 'The Visionary Who Sees the Future',
    'test.vizyoner.aciklama': 'You see the big picture and think about tomorrow today. You don\'t shy away from responsibility and give direction to those around you. Your dreams are big, but your feet are on the ground.',
    // Karakter testi soruları ve şıkları
    'test.s1': 'You wake up on a Saturday morning with no plans. What do you do first?',
    'test.s1.a': 'I make some tea and go back to my half-finished book.',
    'test.s1.b': 'I write the week\'s to-do list and work through it in order.',
    'test.s1.c': 'I grab my bag and head to a neighborhood I have never visited.',
    'test.s1.d': 'I take the first step on a project I have had in mind for years.',
    'test.s2': 'What is your usual role in your group of friends?',
    'test.s2.a': 'The one who makes the plan and books the table.',
    'test.s2.b': 'The one who asks, "What will we be doing five years from now?"',
    'test.s2.c': 'The one everybody confides in and asks for advice.',
    'test.s2.d': 'The one who cheers everyone up and throws out sudden ideas.',
    'test.s3': 'If you got lost in a bookstore, which shelf would you be found at?',
    'test.s3.a': 'Travel writing and adventure novels.',
    'test.s3.b': 'Philosophy books and old legends.',
    'test.s3.c': 'Science fiction and the science of the future.',
    'test.s3.d': 'Detective stories and thrillers.',
    'test.s4': 'Someone treated you unfairly. How do you react?',
    'test.s4.a': 'I don\'t forget; I wait for the right moment and calmly settle it.',
    'test.s4.b': 'I say it right away, I can\'t keep it inside.',
    'test.s4.c': 'I see it as a lesson in the bigger picture and move on.',
    'test.s4.d': 'I calm down first and try to understand why they acted that way.',
    'test.s5': 'If you had a superpower for one day, which would you choose?',
    'test.s5.a': 'Being able to see the future.',
    'test.s5.b': 'Teleporting to any city I want in an instant.',
    'test.s5.c': 'Knowing everyone\'s next move in advance.',
    'test.s5.d': 'Having read every book ever written.',
    'test.s6': 'A tough exam week has arrived. How do you study?',
    'test.s6.a': 'I read in depth until I truly understand the topic.',
    'test.s6.b': 'I pull an all-nighter with coffee and music on the last night.',
    'test.s6.c': 'I plan minute by minute and stick to the schedule.',
    'test.s6.d': 'I sense which topics matter and focus on them.',
    'test.s7': 'Where is the house of your dreams?',
    'test.s7.a': 'In an old mansion overlooking the sea, with secret passages.',
    'test.s7.b': 'In an observatory in the middle of the desert, watching the stars.',
    'test.s7.c': 'In a stone cottage with a library at the edge of the forest.',
    'test.s7.d': 'In a small attic, in a different country every year.',
    'test.s8': 'Which saying suits you best?',
    'test.s8.a': '"The voice of your heart is your best compass."',
    'test.s8.b': '"Those who build tomorrow today will win."',
    'test.s8.c': '"Those who rush are left on the road."',
    'test.s8.d': '"Patience is the sharpest sword."',
    'test.s9': 'Things went wrong in a group project. What do you do?',
    'test.s9.a': 'I remind the team of the real purpose of the project and give it a new direction.',
    'test.s9.b': 'I gather everyone and calmly talk about what we have learned.',
    'test.s9.c': 'I put plan B into action right away; it was ready anyway.',
    'test.s9.d': 'I keep my spirits up and look for a creative way out.',
    'test.s10': 'How do you feel when you close the last page of a book?',
    'test.s10.a': 'The bittersweet feeling of saying goodbye to the characters.',
    'test.s10.b': 'The urge to work out the plot again in my head.',
    'test.s10.c': 'Like imagining new storylines: "What if it had continued this way?"',
    'test.s10.d': 'The peace of having learned something new.'
  }
};

const OKUMA_DURUMU_ANAHTARLARI = {
  'Okuyacağım': 'durum.okuyacagim',
  'Okuyorum': 'durum.okuyorum',
  'Okudum': 'durum.okudum'
};

const CEVIRI_HEDEFLERI = {
  metin: 'data-i18n',
  'aria-label': 'data-i18n-aria',
  placeholder: 'data-i18n-placeholder',
  alt: 'data-i18n-alt',
  'aria-valuetext': 'data-i18n-deger-metni'
};

let aktifDil = dilOku();

function dilOku() {
  try {
    return localStorage.getItem(DIL_ANAHTARI) === 'en' ? 'en' : 'tr';
  } catch (hata) {
    return 'tr';
  }
}

function dilYaz(dil) {
  try {
    localStorage.setItem(DIL_ANAHTARI, dil);
  } catch (hata) {
    // Depolama erişilemez ise seçim yalnızca açık sayfada geçerli olur
  }
}

// Nesne olan değerler ({ anahtar: '...' }) de çevrilir; düz metinler olduğu gibi yazılır.
function cevir(anahtar, degerler = {}) {
  const kalip = CEVIRILER[aktifDil][anahtar] ?? CEVIRILER.tr[anahtar] ?? anahtar;
  return kalip.replace(/\{(\w+)\}/g, (eslesme, ad) => {
    const deger = degerler[ad];
    if (deger && typeof deger === 'object') {
      return cevir(deger.anahtar);
    }
    return deger === undefined ? eslesme : String(deger);
  });
}

function hedefeYaz(eleman, hedef, metin) {
  if (hedef === 'metin') {
    eleman.textContent = metin;
  } else {
    eleman.setAttribute(hedef, metin);
  }
}

// Çeviri anahtarını öğe üzerinde saklar; dil değişince metin yeniden üretilebilir.
function ceviriBagla(eleman, anahtar, degerler = {}, hedef = 'metin') {
  const nitelik = CEVIRI_HEDEFLERI[hedef];
  if (!anahtar) {
    eleman.removeAttribute(nitelik);
    eleman.removeAttribute(`${nitelik}-degerler`);
    hedefeYaz(eleman, hedef, '');
    return;
  }

  eleman.setAttribute(nitelik, anahtar);
  if (Object.keys(degerler).length > 0) {
    eleman.setAttribute(`${nitelik}-degerler`, JSON.stringify(degerler));
  } else {
    eleman.removeAttribute(`${nitelik}-degerler`);
  }
  hedefeYaz(eleman, hedef, cevir(anahtar, degerler));
}

function kategoriDegeri(kategori) {
  const tema = KATEGORI_TEMALARI[kategori];
  return tema ? { anahtar: `kategori.${tema}` } : kategori;
}

function dilButonunuGuncelle() {
  const dilBtn = document.getElementById('dil-btn');
  if (!dilBtn) {
    return;
  }
  dilBtn.setAttribute('aria-pressed', String(aktifDil === 'en'));
  dilBtn.querySelectorAll('[data-dil]').forEach((secenek) => {
    secenek.classList.toggle('aktif', secenek.getAttribute('data-dil') === aktifDil);
  });
}

function diliUygula() {
  document.documentElement.lang = aktifDil;
  Object.entries(CEVIRI_HEDEFLERI).forEach(([hedef, nitelik]) => {
    document.querySelectorAll(`[${nitelik}]`).forEach((eleman) => {
      const degerler = JSON.parse(eleman.getAttribute(`${nitelik}-degerler`) || '{}');
      hedefeYaz(eleman, hedef, cevir(eleman.getAttribute(nitelik), degerler));
    });
  });
  dilButonunuGuncelle();
}

function diliBaslat() {
  const dilBtn = document.getElementById('dil-btn');
  diliUygula();

  if (dilBtn) {
    dilBtn.addEventListener('click', () => {
      aktifDil = aktifDil === 'tr' ? 'en' : 'tr';
      dilYaz(aktifDil);
      diliUygula();
    });
  }

  // Geri tuşuyla önbellekten dönen sayfa, başka sayfada değiştirilen dili de alır.
  window.addEventListener('pageshow', (olay) => {
    if (olay.persisted && dilOku() !== aktifDil) {
      aktifDil = dilOku();
      diliUygula();
    }
  });
}

const durum = {
  tumKitaplar: [],
  yedekVeriKullaniliyor: false,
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
    return true;
  } catch (hata) {
    // Depolama alanı dolu veya erişilemez: sonucu çağıran işlev değerlendirir
    return false;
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
    ceviriBagla(temaBtn, karanlikBasla ? 'menu.temaAcik' : 'menu.temaKaranlik', {}, 'aria-label');

    temaBtn.addEventListener('click', () => {
      const karanlikAktif = document.body.classList.toggle('karanlik-mod');
      temaBtn.textContent = karanlikAktif ? '☀️' : '🌙';
      ceviriBagla(temaBtn, karanlikAktif ? 'menu.temaAcik' : 'menu.temaKaranlik', {}, 'aria-label');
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
  const oncekiKayit = durum.kisiselPuanlar[anahtar];

  if (mevcut.puan === 0 && temizNot === '') {
    delete durum.kisiselPuanlar[anahtar];
  } else {
    durum.kisiselPuanlar[anahtar] = { puan: mevcut.puan, not: temizNot };
  }
  if (depoyaYaz(PUAN_ANAHTARI, durum.kisiselPuanlar)) {
    return true;
  }

  // Yazma başarısız: bellekteki kayıt depodaki son haline döndürülür.
  if (oncekiKayit) {
    durum.kisiselPuanlar[anahtar] = oncekiKayit;
  } else {
    delete durum.kisiselPuanlar[anahtar];
  }
  return false;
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
  ceviriBagla(buton, aktifMi ? 'kart.favoride' : 'kart.favoriEkle');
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
  let veriler = null;

  try {
    const yanit = await fetch(VERI_YOLU);
    if (!yanit.ok) {
      throw new Error(`Kitap verisi yüklenemedi (HTTP ${yanit.status}).`);
    }

    const jsonVeri = await yanit.json();
    if (!Array.isArray(jsonVeri)) {
      throw new Error('Kitap verisi beklenen dizi biçiminde değil.');
    }

    veriler = jsonVeri;
    durum.yedekVeriKullaniliyor = false;
  } catch (hata) {
    console.info(
      'data/kitaplar.json fetch ile yüklenemedi (ör. file:// protokolü); yerleşik YEDEK_KITAPLAR verisi kullanılıyor.',
      hata
    );
    veriler = YEDEK_KITAPLAR.map((kitap) => ({ ...kitap }));
    durum.yedekVeriKullaniliyor = true;
  }

  const toplulukOnerileri = onerileriOku().map(oneriKatalogNesnesineDonustur);
  return [...veriler, ...toplulukOnerileri];
}

function yedekVeriUyarisiniGuncelle(durumEl) {
  const eskiUyari = document.getElementById('yedek-veri-uyarisi');
  if (eskiUyari) {
    eskiUyari.remove();
  }
  if (!durum.yedekVeriKullaniliyor || !durumEl) {
    return;
  }

  const uyari = document.createElement('p');
  uyari.id = 'yedek-veri-uyarisi';
  uyari.className = 'yedek-veri-uyarisi';
  uyari.setAttribute('role', 'status');
  ceviriBagla(uyari, 'veri.yerelMod');
  durumEl.before(uyari);
}

function yedekKapakOlustur(kitap) {
  const yedek = document.createElement('div');
  yedek.className = 'kapak-yedek';

  const kategoriEl = document.createElement('span');
  kategoriEl.className = 'kapak-yedek-kategori';
  ceviriBagla(kategoriEl, 'genel.metin', { metin: kategoriDegeri(kitap.kategori) });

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
    ceviriBagla(gorsel, 'kart.kapakAlt', { baslik: kitap.baslik, yazar: kitap.yazar }, 'alt');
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
  ceviriBagla(kategoriEtiketi, kitap.toplulukOnerisi ? 'kart.oneriEtiketi' : 'genel.metin', {
    [kitap.toplulukOnerisi ? 'kategori' : 'metin']: kategoriDegeri(kitap.kategori)
  });
  etiketSatiri.appendChild(kategoriEtiketi);

  const okumaDurumu = kitapDurumuGetir(kitap.id);
  if (okumaDurumu) {
    const durumRozeti = document.createElement('span');
    durumRozeti.className = `durum-rozeti ${durumRozetSinifiGetir(okumaDurumu)}`;
    ceviriBagla(durumRozeti, OKUMA_DURUMU_ANAHTARLARI[okumaDurumu]);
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
    ceviriBagla(kisiselPuanEl, 'kart.puanin', { puan: kisiselKayit.puan });
    govde.appendChild(kisiselPuanEl);
  }

  const meta = document.createElement('div');
  meta.className = 'kart-meta kitap-meta';

  const yilSayfa = document.createElement('span');
  ceviriBagla(yilSayfa, kitap.sayfa > 0 ? 'kart.sayfa' : 'kart.topluluk', {
    yil: kitap.yil,
    sayfa: kitap.sayfa
  });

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
  ceviriBagla(detayBtn, 'kart.detaylar');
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
  if (kitap.toplulukOnerisi && document.getElementById('kitap-listesi')) {
    eylemler.classList.add('oneri-sil-eylemler');
    eylemler.appendChild(oneriSilButonuOlustur(kitap));
  }
  kart.append(kapakSarici, govde, eylemler);

  return kart;
}

function durumMesajiGoster(eleman, anahtar, degerler = {}, hataMi = false) {
  if (!eleman) {
    return;
  }
  ceviriBagla(eleman, anahtar, degerler);
  eleman.classList.toggle('durum-hata', hataMi);
}

/* Ana Sayfa: Canlı Okuma Hedefi, İstatistikler ve Alıntı Defteri */
function favoriTurHesapla() {
  if (durum.tumKitaplar.length === 0) {
    return '';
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
  return siraliTurler.length > 0 ? siraliTurler[0][0] : '';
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
    ceviriBagla(hedefYuzdeEl, 'rutin.hedefYuzde', { okunan: okudumSayisi, hedef, yuzde });
  }
  if (hedefDolguEl) {
    hedefDolguEl.style.setProperty('--hedef-yuzde', `${yuzde}%`);
  }
  if (favoriTurEl) {
    const favoriTur = favoriTurHesapla();
    ceviriBagla(favoriTurEl, 'genel.metin', {
      metin: favoriTur ? kategoriDegeri(favoriTur) : { anahtar: 'rutin.belirsiz' }
    });
  }
}

async function metniPanoyaKopyala(metin, buton) {
  const oncekiAnahtar = buton.getAttribute('data-i18n');
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(metin);
      ceviriBagla(buton, 'pano.kopyalandi');
    } else {
      ceviriBagla(buton, 'pano.desteklenmiyor');
    }
  } catch (hata) {
    ceviriBagla(buton, 'pano.hata');
  }

  window.setTimeout(() => {
    ceviriBagla(buton, oncekiAnahtar);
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
  if (kayit.sayfa) {
    ceviriBagla(kaynak, 'alinti.kaynak', { kitap: kayit.kitapBaslik, sayfa: kayit.sayfa });
  } else {
    kaynak.textContent = kayit.kitapBaslik;
  }

  const eylemler = document.createElement('div');
  eylemler.className = 'alinti-eylemler';

  const kopyalaBtn = document.createElement('button');
  kopyalaBtn.type = 'button';
  kopyalaBtn.className = 'alinti-islem-btn';
  ceviriBagla(kopyalaBtn, 'alinti.kopyala');
  kopyalaBtn.addEventListener('click', () => {
    const panoyaMetin = kayit.sayfa
      ? cevir('alinti.kopya', {
          alinti: kayit.alinti,
          kitap: kayit.kitapBaslik,
          sayfa: kayit.sayfa
        })
      : `"${kayit.alinti}" — ${kayit.kitapBaslik}`;
    metniPanoyaKopyala(panoyaMetin, kopyalaBtn);
  });

  const silBtn = document.createElement('button');
  silBtn.type = 'button';
  silBtn.className = 'alinti-islem-btn alinti-sil-btn';
  ceviriBagla(silBtn, 'alinti.sil');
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
    durumMesajiGoster(durumEl, 'alinti.bos');
    return;
  }

  const parca = document.createDocumentFragment();
  durum.alintilar.slice(0, 8).forEach((kayit) => {
    parca.appendChild(alintiOgesiOlustur(kayit));
  });

  listeEl.replaceChildren(parca);
  durumMesajiGoster(durumEl, 'alinti.toplam', { sayi: durum.alintilar.length });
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
  durumMesajiGoster(durumEl, 'ana.yukleniyor');
  favoriSayaclariniGuncelle();
  hedefKontrolleriniBaslat();
  rutinIstatistikleriniGuncelle();
  alintiDefteriniListele();

  try {
    durum.tumKitaplar = await kitaplariGetir();
    yedekVeriUyarisiniGuncelle(durumEl);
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
    durumMesajiGoster(durumEl, 'ana.secki', { sayi: secki.length });
  } catch (hata) {
    durumMesajiGoster(durumEl, 'ana.hata', {}, true);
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
    ceviriBagla(puanMetniEl, puan > 0 ? 'kart.puanin' : 'modal.puansiz', puan > 0 ? { puan } : {});
  }
}

function modalBildirimGoster(eleman, anahtar, hataMi = false) {
  if (!eleman) {
    return;
  }
  ceviriBagla(eleman, anahtar);
  eleman.classList.toggle('basarili', !hataMi && anahtar !== '');
  eleman.classList.toggle('hatali', hataMi && anahtar !== '');
}

function benzerKitaplariSec(kitap) {
  const digerleri = durum.tumKitaplar.filter(
    (aday) => Number(aday.id) !== Number(kitap.id)
  );
  const ayniKategori = digerleri
    .filter((aday) => aday.kategori === kitap.kategori)
    .sort((a, b) => Number(b.puan) - Number(a.puan));
  const digerKategoriler = digerleri
    .filter((aday) => aday.kategori !== kitap.kategori)
    .sort((a, b) => Number(b.puan) - Number(a.puan));

  return [...ayniKategori, ...digerKategoriler].slice(0, 3);
}

function benzerKitaplariCiz(kitap) {
  const listeEl = document.getElementById('benzer-kitaplar-listesi');
  if (!listeEl) {
    return;
  }

  const oneriler = benzerKitaplariSec(kitap);
  const parca = document.createDocumentFragment();

  oneriler.forEach((aday) => {
    const kart = document.createElement('button');
    kart.type = 'button';
    kart.className = 'benzer-kart';
    kart.setAttribute('data-kitap-id', String(aday.id));

    const kategoriEl = document.createElement('span');
    kategoriEl.className = 'benzer-kategori';
    ceviriBagla(kategoriEl, 'genel.metin', { metin: kategoriDegeri(aday.kategori) });

    const baslikEl = document.createElement('strong');
    baslikEl.className = 'benzer-baslik';
    baslikEl.textContent = aday.baslik;

    const yazarEl = document.createElement('span');
    yazarEl.className = 'benzer-yazar';
    yazarEl.textContent = aday.yazar;

    const puanEl = document.createElement('span');
    puanEl.className = 'benzer-puan';
    puanEl.textContent = `★ ${Number(aday.puan).toFixed(1)}`;

    kart.append(kategoriEl, baslikEl, yazarEl, puanEl);
    parca.appendChild(kart);
  });

  listeEl.replaceChildren(parca);
}

function modalArkaPlaniniAyarla(kilitli) {
  const kaydirmaPayi = window.innerWidth - document.documentElement.clientWidth;
  document.body.style.setProperty('--kaydirma-payi', kilitli ? `${kaydirmaPayi}px` : '0px');
  document.body.classList.toggle('modal-acik', kilitli);

  // inert: Tab / Shift+Tab ve ekran okuyucu arka plandaki öğelere geçemez.
  document.querySelectorAll('body > header, body > main, body > footer').forEach((bolum) => {
    bolum.inert = kilitli;
  });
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

  const ilkAcilis = modal.classList.contains('gizli');
  durum.aktifModalKitap = kitap;
  if (ilkAcilis) {
    durum.sonOdaklanan = document.activeElement;
  }

  if (kitap.kapak && kitap.kapak.trim() !== '') {
    const gorsel = document.createElement('img');
    gorsel.src = kitap.kapak;
    ceviriBagla(gorsel, 'kart.kapakAlt', { baslik: kitap.baslik, yazar: kitap.yazar }, 'alt');
    gorsel.addEventListener('error', () => {
      kapakAlani.replaceChildren(yedekKapakOlustur(kitap));
    });
    kapakAlani.replaceChildren(gorsel);
  } else {
    kapakAlani.replaceChildren(yedekKapakOlustur(kitap));
  }

  baslik.textContent = kitap.baslik;
  yazar.textContent = kitap.yazar;
  ceviriBagla(meta, kitap.sayfa > 0 ? 'modal.meta' : 'modal.metaTopluluk', {
    kategori: kategoriDegeri(kitap.kategori),
    yil: kitap.yil,
    sayfa: kitap.sayfa,
    puan: Number(kitap.puan).toFixed(1)
  });
  ozet.textContent = kitap.ozet;
  // Özetler Türkçe yazılmıştır; İngilizce arayüzde ekran okuyucu doğru dili kullansın.
  ozet.lang = kitap.toplulukOnerisi ? '' : 'tr';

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

  benzerKitaplariCiz(kitap);
  modalOneriSilAlaniniGuncelle(modal, kitap);

  modal.classList.remove('gizli');
  if (ilkAcilis) {
    modalArkaPlaniniAyarla(true);
  }

  const modalIcerik = modal.querySelector('.modal-icerik');
  if (modalIcerik) {
    modalIcerik.scrollTop = 0;
  }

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
  modalArkaPlaniniAyarla(false);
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
  const benzerListe = document.getElementById('benzer-kitaplar-listesi');

  if (!modal) {
    return;
  }

  if (benzerListe) {
    benzerListe.addEventListener('click', (olay) => {
      const kart = olay.target.closest('.benzer-kart[data-kitap-id]');
      if (!kart) {
        return;
      }
      const hedefId = Number(kart.getAttribute('data-kitap-id'));
      const hedefKitap = durum.tumKitaplar.find((k) => Number(k.id) === hedefId);
      if (hedefKitap) {
        modalAc(hedefKitap);
      }
    });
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
      if (!kisiselNotKaydet(durum.aktifModalKitap.id, notGirdisi.value)) {
        modalBildirimGoster(
          notBildirim,
          'modal.notHata',
          true
        );
        return;
      }
      const temiz = notGirdisi.value.trim();
      modalBildirimGoster(
        notBildirim,
        temiz === '' ? 'modal.notTemizlendi' : 'modal.notKaydedildi'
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
        modalBildirimGoster(alintiBildirim, 'modal.alintiBos', true);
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

      const guncelAlintilar = [yeniAlinti, ...durum.alintilar];
      if (!depoyaYaz(ALINTI_ANAHTARI, guncelAlintilar)) {
        modalBildirimGoster(
          alintiBildirim,
          'modal.alintiHata',
          true
        );
        return;
      }
      durum.alintilar = guncelAlintilar;

      alintiMetni.value = '';
      if (alintiSayfa) {
        alintiSayfa.value = '';
      }
      modalBildirimGoster(
        alintiBildirim,
        'modal.alintiKaydedildi'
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
    durumMesajiGoster(durumEl, 'katalog.bulunamadi');
    return;
  }

  const parca = document.createDocumentFragment();
  sirali.forEach((kitap) => {
    parca.appendChild(kitapKartiOlustur(kitap));
  });

  listeEl.replaceChildren(parca);
  durumMesajiGoster(durumEl, 'katalog.toplam', { sayi: sirali.length });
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
  durumMesajiGoster(durumEl, 'katalog.yukleniyor');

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
    yedekVeriUyarisiniGuncelle(durumEl);
    kataloguFiltreleVeListele();

    const seciliId = Number(urlParametreleri.get('kitap'));
    if (!Number.isNaN(seciliId) && seciliId > 0) {
      const hedefKitap = durum.tumKitaplar.find((k) => Number(k.id) === seciliId);
      if (hedefKitap) {
        modalAc(hedefKitap);
      }
    }
  } catch (hata) {
    durumMesajiGoster(durumEl, 'katalog.hata', {}, true);
  }
}

/* Topluluk Önerisini Silme (yalnızca katalog.html, iki aşamalı onay) */
const ONERI_SIL_ONAY_SURESI = 3500;
const ONERI_SIL_CIFT_TIK_KORUMASI = 400;
let oneriSilBildirimZamanlayici = null;

function oneriSilBildirimAlaniGetir() {
  let alan = document.getElementById('oneri-sil-bildirim');
  if (!alan) {
    alan = document.createElement('p');
    alan.id = 'oneri-sil-bildirim';
    alan.className = 'oneri-sil-bildirim';
    alan.setAttribute('role', 'status');
    document.body.appendChild(alan);
  }
  return alan;
}

function oneriSilBildirimiGoster(anahtar, hataMi = false) {
  const alan = oneriSilBildirimAlaniGetir();
  window.clearTimeout(oneriSilBildirimZamanlayici);
  modalBildirimGoster(alan, anahtar, hataMi);
  oneriSilBildirimZamanlayici = window.setTimeout(() => {
    modalBildirimGoster(alan, '');
  }, 4000);
}

function oneriyiDepodanSil(kitapId) {
  try {
    // Kimliği olmayan eski kayıtlar katalogdaki geçici kimlikleriyle eşleştirilir ve sabitlenir.
    const oneriler = onerileriOku().map((oneri, indeks) => ({
      ...oneri,
      id: oneriKatalogNesnesineDonustur(oneri, indeks).id
    }));
    const kalanlar = oneriler.filter((oneri) => oneri.id !== kitapId);
    if (kalanlar.length !== oneriler.length) {
      localStorage.setItem(ONERI_ANAHTARI, JSON.stringify(kalanlar));
    }
    return true;
  } catch (hata) {
    return false;
  }
}

function oneriyeBagliKayitlariTemizle(kitapId) {
  const anahtar = String(kitapId);

  if (favoriMi(kitapId)) {
    durum.favoriler = durum.favoriler.filter((id) => id !== kitapId);
    depoyaYaz(FAVORI_ANAHTARI, durum.favoriler);
  }
  if (anahtar in durum.okumaDurumlari) {
    delete durum.okumaDurumlari[anahtar];
    depoyaYaz(DURUM_ANAHTARI, durum.okumaDurumlari);
  }
  if (anahtar in durum.kisiselPuanlar) {
    delete durum.kisiselPuanlar[anahtar];
    depoyaYaz(PUAN_ANAHTARI, durum.kisiselPuanlar);
  }
  if (durum.alintilar.some((kayit) => Number(kayit.kitapId) === kitapId)) {
    durum.alintilar = durum.alintilar.filter((kayit) => Number(kayit.kitapId) !== kitapId);
    depoyaYaz(ALINTI_ANAHTARI, durum.alintilar);
  }
}

function oneriyiSil(kitap) {
  if (!kitap.toplulukOnerisi) {
    return;
  }
  if (!oneriyiDepodanSil(kitap.id)) {
    oneriSilBildirimiGoster('sil.hata', true);
    return;
  }

  oneriyeBagliKayitlariTemizle(kitap.id);
  durum.tumKitaplar = durum.tumKitaplar.filter((aday) => aday !== kitap);

  const kartSirasi = Array.from(
    document.querySelectorAll('#kitap-listesi .favori-btn')
  ).findIndex((btn) => btn.getAttribute('data-kitap-id') === String(kitap.id));

  modalKapat();
  kataloguFiltreleVeListele();
  favoriSayaclariniGuncelle();

  // Silinen kart kaybolduğu için klavye odağı en yakın karta taşınır.
  const detayButonlari = document.querySelectorAll('#kitap-listesi .detay-btn');
  const odakHedefi =
    detayButonlari[Math.min(Math.max(kartSirasi, 0), detayButonlari.length - 1)] ||
    document.getElementById('arama-kutusu');
  if (odakHedefi) {
    odakHedefi.focus();
  }

  oneriSilBildirimiGoster('sil.tamam');
}

function oneriSilButonuOlustur(kitap) {
  const buton = document.createElement('button');
  buton.type = 'button';
  buton.className = 'oneri-sil-btn';

  let onayZamanlayici = null;
  let onayZamani = 0;

  const onayDurumunuAyarla = (onayBekliyor) => {
    buton.classList.toggle('oneri-sil-onay', onayBekliyor);
    ceviriBagla(buton, onayBekliyor ? 'sil.onay' : 'sil.dugme');
    ceviriBagla(
      buton,
      onayBekliyor ? 'sil.onayEtiket' : 'sil.dugmeEtiket',
      { baslik: kitap.baslik },
      'aria-label'
    );
  };

  buton.addEventListener('click', (olay) => {
    if (!buton.classList.contains('oneri-sil-onay')) {
      onayZamani = olay.timeStamp;
      onayDurumunuAyarla(true);
      onayZamanlayici = window.setTimeout(
        () => onayDurumunuAyarla(false),
        ONERI_SIL_ONAY_SURESI
      );
      return;
    }
    // Yanlışlıkla yapılan çift tıklama onay sayılmaz.
    if (olay.timeStamp - onayZamani < ONERI_SIL_CIFT_TIK_KORUMASI) {
      return;
    }
    window.clearTimeout(onayZamanlayici);
    onayDurumunuAyarla(false);
    oneriyiSil(kitap);
  });

  onayDurumunuAyarla(false);
  oneriSilBildirimAlaniGetir();
  return buton;
}

function modalOneriSilAlaniniGuncelle(modal, kitap) {
  const eskiAlan = modal.querySelector('.oneri-sil-modal-alani');
  if (eskiAlan) {
    eskiAlan.remove();
  }

  const bilgiAlani = modal.querySelector('.modal-bilgi');
  if (!kitap.toplulukOnerisi || !bilgiAlani) {
    return;
  }

  const alan = document.createElement('div');
  alan.className = 'oneri-sil-modal-alani';
  alan.appendChild(oneriSilButonuOlustur(kitap));
  bilgiAlani.appendChild(alan);
}

/* Kitap Öner Sayfası Mantığı */
function alanHatasiAyarla(alan, hataAnahtari) {
  const grup = alan.closest('.form-grubu');
  const hataAlani = grup ? grup.querySelector('.hata-metni') : null;

  if (hataAnahtari) {
    alan.classList.add('hatali');
    alan.setAttribute('aria-invalid', 'true');
    if (hataAlani) {
      ceviriBagla(hataAlani, hataAnahtari);
    }
    return false;
  }

  alan.classList.remove('hatali');
  alan.removeAttribute('aria-invalid');
  if (hataAlani) {
    ceviriBagla(hataAlani, '');
  }
  return true;
}

function alaniDogrula(alan) {
  const deger = alan.value.trim();

  if (alan.id === 'kitap-adi') {
    if (deger.length < 2) {
      return alanHatasiAyarla(alan, 'oner.kitapHata');
    }
    return alanHatasiAyarla(alan, '');
  }

  if (alan.id === 'yazar-adi') {
    if (deger.length < 2) {
      return alanHatasiAyarla(alan, 'oner.yazarHata');
    }
    return alanHatasiAyarla(alan, '');
  }

  if (alan.id === 'oneri-kategori') {
    if (deger === '') {
      return alanHatasiAyarla(alan, 'oner.kategoriHata');
    }
    return alanHatasiAyarla(alan, '');
  }

  if (alan.id === 'oneren-adi') {
    if (deger.length < 2) {
      return alanHatasiAyarla(
        alan,
        'oner.onerenHata'
      );
    }
    return alanHatasiAyarla(alan, '');
  }

  if (alan.id === 'oneri-notu') {
    if (deger.length < 10 || deger.length > 300) {
      return alanHatasiAyarla(
        alan,
        'oner.notHata'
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
  ceviriBagla(kategoriEtiketi, 'genel.metin', { metin: kategoriDegeri(oneri.kategori) });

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
  const onerenIsim = oneri.oneren || oneri.eposta || { anahtar: 'oner.anonim' };
  ceviriBagla(gonderen, 'oner.gonderen', { isim: onerenIsim });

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
    durumMesajiGoster(durumEl, 'oner.bos');
    return;
  }

  const parca = document.createDocumentFragment();
  oneriler.forEach((oneri) => {
    parca.appendChild(oneriKartiOlustur(oneri));
  });

  listeEl.replaceChildren(parca);
  durumMesajiGoster(durumEl, 'oner.toplam', { sayi: oneriler.length });
}

function oneriSayfasiniBaslat() {
  const form = document.getElementById('oneri-formu');
  if (!form) {
    return;
  }

  const kitapAdiAlani = document.getElementById('kitap-adi');
  const yazarAdiAlani = document.getElementById('yazar-adi');
  const kategoriAlani = document.getElementById('oneri-kategori');
  const onerenAdiAlani = document.getElementById('oneren-adi');
  const notAlani = document.getElementById('oneri-notu');
  const bildirimAlani = document.getElementById('form-bildirim');

  const formAlanlari = [
    kitapAdiAlani,
    yazarAdiAlani,
    kategoriAlani,
    onerenAdiAlani,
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
        ceviriBagla(bildirimAlani, 'oner.formHata');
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
      oneren: onerenAdiAlani.value.trim(),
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
    if (!depoyaYaz(ONERI_ANAHTARI, mevcutOneriler)) {
      if (bildirimAlani) {
        bildirimAlani.className = 'hatali';
        ceviriBagla(bildirimAlani, 'oner.kayitHata');
      }
      return;
    }

    form.reset();
    formAlanlari.forEach((alan) => alanHatasiAyarla(alan, ''));

    if (bildirimAlani) {
      bildirimAlani.className = 'basarili';
      ceviriBagla(bildirimAlani, 'oner.basarili');
    }

    onerileriListele();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  diliBaslat();
  temayiBaslat();
  mobilMenuyuBaslat();
  kisiselVerileriYukle();

  anaSayfayiBaslat();
  katalogSayfasiniBaslat();
  oneriSayfasiniBaslat();
});

/* Karakter Testi Sayfası (yalnızca test.html'de çalışır) */
if (document.getElementById('karakter-testi')) {
  const TEST_SONUC_ANAHTARI = 'kitaprotasi_karakter_sonucu';

  const TEST_KARAKTERLERI = {
    bilge: {
      ad: 'Gandalf',
      unvan: 'test.bilge.unvan',
      kitapId: 9,
      aciklama: 'test.bilge.aciklama'
    },
    stratejist: {
      ad: 'Edmond Dantès',
      unvan: 'test.stratejist.unvan',
      kitapId: 25,
      aciklama: 'test.stratejist.aciklama'
    },
    ozgur: {
      ad: 'Feride',
      unvan: 'test.ozgur.unvan',
      kitapId: 28,
      aciklama: 'test.ozgur.aciklama'
    },
    vizyoner: {
      ad: 'Paul Atreides',
      unvan: 'test.vizyoner.unvan',
      kitapId: 7,
      aciklama: 'test.vizyoner.aciklama'
    }
  };

  const TEST_SORULARI = [
    {
      soru: 'test.s1',
      secenekler: [
        { metin: 'test.s1.a', karakter: 'bilge' },
        { metin: 'test.s1.b', karakter: 'stratejist' },
        { metin: 'test.s1.c', karakter: 'ozgur' },
        { metin: 'test.s1.d', karakter: 'vizyoner' }
      ]
    },
    {
      soru: 'test.s2',
      secenekler: [
        { metin: 'test.s2.a', karakter: 'stratejist' },
        { metin: 'test.s2.b', karakter: 'vizyoner' },
        { metin: 'test.s2.c', karakter: 'bilge' },
        { metin: 'test.s2.d', karakter: 'ozgur' }
      ]
    },
    {
      soru: 'test.s3',
      secenekler: [
        { metin: 'test.s3.a', karakter: 'ozgur' },
        { metin: 'test.s3.b', karakter: 'bilge' },
        { metin: 'test.s3.c', karakter: 'vizyoner' },
        { metin: 'test.s3.d', karakter: 'stratejist' }
      ]
    },
    {
      soru: 'test.s4',
      secenekler: [
        { metin: 'test.s4.a', karakter: 'stratejist' },
        { metin: 'test.s4.b', karakter: 'ozgur' },
        { metin: 'test.s4.c', karakter: 'vizyoner' },
        { metin: 'test.s4.d', karakter: 'bilge' }
      ]
    },
    {
      soru: 'test.s5',
      secenekler: [
        { metin: 'test.s5.a', karakter: 'vizyoner' },
        { metin: 'test.s5.b', karakter: 'ozgur' },
        { metin: 'test.s5.c', karakter: 'stratejist' },
        { metin: 'test.s5.d', karakter: 'bilge' }
      ]
    },
    {
      soru: 'test.s6',
      secenekler: [
        { metin: 'test.s6.a', karakter: 'bilge' },
        { metin: 'test.s6.b', karakter: 'ozgur' },
        { metin: 'test.s6.c', karakter: 'stratejist' },
        { metin: 'test.s6.d', karakter: 'vizyoner' }
      ]
    },
    {
      soru: 'test.s7',
      secenekler: [
        { metin: 'test.s7.a', karakter: 'stratejist' },
        { metin: 'test.s7.b', karakter: 'vizyoner' },
        { metin: 'test.s7.c', karakter: 'bilge' },
        { metin: 'test.s7.d', karakter: 'ozgur' }
      ]
    },
    {
      soru: 'test.s8',
      secenekler: [
        { metin: 'test.s8.a', karakter: 'ozgur' },
        { metin: 'test.s8.b', karakter: 'vizyoner' },
        { metin: 'test.s8.c', karakter: 'bilge' },
        { metin: 'test.s8.d', karakter: 'stratejist' }
      ]
    },
    {
      soru: 'test.s9',
      secenekler: [
        { metin: 'test.s9.a', karakter: 'vizyoner' },
        { metin: 'test.s9.b', karakter: 'bilge' },
        { metin: 'test.s9.c', karakter: 'stratejist' },
        { metin: 'test.s9.d', karakter: 'ozgur' }
      ]
    },
    {
      soru: 'test.s10',
      secenekler: [
        { metin: 'test.s10.a', karakter: 'ozgur' },
        { metin: 'test.s10.b', karakter: 'stratejist' },
        { metin: 'test.s10.c', karakter: 'vizyoner' },
        { metin: 'test.s10.d', karakter: 'bilge' }
      ]
    }
  ];

  const testGiris = document.getElementById('test-giris');
  const testBaslaBtn = document.getElementById('test-basla-btn');
  const testSonSonuc = document.getElementById('test-son-sonuc');
  const testSoruAlani = document.getElementById('test-soru-alani');
  const testIlerlemeMetni = document.getElementById('test-ilerleme-metni');
  const testIlerlemeCubugu = document.getElementById('test-ilerleme-cubugu');
  const testIlerlemeDolgu = document.getElementById('test-ilerleme-dolgu');
  const testSoruMetni = document.getElementById('test-soru-metni');
  const testSecenekler = document.getElementById('test-secenekler');
  const testGeriBtn = document.getElementById('test-geri-btn');
  const testSonucAlani = document.getElementById('test-sonuc-alani');
  const testSonucKarti = document.getElementById('test-sonuc-karti');
  const testSonucAd = document.getElementById('test-sonuc-ad');
  const testSonucUnvan = document.getElementById('test-sonuc-unvan');
  const testSonucAciklama = document.getElementById('test-sonuc-aciklama');
  const testSonucKitap = document.getElementById('test-sonuc-kitap');
  const testKatalogLink = document.getElementById('test-katalog-link');
  const testKopyalaBtn = document.getElementById('test-kopyala-btn');
  const testTekrarBtn = document.getElementById('test-tekrar-btn');

  const testDurumu = {
    soruIndeksi: 0,
    cevaplar: [],
    sonucAnahtari: ''
  };

  const testKitabiBul = (kitapId) =>
    YEDEK_KITAPLAR.find((kitap) => Number(kitap.id) === Number(kitapId)) || null;

  const testSonucunuKaydet = (karakterAnahtari) => {
    try {
      localStorage.setItem(
        TEST_SONUC_ANAHTARI,
        JSON.stringify({
          karakter: karakterAnahtari,
          tarih: new Date().toLocaleDateString('tr-TR')
        })
      );
    } catch (hata) {
      console.info('Karakter testi sonucu kaydedilemedi.', hata);
    }
  };

  const testSonucunuOku = () => {
    try {
      const kayit = JSON.parse(localStorage.getItem(TEST_SONUC_ANAHTARI));
      if (kayit && TEST_KARAKTERLERI[kayit.karakter]) {
        return kayit;
      }
    } catch (hata) {
      console.info('Kayıtlı karakter testi sonucu okunamadı.', hata);
    }
    return null;
  };

  const testSonSonucuGoster = () => {
    const kayit = testSonucunuOku();
    if (!kayit) {
      testSonSonuc.classList.add('gizli');
      ceviriBagla(testSonSonuc, '');
      return;
    }
    const karakter = TEST_KARAKTERLERI[kayit.karakter];
    ceviriBagla(testSonSonuc, kayit.tarih ? 'test.sonSonucTarih' : 'test.sonSonuc', {
      ad: karakter.ad,
      unvan: { anahtar: karakter.unvan },
      tarih: kayit.tarih || ''
    });
    testSonSonuc.classList.remove('gizli');
  };

  const testBolumunuGoster = (gosterilecek) => {
    [testGiris, testSoruAlani, testSonucAlani].forEach((bolum) => {
      bolum.classList.toggle('gizli', bolum !== gosterilecek);
    });
  };

  const testIlerlemesiniGuncelle = () => {
    const soruNo = testDurumu.soruIndeksi + 1;
    const toplam = TEST_SORULARI.length;
    const cevaplanan = testDurumu.cevaplar.filter(Boolean).length;
    const yuzde = Math.round((cevaplanan / toplam) * 100);

    ceviriBagla(testIlerlemeMetni, 'test.ilerleme', { no: soruNo, toplam });
    testIlerlemeCubugu.setAttribute('aria-valuenow', String(cevaplanan));
    ceviriBagla(
      testIlerlemeCubugu,
      'test.ilerlemeDeger',
      { toplam, sayi: cevaplanan },
      'aria-valuetext'
    );
    testIlerlemeDolgu.style.setProperty('--test-yuzde', `${yuzde}%`);
  };

  const testSorusunuGoster = () => {
    const soru = TEST_SORULARI[testDurumu.soruIndeksi];
    const oncekiCevap = testDurumu.cevaplar[testDurumu.soruIndeksi];
    const harfler = ['A', 'B', 'C', 'D'];
    const parca = document.createDocumentFragment();

    soru.secenekler.forEach((secenek, indeks) => {
      const buton = document.createElement('button');
      buton.type = 'button';
      buton.className = 'test-secenek';
      buton.setAttribute('data-indeks', String(indeks));

      const secili = oncekiCevap === secenek.karakter;
      buton.classList.toggle('test-secenek-secili', secili);
      buton.setAttribute('aria-pressed', String(secili));

      const harf = document.createElement('span');
      harf.className = 'test-secenek-harf';
      harf.setAttribute('aria-hidden', 'true');
      harf.textContent = harfler[indeks];

      const metin = document.createElement('span');
      metin.className = 'test-secenek-metin';
      ceviriBagla(metin, secenek.metin);

      buton.append(harf, metin);
      parca.appendChild(buton);
    });

    ceviriBagla(testSoruMetni, soru.soru);
    testSecenekler.replaceChildren(parca);
    testGeriBtn.disabled = testDurumu.soruIndeksi === 0;
    testIlerlemesiniGuncelle();
    testSoruMetni.focus();
  };

  const testSonucunuHesapla = () => {
    const puanlar = {};
    Object.keys(TEST_KARAKTERLERI).forEach((anahtar) => {
      puanlar[anahtar] = 0;
    });
    testDurumu.cevaplar.forEach((anahtar) => {
      puanlar[anahtar] += 1;
    });

    const enYuksek = Math.max(...Object.values(puanlar));
    const adaylar = Object.keys(puanlar).filter((anahtar) => puanlar[anahtar] === enYuksek);

    // Eşitlikte, en son cevaplarda seçilen karakter kazanır.
    for (let i = testDurumu.cevaplar.length - 1; i >= 0; i -= 1) {
      if (adaylar.includes(testDurumu.cevaplar[i])) {
        return testDurumu.cevaplar[i];
      }
    }
    return adaylar[0];
  };

  const testSonucunuGoster = () => {
    const anahtar = testSonucunuHesapla();
    const karakter = TEST_KARAKTERLERI[anahtar];
    const kitap = testKitabiBul(karakter.kitapId);

    testSonucKarti.setAttribute('data-karakter', anahtar);
    testSonucAd.textContent = karakter.ad;
    ceviriBagla(testSonucUnvan, karakter.unvan);
    ceviriBagla(testSonucAciklama, karakter.aciklama);
    ceviriBagla(
      testSonucKitap,
      kitap ? 'test.kitabi' : 'test.kitapYok',
      kitap ? { baslik: kitap.baslik, yazar: kitap.yazar } : {}
    );
    testKatalogLink.href = `katalog.html?kitap=${encodeURIComponent(karakter.kitapId)}`;

    testDurumu.sonucAnahtari = anahtar;

    testSonucunuKaydet(anahtar);
    testBolumunuGoster(testSonucAlani);
    testSonucAd.focus();
  };

  const testiBaslat = () => {
    testDurumu.soruIndeksi = 0;
    testDurumu.cevaplar = [];
    testDurumu.sonucAnahtari = '';
    testBolumunuGoster(testSoruAlani);
    testSorusunuGoster();
  };

  testSecenekler.addEventListener('click', (olay) => {
    const buton = olay.target.closest('.test-secenek[data-indeks]');
    if (!buton) {
      return;
    }

    const soru = TEST_SORULARI[testDurumu.soruIndeksi];
    const secenek = soru.secenekler[Number(buton.getAttribute('data-indeks'))];
    if (!secenek) {
      return;
    }

    testDurumu.cevaplar[testDurumu.soruIndeksi] = secenek.karakter;

    if (testDurumu.soruIndeksi < TEST_SORULARI.length - 1) {
      testDurumu.soruIndeksi += 1;
      testSorusunuGoster();
    } else {
      testIlerlemesiniGuncelle();
      testSonucunuGoster();
    }
  });

  testGeriBtn.addEventListener('click', () => {
    if (testDurumu.soruIndeksi > 0) {
      testDurumu.soruIndeksi -= 1;
      testSorusunuGoster();
    }
  });

  testBaslaBtn.addEventListener('click', testiBaslat);
  testTekrarBtn.addEventListener('click', testiBaslat);

  testKopyalaBtn.addEventListener('click', () => {
    const karakter = TEST_KARAKTERLERI[testDurumu.sonucAnahtari];
    if (!karakter) {
      return;
    }
    const kitap = testKitabiBul(karakter.kitapId);
    const paylasimMetni = cevir('test.paylasim', {
      ad: karakter.ad,
      unvan: { anahtar: karakter.unvan },
      kitap: kitap ? kitap.baslik : { anahtar: 'test.kitapAdiYok' }
    });
    metniPanoyaKopyala(paylasimMetni, testKopyalaBtn);
  });

  testSonSonucuGoster();
}
