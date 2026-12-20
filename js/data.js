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
  // Özel bakım: rutin dışı, ara ara yapılan bakımlar
  special: [
    { g: "Yüz", n: "Yüz peelingi", f: "Haftada 1-2", d: "Nazik scrub ya da BHA ile 1-2 dakika masajla uygula, ardından nemlendir.", skip: ["dry", "sensitive"] },
    { g: "Yüz", n: "Kil maskesi", f: "Haftada 1", d: "İnce bir kat sür, 10-15 dakika bekle, ılık suyla durula.", skip: ["dry"] },
    { g: "Yüz", n: "Nem maskesi", f: "Haftada 1-2", d: "Temiz cilde nemlendirici maske uygula, 15 dakika sonra kalanı masajla yedir." },
    { g: "Yüz", n: "Yüz buharı", f: "Ayda 1-2", d: "Kaynar olmayan sıcak suyun buharında 5 dakika dur, sonra nazikçe temizle.", skip: ["sensitive"] },
    { g: "Saç ve sakal", n: "Saç maskesi", f: "Haftada 1", d: "Maskeyi orta boydan uçlara sür, 5-10 dakika bekletip iyice durula." },
    { g: "Saç ve sakal", n: "Sakal yağı / balm", f: "Her gün ya da haftada birkaç kez", d: "Birkaç damla yağı avuçlarında ısıt, sakal dibinden uçlara doğru uygula ve tara." },
    { g: "Dudak ve göz çevresi", n: "Dudak peelingi + balm", f: "Haftada 1-2", d: "Nazik dudak peelingini 30 saniye uygula, ardından bol balm sür." },
    { g: "Dudak ve göz çevresi", n: "Göz çevresi kremi ve hafif masaj", f: "Her akşam", d: "Küçük miktarda kremi yüzük parmağınla göz çevresinde içten dışa doğru hafifçe masajla sür." },
    { g: "El ve ayak", n: "El kremi / el maskesi", f: "Haftada 1", d: "Gece yoğun el kremi ya da maskesi sür, pamuklu eldiven giy." },
    { g: "El ve ayak", n: "Ayak bakımı (tuzlu su + nasır taşı)", f: "Haftada 1", d: "Ilık tuzlu suda 10 dakika bekle, nasır taşıyla yumuşak cildi nazikçe al, nemlendir." },
    { g: "El ve ayak", n: "Tırnak bakımı", f: "2 haftada bir", d: "Tırnakları düz kes, kenarlarını törpüle, tırnak çevresine krem ya da yağ sür." },
    { g: "Vücut", n: "Vücut peelingi", f: "Haftada 1-2", d: "Vücut scrubunu ıslak tene dairesel hareketlerle uygula, ılık suyla durula.", skip: ["sensitive"] },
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
    { n: "Salatalık-Limon-Nane", i: ["1 litre su", "½ salatalık (dilimli)", "½ limon", "6-8 nane yaprağı"], b: "Salatalık ve su ferahlık verir, potasyum içerir. Nane hazmı rahatlatmak için geleneksel olarak kullanılır (kanıt sınırlıdır), limon C vitamini ve ferah tat katar. Yemek sonrası içilince midede hafiflik hissi verebilir.", r: "Hafif ve ferah bir içecek olur. Etkisi küçüktür; asıl fayda, sade sudan daha çok su içmeni sağlamasıdır.", w: "Yemek sonrası şişkinlik hissinde nane rahatlatabilir. Az tuz, bol su ve yürüyüşle birlikte su tutulumu hissini hafifletmeye yardımcı olabilir. Ödem atıcı değildir; yüzde, ayak bileğinde ya da bacakta şişlik sürerse doktora başvur.", u: "Limonlu içeceği pipetle iç ya da sonrasında ağzını suyla çalkala (diş minesi için).", s: "Hepsini sürahiye at, buzdolabında 2-3 saat beklet. Gün içinde iç." },
    { n: "Zencefil-Limon", i: ["1 litre sıcak su", "2 cm taze zencefil", "½ limon", "1 çay kaşığı bal (isteğe bağlı)"], b: "Zencefilin canlı ve sıcak aroması, geleneksel olarak mide rahatlatmak için içilir; limonun ferahlığıyla hoş bir içecek olur.", r: "Kanıtı sınırlıdır; mide bulantısı ya da hazım rahatsızlığında geleneksel olarak tercih edilir. Hissettiğin rahatlık büyük ölçüde sıcaklık ve tattan gelir.", w: "Şişkinlikte hazmı rahatlatabileceği geleneksel olarak düşünülür, ancak bu etkinin kanıtı sınırlıdır. Asıl etkenler az tuz, yeterli su ve hareket. Şişlik sürerse doktora başvur.", u: "Mide hassasiyeti olanlar ve kan sulandırıcı kullananlar zencefil içeceği öncesinde doktora danışsın.", s: "Zencefili dilimle, sıcak suda 5 dk demle. Limonu ve balı ılıyınca ekle." },
    { n: "Elma-Tarçın", i: ["1 litre su", "1 elma (dilimli)", "1 tarçın çubuğu"], b: "Şeker eklemeden tatlımsı bir tat verir, tatlı isteğini yatıştırıp su içmeyi kolaylaştırır. İçeceğin ardından elmayı da yersen lif alırsın; bu tokluk ve sindirim için iyidir.", r: "Suya sadece aroma geçer, elmanın lifi suya geçmez. Tarçının kan şekerine etkisi kanıtlanmış değildir. Faydası, tatlı içecek yerine içilebilen kalorisiz bir seçenek olmasıdır.", w: "Su tutulumu hissini tek başına gidermez; ama şekerli içecek yerine geçip su içmeyi artırırsa şişkinlik hissine dolaylı katkı yapabilir. Az tuz ve hareket asıl etkenlerdir. Şişlik sürerse doktora başvur.", s: "Malzemeleri sürahide 3-4 saat beklet. Soğuk ya da ılık içilir." },
    { n: "Çilek-Nane", i: ["1 litre su", "6-8 çilek", "Bir avuç nane"], b: "Çileğin doğal tatlılığı ve naneyin serinliği, şekersiz bir içeceği gün boyu içilebilir kılar.", r: "Çilek küçük miktarda C vitamini katkısı sağlar; etkisi mütevazıdır. Asıl fayda gün içinde yeterli su içmekten gelir.", w: "Su içmeyi kolaylaştırarak şişkinlik hissine küçük bir katkı sağlayabilir. Az tuz, hareket ve yavaş yemek daha belirleyicidir.", s: "Çilekleri ezmeden dilimle, nane ile sürahiye koy, 2 saat beklet." },
    { n: "Ananas-Zencefil", i: ["1 litre su", "3-4 dilim ananas", "1 cm zencefil"], b: "Ananasın tatlı-ekşi aroması zencefilin ferahlatıcı tadıyla bir arada hoş gelir; ananasın bromelain içeriği içecekte küçük miktarda kalır.", r: "Etkisi küçüktür; hafif doğal bir tat ve su alımına katkı sağlar. Asıl fayda yeterli su içmekten gelir.", w: "Su alımını artırarak hafif şişkinlik hissine yardımcı olabilir. Az tuz, hareket ve yavaş yemek asıl etkenlerdir. Şişlik sürerse doktora başvur.", u: "Mide hassasiyeti olanlar zencefili azaltsın ya da doktora sorsun; kan sulandırıcı kullananlar da doktora danışsın.", s: "Ananası doğra, zencefille birlikte 3 saat beklet." },
    { n: "Yeşil Çay-Limon", i: ["1 yeşil çay poşeti", "300 ml 80°C su", "½ limon"], b: "Yeşil çayın hafif aroması ve limonun ferahlığı; kafeinli ama hafif bir içecek arayanlara uygun.", r: "Yeşil çay kafein içerdiği için uyarıcı bir etki olabilir. Etkisi kişiden kişiye değişir; asıl fayda yeterli su içmekten gelir.", w: "Şişkinlik için çaya özel bir etki beklemek gerekmez; sıvı alımına katkı sağlar. Asıl etkenler az tuz, yeterli su ve hareket. Şişlik sürerse doktora başvur.", u: "Akşam geç saatte içme, uykuyu etkileyebilir. Hamilelikte miktarını doktora sor.", s: "3 dk demle, limon sık. Akşam geç saatte içme, kafein içerir." },
    { n: "Portakal-Nane", i: ["1 litre su", "1 portakal (dilimli)", "5-6 nane yaprağı"], b: "Portakalın tatlı-ekşi aroması ve naneyle ferahlatıcı bir içecek; su içmeyi kolaylaştırır.", r: "Portakal küçük miktarda C vitamini katkısı sağlar; etkisi mütevazıdır. Asıl fayda yeterli su içmekten gelir.", w: "Su alımını artırarak hafif şişkinlik hissine küçük bir katkı sağlayabilir. Tek başına yeterli değildir; az tuz, hareket ve yavaş yemek daha etkilidir.", u: "Narenciyeli içeceği pipetle iç ya da sonrasında suyla çalkala (diş minesi için).", s: "Portakalı ince dilimle, nane ile birlikte sürahiye koy. 2 saat buzdolabında beklet." },
    { n: "Karpuz-Nane", i: ["1 litre su", "1 avuç küp karpuz (çekirdeksiz)", "4-5 nane yaprağı"], b: "Karpuzun hafif tatlılığı ve naneyle serinletici bir içecek; sıcak günlerde suyu daha keyifli kılar.", r: "Karpuzun yüksek su içeriği günlük su alımına küçük bir katkı sağlar; asıl fayda yeterli su içmekten gelir.", w: "Su alımını artırarak şişkinlik hissine küçük bir katkı sağlayabilir. Az tuz, hareket ve yavaş yemek daha belirleyicidir.", s: "Karpuzu küp küp kes, suya ekle, nane yaprağını hafifçe ez. 1-2 saat beklet." },
    { n: "Greyfurt-Nane", i: ["1 litre su", "½ greyfurt (dilimli)", "4 nane yaprağı"], b: "Greyfurtun hafif acı-ekşi tadı ve naneyle şekersiz, ferah bir su alternatifi sunar.", r: "C vitamini katkısı mütevazıdır. Asıl fayda gün boyu yeterli su içmekten gelir.", w: "Su içmeyi kolaylaştırarak şişkinlik hissini hafifletmeye yardımcı olabilir; etkisi küçüktür. Az tuz, hareket ve yeterli su asıl etkenlerdir. Şişlik sürerse doktora başvur.", u: "Greyfurt bazı ilaçlarla etkileşebilir; düzenli ilaç kullanıyorsan doktora ya da eczacına danış.", s: "Greyfurtu dilimleyip nane ile sürahiye koy. 2 saat beklet, ılık ya da soğuk iç." },
    { n: "Mango-Limon", i: ["1 litre su", "½ olgun mango (küp)", "½ limon"], b: "Mangonun tatlı ve yumuşak aroması limonun ferahlığıyla dengelenir; şeker eklemeden tatlı bir içecek sunar.", r: "Etkisi küçüktür; su alımına keyifli bir katkı sağlar. Asıl fayda yeterli su içmekten gelir.", w: "Su alımını artırarak hafif şişkinlik hissine küçük bir katkı sağlayabilir. Az tuz, hareket ve yavaş yemek daha etkilidir.", u: "Limonlu içeceği pipetle iç ya da sonrasında ağzını suyla çalkala (diş minesi için).", s: "Mangoyu küp küp doğra, limon suyuyla birlikte suya at. 2 saat beklet." },
    { n: "Kivi-Elma", i: ["1 litre su", "2 kivi (dilimli)", "1 küçük elma (dilimli)"], b: "Kivinin meyvemsi aroması ve elmanın hafif tatlılığı yumuşak bir içecek sunar; elmanın lifi suya geçmez, lif için elmayı yemek gerekir.", r: "Kivi C vitamini içerir ancak katkısı küçüktür. Asıl fayda, günlük su alımını artırmaktan gelir.", w: "Su içmeyi kolaylaştırarak şişkinlik hissine küçük bir katkı sağlayabilir. Az tuz, hareket ve yeterli su asıl etkenlerdir.", s: "Meyveleri dilimleyip sürahiye koy, buzdolabında 2 saat beklet." },
    { n: "Armut-Tarçın", i: ["1 litre su", "1 armut (dilimli)", "1 tarçın çubuğu"], b: "Armudun yumuşak tatlılığı ve tarçının sıcak aromasıyla şekersiz, hoş bir tat; tarçın şeker eklemeden tatlımsı bir aroma verir.", r: "Tat verir ama etkisi sınırlıdır; asıl fayda yeterli su içmekten gelir.", w: "Şişkinlik hissinde yalnızca su alımına küçük bir katkı sağlar. Az tuz, hareket ve yavaş yemek daha belirleyicidir. Şişlik sürerse doktora başvur.", s: "Armudu dilimle, tarçınla birlikte suya ekle. 3 saat beklet." },
    { n: "Portakal-Zencefil", i: ["1 litre su", "1 portakal (dilimli)", "1 cm zencefil (dilimli)"], b: "Portakalın ekşi-tatlı tadı ve zencefilin canlı aromasıyla ferahlatıcı bir içecek; zencefil geleneksel olarak hazmı rahatlatmak için kullanılır.", r: "Etkisi mütevazıdır; kanıt sınırlıdır. Asıl fayda yeterli su içmekten gelir, hissettiğin ferahlık tat ve soğukluktan.", w: "Hafif şişkinlik hissinde su alımına yardımcı olur; hazmı rahatlatma açısından geleneksel bir tercih olabilir, kanıt sınırlıdır. Az tuz, hareket ve yavaş yemek asıl etkenlerdir. Şişlik sürerse doktora başvur.", u: "Mide hassasiyeti olanlar ve kan sulandırıcı kullananlar zencefil içeceği öncesinde doktora danışsın.", s: "Tüm malzemeleri sürahiye koy, 2-3 saat buzdolabında beklet." },
    { n: "Kavun-Nane", i: ["1 litre su", "1 dilim kavun (küp)", "5 nane yaprağı"], b: "Kavunun hafif tatlılığı ve naneyle serinletici, yumuşak bir içecek; kavun yüksek su içeriğiyle suya hafif bir lezzet katar.", r: "Yüksek su içeriğiyle günlük su alımına küçük bir katkı sağlar; asıl fayda yeterli su içmekten gelir.", w: "Su alımını artırarak şişkinlik hissine küçük bir katkı sağlayabilir. Az tuz, hareket ve yavaş yemek daha belirleyicidir.", s: "Kavunu küpler halinde suya at, nane yaprağı ekle. 1-2 saat beklet." },
    { n: "Ihlamur-Limon", i: ["1 ihlamur poşeti", "300 ml sıcak su", "½ limon"], b: "Ihlamurun çiçeksi aroması ve sıcak içilmesi sakin bir mola içeceği olarak keyif verir; limon ferahlık katar.", r: "Etkisi kişiye göre değişir; sıcak içecek keyfi dışında beklenti yüksek tutulmamalı. Asıl fayda yeterli su içmekten gelir.", w: "Sıcak bir içecek olarak sıvı alımına katkı sağlar; şişkinlik için özel bir etkisi kanıtlanmış değildir. Az tuz, hareket ve yeterli su asıl etkenlerdir. Şişlik sürerse doktora başvur.", u: "Bitkisel çaylara alerjin varsa dikkatli ol. Limonu sıktıktan sonra suyla çalkala.", s: "Ihlamuru 5 dk demle, ılımasını bekle. Limon sıkıp hemen iç ya da soğut." },
    { n: "Mandalina-Nane", i: ["1 litre su", "2 mandalina (dilimli)", "4 nane yaprağı"], b: "Mandalinanın tatlı aroması ve naneyle hafif, ferahlatıcı bir içecek; şekersiz tatlı arayanlara uygun.", r: "C vitamini katkısı küçüktür; asıl fayda yeterli su içmekten gelir.", w: "Su içmeyi kolaylaştırarak hafif şişkinlik hissine küçük bir katkı sağlayabilir. Az tuz, hareket ve yavaş yemek daha belirleyicidir.", u: "Narenciyeli içeceği pipetle iç ya da sonrasında suyla çalkala (diş minesi için).", s: "Mandalinayı dilimle, nane ile birlikte sürahide 2 saat beklet." },
  ],
  detoxNote: "Detoks suları mucize değildir ve vücudu 'arındırmaz'. Şişkinlik hissi çoğunlukla fazla tuz, az su, az hareket ve hızlı yemekten kaynaklanır; bu içecekler su içmeyi kolaylaştırarak bunları düzeltmeye yardımcı olabilir ama ödem atıcı değildir. Şişlik sürerse doktora danış.",

  // met: yoğunluk katsayısı. kcal = met × 3,5 × kilo / 200 × dakika
  exercises: [
    { id: "e1", n: "Zıplama hareketi (jumping jack)", met: 8, sets: 3, work: 45, rest: 20, plan: "3 set × 45 sn, setler arası 20 sn dinlen",
      steps: ["Ayakların bitişik, kolların yanında dik dur.", "Zıplayarak ayaklarını omuzlarından geniş aç, kollarını başının üstüne kaldır.", "Tekrar zıplayarak başlangıç duruşuna dön.", "Nefesini düzenli tut. 45 saniye x 3 set, setler arası 20 saniye dinlen."] },
    { id: "e2", n: "Squat", met: 5, sets: 3, work: 45, rest: 40, plan: "3 set × 15 tekrar, setler arası 40 sn dinlen",
      steps: ["Ayakların omuz genişliğinde, kollar önde dur.", "Oturur gibi kalçanı geriye ve aşağı ver.", "Dizlerin ayak uçlarını geçmesin, sırtın dik kalsın.", "Topuklarından iterek ayağa kalk. 15 tekrar x 3 set, setler arası 40 sn dinlen."] },
    { id: "e3", n: "Şınav", met: 5, sets: 3, work: 30, rest: 45, plan: "3 set × 10 tekrar, setler arası 45 sn dinlen",
      steps: ["Elleri omuz genişliğinde yere koy, vücudun baştan topuğa düz olsun.", "Dirsekleri bükerek göğsünü yere yaklaştır.", "Yerden iterek kollarını düzelt. Karnını sıkı tut.", "Zorsa dizlerini yere koyarak yap. 10 tekrar x 3 set, setler arası 45 sn dinlen."] },
    { id: "e4", n: "Plank", met: 3.5, sets: 3, work: 45, rest: 30, plan: "3 set × 45 sn tutuş, setler arası 30 sn dinlen",
      steps: ["Önkollarını yere koy, dirsekler tam omuzlarının altında olsun.", "Ayak uçlarına yüklen, vücudun düz bir çizgi olsun.", "Karnını ve kalçanı sıkı tut, belini çökertme.", "45 saniye bekle, 30 saniye dinlen. 3 set yap."] },
    { id: "e6", n: "Mekik", met: 4, sets: 3, work: 45, rest: 30, plan: "3 set × 15 tekrar, setler arası 30 sn dinlen",
      steps: ["Sırtüstü yat, dizlerini bük, ayak tabanların yerde olsun.", "Ellerini göğsünde çapraz tut ya da kulak hizasına koy.", "Boynunu çekmeden karın kaslarınla omuzlarını yerden kaldır.", "Yavaşça in. 15 tekrar x 3 set, setler arası 30 sn dinlen."] },
    { id: "e10", n: "Germe ve esneme", met: 2.3, sets: 1, work: 300, rest: 0, plan: "5 dakika, hareketler 20-30 sn tutulur",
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

