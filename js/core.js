// İş mantığı: günlük görevler, seri, hatırlatıcılar
(function () {
  const S = KB.S;

  KB.skin = () => S.profile.skin || "normal";

  // Kalori: kişisel dinlenme enerjisi (Mifflin-St Jeor, erkek) × (MET − 1) = hareketin eklediği enerji.
  // Yaş boşsa 30, boy boşsa 175 cm, kilo boşsa 75 kg varsayılır.
  KB.age = () => parseInt(S.profile.age) || 30;
  KB.height = () => parseFloat(S.profile.height) || 175;
  KB.rmr = () => 10 * KB.weight() + 6.25 * KB.height() - 5 * KB.age() + 5; // kcal/gün
  // Egzersiz: set × (çalışma + dinlenme). Çalışma süresi MET ile, dinlenme ~1,5 MET ile hesaplanır (toplam kalori, dinlenme dahil).
  KB.exSets = e => (S.exSets && S.exSets[e.id]) || e.sets;
  KB.exMin = e => { const n = KB.exSets(e); return (n * e.work + (n - 1) * e.rest) / 60; };
  KB.exKcal = e => {
    const n = KB.exSets(e), work = (n * e.work) / 60, rest = ((n - 1) * e.rest) / 60;
    return Math.round((KB.rmr() / 1440) * (e.met * work + 1.5 * rest));
  };
  // Adım: adım boyu ≈ boy × 0,415; yürüyüşün net maliyeti ≈ 0,5 kcal/kg/km
  KB.stepKm = n => n * (0.415 * KB.height()) / 100000;
  KB.stepKcal = n => Math.round(KB.stepKm(n) * KB.weight() * 0.5);

  // Verilen gün için görev listesi (cilt tipine ve haftanın gününe göre)
  KB.tasksFor = (d = new Date()) => {
    const sk = KB.skin(), r = KB.D.routine[sk], t = [];
    r.am.forEach((x, i) => t.push({ id: "m" + i, g: "Sabah", t: x }));
    t.push({ id: "bAM", g: "Sabah", t: "Dişleri fırçala (2 dk)" });
    r.pm.forEach((x, i) => t.push({ id: "e" + i, g: "Akşam", t: x }));
    t.push({ id: "bPM", g: "Akşam", t: "Dişleri fırçala (2 dk)" });
    const w = KB.D.weekly[d.getDay()];
    if (!(w.skip || []).includes(sk)) t.push({ id: "x", g: "Haftalık bakım", t: w.t, d: w.d });
    return t;
  };

  KB.progress = (d = new Date()) => {
    const tasks = KB.tasksFor(d), done = KB.day(KB.dkey(d)).tasks;
    const n = tasks.filter(x => done.includes(x.id)).length;
    return { n, total: tasks.length, all: n === tasks.length };
  };

  // Üst üste tüm adımları tamamlanan gün sayısı (bugün bitmediyse seri bozulmaz)
  KB.streak = () => {
    let c = 0;
    const d = new Date();
    for (let i = 0; i < 365; i++) {
      const k = KB.dkey(d);
      if (S.log[k] && KB.progress(d).all) c++;
      else if (i > 0) break;
      d.setDate(d.getDate() - 1);
    }
    return c;
  };

  // Bu hafta (Pzt-Paz) bir ağız bakımı maddesi kaç kez yapıldı
  KB.weekCount = id => {
    const d = new Date(), back = (d.getDay() + 6) % 7;
    d.setDate(d.getDate() - back);
    let c = 0;
    for (let i = 0; i < 7; i++) {
      const l = S.log[KB.dkey(d)];
      if (l && (l.oral || []).includes(id)) c++;
      d.setDate(d.getDate() + 1);
    }
    return c;
  };

  KB.careDays = () => KB.D.careDays[S.settings.freq] || KB.D.careDays["3x"];

  // Şu an zamanı gelmiş ve yapılmamış hatırlatmalar
  KB.dueReminders = () => {
    const now = new Date(), hm = KB.hm(now), day = KB.day(), st = S.settings, out = [];
    if (KB.careDays().includes(now.getDay()) && hm >= st.time && !KB.progress(now).all) {
      const w = KB.D.weekly[now.getDay()], off = (w.skip || []).includes(KB.skin());
      out.push({ key: "care", msg: "Bugün bakım günü: rutinini tamamla" + (off ? "." : `, ek olarak "${w.t}".`) });
    }
    // Yaklaşan son kullanma tarihleri (14 gün içinde ya da geçmiş)
    (S.products || []).forEach(p => {
      if (!p.exp) return;
      const left = Math.ceil((new Date(p.exp + "T00:00") - now) / 864e5);
      if (left <= 14) out.push({ key: "exp" + p.id, msg: left < 0 ? `${p.name}: son kullanma tarihi geçti, değiştir.` : `${p.name}: son kullanma tarihine ${left} gün kaldı.` });
    });
    if (hm >= st.brushAM && !day.tasks.includes("bAM")) out.push({ key: "bAM", msg: "Sabah diş fırçalama zamanı." });
    if (hm >= st.brushPM && !day.tasks.includes("bPM")) out.push({ key: "bPM", msg: "Akşam diş fırçalama zamanı." });
    return out;
  };

  // Uygulama açıkken dakikada iki kez kontrol edip tarayıcı bildirimi gönderir.
  // Uygulama kapalıyken bildirim gelmez (bunun için sunucu/PWA gerekir).
  KB.rem = {
    tick() {
      if (!S.profile.done) return;
      const today = KB.dkey();
      if (S.rem.date !== today) { S.rem = { date: today, sent: [] }; KB.save(); }
      if (S.settings.notif && "Notification" in window && Notification.permission === "granted") {
        KB.dueReminders().forEach(r => {
          if (!S.rem.sent.includes(r.key)) {
            S.rem.sent.push(r.key); KB.save();
            new Notification("Kişisel Bakım", { body: r.msg });
          }
        });
      }
      const banner = document.getElementById("banner");
      if (banner) {
        const due = KB.dueReminders();
        banner.innerHTML = due.map(r => "🔔 " + KB.esc(r.msg)).join("<br>");
        banner.hidden = !due.length;
      }
    },
    start() { this.tick(); setInterval(() => this.tick(), 30000); },
  };

  // Cilt tipi testi sonucu: en çok puan alan; eşitlikte hassas, sonra karma
  KB.scoreQuiz = answers => {
    const c = {};
    answers.forEach(a => (c[a] = (c[a] || 0) + 1));
    const max = Math.max(...Object.values(c));
    const top = Object.keys(c).filter(k => c[k] === max);
    return top.length === 1 ? top[0] : top.includes("sensitive") ? "sensitive" : "combo";
  };
})();
