(() => {
  "use strict";

  const STORAGE_KEY = "opselix_lang";

  const I18N = {
    tr: {
      metaTitle: "Opselix | iPhone ve Web için CRM, Satış Takibi ve ERP",
      metaDesc: "iPhone CRM ve satış takibi uygulaması: teklif takibi, müşteri görüşmeleri ve stok. App Store’dan indirin veya web demosunu deneyin.",
      skipLink: "İçeriğe atla",
      brandSub: "Holding & Kurumsal ERP",
      navCockpit: "Kokpit",
      navVideo: "Tanıtım",
      navCompare: "Karşılaştırma",
      navAi: "Yapay Zekâ",
      navModules: "24 Modül",
      navScope: "Kapsam & Paketler",
      navFaq: "SSS",
      navContact: "İletişim",
      navDemoCta: "Canlı Demoyu Dene",
      menuOpenLabel: "Menüyü aç",
      menuCloseLabel: "Menüyü kapat",
      heroEyebrow: "Opselix · CRM ve ERP",
      heroTitleMain: "Bugün kimi arayacaksınız?",
      heroTitleAccent: "Tekliflerinizi takip edin.",
      heroLead: "Bekleyen teklifleri, sorumluları ve sıradaki adımı iPhone’da görün. Satış, stok ve üretimi aynı yerden yönetin.",
      heroPrimaryCta: "Web demosunu aç",
      heroVideoCta: "30 saniyelik tanıtımı izle",
      heroCalcCta: "Paketler & Fiyatlar",
      tp1: "24 Modül · Tek DB",
      tp2: "Çok Şirket İzolasyonu",
      tp3: "7/24 Planlı YZ & Bounce Freni",
      tp4: "App Store · iOS & Face ID",
      storeCta: "App Store’dan indir",
      storeHint: "iPhone · iOS 16 ve üzeri · Demo için kayıt gerekmez",
      workflows: "Sektör örneklerini incele",
      clipLink: "3 dilde kısa videolar",
      clipHeading: "Teklif ve stok takibi 3 dilde",
      clipChoice: "Tüm paketleri almanız gerekmez. Ekibinizin ihtiyacına uygun paketle başlayın.",
      clipaz: "Teklif takibi", clipen: "Stok kontrolü", clipar: "Stok kontrolü",
      workflowPath: "/solutions/tr/",
      guideCta: "Satış takibini örnekle dene",
      qrTitle: "iPhone ile tara",
      qrHint: "Kameranızı QR koda tutarak Opselix’i App Store’da açın.",
      deckSampleTag: "Örnek Demo Görünümü",
      deckUrl: "opselix.com · Canlı Kokpit",
      deckScopeAria: "Şirket kapsamı seçimi",
      scopeHolding: "Holding Konsolide",
      scopeUretim: "Üretim A.Ş.",
      scopeIhracat: "İhracat A.Ş.",
      deckTabsAria: "Opselix modül görünümleri",
      dt0Title: "Kurucu Kokpiti",
      dt0Sub: "Özet, risk & YZ",
      dt1Title: "CRM & 24 Modül",
      dt1Sub: "Birleşik navigasyon",
      dt2Title: "Görselli Belge OCR",
      dt2Sub: "Kamera & kalem okuma",
      dt3Title: "Sunum Stüdyosu",
      dt3Sub: "Canlı PDF & PPTX",
      dt4Title: "Konsolide Finans",
      dt4Sub: "Nakit, yaşlandırma & UDQ",
      deckFeedLabel: "Bağlı Modül Hareketleri",
      deckLaunchBtn: "Gerçek Demo Arayüzünü Aç →",
      deckNote: "Örnek demo görünümüdür; canlı demoda kendi kayıtlarınızı açabilirsiniz.",
      deckImgAlt: "Opselix canlı kokpit ekran görüntüsü",
      vidKicker: "30 Saniyede Opselix",
      vidTitle: "Kısa Kurumsal Tanıtım Sunumu",
      vidDesc:
        "24 entegre modülün, Jarvis yapay zekâsının, görselli belge okumanın ve 7/24 güvenli iletişim zincirinin gerçek uygulama arayüzüyle 30 saniyelik özeti.",
      vidChaptersAria: "Video bölümleri",
      ch0Title: "Tek Veri Omurgası",
      ch0Sub: "CRM'den konsolide bilançoya",
      ch1Title: "24 Entegre Modül",
      ch1Sub: "Tek yetki ve rol izolasyonu",
      ch2Title: "Jarvis YZ & OCR",
      ch2Sub: "Belge tarama ve canlı PPTX",
      ch3Title: "7/24 E-posta & Finans",
      ch3Sub: "Bounce freni, MRP ve CBAM",
      cmpKicker: "Neden Tek Veri Omurgası?",
      cmpTitle: "Birbirinden Kopuk 6+ Araç Yerine Tek Kurumsal Kokpit",
      cmpDesc:
        "Holdingler büyüdükçe Excel, ayrı CRM, ayrı depo barkodu ve farklı muhasebe araçları arasında veri kopar. Opselix tüm süreci tek veritabanında birleştirir.",
      cmpBeforeBadge: "Önce · Parçalanmış Araçlar",
      cmpBeforeTitle: "6+ Ayrı Yazılım & Dağınık Excel Tabloları",
      cmpB1: "CRM'deki teklif üretim ve stok ekibine manuel e-postayla iletilir; çift veri girişi hata üretir.",
      cmpB2: "Her şirket ayrı muhasebe ve dosya klasörü tuttuğu için konsolide bilanço günler sürer.",
      cmpB3: "Doğrulanmamış toplu mailler marka alan adının spam skorunu ve itibarını riske atar.",
      cmpB4: "Gümrük GTİP, AB CBAM karbonu, kalite DÖF ve saha servisi kopuk klasörlerde kalır.",
      cmpAfterBadge: "Sonra · Opselix Omurgası",
      cmpAfterTitle: "24 Entegre Modül · Tek Gerçeklik Kaynağı",
      cmpA1: "Onaylanan teklif; MRP reçetesini, WMS stok rezervini ve gümrük dosyasını otomatik açar.",
      cmpA2: "Şirket izolasyonu korunurken kurucu ve CFO konsolide nakit ve bilançoyu anlık görür.",
      cmpA3: "Sunucu zamanlayıcısı, onayladığınız postaları DNS denetimi ve bounce freniyle planlı gönderir.",
      cmpA4: "Jarvis YZ, akıllı OCR, canlı PDF/PPTX Sunum Stüdyosu ve cihaz içi Face ID yerleşik gelir.",
      aiKicker: "Sektörde Fark Yaratan Yetenekler",
      aiTitle: "Sadece Kayıt Tutan Değil, İşinizi Okuyan ve Çalıştıran ERP",
      aiDesc:
        "Yapay zekâ ve otomasyon dışarıdan eklenmiş yama değil; rol ve şirket sınırlarını koruyarak Opselix çekirdeğinin içinde çalışır.",
      b1Tag: "01 · JARVIS YZ & 3D KURUCU VİLLASI",
      b1Pill: "Rol İzolasyonlu",
      b1Title: "Her Ekranda Hazır YZ: Sorun, Söyleyin veya Fotoğraf Çekin",
      b1Desc:
        "Jarvis sesli ve yazılı asistan, kullanıcının yalnızca yetkili olduğu şirket ve modüllerden canlı yanıt üretir. Aşağıdaki örnek sorulardan birine dokunup etkileşimi deneyin:",
      b1PromptsAria: "Örnek Jarvis komutları",
      jp0: "\"İhracat kârlılık & kur özeti?\"",
      jp1: "\"Vadesi geçen alacaklar?\"",
      jp2: "\"Kritik stok & açık MRP?\"",
      b2Tag: "02 · GÖRSELLİ OCR & SUNUM STÜDYOSU",
      b2Pill: "PDF & PPTX",
      b2Title: "Belgeyi Tara, Canlı PDF / PPTX Sunum Üret",
      b2Desc:
        "Fatura, irsaliye veya kartviziti okutun; çoklu kalemler kayda işlensin. Canlı ERP rakamlarıyla beslenen markalı PPTX/PDF sunumlar saniyeler içinde indirilir.",
      b2S1: "1. Tara",
      b2S2: "2. Kalemleri İşle",
      b2S3: "3. PDF / PPTX İndir",
      b2ImgAlt: "Opselix Belge Tara ve Görselli OCR ekranı",
      b3Tag: "03 · 7/24 PLANLI YZ E-POSTA & WHATSAPP",
      b3Title: "YZ Taslağı Hazırlar, Siz Onaylarsınız, Sistem Planlı Gönderir",
      b3Desc:
        "Onayladığınız takip postaları çok markalı SMTP/IMAP kutularından planlanan saatte, gönderim hızı sınırıyla çıkar.",
      b3C1: "DNS Kontrolü",
      b3C2: "Gönderim Hızı Sınırı",
      b3C3: "Bounce Freni",
      b3C4: "WhatsApp Business",
      b3L1Html: "DNS Doğrulama: Yalnız geçerli kurumsal alan adları",
      b3L2Html: "Gönderim Hızı Sınırı: Ardışık gönderimler arasında bekleme",
      b3L3Html: "Marka Bounce Freni: Eşik aşılırsa otomatik duraklatma",
      b3L4Html: "Yanıt Muafiyeti: Müşteri dönüşü & WhatsApp akışı",
      b4Tag: "04 · MRP, BARKOD WMS & DIŞ TİCARET",
      b4Title: "Reçeteden Gümrüğe İzlenebilirlik",
      b4Desc:
        "Çok seviyeli MRP, QR depo sayımı, çevrimdışı saha modu ve GTİP / konşimento / akreditif tek dosyada.",
      b4C1: "Çok Seviyeli MRP",
      b4C2: "QR Barkod WMS",
      b4C3: "GTİP & L/C",
      b4C4: "Çevrimdışı PWA",
      b4ImgAlt: "Opselix Stok ve Barkod WMS operasyon ekranı",
      b5Tag: "05 · FİNANS, AB CBAM, KVKK & FACE ID",
      b5Title: "Uyum Süreçleri ve Cihaz İçi Biyometri",
      b5Desc:
        "Konsolide bilanço, CBAM raporlamasına hazırlık için karbon verisi, KVKK süreç araçları, cihaz içi Face ID ve izole demo veritabanı.",
      b5C1: "AB CBAM",
      b5C2: "KVKK / VERBİS",
      b5C3: "On-Device Face ID",
      b5C4: "İzole Demo DB",
      b5ImgAlt: "Opselix konsolide finans, nakit ve yaşlandırma ekranı",
      flowKicker: "Modüller Arası Canlı Veri Omurgası",
      flowTitle: "Bir modüldeki hareket, diğer tüm modülleri kendiliğinden besler.",
      flowDesc:
        "Teklif onaylandığında üretim planı, stok rezervi, gümrük evrakı ve finans yevmiyesi yeniden veri girilmeden zincirleme hazırlanır.",
      flowPause: "Akışı Duraklat",
      flowPlay: "Akışı Oynat",
      flowUpstreamLabel: "Besleyen Kaynak",
      flowDownstreamLabel: "Otomatik Tetiklenen",
      modulesKicker: "Tek Çatı · Sıfır Eklenti Karmaşası",
      modulesTitle: "24 Entegre Modülün Tamamı",
      modulesDesc:
        "Ayrı CRM, ayrı depo barkodu, ayrı muhasebe ve ayrı saha uygulaması ödemek yerine aynı yetki ve şirket izolasyonu kurallarıyla çalışan 24 modül.",
      moduleFilterAria: "Modül kategorileri",
      catAll: "Tümü (24)",
      catSales: "Satış & CRM",
      catOps: "Üretim & Lojistik",
      catFinance: "Finans & Uyum",
      catSector: "Sektörel & Saha",
      catAi: "YZ & Otomasyon",
      moduleCountFmt: "{n} modül gösteriliyor",
      simKicker: "Kurucu Müşteri Programı & 10 Gün Ücretsiz Deneme",
      simTitle: "Şirket Ölçeğinize Göre Paket ve Bütçenizi Hesaplayın",
      simDesc:
        "Lansman dönemindeyiz: ilk 20 kurucu müşteriyle paketi ve fiyatı kapsamınıza göre birlikte belirliyoruz. İlk 10 gün kredi kartsız deneyin; deneme sonrası koşulları görüşmede netleştiriyoruz.",
      billCycleAria: "Ödeme dönemi",
      billAnnual: "Yıllık · 2 Ay Hediye (-%17)",
      billMonthly: "Aylık Ödeme",
      foundingBadge: "İlk 20 Kurucu Müşteri Programı",
      foundingNote: "Lansman koşulları + ücretsiz kurulum; fiyat teklifte netleşir",
      currencyAria: "Para birimi",
      simCompLabel: "Şirket / Marka Sayısı",
      simUserLabel: "Aktif Kullanıcı Sayısı",
      simCapsLabel: "Öncelikli Operasyon Alanları",
      simCapsAria: "Operasyon alanları",
      capCrm: "CRM, Satış & İhracat",
      capMrp: "Üretim MRP & Stok WMS",
      capCustoms: "Gümrük GTİP & Portal",
      capFinance: "Konsolide Finans & CBAM",
      capAi: "Jarvis YZ & 7/24 E-posta",
      capSector: "İnşaat 6306 / Gayrimenkul / İSG",
      simResKicker: "Önerilen Paket & Tahmini Bütçe",
      simSavingsLabel: "Ayrı araçlara göre yıllık tasarruf",
      simModuleLabel: "Aktif Modül · 10 Gün Ücretsiz",
      simApplyBtn: "10 Gün Ücretsiz Denemeyi Başlat →",
      pkgPerMonth: "/ ay",
      pkg1Tier: "1 Şirket · 5 Kullanıcı",
      pkg1Title: "İhracat & Dış Ticaret",
      pkg1Summary: "Kâr-marjını navlun ve gümrük sonrası anlık görmek ve yurt dışı müşteriye portal sunmak isteyen ihracatçılar.",
      pkg1F1: "Pano, CRM, Satış & Net Landed Cost Kârlılık",
      pkg1F2: "Gümrük GTİP, Beyanname, Konşimento & Müşteri Portalı",
      pkg1F3: "7/24 Planlı E-posta (Bounce Freni) & Stok WMS",
      pkg1F4: "300 YZ/OCR işlemi + BYOK + iOS App (Face ID)",
      pkg2Tier: "1 Şirket · 10 Kullanıcı · 3 Şantiye",
      pkg2Title: "İnşaat & Proje",
      pkg2Summary: "6306 kentsel dönüşüm, kat karşılığı, taşeron hakediş ve barter takibini tek şantiye bütçesinde yöneten müteahhitler.",
      pkg2F1: "6306 Kentsel Dönüşüm, Kat Karşılığı & m² Maliyet Cetveli",
      pkg2F2: "Taşeron Sözleşmesi, Hakediş, Barter & Vergi/Harç",
      pkg2F3: "Gayrimenkul Satış Matrisi, Finans & Satınalma",
      pkg2F4: "Personel/Puantaj, İSG & Çevrimdışı Saha PWA + iOS",
      pkgFeaturedBadge: "En Popüler",
      pkg3Tier: "3 Şirket · 20 Kullanıcı dahil",
      pkg3Title: "Holding & Tam ERP",
      pkg3Summary: "Birden fazla şirketi, markayı, fabrikayı ve dış ticareti konsolide finans ve Jarvis YZ ile yöneten gruplar.",
      pkg3F1: "24 Modülün Tamamı + Şirketler Arası Kesin İzolasyon",
      pkg3F2: "Konsolide Bilanço/Nakit, MRP Üretim, AB CBAM & KVKK",
      pkg3F3: "Jarvis YZ + 1.500 OCR/YZ + Sunum Stüdyosu (PPTX)",
      pkg3F4: "7/24 Planlı E-posta, WhatsApp Business & iOS Face ID",
      pkg4Tier: "5+ Şirket · 50+ Kullanıcı",
      pkg4Title: "Kurumsal Özel Bulut",
      pkg4Summary: "Kendi bulut ortamında tam veri hakimiyeti, özel entegrasyon ve BYOK şifreleme isteyen holdingler için.",
      pkg4F1: "Holding paketindeki tüm 24 modül & sınırsız BYOK YZ",
      pkg4F2: "Dedicated sunucu / izole veritabanı & anahtar yönetimi",
      pkg4F3: "Mevcut ERP/Excel veri göçü & VIP 3D Yönetici Odası (Opsiyonel Eklenti)",
      pkg4F4: "Öncelikli SLA destek ve ekip içi canlı onboarding",
      pkgCtaTrial: "10 Gün Ücretsiz Dene",
      pkgCtaEnterprise: "Özel Kurulum Planla",
      guar1: "✓ 10 Gün Kredi Kartsız Deneme",
      guar2: "✓ Deneme Sonrası Koşullar Görüşmede Netleşir",
      guar3: "✓ App Store (iOS · Face ID) Dahil",
      guar4: "✓ Fatura ve Ödeme Koşulları Teklifte",
      demoKicker: "Şifre Beklemeden Keşfedin",
      demoTitle: "Canlı Demoyu 1 Dokunuşla Açın veya 10 Gün Ücretsiz Başlatın",
      demoDesc:
        "Canlı demo gerçek verilerden tamamen yalıtılmıştır; CRM müşterisi, ihracat teklifi veya şantiye hakedişi açıp arayüzü anında test edebilirsiniz. Kendi firmanız için 10 günlük kredi kartsız deneme alanı açmak isterseniz aşağıdaki formdan hemen başlayabilirsiniz.",
      demoBtn: "Canlı Demoyu Hemen Aç",
      demoHint: "“Örnek verilerle demoyu aç” düğmesine dokunun.",
      faqKicker: "Sıkça Sorulan Sorular",
      faqTitle: "Mimari, Güvenlik ve Geçiş Hakkında Merak Edilenler",
      faq1Q: "Canlı demoda test kaydı açtığımda gerçek şirket verileri etkilenir mi?",
      faq1A:
        "Hayır. Opselix canlı demo ortamı ayrı ve yalıtılmış bir veritabanı üzerinde çalışır. CRM müşterisi, teklif veya görev oluşturduğunuzda yalnızca demo oturumunda görülür; dış e-posta gönderimi ve üretim veritabanı kilitlidir.",
      faq2Q: "Holding yapısında şirketler arası veriler nasıl izole edilir?",
      faq2A:
        "Her şirket kendi cari, stok, kasa, marka e-posta kutusu ve yetki sınırlarıyla çalışır. Kurucu veya yetkili finans yöneticileri konsolide bilançoyu tek ekranda görürken, bir şirketin temsilcisi veya yapay zekâ sorgusu başka bir şirketin verisine erişemez.",
      faq3Q: "7/24 Planlı E-posta gönderimi spam veya alan adı itibarına zarar verir mi?",
      faq3A:
        "Sistem; marka bazlı SMTP/IMAP kutuları üzerinden DNS doğrulaması yapılmış alıcılara gönderim yapar, ardışık gönderimler arasında bekleme süresi bırakır ve marka bazlı bounce eşiği aşıldığında otomatik olarak gönderimi duraklatıp uyarı verir.",
      faq4Q: "iOS uygulaması mevcut mu ve Face ID nasıl çalışıyor?",
      faq4A:
        "Opselix iOS uygulaması (v1.0) App Store'da yayındadır. Biyometrik kilit tamamen cihaz içi Apple LocalAuthentication API'si ile çalışır; biyometrik veriniz hiçbir zaman sunucuya gönderilmez.",
      faq5Q: "İnşaat, üretim, dış ticaret veya saha servisi dışındaki firmalar kullanabilir mi?",
      faq5A:
        "Evet. 24 modül yetki ve şirket ayarlarıyla modüler şekilde görünür kılınır. İhtiyaç duymadığınız sektörel modülleri ekranlarınızdan gizleyip yalnızca kullandığınız modüllerle sade bir kokpit oluşturabilirsiniz.",
      faq6Q: "KVKK, VERBİS ve veri saklama kuralları sistemde yerleşik mi?",
      faq6A:
        "Evet. Aydınlatma metinleri, açık rıza takibi, VERBİS veri envanteri, saklama süresi dolan kayıtların yasal fatura/muhasebe bağlarını bozmadan anonimleştirilmesi ve veri sahibi başvuruları KVKK modülünde yönetilir.",
      contactKicker: "10 Günlük Ücretsiz Deneme",
      contactTitle: "Ekibiniz için deneme talebi hazırlayın",
      contactDesc: "Paketinizi seçin ve taslağı kontrol edin. Talebinizi iletmek için e-posta uygulamanızda Gönder’e basın. Kredi kartı gerekmez.",
      infoEmailLabel: "Kurumsal İletişim",
      contactMeeting: "Görüşme iste ↗",
      trialSubject: "Opselix 10 günlük deneme talebi",
      manualCopy: "Özeti seçtik. Kopyalayıp info@opselix.com adresine e-posta gönderebilirsiniz.",
      infoDemoLabel: "Anlık İzole Demo",
      infoDemoValue: "Canlı Demo Ortamını Aç →",
      infoLegalLabel: "Yasal & Destek",
      fldNameLabel: "Ad Soyad",
      fldNameHint: "Görüşmede hitap edeceğimiz ad ve soyadınız (en az 2 karakter).",
      fldNamePh: "Örn. Ahmet Yılmaz",
      fldEmailLabel: "Kurumsal E-posta",
      fldEmailHint: "Demo veya teklif dönüşü için geçerli e-posta adresi (örn. ad@sirket.com).",
      fldEmailPh: "ad@sirketiniz.com",
      fldCompanyLabel: "Şirket / Holding Adı",
      fldCompanyHint: "Kuruluşunuzun veya grup şirketinizin kısa adı.",
      fldCompanyPh: "Örn. Anadolu Holding A.Ş.",
      fldPkgLabel: "Seçilen Paket",
      fldPkgHint: "Ölçeğinize ve sektörünüze uygun paketi seçin.",
      fldCountLabel: "Aktif Şirket Sayısı",
      fldCountHint: "Aynı panelde toplanacak şirket sayısı.",
      fldNotesLabel: "Öncelikli Modüller & Notunuz",
      fldNotesHint: "İsteğe bağlı: örn. ihracat landed cost, 6306 kentsel dönüşüm, MRP üretim veya veri göçü.",
      fldNotesPh: "İhtiyacınızı kısaca paylaşın...",
      fldSubmit: "E-posta taslağını hazırla",
      successBadge: "Taslak hazır",
      successTitle: "Talebiniz henüz gönderilmedi",
      successDesc: "Taslağı e-posta uygulamanızda açıp Gönder’e basın. Uygulama açılmazsa özeti kopyalayıp info@opselix.com adresine e-posta gönderin.",
      successMailBtn: "E-postayı aç",
      successCopyBtn: "Özeti kopyala",
      successCopiedBtn: "Kopyalandı",
      successDemoBtn: "Canlı Demoyu Aç",
      successResetBtn: "Formu düzenle",
      footerTagline: "24 modüllü yapay zekâlı holding ve kurumsal ERP kokpiti · EnsomaTech, Powered by Almita.",
      footerPlatform: "Platform",
      footerAccess: "Erişim & Yasal",
      footerApp: "Opselix’e giriş",
      footerLiveDemo: "Canlı İzole Demo",
      footerIos: "App Store (iOS)",
      footerPrivacy: "Gizlilik Politikası",
      footerSupport: "Destek Merkezi",
      footerGuide: "Satış takibi",
      footerErp: "İşletmeler için ERP örnekleri",
      videoDialogTitle: "Opselix Kısa Kurumsal Sunumu (30 sn)",
      closeLabel: "Kapat",
      errIconLabel: "Hata",
      errRequired: "Bu alanın doldurulması zorunludur.",
      errEmail: "Lütfen geçerli bir e-posta adresi girin (ör. ad@sirket.com).",
      errMinLen: "En az 2 karakter girmelisiniz.",
      liveSummaryErr: "Formda {n} alan düzeltme bekliyor: {msg}",
      liveClear: "Form alanları geçerli.",
      privacyPageTitle: "Opselix Gizlilik Politikası",
      privacyPageDesc: "Opselix web sitesi ve iOS uygulaması için şeffaf veri işleme, cihaz içi biyometri ve izole demo ilkeleri.",
      supportPageTitle: "Opselix Destek Merkezi",
      supportPageDesc: "Canlı demo, kurulum danışmanlığı ve iOS / web erişim desteği için doğrudan kanallar."
    },
    en: {
      metaTitle: "Opselix | Sales CRM and ERP for iPhone and Web",
      metaDesc: "iPhone CRM and sales tracking app: follow quotes, customer calls and inventory. Get the App Store app or try the web demo.",
      skipLink: "Skip to content",
      brandSub: "Holding & Enterprise ERP",
      navCockpit: "Cockpit",
      navVideo: "Video",
      navCompare: "Compare",
      navAi: "AI Engine",
      navModules: "24 Modules",
      navScope: "Scope & Plans",
      navFaq: "FAQ",
      navContact: "Contact",
      navDemoCta: "Try Live Demo",
      menuOpenLabel: "Open menu",
      menuCloseLabel: "Close menu",
      heroEyebrow: "Opselix · CRM and ERP",
      heroTitleMain: "Who needs a call today?",
      heroTitleAccent: "Follow up on your quotes.",
      heroLead: "See open quotes, owners and next steps on your iPhone. Manage sales, inventory and production in one place.",
      heroPrimaryCta: "Open web demo",
      heroVideoCta: "Watch the 30-second tour",
      heroCalcCta: "Plans & Pricing",
      tp1: "24 Modules · Single DB",
      tp2: "Multi-Company Isolation",
      tp3: "24/7 Scheduled AI & Bounce Brake",
      tp4: "App Store · iOS & Face ID",
      storeCta: "Get it on the App Store",
      storeHint: "iPhone · iOS 16 or later · No sign-up for the demo",
      workflows: "Explore industry examples",
      clipLink: "Short videos in 3 languages",
      clipHeading: "Watch quote follow-up and stock checks in action",
      clipChoice: "You don’t need every package. Start with the one that fits your team.",
      clipaz: "Quote follow-up", clipen: "Stock check", clipar: "Stock check",
      workflowPath: "/solutions/en/",
      guideCta: "Try a sales example (Turkish)",
      qrTitle: "Scan with your iPhone",
      qrHint: "Point your camera at the QR code to open Opselix on the App Store.",
      deckSampleTag: "Sample Demo Preview",
      deckUrl: "opselix.com · Live Cockpit",
      deckScopeAria: "Company scope selection",
      scopeHolding: "Group Consolidated",
      scopeUretim: "Manufacturing Inc.",
      scopeIhracat: "Export Co.",
      deckTabsAria: "Opselix module views",
      dt0Title: "Founder Cockpit",
      dt0Sub: "Summary, risk & AI",
      dt1Title: "CRM & 24 Modules",
      dt1Sub: "Unified navigation",
      dt2Title: "Visual Document OCR",
      dt2Sub: "Camera & line-item scan",
      dt3Title: "Presentation Studio",
      dt3Sub: "Live PDF & PPTX",
      dt4Title: "Consolidated Finance",
      dt4Sub: "Cash, aging & AI close",
      deckFeedLabel: "Connected Module Telemetry",
      deckLaunchBtn: "Launch Real Demo UI →",
      deckNote: "Sample preview data shown; test freely with your own records in the live demo.",
      deckImgAlt: "Opselix live cockpit screenshot",
      vidKicker: "Opselix in 30 Seconds",
      vidTitle: "Short Executive Walkthrough",
      vidDesc:
        "A 30-second tour across 24 integrated modules, Jarvis AI, visual document OCR, and 24/7 safe outreach using real product screens.",
      vidChaptersAria: "Video chapters",
      ch0Title: "Unified Backbone",
      ch0Sub: "CRM to consolidated ledger",
      ch1Title: "24 Native Modules",
      ch1Sub: "Role & entity isolation",
      ch2Title: "Jarvis AI & OCR",
      ch2Sub: "Doc scan and live PPTX",
      ch3Title: "24/7 Mail & Finance",
      ch3Sub: "Bounce brake, MRP & CBAM",
      cmpKicker: "Why One Data Backbone?",
      cmpTitle: "Replace 6+ Disconnected Tools with One Executive Cockpit",
      cmpDesc:
        "As holdings scale, data breaks between spreadsheets, separate CRMs, warehouse scanners, and entity ledgers. Opselix unifies everything in one schema.",
      cmpBeforeBadge: "Before · Fragmented Stack",
      cmpBeforeTitle: "6+ Separate Tools & Disconnected Spreadsheets",
      cmpB1: "CRM quotes are manually emailed to production and warehouse teams, causing duplicate entry errors.",
      cmpB2: "Every subsidiary maintains separate accounting files, delaying group consolidation by days.",
      cmpB3: "Unverified bulk outreach puts brand domain reputation and deliverability at risk.",
      cmpB4: "Customs HS/GTIP files, EU CBAM carbon logs, quality CAPA, and field tickets live in silos.",
      cmpAfterBadge: "After · Opselix Backbone",
      cmpAfterTitle: "24 Integrated Modules · Single Source of Truth",
      cmpA1: "Approved quotes automatically trigger MRP BOMs, WMS stock reservations, and customs checklists.",
      cmpA2: "Strict subsidiary isolation holds while founders and CFOs view live consolidated cash & balance sheets.",
      cmpA3: "A server scheduler sends the emails you approve to DNS-verified recipients, with bounce brakes and rate limits.",
      cmpA4: "Jarvis AI, smart OCR, live PDF/PPTX Presentation Studio, and on-device Face ID come built in.",
      aiKicker: "Built-In Operational Intelligence",
      aiTitle: "An ERP That Reads, Analyzes, and Executes Within Your Guardrails",
      aiDesc:
        "AI and automation aren't bolted on — they execute inside Opselix's core permission and company-isolation rules.",
      b1Tag: "01 · JARVIS AI & 3D FOUNDER VILLA",
      b1Pill: "Role-Scoped",
      b1Title: "Always-On AI: Ask, Speak, or Snap a Photo on Any Screen",
      b1Desc:
        "Jarvis voice and text AI answers strictly from the companies and modules your role allows. Tap a sample query below to test:",
      b1PromptsAria: "Sample Jarvis prompts",
      jp0: "\"Export margin & FX summary?\"",
      jp1: "\"Overdue receivables?\"",
      jp2: "\"Critical stock & open MRP?\"",
      b2Tag: "02 · VISUAL OCR & PRESENTATION STUDIO",
      b2Pill: "PDF & PPTX",
      b2Title: "Scan Documents, Export Live PDF / PPTX Decks",
      b2Desc:
        "Scan invoices, waybills, or cards into structured ERP rows. Export branded board PPTX/PDF presentations fed by live ERP metrics in seconds.",
      b2S1: "1. Scan",
      b2S2: "2. Extract Lines",
      b2S3: "3. Export PDF / PPTX",
      b2ImgAlt: "Opselix Document Scan and Visual OCR screen",
      b3Tag: "03 · 24/7 SCHEDULED AI EMAIL & WHATSAPP",
      b3Title: "Scheduled Follow-Ups While Protecting Domain Health",
      b3Desc:
        "Brand-scoped SMTP/IMAP mailboxes send the drafts you approve on schedule, with layered deliverability guardrails.",
      b3C1: "DNS Checks",
      b3C2: "Send-Rate Limit",
      b3C3: "Bounce Brake",
      b3C4: "WhatsApp Business",
      b3L1Html: "DNS Verification: Valid corporate recipient domains only",
      b3L2Html: "Send-Rate Limit: A pause between consecutive sends",
      b3L3Html: "Brand Bounce Brake: Automatic pause if threshold trips",
      b3L4Html: "Reply Exemption: Thread-aware WhatsApp & email flow",
      b4Tag: "04 · MRP, BARCODE WMS & FOREIGN TRADE",
      b4Title: "Continuous Traceability from BOMs to Customs",
      b4Desc:
        "Multi-level MRP, QR stocktake, offline PWA field delivery, and HS/GTIP / LC files in one order folder.",
      b4C1: "Multi-Level MRP",
      b4C2: "QR Barcode WMS",
      b4C3: "HS / GTIP & LC",
      b4C4: "Offline PWA",
      b4ImgAlt: "Opselix Inventory and Barcode WMS screen",
      b5Tag: "05 · FINANCE, EU CBAM, KVKK & FACE ID",
      b5Title: "Compliance Workflows & On-Device Biometrics",
      b5Desc:
        "Consolidated ledgers, carbon data to help prepare CBAM reports, data-protection workflow tools, Face ID lock, and an isolated live demo DB.",
      b5C1: "EU CBAM",
      b5C2: "KVKK / GDPR",
      b5C3: "On-Device Face ID",
      b5C4: "Isolated Demo DB",
      b5ImgAlt: "Opselix consolidated finance, cash and aging ledger screen",
      flowKicker: "Live Cross-Module Data Backbone",
      flowTitle: "One action updates every downstream department automatically.",
      flowDesc:
        "When a quote is approved, production orders, inventory reservations, customs checklists, and finance entries cascade without duplicate data entry.",
      flowPause: "Pause Flow",
      flowPlay: "Play Flow",
      flowUpstreamLabel: "Fed By",
      flowDownstreamLabel: "Triggers Next",
      modulesKicker: "One Platform · Zero Plugin Sprawl",
      modulesTitle: "All 24 Integrated Modules",
      modulesDesc:
        "Instead of paying for separate CRM, warehouse scanner, accounting, and field tools, deploy 24 native modules governed by one permission model.",
      moduleFilterAria: "Module categories",
      catAll: "All (24)",
      catSales: "Sales & CRM",
      catOps: "Production & Logistics",
      catFinance: "Finance & Compliance",
      catSector: "Industry & Field",
      catAi: "AI & Automation",
      moduleCountFmt: "Showing {n} modules",
      simKicker: "Founding Customer Program & 10-Day Free Trial",
      simTitle: "Estimate Your Opselix Plan & Budget by Scale",
      simDesc:
        "We are in launch: with our first 20 founding customers we set the package and price together, based on your scope. Try it free for 10 days with no card; terms after the trial are agreed on a call.",
      billCycleAria: "Billing cycle",
      billAnnual: "Annual · 2 Months Free (-17%)",
      billMonthly: "Monthly Billing",
      foundingBadge: "Founding 20 Program",
      foundingNote: "Launch terms + free onboarding; price confirmed in your quote",
      currencyAria: "Currency",
      simCompLabel: "Companies / Brands",
      simUserLabel: "Active Users",
      simCapsLabel: "Priority Operational Areas",
      simCapsAria: "Operational areas",
      capCrm: "CRM, Sales & Export",
      capMrp: "Production MRP & WMS",
      capCustoms: "Customs HS & Portal",
      capFinance: "Consolidated Finance & CBAM",
      capAi: "Jarvis AI & 24/7 Email",
      capSector: "Construction / Real Estate / Field",
      simResKicker: "Recommended Tier & Estimate",
      simSavingsLabel: "Annual savings vs separate tools",
      simModuleLabel: "Active Modules · 10-Day Free Trial",
      simApplyBtn: "Start 10-Day Free Trial →",
      pkgPerMonth: "/ mo",
      pkg1Tier: "1 Entity · 5 Users included",
      pkg1Title: "Export & Global Trade",
      pkg1Summary: "For exporters tracking real net margin after freight & customs and sharing a live portal with international buyers.",
      pkg1F1: "Cockpit, CRM, Sales & Net Landed Cost Margin",
      pkg1F2: "Customs HS/GTIP, B/L, Certificates & Buyer Portal",
      pkg1F3: "24/7 Scheduled AI Email (Bounce Brake) & WMS",
      pkg1F4: "300 AI/OCR ops/mo + BYOK + iOS App (Face ID)",
      pkg2Tier: "1 Entity · 10 Users · 3 Sites",
      pkg2Title: "Construction & Project",
      pkg2Summary: "Built-in urban renewal (6306), land-share projects, subcontractor progress billings, barter, and site budgets.",
      pkg2F1: "Urban Renewal, Land-Share & m² Cost Matrix",
      pkg2F2: "Subcontractor Contracts, Progress Billing & Barter",
      pkg2F3: "Real Estate Sales Matrix, Core Finance & Purchasing",
      pkg2F4: "Timesheets, HSE Safety & Offline Field PWA + iOS",
      pkgFeaturedBadge: "Most Popular",
      pkg3Tier: "3 Entities · 20 Users included",
      pkg3Title: "Holding & Full ERP",
      pkg3Summary: "For multi-company holdings unifying subsidiaries, plants, finance consolidation, and Jarvis AI in one DB.",
      pkg3F1: "All 24 Integrated Modules + Strict Entity Isolation",
      pkg3F2: "Consolidated Ledgers, MRP Production, CBAM & GDPR",
      pkg3F3: "Jarvis AI + 1,500 OCR/AI ops + PPTX Studio",
      pkg3F4: "24/7 AI Outreach, WhatsApp Business & iOS Face ID",
      pkg4Tier: "5+ Entities · 50+ Users",
      pkg4Title: "Private Cloud / Dedicated",
      pkg4Summary: "For enterprises requiring dedicated infrastructure, assisted data migration, custom SLA, and BYOK encryption.",
      pkg4F1: "All 24 Modules + Unlimited BYOK AI Keys",
      pkg4F2: "Dedicated Server / Isolated DB & Key Ownership",
      pkg4F3: "Legacy ERP/Excel Migration & VIP 3D Executive Suite (Optional Add-on)",
      pkg4F4: "Priority SLA Support & Live Team Onboarding",
      pkgCtaTrial: "Start 10-Day Free Trial",
      pkgCtaEnterprise: "Plan Custom Deployment",
      guar1: "✓ 10-Day No-Card Trial",
      guar2: "✓ Post-Trial Terms Agreed on a Call",
      guar3: "✓ App Store (iOS · Face ID) Included",
      guar4: "✓ Billing & Payment Terms in Your Quote",
      demoKicker: "Explore Without Waiting",
      demoTitle: "Open Live Demo in 1 Tap or Start a 10-Day Free Trial",
      demoDesc:
        "The live demo runs on an isolated sample database so you can create leads, export quotes, or site progress records safely. Ready for your own company? Request an isolated 10-day no-card trial below.",
      demoBtn: "Launch Live Demo Now",
      demoHint: "Select “Örnek verilerle demoyu aç” to start with sample data.",
      faqKicker: "Frequently Asked Questions",
      faqTitle: "Architecture, Security & Onboarding Details",
      faq1Q: "Does creating test records in the live demo affect real company data?",
      faq1A:
        "No. Opselix Live Demo runs on a separate, isolated database. Any CRM customer, quote, or task you create stays strictly inside the demo environment, while outbound email and paid APIs remain locked.",
      faq2Q: "How are companies isolated inside a multi-company holding setup?",
      faq2A:
        "Each subsidiary keeps isolated accounts, stock, cashboxes, brand mailboxes, and user permissions. Authorized executives see consolidated financials in one view while staff and AI queries stay scoped to permitted companies.",
      faq3Q: "Does 24/7 Scheduled AI Email protect domain reputation?",
      faq3A:
        "Yes. Outbound mail sends through brand-scoped SMTP/IMAP accounts only to DNS-validated recipients, enforces a rate limit between sends, and pauses automatically if per-brand bounce thresholds are reached.",
      faq4Q: "Is there an iOS app and how does Face ID work?",
      faq4A:
        "Opselix for iOS (v1.0) is live on the App Store. Biometric unlock uses Apple's on-device LocalAuthentication API, meaning biometric data never leaves your iPhone.",
      faq5Q: "Can we hide industry modules we don't need?",
      faq5A:
        "Yes. All 24 modules are controlled by role and company settings so you can hide specialized modules and keep your cockpit focused.",
      faq6Q: "Are KVKK/GDPR retention and anonymization built in?",
      faq6A:
        "Yes. Consent records, disclosure texts, VERBIS inventories, retention rules, and irreversible anonymization (preserving legal invoice accounting links) are natively supported.",
      contactKicker: "10-Day Free Trial",
      contactTitle: "Request a trial for your team",
      contactDesc: "Choose a plan and review your draft. To submit the request, press Send in your email app. No credit card required.",
      infoEmailLabel: "Corporate Contact",
      contactMeeting: "Request a meeting (Turkish) ↗",
      trialSubject: "Opselix 10-day trial request",
      manualCopy: "Summary selected. Copy it and email it to info@opselix.com.",
      infoDemoLabel: "Instant Isolated Demo",
      infoDemoValue: "Launch Live Demo →",
      infoLegalLabel: "Legal & Support",
      fldNameLabel: "Full Name",
      fldNameHint: "Your name for our consultation follow-up (min. 2 characters).",
      fldNamePh: "e.g. Alex Morgan",
      fldEmailLabel: "Work Email",
      fldEmailHint: "Valid corporate email address for your trial/quote (e.g. name@company.com).",
      fldEmailPh: "name@company.com",
      fldCompanyLabel: "Company / Holding Name",
      fldCompanyHint: "Short legal or brand name of your organization.",
      fldCompanyPh: "e.g. Meridian Holding Inc.",
      fldPkgLabel: "Selected Plan",
      fldPkgHint: "Select the tier closest to your organization and sector.",
      fldCountLabel: "Active Entities",
      fldCountHint: "Number of companies to unify in Opselix.",
      fldNotesLabel: "Priority Modules & Notes",
      fldNotesHint: "Optional: e.g. export landed cost, construction billing, MRP production, or migration needs.",
      fldNotesPh: "Share your priorities briefly...",
      fldSubmit: "Prepare email draft",
      successBadge: "Draft ready",
      successTitle: "Your request hasn’t been sent yet",
      successDesc: "Open the draft in your email app and press Send. If the app doesn’t open, copy the summary and email it to info@opselix.com.",
      successMailBtn: "Open email draft",
      successCopyBtn: "Copy summary",
      successCopiedBtn: "Copied",
      successDemoBtn: "Open Live Demo",
      successResetBtn: "Edit form",
      footerTagline: "24-module AI-native holding and enterprise ERP cockpit · EnsomaTech, Powered by Almita.",
      footerPlatform: "Platform",
      footerAccess: "Access & Legal",
      footerApp: "Sign in to Opselix",
      footerLiveDemo: "Live Isolated Demo",
      footerIos: "App Store (iOS)",
      footerPrivacy: "Privacy Policy",
      footerSupport: "Support Center",
      footerGuide: "Sales follow-up (Turkish)",
      footerErp: "ERP examples for businesses",
      videoDialogTitle: "Opselix Short Presentation (30s)",
      closeLabel: "Close",
      errIconLabel: "Error",
      errRequired: "This field is required.",
      errEmail: "Please enter a valid email address (e.g. name@company.com).",
      errMinLen: "Please enter at least 2 characters.",
      liveSummaryErr: "{n} form field(s) need attention: {msg}",
      liveClear: "Form inputs look good.",
      privacyPageTitle: "Opselix Privacy Policy",
      privacyPageDesc: "Transparent data handling, on-device biometrics, and isolated demo principles for Opselix Web & iOS.",
      supportPageTitle: "Opselix Support Center",
      supportPageDesc: "Direct channels for live demo access, enterprise onboarding, and web/iOS troubleshooting."
    }
  };

  // Hero Command Deck data per tab + company scope (clearly sample/demo)
  const DECK_TABS = [
    { webp: "assets/ui-01-pano.webp", fallback: "assets/ui-01-pano.png" },
    { webp: "assets/ui-06-menu.webp", fallback: "assets/ui-06-menu.webp" },
    { webp: "assets/ui-07-ocr.webp", fallback: "assets/ui-07-ocr.webp" },
    { webp: "assets/ui-08-sunum.webp", fallback: "assets/ui-08-sunum.webp" },
    { webp: "assets/ui-04-finans.webp", fallback: "assets/ui-04-finans.webp" }
  ];

  const DECK_CONTENT = {
    tr: {
      scopes: {
        holding: "Holding Konsolide",
        uretim: "Üretim A.Ş.",
        ihracat: "İhracat A.Ş."
      },
      tabs: [
        {
          kicker: "01 · KURUCU KOKPİTİ",
          title: {
            holding: "Tüm grup şirketlerinin tek ekranda anlık nabzı",
            uretim: "Üretim A.Ş. günlük hat ve görev radarı",
            ihracat: "İhracat A.Ş. teklif ve sevkiyat özeti"
          },
          desc: "Gecikmiş görevler, vadesi gelen alacak sinyalleri, 3D Kurucu Villası ve hızlı fırsat/teklif aksiyonları rol yetkisine göre süzülür.",
          kpis: {
            holding: [["Aktif Kapsam", "Tüm Şirketler"], ["Risk Radarı", "3 Aktif Sinyal"], ["Onay Akışı", "7/24 İzole"]],
            uretim: [["Kapsam", "Üretim A.Ş."], ["Açık İş Emri", "MRP Bağlı"], ["Kalite DÖF", "Güncel"]],
            ihracat: [["Kapsam", "İhracat A.Ş."], ["Proforma", "Çoklu Döviz"], ["Gümrük", "GTİP Eşleşti"]]
          },
          feed: [
            ["Pano → Finans:", "Vadesi geçen alacak sinyali yaşlandırma kartından beslendi."],
            ["CRM → Satış:", "Doğrulanmış B2B fırsatları tek tıkla proformaya hazır."],
            ["Kurucu Villası:", "Çoklu şirket görünümü tek dokunuşla açılıyor."]
          ]
        },
        {
          kicker: "02 · CRM & 24 MODÜL GEZİNTİSİ",
          title: {
            holding: "24 entegre modüle sıfır eklenti karmaşasıyla erişim",
            uretim: "Üretim, stok, bakım ve kalite tek menüde",
            ihracat: "CRM, proforma, gümrük ve e-posta otomasyonu yan yana"
          },
          desc: "Kullanıcı yetkisine göre süzülen modüler navigasyon; satış, üretim, inşaat, KVKK ve yapay zekâ ekranlarını aynı çatı altında sunar.",
          kpis: {
            holding: [["Modül Sayısı", "24 Entegre"], ["Yetki Modeli", "Rol & Şirket"], ["Çevrimdışı", "PWA Saha"]],
            uretim: [["Üretim & MRP", "Reçete Aktif"], ["Depo WMS", "QR / Barkod"], ["Bakım & İSG", "Bağlı"]],
            ihracat: [["CRM & Fuar", "DNS Doğrulu"], ["Dış Ticaret", "GTİP + L/C"], ["AB CBAM", "Karbon Hazır"]]
          },
          feed: [
            ["Yetki Motoru:", "Şirketler arası veri sızıntısına karşı kesin izolasyon."],
            ["Arama (Ctrl+K):", "Tüm modül ve kayıtlara milisaniyede atlama."],
            ["Özel Rapor:", "Kod yazmadan tablo ve grafik tasarımı."]
          ]
        },
        {
          kicker: "03 · YZ GÖRSELLİ BELGE OKUMA (OCR)",
          title: {
            holding: "Fatura, irsaliye ve kartvizitten doğrudan ERP kaydına",
            uretim: "Tedarikçi irsaliyesini kameradan stok girişine çevir",
            ihracat: "Konşimento ve fatura kalemlerini otomatik ayrıştır"
          },
          desc: "Telefon kamerası veya masaüstü tarayıcıyla çoklu sayfa yükleyin; Akıllı Belge YZ satırları ayıklayıp onayınıza sunsun.",
          kpis: {
            holding: [["Giriş Kanalı", "Kamera / PDF"], ["Çıktı", "Yapısal Kalem"], ["Arşiv", "Klasör Bağlı"]],
            uretim: [["Stok Eşleme", "Barkod + SKU"], ["İrsaliye", "Satınalma Bağlı"], ["Onay", "Tek Dokunuş"]],
            ihracat: [["Evrak Tipi", "Fatura / Çeki"], ["GTİP Uyumu", "Otomatik"], ["Ekler", "Kayıt Altında"]]
          },
          feed: [
            ["Kamera → OCR:", "Çoklu sayfa görsellerde başlık, vergi no ve satır çıkarımı."],
            ["OCR → Stok/Finans:", "Kalemler taslak fatura veya stok hareketine aktarılır."],
            ["Belgeler:", "Tüm ekler ilgili cari ve sipariş kartına bağlanır."]
          ]
        },
        {
          kicker: "04 · KILAVUZ & CANLI SUNUM STÜDYOSU",
          title: {
            holding: "Yönetim kurulu ve müşteriye canlı verili PDF/PPTX sunum",
            uretim: "Üretim ve kalite KPI'larını markalı rapora dönüştür",
            ihracat: "Müşteri sektörüne özel teklif dosyasını saniyede üret"
          },
          desc: "Müşteri veya toplantı konusunu seçin; canlı ERP modül doneleriyle hazırlanan indirilebilir PPTX/PDF sunumlar tek tıkla oluşur.",
          kpis: {
            holding: [["Çıktı Formatı", "PDF & PPTX"], ["Veri Kaynağı", "Canlı ERP"], ["İhracat", "iOS Share Sheet"]],
            uretim: [["Modül Seti", "MRP + Kalite"], ["Güncellik", "Anlık Çekim"], ["Paylaşım", "Tek Tık"]],
            ihracat: [["Sektör Dili", "Çok Dilli"], ["Sunum", "Marka Şablonu"], ["Gönderim", "E-posta Ekli"]]
          },
          feed: [
            ["Sunum Stüdyosu:", "20+ modül anlatım kartı ve konuşmacı notu dahil."],
            ["Canlı Sahne:", "İhracat müşterilerine anlık sunum ve PPTX indirme."],
            ["iOS Paylaşım:", "İndirilen sunum tek dokunuşla WhatsApp veya mailde."]
          ]
        },
        {
          kicker: "05 · KONSOLİDE FİNANS & AI KAPANIŞ",
          title: {
            holding: "Nakit akışı, yaşlandırma ve dönem kilidi tek bilançoda",
            uretim: "Üretim maliyeti ve tedarikçi borç takibi",
            ihracat: "Dövizli alacak yaşlandırma ve banka mutabakatı"
          },
          desc: "Açık alacak/borç, banka mutabakatı, çek/senet, kasa farkları ve dönem denetimli kapanış UDQ kontrolleri kesintisiz çalışır.",
          kpis: {
            holding: [["Konsolidasyon", "Çoklu Şirket"], ["Dönem Kilidi", "Zorunlu Denetim"], ["Karbon", "AB CBAM"]],
            uretim: [["Maliyet", "Reçete Bazlı"], ["POS / Kasa", "Vardiya Fişli"], ["Mutabakat", "Otomatik"]],
            ihracat: [["Döviz", "Çoklu Para"], ["Tahsilat", "Yaşlandırma"], ["Denetim İzi", "Değişmez Log"]]
          },
          feed: [
            ["Finans → UDQ:", "AI kapanış kontrolü eksik veya çelişkili yevmiyeyi uyarır."],
            ["Gümrük → CBAM:", "İhracat emisyon verileri finans/ESG tablosuna akar."],
            ["KVKK Uyum:", "Fatura bağı olan cariler anonimleştirme sırasında korunur."]
          ]
        }
      ]
    },
    en: {
      scopes: {
        holding: "Group Consolidated",
        uretim: "Manufacturing Inc.",
        ihracat: "Export Co."
      },
      tabs: [
        {
          kicker: "01 · FOUNDER COCKPIT",
          title: {
            holding: "Real-time group pulse across every subsidiary",
            uretim: "Manufacturing Inc. plant & task radar",
            ihracat: "Export Co. quote & shipment overview"
          },
          desc: "Overdue tasks, aging receivables alerts, the 3D Founder Villa, and quick deal/quote triggers filtered cleanly by user role.",
          kpis: {
            holding: [["Active Scope", "All Entities"], ["Risk Radar", "3 Active Signals"], ["Approvals", "24/7 Isolated"]],
            uretim: [["Scope", "Manufacturing"], ["Work Orders", "MRP Linked"], ["Quality CAPA", "Current"]],
            ihracat: [["Scope", "Export Co."], ["Proformas", "Multi-Currency"], ["Customs", "HS Matched"]]
          },
          feed: [
            ["Cockpit → Finance:", "Overdue receivable signal fed directly from aging ledger."],
            ["CRM → Sales:", "DNS-verified B2B deals convert to proformas in one tap."],
            ["Founder Villa:", "Multi-company navigation opens from the top bar."]
          ]
        },
        {
          kicker: "02 · CRM & 24 MODULES HUB",
          title: {
            holding: "Zero plugin sprawl across all 24 integrated modules",
            uretim: "Production, WMS inventory, maintenance & quality unified",
            ihracat: "CRM, export proformas, customs & 24/7 outreach side by side"
          },
          desc: "Role-scoped navigation unifies sales, manufacturing, construction, KVKK compliance, and AI workspaces under one security model.",
          kpis: {
            holding: [["Modules", "24 Native"], ["Permissions", "Role & Entity"], ["Offline Mode", "PWA Field"]],
            uretim: [["MRP", "BOM Active"], ["WMS Stock", "QR / Barcode"], ["Maintenance", "Integrated"]],
            ihracat: [["CRM Shows", "DNS Verified"], ["Customs", "HS + LC"], ["EU CBAM", "Carbon Ready"]]
          },
          feed: [
            ["Isolation Engine:", "Strict cross-subsidiary boundaries enforced in queries."],
            ["Global Search:", "Jump to any record or module in milliseconds."],
            ["Report Designer:", "Build custom tables and charts without code."]
          ]
        },
        {
          kicker: "03 · VISUAL DOCUMENT AI (OCR)",
          title: {
            holding: "From invoices, waybills & cards straight to ERP entries",
            uretim: "Scan incoming supplier receipts directly into WMS stock",
            ihracat: "Extract packing lists and invoice lines automatically"
          },
          desc: "Upload multi-page scans from phone camera or desktop so Vision AI extracts structured line items for one-tap approval.",
          kpis: {
            holding: [["Capture", "Camera / PDF"], ["Output", "Line Items"], ["Archive", "Folder Linked"]],
            uretim: [["SKU Match", "Barcode Ready"], ["Receipts", "PO Linked"], ["Approval", "One Tap"]],
            ihracat: [["Docs", "Invoice / BL"], ["HS Match", "Automated"], ["Attachments", "Scoped"]]
          },
          feed: [
            ["Camera → OCR:", "Extracts header tax IDs and line-item quantities cleanly."],
            ["OCR → Finance/WMS:", "Draft entries populate without manual retyping."],
            ["Documents:", "Two-way attachment links on customer and order cards."]
          ]
        },
        {
          kicker: "04 · GUIDE & PRESENTATION STUDIO",
          title: {
            holding: "Export live-data PDF & PPTX board decks in seconds",
            uretim: "Turn live plant & quality KPIs into branded reports",
            ihracat: "Build tailored multi-language export pitches instantly"
          },
          desc: "Choose client industry and scope to generate downloadable PPTX/PDF decks populated with live ERP metrics and speaker notes.",
          kpis: {
            holding: [["Formats", "PDF & PPTX"], ["Data Source", "Live ERP"], ["Mobile", "iOS Share Sheet"]],
            uretim: [["Deck Modules", "MRP + CAPA"], ["Freshness", "Real-Time"], ["Delivery", "One Click"]],
            ihracat: [["Language", "Multilingual"], ["Design", "Brand Template"], ["Dispatch", "Email Ready"]]
          },
          feed: [
            ["Studio Builder:", "Includes 20+ module slides and executive discovery notes."],
            ["Live Stage:", "Present online or export clean PPTX decks."],
            ["iOS Share:", "Forward generated decks via Mail or Files immediately."]
          ]
        },
        {
          kicker: "05 · CONSOLIDATED FINANCE & AI CLOSE",
          title: {
            holding: "Cashflow, aging & period-locked ledgers in one view",
            uretim: "Recipe-based costing and supplier AP schedules",
            ihracat: "Multi-currency AR aging and bank reconciliation"
          },
          desc: "Open AR/AP, bank recon, checks/notes, POS shift totals, and AI close checks work continuously with period-lock enforcement.",
          kpis: {
            holding: [["Consolidation", "Multi-Entity"], ["Period Lock", "Enforced"], ["Carbon", "EU CBAM"]],
            uretim: [["Costing", "BOM Driven"], ["POS Shifts", "Batch Voucher"], ["Recon", "Automated"]],
            ihracat: [["Currency", "Multi-FX"], ["Collections", "Aging Radar"], ["Audit Trail", "Immutable"]]
          },
          feed: [
            ["Finance → AI Close:", "Flags missing or inconsistent period entries before sign-off."],
            ["Customs → CBAM:", "Export emissions feed EU compliance tables cleanly."],
            ["KVKK Engine:", "Preserves legal invoice links during anonymization."]
          ]
        }
      ]
    }
  };

  const JARVIS_PROMPTS = {
    tr: [
      {
        meta: "Örnek Demo Yanıtı · Rol: Holding Yönetici",
        text: "İhracat A.Ş. için son 30 günde açık proformalarda ortalama brüt kârlılık korundu; bekleyen 3 gümrük dosyasından 2'si menşe ve GTİP doğrulamasını tamamladı."
      },
      {
        meta: "Örnek Demo Yanıtı · Rol: Finans & CFO (İzole)",
        text: "Holding genelinde vadesi geçen 1 açık alacak sinyali Finans / Nakit & Yaşlandırma ekranında işaretlendi; otomatik hatırlatma taslağı yönetici onayı bekliyor."
      },
      {
        meta: "Örnek Demo Yanıtı · Rol: Üretim & MRP Sorumlusu",
        text: "Üretim A.Ş. deposunda 2 kritik hammadde emniyet stoğunun altında; ilgili MRP reçetesi için Tedarik modülünde otomatik teklif toplama taslağı hazırlandı."
      }
    ],
    en: [
      {
        meta: "Sample Demo Reply · Role: Holding Executive",
        text: "Across Export Co.'s open proformas over the last 30 days, target gross margin held steady; 2 of 3 pending customs folders cleared HS/GTIP & origin checks."
      },
      {
        meta: "Sample Demo Reply · Role: Finance / CFO (Scoped)",
        text: "One overdue receivable alert is flagged inside Finance / Cash & Aging; the follow-up reminder draft is queued and awaiting manager approval."
      },
      {
        meta: "Sample Demo Reply · Role: Production & MRP Lead",
        text: "Two raw materials at Manufacturing Inc. dipped below safety stock; competitive RFQ drafts were auto-generated in Sourcing from active BOM requirements."
      }
    ]
  };

  const FLOW_STEPS = {
    tr: [
      {
        badge: "01 · CRM & Fuar Analizi",
        name: "CRM & Fuar",
        title: "Fuar kartvizitinden doğrulanmış B2B fırsat hunisine",
        text: "Web formu, fuar analizi veya YZ OCR ile gelen müşteri adayı otomatik veri sağlığı ve DNS doğrulamasından geçer; marka temsilcisine ve ilgili şirkete yönlendirilir.",
        upstream: "Web Formları · Belge OCR · Marka E-posta",
        downstream: "Satış Teklifi · 7/24 Takip Planı · İş Akışı"
      },
      {
        badge: "02 · Satış, Proforma & İhracat",
        name: "Teklif & İhracat",
        title: "Çoklu döviz tekliften ihracat kârlılığına",
        text: "Onaylanan CRM fırsatı tek tıkla proforma ve satış siparişine dönüşür. İhracat kârlılık hesabı, POS hızlı satış ve iskonto kuralları aynı kartta tutulur.",
        upstream: "CRM Fırsatları · Ürün Katalogları · Kur Tablosu",
        downstream: "MRP Üretim Planı · Stok Rezervi · e-Belge"
      },
      {
        badge: "03 · Üretim & MRP",
        name: "MRP & Üretim",
        title: "Reçete patlatma ve iş merkezi kapasite planlaması",
        text: "Sipariş miktarına göre hammadde ve yarı mamul reçeteleri çözülür. Eksik malzemeler için satınalma/tedarik talepleri otomatik açılır, iş emirleri planlanır.",
        upstream: "Satış Siparişleri · Ürün Reçeteleri · Makine Kapasitesi",
        downstream: "Satınalma Talebi · Kalite Kontrol · Bakım Emri"
      },
      {
        badge: "04 · Stok & Barkod WMS",
        name: "Stok & WMS",
        title: "Depo transferi, barkod okutma ve çevrimdışı saha teslimatı",
        text: "Üretimden çıkan mamul veya tedarikten gelen hammadde QR/barkod ile depo rafına işlenir. Çevrimdışı PWA saha modu bağlantısız sahalarda bile imzalı teslimat alır.",
        upstream: "Üretim Çıktısı · Satınalma İrsaliyesi · Sayım",
        downstream: "Sevkiyat · Gümrük Dosyası · Maliyet Muhasebesi"
      },
      {
        badge: "05 · Gümrük & Dış Ticaret",
        name: "Gümrük & GTİP",
        title: "GTİP, konşimento, menşe ve akreditif dosyası bütünlüğü",
        text: "Sevkiyata hazır ihracat kalemleri GTİP kodları, beyanname, konşimento ve akreditif takibiyle eşleşir; ihracat karbon verileri AB CBAM tablosuna akar.",
        upstream: "İhracat Siparişi · Depo Çıkışı · AB CBAM Kataloğu",
        downstream: "Finans Tahsilatı · ESG Karbon Raporu"
      },
      {
        badge: "06 · Finans & e-Belge",
        name: "Finans & e-Belge",
        title: "Otomatik yevmiye, banka mutabakatı ve dönem denetimi",
        text: "Satış, iade, hakediş, çek/senet ve vardiya kapanışları dönem kilidi denetimiyle muhasebeleşir; mizan, nakit akışı ve yapay zekâ kapanış UDQ kontrolleri güncellenir.",
        upstream: "Tüm Ticari Hareketler · Banka Ekstresi · Hakediş",
        downstream: "Konsolide Holding Bilançosu · Mali Müşavir Raporu"
      },
      {
        badge: "07 · Konsolide Kokpit & Jarvis YZ",
        name: "Konsolide & Jarvis YZ",
        title: "Kurucu Ofisi, Özel Raporlar ve Canlı Sunum Stüdyosu",
        text: "Yönetim kurulu; çok şirketli konsolide verileri 3D Kurucu Villası'nda veya Jarvis sesli asistanında sorgular, canlı verili PDF/PPTX sunuma dönüştürür.",
        upstream: "24 Modülün Canlı Verisi · Rol & Şirket Yetkileri",
        downstream: "Yönetim Kararları · 7/24 Planlı YZ İletişim"
      }
    ],
    en: [
      {
        badge: "01 · CRM & Trade Show Intelligence",
        name: "CRM & Shows",
        title: "From trade-show scan to DNS-verified B2B pipeline",
        text: "Leads arriving from web forms, exhibitions, or AI OCR pass automatic data-hygiene and DNS checks before routing to the right brand owner and company.",
        upstream: "Web Forms · Document OCR · Brand Mailboxes",
        downstream: "Sales Quote · 24/7 Follow-Up Plan · Workflows"
      },
      {
        badge: "02 · Sales, Proforma & Export",
        name: "Quotes & Export",
        title: "Multi-currency proformas and export profitability in one card",
        text: "Approved CRM opportunities convert into proformas and sales orders in one tap, tracking export margins, POS retail shifts, and discount approvals.",
        upstream: "CRM Opportunities · Product Catalogs · FX Rates",
        downstream: "MRP Plan · Stock Reservation · e-Documents"
      },
      {
        badge: "03 · Production & MRP",
        name: "MRP & Plants",
        title: "BOM explosion and work-center capacity planning",
        text: "Orders explode multi-level recipes against live warehouse balances, automatically raising purchase requests for shortages and scheduling work orders.",
        upstream: "Sales Orders · BOM Recipes · Work Center Capacity",
        downstream: "Purchase Requests · Quality Checks · Maintenance"
      },
      {
        badge: "04 · Inventory & Barcode WMS",
        name: "Stock & WMS",
        title: "Barcode/QR scanning and offline PWA field proof-of-delivery",
        text: "Finished goods and incoming materials log straight to bin locations via mobile scanning. Offline field mode captures signatures even without reception.",
        upstream: "Production Output · Supplier Receipts · Cycle Counts",
        downstream: "Dispatch · Customs Folder · Cost Accounting"
      },
      {
        badge: "05 · Customs & Foreign Trade",
        name: "Customs & HS",
        title: "HS/GTIP codes, bills of lading, origin & LC tracking",
        text: "Export shipments stay linked with customs declarations, origin documents, and letters of credit while embedded emissions feed EU CBAM reports.",
        upstream: "Export Orders · Warehouse Dispatch · EU CBAM Metrics",
        downstream: "Collections · ESG Carbon Compliance"
      },
      {
        badge: "06 · Finance & e-Document",
        name: "Finance & Ledger",
        title: "Period-locked journals, bank reconciliation & AI close",
        text: "Invoices, progress billings, checks/notes, and POS shift summaries post with period-lock validation into trial balances, cashflow, and AI close checks.",
        upstream: "All Commercial Flows · Bank Feeds · Progress Billings",
        downstream: "Consolidated Group Balance Sheet · Audit Exports"
      },
      {
        badge: "07 · Consolidated Cockpit & Jarvis AI",
        name: "Group & Jarvis AI",
        title: "Founder Office, Custom Reports & Live Presentation Studio",
        text: "Executives query live group KPIs through Jarvis voice/text AI or the 3D Founder Villa and export live-data PDF/PPTX board decks in seconds.",
        upstream: "Live Data Across 24 Modules · Role & Entity Scopes",
        downstream: "Executive Decisions · 24/7 Scheduled AI Outreach"
      }
    ]
  };

  const MODULES = [
    { id: 1, cat: "ai", video: "assets/moduller/opselix-pano.mp4", dur: 38, tr: ["Pano & Rapor Tasarımcısı", "Kurucu Ofisi, canlı KPI kartları, takvim ve kodsuz özel rapor oluşturucu."], en: ["Cockpit & Report Designer", "Founder Office, live KPI tiles, calendar, and no-code custom report builder."] },
    { id: 2, cat: "sales", video: "assets/moduller/opselix-crm.mp4", dur: 39, tr: ["CRM & Fuar Analizi", "Fırsat hunisi, fuar ROI analizi, veri sağlığı skoru ve web formları."], en: ["CRM & Exhibition Analytics", "Deal pipeline, trade-show ROI, contact hygiene scoring, and web forms."] },
    { id: 3, cat: "sales", video: "assets/moduller/opselix-satis.mp4", dur: 37, tr: ["Satış, İhracat & POS", "Teklif, proforma, ihracat kârlılık analizi ve vardiya tabanlı POS."], en: ["Sales, Export & POS", "Quotes, proformas, export margin modeling, and shift-based POS."] },
    { id: 4, cat: "ops", video: "assets/moduller/opselix-satinalma.mp4", dur: 31, tr: ["Satınalma", "Sipariş onayları, tedarikçi fiyat geçmişi ve teslimat takibi."], en: ["Purchasing", "Purchase order approvals, vendor price history, and receipt tracking."] },
    { id: 5, cat: "ops", video: "assets/moduller/opselix-stok.mp4", dur: 30, tr: ["Stok & Barkod WMS", "QR/barkod okuma, depo raf transferi ve çoklu fiyat katalogları."], en: ["Inventory & Barcode WMS", "QR/barcode scanning, warehouse bin transfers, and multi-tier catalogs."] },
    { id: 6, cat: "ops", video: "assets/moduller/opselix-uretim.mp4", dur: 31, tr: ["Üretim & MRP", "Çok seviyeli reçeteler, malzeme ihtiyaç planı ve iş merkezi kapasitesi."], en: ["Production & MRP", "Multi-level BOMs, material requirements planning, and work-center capacity."] },
    { id: 7, cat: "finance", video: "assets/moduller/opselix-finans.mp4", dur: 35, tr: ["Konsolide Finans & CBAM", "Grup bilançosu, nakit akışı, çek/senet, banka mutabakatı ve AB CBAM."], en: ["Consolidated Finance & CBAM", "Group balance sheet, cashflow, checks/notes, bank recon, and EU CBAM."] },
    { id: 8, cat: "sector", video: "assets/moduller/opselix-insaat.mp4", dur: 37, tr: ["İnşaat & Hakediş", "Şantiye projeleri, taşeron hakedişleri, maliyet ve parsel renderları."], en: ["Construction & Progress Billing", "Site projects, subcontractor progress billing, cost tracking, and renders."] },
    { id: 9, cat: "sector", video: "assets/moduller/opselix-gayrimenkul.mp4", dur: 34, tr: ["Gayrimenkul & Değerleme", "Ünite portföyü, satış matrisi, piyasa emsal analizi ve değerleme."], en: ["Real Estate & Valuation", "Unit inventory, interactive sales matrix, market comps, and appraisals."] },
    { id: 10, cat: "finance", video: "assets/moduller/opselix-personel.mp4", dur: 35, tr: ["Personel & Öz-Servis", "Çalışan kartları, puantaj, izin/bordro öz-servis portalı."], en: ["HR & Employee Self-Service", "Staff records, timesheets, leave requests, and payroll self-service."] },
    { id: 11, cat: "sector", video: "assets/moduller/opselix-filo.mp4", dur: 30, tr: ["Filo & Yakıt/KKEG", "Araç rota, yakıt tüketimi, bakım maliyeti ve vergi KKEG ayrımı."], en: ["Fleet & Fuel/KKEG", "Vehicle routes, fuel logs, operating costs, and tax disallowance tracking."] },
    { id: 12, cat: "sector", video: "assets/moduller/opselix-atik.mp4", dur: 29, tr: ["Atık Yönetimi & Karbon", "Akıllı konteyner haritası, toplama rotası ve karbon kokpiti."], en: ["Waste & Carbon Cockpit", "Smart container map, collection routes, and corporate emissions tracking."] },
    { id: 13, cat: "ops", video: "assets/moduller/opselix-gumruk.mp4", dur: 31, tr: ["Gümrük & Dış Ticaret", "GTİP, beyanname, konşimento, menşe belgesi ve akreditif takibi."], en: ["Customs & Foreign Trade", "HS/GTIP codes, customs entries, bills of lading, origin certs, and LCs."] },
    { id: 14, cat: "ops", video: "assets/moduller/opselix-kalite.mp4", dur: 29, tr: ["Kalite & DÖF", "Uygunsuzluk kayıtları, DÖF aksiyonları, denetim ve kalibrasyon."], en: ["Quality & CAPA", "Non-conformance logs, corrective actions, audits, and device calibration."] },
    { id: 15, cat: "finance", video: "assets/moduller/opselix-isg.mp4", dur: 29, tr: ["İSG (İş Sağlığı)", "Risk değerlendirme, eğitim kayıtları, kaza/ramak kala ve KKD zimmeti."], en: ["HSE (Health & Safety)", "Risk assessments, safety training, incident/near-miss logs, and PPE."] },
    { id: 16, cat: "ops", video: "assets/moduller/opselix-bakim.mp4", dur: 27, tr: ["Bakım & İş Emri", "Varlık sicili, periyodik bakım planı, iş emirleri ve yedek parça."], en: ["Maintenance & Work Orders", "Asset registry, preventive schedules, work orders, and spare parts."] },
    { id: 17, cat: "sales", video: "assets/moduller/opselix-tedarik.mp4", dur: 29, tr: ["Tedarik & Portal", "Satınalma talepleri, çoklu teklif toplama ve tedarikçi portalı."], en: ["Sourcing & Supplier Portal", "Requisitions, competitive RFQs, and external vendor response portal."] },
    { id: 18, cat: "sector", video: "assets/moduller/opselix-saha.mp4", dur: 29, tr: ["Çevrimdışı Saha (PWA)", "Bağlantısız ortamda servis formu, imza ve otomatik senkronizasyon."], en: ["Offline Field Service (PWA)", "Field tickets, digital signatures, and background sync without signal."] },
    { id: 19, cat: "finance", video: "assets/moduller/opselix-kvkk.mp4", dur: 29, tr: ["KVKK & VERBİS Uyumu", "Aydınlatma, açık rıza, VERBİS envanteri ve güvenli anonimleştirme."], en: ["KVKK / GDPR Compliance", "Consents, disclosure texts, VERBIS inventory, and safe anonymization."] },
    { id: 20, cat: "sales", video: "assets/moduller/opselix-sosyal.mp4", dur: 27, tr: ["Sosyal Medya Planı", "Çok kanallı kurumsal içerik takvimi ve marka yayın planlaması."], en: ["Social Media Planner", "Multi-channel corporate content calendar and brand campaign scheduling."] },
    { id: 21, cat: "ai", video: "assets/moduller/opselix-belgeler.mp4", dur: 30, tr: ["Belgeler & Akıllı OCR", "Klasör arşivi, kameradan belge tarama ve görsel YZ ile kalem okuma."], en: ["Documents & Smart OCR", "Structured folders, mobile scanning, and vision AI line-item extraction."] },
    { id: 22, cat: "ai", video: "assets/moduller/opselix-kilavuz.mp4", dur: 29, tr: ["Kılavuz & Sunum Stüdyosu", "Canlı ERP verileriyle beslenen markalı PDF ve PPTX sunum üretimi."], en: ["Guide & Presentation Studio", "Branded PDF and PPTX board decks populated from live ERP records."] },
    { id: 23, cat: "ai", video: "assets/moduller/opselix-ayarlar.mp4", dur: 28, tr: ["İş Akışı, 7/24 E-posta & WA", "Kural motoru, e-Belge, 7/24 planlı marka e-postası ve WhatsApp."], en: ["Workflows, 24/7 Email & WA", "Rule automation, e-Docs, 24/7 scheduled brand email & WhatsApp."] },
    { id: 24, cat: "ai", tr: ["Opselix YZ Asistan · Ses & Foto", "Her ekrandan sesle veya fotoğraf çekerek fatura, fiş, teklif ve cari taslağı oluşturma."], en: ["Opselix AI Assistant · Voice & Photo", "Always-on assistant to draft invoices, receipts, quotes, and contacts by voice or photo."] }
  ];

  const CAT_LABELS = {
    tr: { sales: "Satış & CRM", ops: "Üretim & Lojistik", finance: "Finans & Uyum", sector: "Sektörel & Saha", ai: "YZ & Otomasyon" },
    en: { sales: "Sales & CRM", ops: "Production & Logistics", finance: "Finance & Compliance", sector: "Industry & Field", ai: "AI & Automation" }
  };

  // Safe vector SVG path definitions per module category
  const CAT_ICON_PATHS = {
    sales: "M4 17l5-5 4 4 7-8M16 8h4v4",
    ops: "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zm0 9l8-4.5M12 12v9M12 12L4 7.5",
    finance: "M12 3l7 3v5c0 4.5-3 8.4-7 10-4-1.6-7-5.5-7-10V6l7-3zm-2.5 9.5l2 2 3.5-4",
    sector: "M3 20h18M5 20V8l7-4 7 4v12M9 12h2m2 0h2M9 16h2m2 0h2",
    ai: "M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8L12 3zm6 13l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2z"
  };

  let currentLang = "tr";
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "tr") currentLang = saved;
  } catch {
    // Ignore storage restriction
  }
  // Short addresses (/en/, /tr/) and ad links carry the language as ?lang=; it wins over the saved choice.
  try {
    const urlLang = new URLSearchParams(window.location.search).get("lang");
    if (urlLang === "en" || urlLang === "tr") {
      currentLang = urlLang;
      try {
        localStorage.setItem(STORAGE_KEY, urlLang);
      } catch {
        // Ignore storage restriction
      }
    }
  } catch {
    // Ignore unsupported URL API
  }

  let currentCategory = "all";
  let currentFlowStep = 0;
  let currentDeckTab = 0;
  let currentDeckScope = "holding";
  let currentJarvisPrompt = 0;
  let flowTimer = null;
  let currentBilling = "annual";
  let currentCurrency = currentLang === "en" ? "usd" : "try";
  let currencyManuallySet = false;
  let currentFounding = true;
  const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let flowPaused = prefersReducedMotion;

  // Lansman dönemi: fiyatlar kesinleşmedi, sitede rakam gösterilmez; teklifte netleşir.
  // Fiyatlar kesinleşince true yapın: tablo, hesaplayıcı ve form yeniden rakam gösterir.
  const PRICES_PUBLIC = false;
  const quoteLabel = () => (currentLang === "en" ? "Get a quote" : "Teklif alın");
  const quoteNote = () => (currentLang === "en"
    ? "Founding Customer Program · price confirmed in your quote"
    : "Kurucu Müşteri Programı · fiyat teklifte netleşir");

  // Single Source of Truth for 4-Tier Smart Pricing
  const PRICING_PLANS = {
    ihracat: {
      includedCompanies: 1,
      includedUsers: 5,
      try: { monthly: 4900, annualEq: 4080, extraUser: 490, extraCompany: 1900 },
      usd: { monthly: 149, annualEq: 124, extraUser: 15, extraCompany: 59 },
      tr: ["İhracat & Dış Ticaret", "1 Şirket · 5 Kullanıcı dahil; navlun sonrası net kâr marjı, GTİP ve müşteri portalı."],
      en: ["Export & Global Trade", "1 Entity · 5 Users included; freight-adjusted net margin, HS/GTIP, and buyer portal."]
    },
    insaat: {
      includedCompanies: 1,
      includedUsers: 10,
      try: { monthly: 6900, annualEq: 5750, extraUser: 390, extraCompany: 2400 },
      usd: { monthly: 199, annualEq: 165, extraUser: 12, extraCompany: 69 },
      tr: ["İnşaat & Proje", "1 Şirket · 10 Kullanıcı dahil; 6306 kentsel dönüşüm, kat karşılığı, hakediş ve barter."],
      en: ["Construction & Project", "1 Entity · 10 Users included; urban renewal (6306), land-share, progress billing & barter."]
    },
    holding: {
      includedCompanies: 3,
      includedUsers: 20,
      try: { monthly: 12900, annualEq: 10750, extraUser: 390, extraCompany: 2900 },
      usd: { monthly: 349, annualEq: 290, extraUser: 12, extraCompany: 79 },
      tr: ["Holding & Tam ERP", "24 modül, 3 şirket · 20 kullanıcı dahil; konsolide finans, Jarvis YZ ve 7/24 e-posta."],
      en: ["Holding & Full ERP", "All 24 modules, 3 entities · 20 users; consolidated finance, Jarvis AI, and 24/7 email."]
    },
    kurumsal: {
      includedCompanies: 5,
      includedUsers: 50,
      isAnchor: true,
      try: { monthly: 29000, annualEq: 24167, extraUser: 290, extraCompany: 2500 },
      usd: { monthly: 990, annualEq: 825, extraUser: 9, extraCompany: 69 },
      tr: ["Kurumsal Özel Bulut", "Dedicated sunucu/veritabanı izolasyonu, BYOK şifreleme, veri göçü ve öncelikli SLA."],
      en: ["Private Cloud / Dedicated", "Dedicated isolated infrastructure, BYOK encryption, ERP data migration, and SLA."]
    }
  };

  function formatMoney(amount, currency) {
    const rounded = Math.round(amount);
    if (currency === "usd") {
      return `$${rounded.toLocaleString("en-US")}`;
    }
    return `₺${rounded.toLocaleString("tr-TR")}`;
  }

  function computePlanUnitPrice(planKey, extraCompanies, extraUsers) {
    const spec = PRICING_PLANS[planKey];
    const rates = spec[currentCurrency];
    const baseStd = currentBilling === "annual" ? rates.annualEq : rates.monthly;
    const baseFinal = currentFounding ? Math.round(baseStd * 0.7) : baseStd;
    const overage =
      Math.max(0, extraCompanies || 0) * rates.extraCompany +
      Math.max(0, extraUsers || 0) * rates.extraUser;
    return {
      standardMonthly: rates.monthly + overage,
      effectiveMonthly: baseFinal + overage,
      overage,
      extraUserRate: rates.extraUser,
      extraCompanyRate: rates.extraCompany
    };
  }

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.tr[key] || "";
  }

  function buildCatIcon(cat) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.9");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", CAT_ICON_PATHS[cat] || CAT_ICON_PATHS.ai);
    svg.appendChild(path);
    return svg;
  }

  function applyTranslations() {
    document.documentElement.lang = currentLang;
    const toggleLabel = document.getElementById("langLabel");
    if (toggleLabel) toggleLabel.textContent = currentLang === "tr" ? "EN" : "TR";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = t(key);
      if (!val) return;
      if (el.tagName === "LABEL" && el.querySelector(".req-mark")) {
        const mark = el.querySelector(".req-mark");
        el.textContent = val + " ";
        el.appendChild(mark);
      } else if (key && key.startsWith("b3L") && val.includes(":")) {
        const idx = val.indexOf(":");
        const strong = document.createElement("strong");
        strong.textContent = val.slice(0, idx + 1);
        el.textContent = "";
        el.append(strong, val.slice(idx + 1));
      } else {
        el.textContent = val;
      }
    });

    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      const spec = el.getAttribute("data-i18n-attr");
      if (!spec) return;
      spec.split(",").forEach((pair) => {
        const [attr, key] = pair.split(":");
        if (attr && key && t(key.trim())) {
          el.setAttribute(attr.trim(), t(key.trim()));
        }
      });
    });

    updateCommandDeckUI();
    updateJarvisUI();
    updateFlowUI();
    updateFlowButtonLabel();
    renderModules();
    updatePricingUI();
    updateSimulatorUI();
    translateAppliedScope();
  }

  // 1. Hero Interactive Command Deck
  function updateCommandDeckUI() {
    const content = DECK_CONTENT[currentLang];
    const tabSpec = DECK_TABS[currentDeckTab];
    const tabData = content && content.tabs[currentDeckTab];
    if (!tabData || !tabSpec) return;

    const kickerEl = document.getElementById("deckKicker");
    const titleEl = document.getElementById("deckTitle");
    const descEl = document.getElementById("deckDesc");
    const kpisEl = document.getElementById("deckKpis");
    const feedEl = document.getElementById("deckFeedList");
    const readoutPanel = document.getElementById("deckReadoutPanel");
    const picSource = document.getElementById("deckPictureSource");
    const screenImg = document.getElementById("deckScreenImg");

    if (kickerEl) {
      kickerEl.textContent = `${tabData.kicker} · ${content.scopes[currentDeckScope].toUpperCase()}`;
    }
    if (titleEl) titleEl.textContent = tabData.title[currentDeckScope];
    if (descEl) descEl.textContent = tabData.desc;

    if (kpisEl) {
      kpisEl.textContent = "";
      tabData.kpis[currentDeckScope].forEach(([lbl, val]) => {
        const tile = document.createElement("div");
        tile.className = "kpi-tile";
        const span = document.createElement("span");
        span.className = "kpi-label";
        span.textContent = lbl;
        const strong = document.createElement("strong");
        strong.className = "kpi-val";
        strong.textContent = val;
        tile.append(span, strong);
        kpisEl.appendChild(tile);
      });
    }

    if (feedEl) {
      feedEl.textContent = "";
      tabData.feed.forEach(([lead, body]) => {
        const li = document.createElement("li");
        const strong = document.createElement("strong");
        strong.textContent = lead;
        li.append(strong, " " + body);
        feedEl.appendChild(li);
      });
    }

    if (readoutPanel) {
      readoutPanel.setAttribute("aria-labelledby", `deckTab-${currentDeckTab}`);
    }
    if (picSource) picSource.srcset = tabSpec.webp;
    if (screenImg) screenImg.src = tabSpec.fallback;
  }

  function initCommandDeck() {
    const tabs = document.querySelectorAll(".deck-tab");
    const scopes = document.querySelectorAll(".scope-pill");
    if (!tabs.length) return;

    tabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-tab"));
        if (Number.isNaN(idx)) return;
        currentDeckTab = idx;
        tabs.forEach((tb) => {
          const active = tb === btn;
          tb.classList.toggle("is-active", active);
          tb.setAttribute("aria-selected", active ? "true" : "false");
        });
        updateCommandDeckUI();
      });
    });

    scopes.forEach((btn) => {
      btn.addEventListener("click", () => {
        currentDeckScope = btn.getAttribute("data-scope") || "holding";
        scopes.forEach((sc) => {
          const active = sc === btn;
          sc.classList.toggle("is-active", active);
          sc.setAttribute("aria-pressed", active ? "true" : "false");
        });
        updateCommandDeckUI();
      });
    });
  }

  // 2. Bento Jarvis Prompt Simulator
  function updateJarvisUI() {
    const metaEl = document.getElementById("jarvisReplyMeta");
    const textEl = document.getElementById("jarvisReplyText");
    const item = JARVIS_PROMPTS[currentLang][currentJarvisPrompt];
    if (!item || !metaEl || !textEl) return;
    metaEl.textContent = item.meta;
    textEl.textContent = item.text;
  }

  function initJarvisDemo() {
    const btns = document.querySelectorAll(".jarvis-prompt");
    if (!btns.length) return;
    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-prompt"));
        if (Number.isNaN(idx)) return;
        currentJarvisPrompt = idx;
        btns.forEach((b) => b.classList.toggle("is-active", b === btn));
        updateJarvisUI();
      });
    });
  }

  function openVideoModal(src, title, poster) {
    const videoDialog = document.getElementById("videoDialog");
    const previewVideo = document.getElementById("previewVideo");
    const videoDialogTitle = document.getElementById("videoDialogTitle");
    if (!videoDialog || !previewVideo) return;
    if (videoDialogTitle && title) videoDialogTitle.textContent = title;
    previewVideo.poster = poster || "";
    if (previewVideo.getAttribute("src") !== src) {
      previewVideo.src = src;
      previewVideo.load();
    }
    if (typeof videoDialog.showModal === "function") {
      if (!videoDialog.open) videoDialog.showModal();
    }
    previewVideo.play().catch(() => {});
  }

  function buildPlayIcon() {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 16 16");
    svg.setAttribute("width", "12");
    svg.setAttribute("height", "12");
    svg.setAttribute("aria-hidden", "true");
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", "M4 2.8v10.4L13 8 4 2.8z");
    path.setAttribute("fill", "currentColor");
    svg.appendChild(path);
    return svg;
  }

  // 3. Modules Renderer (Compact Odoo-style icon tiles)
  function renderModules() {
    const grid = document.getElementById("modulesGrid");
    const countEl = document.getElementById("moduleCount");
    if (!grid) return;

    const list = currentCategory === "all"
      ? MODULES
      : MODULES.filter((m) => m.cat === currentCategory);

    grid.textContent = "";
    const frag = document.createDocumentFragment();

    list.forEach((mod) => {
      const [title, desc] = currentLang === "en" ? mod.en : mod.tr;
      const card = document.createElement("article");
      card.className = "module-card";

      const head = document.createElement("div");
      head.className = "module-card-head";

      const leftBadge = document.createElement("div");
      leftBadge.className = "module-badge-left";

      const iconWrap = document.createElement("span");
      iconWrap.className = "module-icon";
      iconWrap.appendChild(buildCatIcon(mod.cat));

      const num = document.createElement("span");
      num.className = "module-num";
      num.textContent = String(mod.id).padStart(2, "0");

      leftBadge.append(iconWrap, num);

      const cat = document.createElement("span");
      cat.className = "module-cat";
      cat.textContent = CAT_LABELS[currentLang][mod.cat];

      head.append(leftBadge, cat);

      const h3 = document.createElement("h3");
      h3.textContent = title;

      const p = document.createElement("p");
      p.textContent = desc;

      card.append(head, h3, p);

      if (mod.video) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "module-video-btn";
        btn.appendChild(buildPlayIcon());

        const label = document.createElement("span");
        label.textContent = currentLang === "en" ? "Watch video" : "Tanıtımı izle";
        btn.appendChild(label);

        if (mod.dur) {
          const dur = document.createElement("span");
          dur.className = "module-video-dur";
          dur.textContent = currentLang === "en" ? `${mod.dur}s` : `${mod.dur} sn`;
          btn.appendChild(dur);
        }

        btn.addEventListener("click", () => {
          openVideoModal(mod.video, `${title} — Opselix`, "");
        });
        card.appendChild(btn);
      }

      frag.appendChild(card);
    });

    grid.appendChild(frag);

    if (countEl) {
      countEl.textContent = t("moduleCountFmt").replace("{n}", String(list.length));
    }
  }

  function initModuleFilters() {
    const pills = document.querySelectorAll(".filter-pill");
    if (!pills.length) return;
    pills.forEach((btn) => {
      btn.addEventListener("click", () => {
        currentCategory = btn.getAttribute("data-cat") || "all";
        pills.forEach((p) => {
          const active = p === btn;
          p.classList.toggle("is-active", active);
          p.setAttribute("aria-pressed", active ? "true" : "false");
        });
        renderModules();
      });
    });
  }

  // 4. Smart Pricing Cards & Interactive Scope Simulator
  function updatePricingUI() {
    document.querySelectorAll("[data-billing]").forEach((btn) => {
      const active = btn.getAttribute("data-billing") === currentBilling;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    document.querySelectorAll("[data-currency]").forEach((btn) => {
      const active = btn.getAttribute("data-currency") === currentCurrency;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    const foundingChk = document.getElementById("foundingToggle");
    if (foundingChk) foundingChk.checked = currentFounding;
    if (document.body) document.body.classList.toggle("prices-hidden", !PRICES_PUBLIC);

    Object.keys(PRICING_PLANS).forEach((key) => {
      const spec = PRICING_PLANS[key];
      const rates = spec[currentCurrency];
      const p = computePlanUnitPrice(key, 0, 0);
      const strikeEl = document.getElementById(`priceStrike-${key}`);
      const valEl = document.getElementById(`priceVal-${key}`);
      const subEl = document.getElementById(`priceSub-${key}`);
      const suffix = spec.isAnchor ? "+" : "";

      if (!PRICES_PUBLIC) {
        if (valEl) valEl.textContent = quoteLabel();
        if (strikeEl) strikeEl.textContent = "";
        if (subEl) subEl.textContent = quoteNote();
        return;
      }
      if (valEl) valEl.textContent = `${formatMoney(p.effectiveMonthly, currentCurrency)}${suffix}`;
      if (strikeEl) {
        const showStrike = p.effectiveMonthly < rates.monthly;
        strikeEl.textContent = showStrike ? `${formatMoney(rates.monthly, currentCurrency)}${suffix}` : "";
      }
      if (subEl) {
        if (spec.isAnchor) {
          subEl.textContent = currentLang === "en"
            ? "Custom Annual Agreement · Migration Included"
            : "Yıllık Özel Sözleşme · Veri Göçü Dahil";
        } else if (key === "holding") {
          const extraTxt = `${formatMoney(rates.extraCompany, currentCurrency)}${currentLang === "en" ? "/mo" : "/ay"}`;
          subEl.textContent = currentBilling === "annual"
            ? (currentLang === "en" ? `Annual · Extra entity ${extraTxt}` : `Yıllık · Ek şirket ${extraTxt}`)
            : (currentLang === "en" ? `Monthly · Extra entity ${extraTxt}` : `Aylık · Ek şirket ${extraTxt}`);
        } else {
          const extraTxt = `${formatMoney(rates.extraUser, currentCurrency)}${currentLang === "en" ? "/mo" : "/ay"}`;
          subEl.textContent = currentBilling === "annual"
            ? (currentLang === "en" ? `Annual · Extra user ${extraTxt}` : `Yıllık · Ek kullanıcı ${extraTxt}`)
            : (currentLang === "en" ? `Monthly · Extra user ${extraTxt}` : `Aylık · Ek kullanıcı ${extraTxt}`);
        }
      }
    });

    const selectEl = document.getElementById("packageSelect");
    if (selectEl) {
      Array.from(selectEl.options).forEach((opt) => {
        const spec = PRICING_PLANS[opt.value];
        if (!spec) return;
        const p = computePlanUnitPrice(opt.value, 0, 0);
        const unit = currentLang === "en" ? "/mo" : "/ay";
        const tag = currentFounding ? (currentLang === "en" ? " · Founding" : " · Kurucu") : "";
        const anchorPlus = spec.isAnchor ? "+" : "";
        if (!PRICES_PUBLIC) { opt.textContent = spec[currentLang][0]; return; }
        opt.textContent = `${spec[currentLang][0]} (${formatMoney(p.effectiveMonthly, currentCurrency)}${anchorPlus}${unit}${tag})`;
      });
    }
  }

  function computeScopeRecommendation() {
    const compEl = document.getElementById("simCompanies");
    const userEl = document.getElementById("simUsers");
    const capBtns = Array.from(document.querySelectorAll(".cap-pill"));
    if (!compEl || !userEl) return null;

    const companies = Number(compEl.value) || 1;
    const users = Number(userEl.value) || 5;
    const activeCaps = capBtns.filter((b) => b.classList.contains("is-active"));

    let tools = companies > 1 ? 1 : 0;
    let mods = 1; // Pano base
    const capNames = [];
    const capKeys = [];

    activeCaps.forEach((b) => {
      tools += Number(b.getAttribute("data-tools")) || 1;
      mods += Number(b.getAttribute("data-mods")) || 2;
      capNames.push(b.textContent.trim());
      capKeys.push(b.getAttribute("data-cap") || "");
    });

    tools = Math.min(12, Math.max(2, tools));
    mods = Math.min(24, Math.max(4, mods));

    let pkgKey = "ihracat";
    if (companies >= 6 || users >= 50) {
      pkgKey = "kurumsal";
    } else if (companies >= 2 || users > 10 || (capKeys.includes("mrp") && capKeys.includes("customs") && capKeys.includes("sector"))) {
      pkgKey = "holding";
    } else if (capKeys.includes("sector") && !capKeys.includes("customs")) {
      pkgKey = "insaat";
    } else if (users > 5 && !capKeys.includes("customs")) {
      pkgKey = "insaat";
    }

    const spec = PRICING_PLANS[pkgKey];
    const extraCompanies = Math.max(0, companies - spec.includedCompanies);
    const extraUsers = Math.max(0, users - spec.includedUsers);
    const pricing = computePlanUnitPrice(pkgKey, extraCompanies, extraUsers);

    // Annual savings estimate vs separate SaaS tools ($90/user or ~9.5k+ TRY stack equivalent)
    const separateToolCostPerMonth = currentCurrency === "usd"
      ? (tools * 120 + users * 22 + companies * 80)
      : (tools * 3200 + users * 650 + companies * 2200);
    const annualSavings = Math.max(
      currentCurrency === "usd" ? 1800 : 48000,
      Math.round((separateToolCostPerMonth - pricing.effectiveMonthly) * 12)
    );

    return {
      companies,
      users,
      tools,
      mods,
      pkgKey,
      capNames,
      extraCompanies,
      extraUsers,
      pricing,
      annualSavings
    };
  }

  function updateSimulatorUI() {
    const res = computeScopeRecommendation();
    if (!res) return;

    const compOut = document.getElementById("simCompaniesOut");
    const userOut = document.getElementById("simUsersOut");
    const tierEl = document.getElementById("simTierName");
    const noteEl = document.getElementById("simTierNote");
    const strikeEl = document.getElementById("simEstStrike");
    const priceEl = document.getElementById("simEstPrice");
    const unitEl = document.getElementById("simEstUnit");
    const subEl = document.getElementById("simEstSub");
    const savingsEl = document.getElementById("simSavingsVal");
    const modEl = document.getElementById("simModuleCount");
    const spec = PRICING_PLANS[res.pkgKey];
    const anchorPlus = spec.isAnchor ? "+" : "";

    if (compOut) compOut.textContent = String(res.companies);
    if (userOut) userOut.textContent = String(res.users);
    if (modEl) modEl.textContent = `${res.mods} / 24`;

    const [tName, tNote] = spec[currentLang];
    if (tierEl) tierEl.textContent = tName;
    if (noteEl) noteEl.textContent = tNote;

    if (!PRICES_PUBLIC) {
      if (priceEl) priceEl.textContent = currentLang === "en" ? "Quote for your scope" : "Kapsamınıza özel teklif";
      if (unitEl) unitEl.textContent = "";
      if (strikeEl) strikeEl.textContent = "";
      if (subEl) subEl.textContent = quoteNote();
      if (savingsEl) savingsEl.textContent = "";
      return;
    }
    if (priceEl) priceEl.textContent = `${formatMoney(res.pricing.effectiveMonthly, currentCurrency)}${anchorPlus}`;
    if (unitEl) unitEl.textContent = currentLang === "en" ? "/ mo" : "/ ay";
    if (strikeEl) {
      strikeEl.textContent = res.pricing.effectiveMonthly < res.pricing.standardMonthly
        ? `${formatMoney(res.pricing.standardMonthly, currentCurrency)}${anchorPlus}`
        : "";
    }

    if (subEl) {
      const parts = [];
      if (currentBilling === "annual") {
        const annualTotal = res.pricing.effectiveMonthly * 12;
        parts.push(
          currentLang === "en"
            ? `${formatMoney(annualTotal, currentCurrency)}${anchorPlus}/yr billed upfront`
            : `Yıllık peşin ${formatMoney(annualTotal, currentCurrency)}${anchorPlus}`
        );
      } else {
        parts.push(currentLang === "en" ? "Monthly billing" : "Aylık ödeme");
      }
      if (currentFounding) {
        parts.push(currentLang === "en" ? "Founding 20 (-30%) applied" : "İlk 20 Kurucu (-%30) uygulandı");
      }
      if (res.extraCompanies > 0 || res.extraUsers > 0) {
        parts.push(
          currentLang === "en"
            ? `incl. +${res.extraCompanies} entity / +${res.extraUsers} user overage`
            : `+${res.extraCompanies} ek şirket / +${res.extraUsers} ek kullanıcı dahil`
        );
      }
      subEl.textContent = parts.join(" · ");
    }

    if (savingsEl) {
      savingsEl.textContent = `~${formatMoney(res.annualSavings, currentCurrency)}`;
    }
  }

  let appliedScope = null;

  function trialScopeLine(scope) {
    const head = currentLang === "en"
      ? `10-Day Trial · ${scope.companies} entities, ~${scope.users} users (${scope.mods}/24 modules)`
      : `10 Gün Deneme · ${scope.companies} şirket, ~${scope.users} kullanıcı (${scope.mods}/24 modül)`;
    return [head, scope.labels.map(t).join(", ")].filter(Boolean).join(" — ");
  }

  function translateAppliedScope() {
    if (!appliedScope) return;
    const notes = document.getElementById("notes");
    if (!notes || notes.value.split("\n", 1)[0] !== appliedScope.line) return;
    const line = trialScopeLine(appliedScope);
    notes.value = line + notes.value.slice(appliedScope.line.length);
    appliedScope.line = line;
  }

  function initScopeSimulator() {
    const compEl = document.getElementById("simCompanies");
    const userEl = document.getElementById("simUsers");
    const capBtns = document.querySelectorAll(".cap-pill");
    const applyBtn = document.getElementById("simApplyBtn");
    const billBtns = document.querySelectorAll("[data-billing]");
    const curBtns = document.querySelectorAll("[data-currency]");
    const foundingChk = document.getElementById("foundingToggle");

    billBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        currentBilling = btn.getAttribute("data-billing") === "monthly" ? "monthly" : "annual";
        updatePricingUI();
        updateSimulatorUI();
      });
    });

    curBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        currentCurrency = btn.getAttribute("data-currency") === "usd" ? "usd" : "try";
        currencyManuallySet = true;
        updatePricingUI();
        updateSimulatorUI();
      });
    });

    if (foundingChk) {
      foundingChk.addEventListener("change", () => {
        currentFounding = foundingChk.checked;
        updatePricingUI();
        updateSimulatorUI();
      });
    }

    if (!compEl || !userEl) return;

    compEl.addEventListener("input", updateSimulatorUI);
    userEl.addEventListener("input", updateSimulatorUI);

    capBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = !btn.classList.contains("is-active");
        btn.classList.toggle("is-active", next);
        btn.setAttribute("aria-pressed", next ? "true" : "false");
        updateSimulatorUI();
      });
    });

    if (applyBtn) {
      let lastPriceLine = "";
      applyBtn.addEventListener("click", () => {
        const res = computeScopeRecommendation();
        if (!res) return;
        const pkgSelect = document.getElementById("packageSelect");
        const countSelect = document.getElementById("companyCount");
        const notesEl = document.getElementById("notes");
        const anchorPlus = PRICING_PLANS[res.pkgKey].isAnchor ? "+" : "";
        const priceStr = `${formatMoney(res.pricing.effectiveMonthly, currentCurrency)}${anchorPlus}/${currentLang === "en" ? "mo" : "ay"}`;

        if (pkgSelect) pkgSelect.value = res.pkgKey;
        if (countSelect) {
          if (res.companies === 1) countSelect.value = "1";
          else if (res.companies <= 5) countSelect.value = "2-5";
          else if (res.companies <= 15) countSelect.value = "6-15";
          else countSelect.value = "15+";
        }
        if (notesEl) {
          const cycleLbl = currentBilling === "annual"
            ? (currentLang === "en" ? "Annual (2 months free)" : "Yıllık (2 ay hediye)")
            : (currentLang === "en" ? "Monthly" : "Aylık");
          const foundingLbl = currentFounding ? (currentLang === "en" ? " · Founding 20 (-30%)" : " · Kurucu 20 (-%30)") : "";
          const prefix = currentLang === "en"
            ? `10-Day Trial (${priceStr} · ${cycleLbl}${foundingLbl}): ${res.companies} entities, ~${res.users} users (${res.mods}/24 modules)`
            : `10 Gün Deneme (${priceStr} · ${cycleLbl}${foundingLbl}): ${res.companies} şirket, ~${res.users} kullanıcı (${res.mods}/24 modül)`;
          // Preserve the exact selection applied to the form, even if controls later change.
          const previous = appliedScope?.line || lastPriceLine;
          const lines = notesEl.value.split("\n");
          if (previous && lines[0] === previous) lines.shift();
          if (PRICES_PUBLIC) {
            lastPriceLine = res.capNames.length ? `${prefix} — ${res.capNames.join(", ")}` : prefix;
          } else {
            const labels = Array.from(capBtns)
              .filter(btn => btn.classList.contains("is-active"))
              .map(btn => btn.dataset.i18n);
            appliedScope = { companies: res.companies, users: res.users, mods: res.mods, labels };
            appliedScope.line = trialScopeLine(appliedScope);
          }
          const notes = lines.join("\n");
          notesEl.value = (appliedScope?.line || lastPriceLine) + (notes ? "\n" + notes : "");
        }
      });
    }

    updatePricingUI();
    updateSimulatorUI();
  }

  // 5. Interactive Data Backbone Flow
  function updateFlowUI() {
    const steps = FLOW_STEPS[currentLang];
    const buttons = document.querySelectorAll(".flow-node");
    const badgeEl = document.getElementById("flowDetailBadge");
    const titleEl = document.getElementById("flowDetailTitle");
    const textEl = document.getElementById("flowDetailText");
    const upEl = document.getElementById("flowDetailUpstream");
    const downEl = document.getElementById("flowDetailDownstream");
    if (!steps || !buttons.length) return;

    buttons.forEach((btn, idx) => {
      const stepData = steps[idx];
      if (stepData) {
        const nameEl = btn.querySelector(".flow-name");
        if (nameEl) nameEl.textContent = stepData.name;
      }
      const active = idx === currentFlowStep;
      btn.classList.toggle("is-active", active);
      if (active) {
        btn.setAttribute("aria-current", "step");
      } else {
        btn.removeAttribute("aria-current");
      }
    });

    const activeData = steps[currentFlowStep];
    if (activeData && badgeEl && titleEl && textEl && upEl && downEl) {
      badgeEl.textContent = activeData.badge;
      titleEl.textContent = activeData.title;
      textEl.textContent = activeData.text;
      upEl.textContent = activeData.upstream;
      downEl.textContent = activeData.downstream;
    }
  }

  function updateFlowButtonLabel() {
    const btn = document.getElementById("flowPlaybackBtn");
    if (!btn) return;
    btn.textContent = flowPaused ? t("flowPlay") : t("flowPause");
  }

  function startFlowTimer() {
    stopFlowTimer();
    if (flowPaused) return;
    flowTimer = window.setInterval(() => {
      currentFlowStep = (currentFlowStep + 1) % 7;
      updateFlowUI();
    }, 3800);
  }

  function stopFlowTimer() {
    if (flowTimer !== null) {
      window.clearInterval(flowTimer);
      flowTimer = null;
    }
  }

  function initDataFlow() {
    const rail = document.getElementById("flowRail");
    const playbackBtn = document.getElementById("flowPlaybackBtn");
    if (!rail) return;

    rail.querySelectorAll(".flow-node").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-step"));
        if (!Number.isNaN(idx)) {
          currentFlowStep = idx;
          flowPaused = true;
          stopFlowTimer();
          updateFlowButtonLabel();
          updateFlowUI();
        }
      });
    });

    if (playbackBtn) {
      playbackBtn.addEventListener("click", () => {
        flowPaused = !flowPaused;
        updateFlowButtonLabel();
        if (flowPaused) {
          stopFlowTimer();
        } else {
          startFlowTimer();
        }
      });
    }

    if (!flowPaused) {
      startFlowTimer();
    }
    updateFlowButtonLabel();
  }

  // 6. Mobile Drawer & Video Dialog & Package Selector
  function initNavigationAndModals() {
    const menuBtn = document.getElementById("menuToggle");
    const drawer = document.getElementById("mobileDrawer");
    if (menuBtn && drawer) {
      const header = menuBtn.closest("header");
      function setMenuOpen(open) {
        const key = open ? "menuCloseLabel" : "menuOpenLabel";
        drawer.hidden = !open;
        menuBtn.setAttribute("aria-expanded", String(open));
        menuBtn.setAttribute("data-i18n-attr", "aria-label:" + key);
        menuBtn.setAttribute("aria-label", t(key));
      }
      menuBtn.addEventListener("click", () => setMenuOpen(drawer.hidden));
      drawer.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => setMenuOpen(false));
      });
      document.addEventListener("keydown", event => {
        if (drawer.hidden || event.key !== "Escape" || event.defaultPrevented) return;
        event.preventDefault();
        setMenuOpen(false);
        menuBtn.focus();
      });
      function closeOutsideHeader(event) {
        if (!drawer.hidden && !header.contains(event.target)) setMenuOpen(false);
      }
      document.addEventListener("focusin", closeOutsideHeader);
      document.addEventListener("click", closeOutsideHeader);
      window.matchMedia?.("(max-width: 1060px)")?.addEventListener?.("change", event => {
        if (!event.matches && !drawer.hidden) setMenuOpen(false);
      });
    }

    const openVideoBtn = document.getElementById("openVideoBtn");
    const closeVideoBtn = document.getElementById("closeVideoBtn");
    const videoDialog = document.getElementById("videoDialog");
    const previewVideo = document.getElementById("previewVideo");

    if (openVideoBtn && videoDialog) {
      openVideoBtn.addEventListener("click", () => {
        openVideoModal("assets/opselix-sunum.mp4", t("videoDialogTitle"), "assets/opselix-sunum-poster.webp");
      });
    }
    if (closeVideoBtn && videoDialog) {
      closeVideoBtn.addEventListener("click", () => {
        videoDialog.close();
      });
    }
    if (videoDialog && previewVideo) {
      videoDialog.addEventListener("close", () => {
        previewVideo.pause();
      });
      videoDialog.addEventListener("click", (e) => {
        if (e.target === videoDialog) {
          videoDialog.close();
        }
      });
    }

    document.querySelectorAll(".select-pkg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pkg = btn.getAttribute("data-package");
        const select = document.getElementById("packageSelect");
        const countSelect = document.getElementById("companyCount");
        if (pkg && select) {
          select.value = pkg;
        }
        if (pkg && countSelect) {
          if (pkg === "ihracat" || pkg === "insaat") countSelect.value = "1";
          else if (pkg === "holding") countSelect.value = "2-5";
          else if (pkg === "kurumsal") countSelect.value = "6-15";
        }
      });
    });

    const langBtn = document.getElementById("langToggle");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        currentLang = currentLang === "tr" ? "en" : "tr";
        if (!currencyManuallySet) {
          currentCurrency = currentLang === "en" ? "usd" : "try";
        }
        try {
          localStorage.setItem(STORAGE_KEY, currentLang);
        } catch {
          // Ignore storage error
        }
        applyTranslations();
      });
    }
  }

  // 7. Accessible Form Validation (validate-input-after-interaction pattern)
  function initLeadForm() {
    const form = document.getElementById("leadForm");
    const successBox = document.getElementById("formSuccess");
    const summaryPre = document.getElementById("summaryPreview");
    const mailtoBtn = document.getElementById("mailtoBtn");
    const copyBtn = document.getElementById("copySummaryBtn");
    const copyStatus = document.getElementById("copyStatus");
    const resetBtn = document.getElementById("resetFormBtn");
    const liveRegion = document.getElementById("formLiveRegion");
    if (!form) return;

    if (!successBox || !summaryPre || !mailtoBtn) return;
    const touched = new WeakMap();
    const controls = Array.from(form.querySelectorAll("input, select, textarea"));

    function getValidationMessage(el) {
      const v = el.validity;
      if (el.required && !el.value.trim()) return t("errRequired");
      if (el.minLength > 0 && el.value.trim().length < el.minLength) return t("errMinLen");
      if (v.valid) return "";
      if (v.valueMissing) return t("errRequired");
      if (v.typeMismatch && el.type === "email") return t("errEmail");
      if (v.tooShort) return t("errMinLen");
      return el.validationMessage || t("errRequired");
    }

    function setErrorContent(errEl, msg) {
      errEl.textContent = "";
      if (!msg) return;
      const icon = document.createElement("span");
      icon.className = "err-icon";
      icon.setAttribute("role", "img");
      icon.setAttribute("aria-label", t("errIconLabel"));
      icon.textContent = "!";

      const text = document.createElement("span");
      text.className = "err-text";
      text.textContent = msg;

      errEl.append(icon, text);
    }

    function syncControl(el, forceShow) {
      const isTouched = Boolean(forceShow || touched.get(el));
      const errEl = document.getElementById(`error-${el.id}`);
      const hintId = `hint-${el.id}`;
      const hasHint = Boolean(document.getElementById(hintId));
      const msg = getValidationMessage(el);

      if (!isTouched) {
        el.classList.remove("user-invalid-fallback", "user-valid-fallback");
        el.removeAttribute("aria-invalid");
        if (errEl) setErrorContent(errEl, "");
        el.setAttribute("aria-describedby", hasHint ? hintId : "");
        return "";
      }

      if (msg) {
        el.classList.add("user-invalid-fallback");
        el.classList.remove("user-valid-fallback");
        el.setAttribute("aria-invalid", "true");
        if (errEl) setErrorContent(errEl, msg);
        const ids = [];
        if (hasHint) ids.push(hintId);
        if (errEl) ids.push(errEl.id);
        el.setAttribute("aria-describedby", ids.join(" "));
      } else {
        el.classList.remove("user-invalid-fallback");
        if (el.hasAttribute("required")) {
          el.classList.add("user-valid-fallback");
        }
        el.removeAttribute("aria-invalid");
        if (errEl) setErrorContent(errEl, "");
        el.setAttribute("aria-describedby", hasHint ? hintId : "");
      }
      return msg;
    }

    function announceErrors(firstErrorMsg, invalidCount) {
      if (!liveRegion) return;
      if (invalidCount > 0) {
        liveRegion.textContent = t("liveSummaryErr")
          .replace("{n}", String(invalidCount))
          .replace("{msg}", firstErrorMsg);
      } else {
        liveRegion.textContent = t("liveClear");
      }
    }

    controls.forEach((el) => {
      el.addEventListener("blur", () => {
        touched.set(el, true);
        const msg = syncControl(el, false);
        const invalid = controls.filter((c) => touched.get(c) && getValidationMessage(c));
        announceErrors(msg || (invalid[0] ? getValidationMessage(invalid[0]) : ""), invalid.length);
      });

      el.addEventListener("input", () => {
        if (touched.get(el)) {
          syncControl(el, false);
        }
      });

      el.addEventListener("change", () => {
        touched.set(el, true);
        const msg = syncControl(el, false);
        const invalid = controls.filter((c) => touched.get(c) && getValidationMessage(c));
        announceErrors(msg || (invalid[0] ? getValidationMessage(invalid[0]) : ""), invalid.length);
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let firstInvalid = null;
      let firstMsg = "";
      let invalidCount = 0;

      controls.forEach((el) => {
        touched.set(el, true);
        const msg = syncControl(el, true);
        if (msg) {
          invalidCount += 1;
          if (!firstInvalid) {
            firstInvalid = el;
            firstMsg = msg;
          }
        }
      });

      announceErrors(firstMsg, invalidCount);

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      refreshDraft();
      if (LEAD_FORM_KEY) {
        sendLead();
        return;
      }
      showDraft();
    });

    function showDraft() {
      form.hidden = true;
      successBox.hidden = false;
      const heading = successBox.querySelector("h3");
      heading.setAttribute("tabindex", "-1");
      heading.focus();
    }

    // Server delivery through the ERP's keyed web-form endpoint (origin-bound public key).
    // While LEAD_FORM_KEY is empty the form keeps the e-mail draft flow unchanged.
    // Before setting the key, update the form sentence in gizlilik.html: data then leaves the device.
    const LEAD_ENDPOINT = "https://crmalmita.com/api/acik/lead";
    const LEAD_FORM_KEY = "";
    const SENT_TEXT = {
      tr: {
        submit: "Talebi gönder",
        sending: "Talebiniz gönderiliyor…",
        title: "Talebiniz bize ulaştı",
        body: "Yazdığınız e-posta adresinden size döneceğiz. Beklerken web demosunu açabilirsiniz.",
        demo: "Web demosunu aç",
        again: "Yeni talep yaz",
        notice: "Gönder’e bastığınızda bu bilgiler talebinizi yanıtlamak için Opselix’e iletilir.",
        privacy: "Gizlilik",
        failed: "Talep gönderilemedi. Aşağıdaki e-posta taslağıyla iletebilirsiniz."
      },
      en: {
        submit: "Send request",
        sending: "Sending your request…",
        title: "We received your request",
        body: "We will reply to the email address you entered. Meanwhile you can open the web demo.",
        demo: "Open the web demo",
        again: "Write a new request",
        notice: "When you press Send, these details are sent to Opselix so we can answer your request.",
        privacy: "Privacy",
        failed: "The request could not be sent. You can send it with the email draft below."
      }
    };
    const sentText = (key) => (SENT_TEXT[currentLang] || SENT_TEXT.tr)[key];
    const submitBtn = form.querySelector('button[type="submit"]');
    let sentBox = null;
    let honeypot = null;
    let noticeEl = null;

    function renderSentTexts() {
      if (!LEAD_FORM_KEY) return;
      if (submitBtn && !submitBtn.disabled) submitBtn.textContent = sentText("submit");
      if (noticeEl) {
        noticeEl.textContent = sentText("notice") + " ";
        const link = document.createElement("a");
        link.href = "/gizlilik.html";
        link.textContent = sentText("privacy");
        noticeEl.appendChild(link);
      }
      if (sentBox) {
        sentBox.querySelector("h3").textContent = sentText("title");
        sentBox.querySelector("p").textContent = sentText("body");
        sentBox.querySelector("a").textContent = sentText("demo");
        sentBox.querySelector("button").textContent = sentText("again");
      }
    }

    if (LEAD_FORM_KEY && submitBtn) {
      // The shared translator would put the draft label back; this button is rendered here instead.
      submitBtn.removeAttribute("data-i18n");
      honeypot = document.createElement("input");
      honeypot.type = "text";
      honeypot.name = "website_hp";
      honeypot.tabIndex = -1;
      honeypot.autocomplete = "off";
      honeypot.setAttribute("aria-hidden", "true");
      honeypot.style.cssText = "position:absolute;left:-9999px;width:1px;height:1px;opacity:0";
      form.appendChild(honeypot);
      noticeEl = document.createElement("p");
      noticeEl.className = "field-hint";
      submitBtn.insertAdjacentElement("afterend", noticeEl);
      sentBox = document.createElement("div");
      sentBox.className = "form-success";
      sentBox.hidden = true;
      sentBox.setAttribute("role", "status");
      const sentTitle = document.createElement("h3");
      sentTitle.setAttribute("tabindex", "-1");
      const sentBody = document.createElement("p");
      const sentDemo = document.createElement("a");
      sentDemo.className = "btn btn-primary";
      sentDemo.href = "https://demo.opselix.com/";
      sentDemo.target = "_blank";
      sentDemo.rel = "noopener noreferrer";
      const sentAgain = document.createElement("button");
      sentAgain.type = "button";
      sentAgain.className = "btn-link";
      sentAgain.addEventListener("click", () => {
        sentBox.hidden = true;
        form.reset();
        form.hidden = false;
        document.getElementById("fullName")?.focus();
      });
      sentBox.append(sentTitle, sentBody, sentDemo, sentAgain);
      successBox.insertAdjacentElement("afterend", sentBox);
      renderSentTexts();
    }

    async function sendLead() {
      if (submitBtn.disabled) return;
      submitBtn.disabled = true;
      submitBtn.setAttribute("aria-busy", "true");
      submitBtn.textContent = sentText("sending");
      if (liveRegion) liveRegion.textContent = sentText("sending");
      let delivered = false;
      const abort = typeof AbortController === "function" ? new AbortController() : null;
      const timer = abort ? window.setTimeout(() => abort.abort(), 12000) : 0;
      try {
        const res = await fetch(LEAD_ENDPOINT, {
          method: "POST",
          mode: "cors",
          credentials: "omit",
          headers: { "Content-Type": "application/json", "X-Form-Anahtar": LEAD_FORM_KEY },
          body: JSON.stringify({
            yetkili: document.getElementById("fullName").value.trim(),
            firma: document.getElementById("companyName").value.trim(),
            eposta: document.getElementById("workEmail").value.trim(),
            mesaj: summaryPre.textContent || "",
            modul: "opselix.com",
            kaynak_sayfa: window.location.href.slice(0, 300),
            website_hp: honeypot ? honeypot.value : ""
          }),
          signal: abort ? abort.signal : undefined
        });
        delivered = res.ok && (await res.json()).ok === true;
      } catch {
        delivered = false;
      }
      if (timer) window.clearTimeout(timer);
      submitBtn.disabled = false;
      submitBtn.removeAttribute("aria-busy");
      submitBtn.textContent = sentText("submit");
      if (!delivered) {
        // Nothing reached the server: keep the request with the visitor as an e-mail draft.
        showDraft();
        if (liveRegion) liveRegion.textContent = sentText("failed");
        return;
      }
      if (liveRegion) liveRegion.textContent = sentText("title");
      form.hidden = true;
      sentBox.hidden = false;
      sentBox.querySelector("h3").focus();
      // Hook for conversion tags added later; carries no personal data.
      try {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: "generate_lead", form: "opselix_trial" });
        window.dispatchEvent(new CustomEvent("opselix:lead"));
      } catch {
        // Ignore analytics errors
      }
    }

    function refreshDraft() {
      const fullName = document.getElementById("fullName").value.trim();
      const workEmail = document.getElementById("workEmail").value.trim();
      const companyName = document.getElementById("companyName").value.trim();
      const pkgSelect = document.getElementById("packageSelect");
      const pkgLabel = pkgSelect.options[pkgSelect.selectedIndex].textContent;
      const countVal = document.getElementById("companyCount").value;
      const notesVal = document.getElementById("notes").value.trim();

      const lines = [
        t("trialSubject"),
        "----------------------------------------",
        `${currentLang === "en" ? "Full Name" : "Ad Soyad"}: ${fullName}`,
        `${currentLang === "en" ? "Work Email" : "Kurumsal E-posta"}: ${workEmail}`,
        `${currentLang === "en" ? "Company" : "Şirket / Holding"}: ${companyName}`,
        `${currentLang === "en" ? "Selected Plan" : "Seçilen Paket"}: ${pkgLabel}`,
        ...(PRICES_PUBLIC ? [
          `${currentLang === "en" ? "Billing" : "Ödeme Dönemi"}: ${currentBilling === "annual" ? (currentLang === "en" ? "Annual (2 months free)" : "Yıllık (2 ay hediye)") : (currentLang === "en" ? "Monthly" : "Aylık")} (${currentCurrency.toUpperCase()})`,
          `${currentLang === "en" ? "Founding 20 (-30%)" : "İlk 20 Kurucu (-%30)"}: ${currentFounding ? (currentLang === "en" ? "Requested" : "Evet (12 ay sabit fiyat)") : (currentLang === "en" ? "No" : "Hayır")}`
        ] : []),
        `${currentLang === "en" ? "Entities" : "Şirket Sayısı"}: ${countVal}`
      ];
      if (notesVal) {
        lines.push(`${currentLang === "en" ? "Notes" : "Not"}: ${notesVal}`);
      }
      const summaryText = lines.join("\n");

      if (copyStatus) copyStatus.hidden = true;
      summaryPre.textContent = summaryText;
      const subject = encodeURIComponent(t("trialSubject") + " — " + companyName);
      mailtoBtn.href = "mailto:info@opselix.com?subject=" + subject + "&body=" + encodeURIComponent(summaryText);
    }

    // Refresh generated text after translated labels and plan options change.
    document.getElementById("langToggle")?.addEventListener("click", () => {
      if (!successBox.hidden) refreshDraft();
      renderSentTexts();
      controls.forEach(el => { if (touched.get(el)) syncControl(el, false); });
      if (liveRegion) liveRegion.textContent = "";
    });

    function editDraft() {
      successBox.hidden = true;
      form.hidden = false;
      summaryPre.textContent = "";
      mailtoBtn.href = "mailto:info@opselix.com";
      if (sentBox) sentBox.hidden = true;
      if (liveRegion) liveRegion.textContent = "";
    }

    document.querySelectorAll(".select-pkg-btn, #simApplyBtn").forEach(btn => {
      btn.addEventListener("click", editDraft);
    });

    if (copyBtn && summaryPre) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(summaryPre.textContent || "");
          if (copyStatus) copyStatus.hidden = true;
          copyBtn.textContent = t("successCopiedBtn");
          window.setTimeout(() => {
            copyBtn.textContent = t("successCopyBtn");
          }, 2200);
        } catch {
          const range = document.createRange();
          range.selectNodeContents(summaryPre);
          const sel = window.getSelection();
          if (sel) {
            sel.removeAllRanges();
            sel.addRange(range);
            if (copyStatus) {
              copyStatus.textContent = t("manualCopy");
              copyStatus.hidden = false;
            }
          }
        }
      });
    }

    if (resetBtn && successBox) {
      resetBtn.addEventListener("click", () => {
        editDraft();
        const firstInput = document.getElementById("fullName");
        if (firstInput) firstInput.focus();
      });
    }
    document.getElementById("contactFallback")?.setAttribute("hidden", "");
    form.hidden = false;
  }

  function initPromoVideoChapters() {
    const video = document.getElementById("inlinePromoVideo");
    const chapterBtns = document.querySelectorAll(".chapter-btn");
    if (!video || !chapterBtns.length) return;

    function setActiveByIdx(idx) {
      chapterBtns.forEach((b, i) => b.classList.toggle("is-active", i === idx));
    }

    chapterBtns.forEach((btn, idx) => {
      btn.addEventListener("click", () => {
        const seek = Number(btn.getAttribute("data-seek")) || 0;
        video.currentTime = seek;
        const p = video.play();
        if (p && typeof p.catch === "function") p.catch(() => {});
        setActiveByIdx(idx);
      });
    });

    video.addEventListener("timeupdate", () => {
      const tCur = video.currentTime;
      let activeIdx = 0;
      chapterBtns.forEach((btn, idx) => {
        const s = Number(btn.getAttribute("data-seek")) || 0;
        if (tCur >= s) activeIdx = idx;
      });
      setActiveByIdx(activeIdx);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyTranslations();
    initCommandDeck();
    initPromoVideoChapters();
    initJarvisDemo();
    initModuleFilters();
    initScopeSimulator();
    initDataFlow();
    initNavigationAndModals();
    initLeadForm();
  });
})();
