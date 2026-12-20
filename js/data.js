// Tüm içerik burada: yeni öneri/tarif/egzersiz eklemek için sadece bu dosyayı düzenle.
KB.D = {
  skins: {
    oily: { n: "Yağlı", d: "Fazla sebum üretiyor. Hafif, yağsız ürünler ve düzenli temizlik iyi gelir." },
    dry: { n: "Kuru", d: "Nem tutmakta zorlanıyor. Nazik temizlik ve zengin nemlendirici şart." },
    combo: { n: "Karma", d: "T bölgesi (alın-burun) yağlı, yanaklar normal ya da kuru." },
    sensitive: { n: "Hassas", d: "Kolay kızarır. Kokusuz, sade ürünler seç, yeni ürünü önce küçük alanda dene." },
    normal: { n: "Normal", d: "Dengeli cilt. Rutini sade tut, güneş korumasını atlama." },
  },

  // Başlangıç testi: 5 soru, her seçenek bir cilt tipine puan verir
  quiz: [
    { q: "Yüzünü yıkadıktan 1 saat sonra cildin nasıl hissettirir?", o: [
      ["Gergin ve kuru", "dry"], ["Rahat, dengeli", "normal"], ["Sadece alın-burun parlak", "combo"],
      ["Her yer yağlı", "oily"], ["Kızarık ya da batıyor", "sensitive"]] },
    { q: "Öğle saatinde aynada yüzün nasıl görünür?", o: [
      ["Mat, bazen pul pul", "dry"], ["Normal", "normal"], ["T bölgesi parlamış", "combo"],
      ["Yüzün çoğu parlamış", "oily"], ["Yanaklarda kızarıklık var", "sensitive"]] },
    { q: "Gözenekler ve sivilce durumun?", o: [
      ["Gözenek az görünür, kuruluk çizgileri var", "dry"], ["Nadiren sivilce çıkar", "normal"],
      ["Burun ve çenede siyah nokta", "combo"], ["Sık sivilce, iri gözenek", "oily"],
      ["Kızarık, hassas sivilce ya da döküntü", "sensitive"]] },
    { q: "Tıraştan sonra cildin ne yapar?", o: [
      ["Çeker, pullanır", "dry"], ["Sorun olmaz", "normal"], ["Çene kuru, burun çevresi yağlı", "combo"],
      ["Yağlanır, batık kıl/sivilce çıkar", "oily"], ["Yanar, kızarır", "sensitive"]] },
    { q: "Güneşte ya da yeni bir üründe cildin nasıl tepki verir?", o: [
      ["Hızla kurur, soyulur", "dry"], ["Pek tepki vermez", "normal"], ["Bölgeye göre değişir", "combo"],
      ["Yağlanma ve sivilce artar", "oily"], ["Kolayca kızarır, kaşınır", "sensitive"]] },
  ],

  // Günlük rutin adımları (am = sabah, pm = akşam)
  routine: {
    oily: { am: ["Jel temizleyiciyle yüzünü yıka", "Yağsız nem jeli sür", "SPF 30+ yağsız güneş kremi"],
            pm: ["Jel temizleyiciyle yüzünü yıka", "Hafif nemlendirici (haftada birkaç gece niasinamid serum)"] },
    dry: { am: ["Kremsi temizleyiciyle yüzünü yıka", "Hyaluronik asit serum", "Zengin nemlendirici + SPF 30+"],
           pm: ["Kremsi temizleyiciyle yüzünü yıka", "Yoğun nemlendirici krem"] },
    combo: { am: ["Hafif jel temizleyiciyle yüzünü yıka", "Hafif losyon nemlendirici", "SPF 30+ güneş kremi"],
             pm: ["Temizleyiciyle yüzünü yıka", "T bölgesine hafif, yanaklara biraz daha zengin nem"] },
    sensitive: { am: ["Kokusuz, nazik temizleyici", "Seramidli yatıştırıcı nemlendirici", "Mineral (çinko/titanyum) SPF 30+"],
                 pm: ["Kokusuz, nazik temizleyici", "Seramidli yatıştırıcı nemlendirici"] },
    normal: { am: ["Nazik temizleyiciyle yüzünü yıka", "Nemlendirici", "SPF 30+ güneş kremi"],
              pm: ["Temizleyiciyle yüzünü yıka", "Nemlendirici"] },
  },

  // Haftalık ek bakım: dizin = getDay() (0 Pazar). skip = bu cilt tiplerine uygulanmaz
  weekly: [
    { t: "Cilt kontrolü + tırnak bakımı", d: "Yüzünü ve benlerini gözden geçir, tırnakları kısalt, el kremi sür." },
    { t: "Yüz peelingi", d: "Nazik scrub ya da BHA, 1-2 dakika. Sonra nemlendir.", skip: ["dry", "sensitive"] },
    { t: "Saç ve sakal bakımı", d: "Derin şampuan ya da saç maskesi; sakalın varsa sakal yağı ve tarama." },
    { t: "Yüz maskesi", d: "Yağlı/karma: kil maskesi. Kuru/hassas/normal: nem maskesi. 10-15 dk." },
    { t: "Dudak, el ve ayak bakımı", d: "Dudak peelingi + balm, ellere ve ayaklara yoğun nem." },
    { t: "Tıraş ve temizlik günü", d: "Bıçağı kontrol et, tıraş sonrası balm sür, burun/kulak kıllarını düzelt." },
    { t: "Hafif bakım günü", d: "Göz çevresi masajı, bol su, erken uyku." },
  ],
  days: ["Paz", "Pzt", "Sal", "Çar", "Prş", "Cum", "Cts"],

  // Hatırlatma günleri (getDay)
  careDays: { "2x": [2, 5], "3x": [1, 3, 5], daily: [0, 1, 2, 3, 4, 5, 6] },

  monthly: [
    { id: "m1", t: "Derin yüz temizliği (buhar + temizleme maskesi)" },
    { id: "m2", t: "Saç kesimi / sakal şekillendirme" },
    { id: "m3", t: "Ayak ve tırnak bakımı (nasır, batık tırnak)" },
    { id: "m4", t: "Havlu ve yastık kılıflarını değiştir" },
    { id: "m5", t: "Bitmek üzere olan ürünleri ve son kullanma tarihlerini kontrol et" },
    { id: "m6", t: "Tıraş bıçağı ve diş fırçası durumunu kontrol et" },
    { id: "m7", t: "Boy-kilo ölçümünü güncelle" },
    { id: "m8", t: "Ay sonu cilt fotoğrafını çek" },
  ],

  detox: [
    { n: "Salatalık-Limon-Nane", i: ["1 litre su", "½ salatalık (dilimli)", "½ limon", "6-8 nane yaprağı"], s: "Hepsini sürahiye at, buzdolabında 2-3 saat beklet. Gün içinde iç." },
    { n: "Zencefil-Limon", i: ["1 litre sıcak su", "2 cm taze zencefil", "½ limon", "1 çay kaşığı bal (isteğe bağlı)"], s: "Zencefili dilimle, sıcak suda 5 dk demle. Limonu ve balı ılıyınca ekle." },
    { n: "Elma-Tarçın", i: ["1 litre su", "1 elma (dilimli)", "1 tarçın çubuğu"], s: "Malzemeleri sürahide 3-4 saat beklet. Soğuk ya da ılık içilir." },
    { n: "Çilek-Nane", i: ["1 litre su", "6-8 çilek", "Bir avuç nane"], s: "Çilekleri ezmeden dilimle, nane ile sürahiye koy, 2 saat beklet." },
    { n: "Ananas-Zencefil", i: ["1 litre su", "3-4 dilim ananas", "1 cm zencefil"], s: "Ananası doğra, zencefille birlikte 3 saat beklet." },
    { n: "Yeşil Çay-Limon", i: ["1 yeşil çay poşeti", "300 ml 80°C su", "½ limon"], s: "3 dk demle, limon sık. Akşam geç saatte içme, kafein içerir." },
    { n: "Portakal-Nane", i: ["1 litre su", "1 portakal (dilimli)", "5-6 nane yaprağı"], s: "Portakalı ince dilimle, nane ile birlikte sürahiye koy. 2 saat buzdolabında beklet." },
    { n: "Karpuz-Nane", i: ["1 litre su", "1 avuç küp karpuz (çekirdeksiz)", "4-5 nane yaprağı"], s: "Karpuzu küp küp kes, suya ekle, nane yaprağını hafifçe ez. 1-2 saat beklet." },
    { n: "Greyfurt-Nane", i: ["1 litre su", "½ greyfurt (dilimli)", "4 nane yaprağı"], s: "Greyfurtu dilimleyip nane ile sürahiye koy. 2 saat beklet, ılık ya da soğuk iç." },
    { n: "Mango-Limon", i: ["1 litre su", "½ olgun mango (küp)", "½ limon"], s: "Mangoyu küp küp doğra, limon suyuyla birlikte suya at. 2 saat beklet." },
    { n: "Kivi-Elma", i: ["1 litre su", "2 kivi (dilimli)", "1 küçük elma (dilimli)"], s: "Meyveleri dilimleyip sürahiye koy, buzdolabında 2 saat beklet." },
    { n: "Armut-Tarçın", i: ["1 litre su", "1 armut (dilimli)", "1 tarçın çubuğu"], s: "Armudu dilimle, tarçınla birlikte suya ekle. 3 saat beklet." },
    { n: "Portakal-Zencefil", i: ["1 litre su", "1 portakal (dilimli)", "1 cm zencefil (dilimli)"], s: "Tüm malzemeleri sürahiye koy, 2-3 saat buzdolabında beklet." },
    { n: "Kavun-Nane", i: ["1 litre su", "1 dilim kavun (küp)", "5 nane yaprağı"], s: "Kavunu küpler halinde suya at, nane yaprağı ekle. 1-2 saat beklet." },
    { n: "Ihlamur-Limon", i: ["1 ihlamur poşeti", "300 ml sıcak su", "½ limon"], s: "Ihlamuru 5 dk demle, ılımasını bekle. Limon sıkıp hemen iç ya da soğut." },
    { n: "Mandalina-Nane", i: ["1 litre su", "2 mandalina (dilimli)", "4 nane yaprağı"], s: "Mandalinayı dilimle, nane ile birlikte sürahide 2 saat beklet." },
  ],
  detoxNote: "Detoks suları mucize değildir ve vücudu 'arındırmaz'. Amaç, su içmeyi keyifli hale getirmek. Su ihtiyacın kişiden kişiye değişir, hedef günde yaklaşık 8 bardak.",

  // met: yoğunluk katsayısı. kcal = met × 3,5 × kilo / 200 × dakika
  exercises: [
    { id: "e1", n: "Zıplama hareketi (jumping jack)", met: 8, min: 3, how: "Ayaklar bitişik başla, zıplayarak aç, kollar yukarı. Hızlı ve düzenli tekrarla.",
      steps: ["Ayakların bitişik, kolların yanında dik dur.", "Zıplayarak ayaklarını omuzlarından geniş aç, kollarını başının üstüne kaldır.", "Tekrar zıplayarak başlangıç duruşuna dön.", "Nefesini düzenli tut. 30 saniye x 3 set yap."] },
    { id: "e2", n: "Squat", met: 5, min: 4, how: "Ayaklar omuz genişliği, kalçayı geriye ver, dizler ayak ucunu geçmesin. 15 tekrar x 3.",
      steps: ["Ayakların omuz genişliğinde, kollar önde dur.", "Oturur gibi kalçanı geriye ve aşağı ver.", "Dizlerin ayak uçlarını geçmesin, sırtın dik kalsın.", "Topuklarından iterek ayağa kalk. 15 tekrar x 3 set."] },
    { id: "e3", n: "Şınav", met: 3.8, min: 3, how: "Eller omuz hizası, vücut düz. Zorsa dizlerinin üzerinde yap. 10 tekrar x 3.",
      steps: ["Elleri omuz genişliğinde yere koy, vücudun baştan topuğa düz olsun.", "Dirsekleri bükerek göğsünü yere yaklaştır.", "Yerden iterek kollarını düzelt. Karnını sıkı tut.", "Zorsa dizlerini yere koyarak yap. 10 tekrar x 3 set."] },
    { id: "e4", n: "Plank", met: 3, min: 2, how: "Dirsekler omuz altında, karın sıkı. 30 sn x 3 set, aralarda 20 sn dinlen.",
      steps: ["Önkollarını yere koy, dirsekler tam omuzlarının altında olsun.", "Ayak uçlarına yüklen, vücudun düz bir çizgi olsun.", "Karnını ve kalçanı sıkı tut, belini çökertme.", "30 saniye bekle, 20 saniye dinlen. 3 set yap."] },
    { id: "e6", n: "Mekik", met: 3.8, min: 3, how: "Eller göğüste, boynu çekmeden karından kalk. 15 tekrar x 3.",
      steps: ["Sırtüstü yat, dizlerini bük, ayak tabanların yerde olsun.", "Ellerini göğsünde çapraz tut ya da kulak hizasına koy.", "Boynunu çekmeden karın kaslarınla omuzlarını yerden kaldır.", "Yavaşça in. 15 tekrar x 3 set."] },
    { id: "e10", n: "Germe ve esneme", met: 2.3, min: 5, how: "Boyun, omuz, hamstring ve bel için 20-30 sn tutan yavaş hareketler.",
      steps: ["Ayakların omuz genişliğinde, dizlerin hafif bükük dur.", "Nefes verirken yavaşça öne doğru eğil, kollar serbest sarksın.", "Arka bacaklarında hafif bir gerilme hissedince 20-30 saniye bekle.", "Yavaşça doğrul. Boyun ve omuzlar için de aynısını yap. Toplam 5 dk."] },
  ],

  oralWeekly: [
    { id: "o_gar", t: "Gargara (alkolsüz)", target: 3, d: "Haftada 3-4 kez, fırçalamadan ayrı bir zamanda." },
    { id: "o_flo", t: "Diş ipi", target: 4, d: "Haftada en az 3-4 kez, ideali her akşam." },
    { id: "o_dil", t: "Dil temizleme", target: 5, d: "Sabahları dil kazıyıcı ya da fırçanın arkasıyla." },
  ],
  oralTips: [
    "Yılda en az 2 kez diş hekimi kontrolü yaptır.",
    "Diş fırçasını 3 ayda bir değiştir, kıllar bozulunca daha erken.",
    "Florürlü macun kullan, fırçadan sonra ağzını çok fazla çalkalama.",
    "Asitli ya da şekerli içecekten hemen sonra fırçalama, 30 dakika bekle.",
    "Her fırçalamada 2 dakika ayır, dişleri 4 bölgeye ayırıp sırayla fırçala.",
    "Kahve, çay ve sigara renk değişimini artırır, ardından su iç.",
  ],

  tips: [
    "Güneş kremi bulutlu günde de gerekli.",
    "Uyku cildin onarım zamanı, 7-8 saat hedefle.",
    "Sıcak su yerine ılık suyla yüzünü yıka, cildi kurutmaz.",
    "Tıraşı sakal ucunun yumuşadığı duştan sonra yap.",
    "Havlu ile yüzünü ovma, hafifçe kurula.",
    "Telefon ekranını sık sil, yüzüne bakteri taşır.",
    "Bol su, sebze ve omega-3 (balık, ceviz) cilde iyi gelir.",
    "Sivilceyi sıkma, iz bırakır.",
    "Ayakkabı ve çoraplarını sık değiştir, ayak kokusu için pamuklu çorap tercih et.",
    "Parfümü cilde değil, giysiye ve nabız noktalarına az miktarda sık.",
    "Haftada 150 dakika hareket cildi de zinde tutar.",
    "Ekran başında 20 dakikada bir uzağa bak, göz yorgunluğunu azaltır.",
    "Stres sivilce ve saç dökülmesini artırır, kısa nefes molaları ver.",
    "Tıraş bıçağını 5-7 tıraşta bir değiştir.",
    "Tıraştan önce tıraş jeli ya da köpük kullan, kuru tıraş cildi tahriş eder.",
    "Tıraş yönünü kıl büyüme yönüne göre seç, ters tıraş tahrişi artırabilir.",
    "Sakal altındaki cildi haftada birkaç kez nazikçe yıka, ölü deri birikmesini azaltır.",
    "Şampuanı her gün değil, saç ve kafa derine göre kullan; aşırı yıkama kafa derisini kurutabilir.",
    "Tıraş sonrası alkol içeren losyonlardan kaçın, yanma hissi yaratabilir.",
    "Kaşlarını fazla inceltme; doğal çizgiyi koruyarak sadece dağınık kılları al.",
  ],
};

