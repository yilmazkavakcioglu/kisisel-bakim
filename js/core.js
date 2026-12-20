// İş mantığı: günlük görevler, seri, hatırlatıcılar
(function () {
  const S = KB.S;

  KB.skin = () => S.profile.skin || "normal";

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
      out.push({ key: "care", msg: "Bugün bakım günü: rutinini tamamla." });
    }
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
