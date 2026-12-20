// Profil: boy-kilo, cilt tipi, hatırlatıcı ayarları
(function () {
  const bmi = () => {
    const h = parseFloat(KB.S.profile.height) / 100, w = parseFloat(KB.S.profile.weight);
    if (!h || !w) return "Boy ve kilo girince hesaplanır.";
    const v = w / (h * h);
    const c = v < 18.5 ? "düşük" : v < 25 ? "normal aralıkta" : v < 30 ? "fazla" : "yüksek";
    return `Vücut kitle indeksi: <b>${v.toFixed(1)}</b> (${c}). Genel bir göstergedir, tanı yerine geçmez.`;
  };

  KB.views.me = {
    label: "Profil", icon: "👤",
    render() {
      const p = KB.S.profile, s = KB.S.settings, notifOK = "Notification" in window && Notification.permission === "granted";
      const f = (g, k, label, type, extra = "") => `<label>${label}<input type="${type}" ${extra} value="${KB.esc((g === "p" ? p : s)[k])}" data-chg="field" data-g="${g}" data-k="${k}"></label>`;
      return KB.head("me", "Profil", "Bilgilerin ve ayarların") + `
        <section class="card"><h2>🙂 Bilgilerim</h2>${f("p", "name", "Ad", "text")}${f("p", "height", "Boy (cm)", "number", 'inputmode="numeric"')}
          ${f("p", "weight", "Kilo (kg)", "number", 'inputmode="decimal"')}${f("p", "age", "Yaş (kalori hesabını daha doğru yapar)", "number", 'inputmode="numeric"')}<p id="bmi" class="muted">${bmi()}</p>
          <p>Cilt tipin: <b>${KB.D.skins[KB.skin()].n}</b></p>
          <button class="btn sm ghost" data-act="retake">Cilt testini yeniden yap</button></section>
        <section class="card"><h2>🎨 Görünüm</h2>
          <label>Tema<select data-chg="field" data-g="s" data-k="theme">
            <option value="auto" ${s.theme === "auto" ? "selected" : ""}>Otomatik (telefon ayarına göre)</option>
            <option value="light" ${s.theme === "light" ? "selected" : ""}>Açık</option>
            <option value="dark" ${s.theme === "dark" ? "selected" : ""}>Koyu</option></select></label></section>
        <section class="card"><h2>⏰ Hatırlatıcılar</h2>
          <label>Bakım hatırlatma sıklığı<select data-chg="field" data-g="s" data-k="freq">
            <option value="2x" ${s.freq === "2x" ? "selected" : ""}>Haftada 2 kez (Sal, Cum)</option>
            <option value="3x" ${s.freq === "3x" ? "selected" : ""}>Haftada 3 kez (Pzt, Çar, Cum)</option>
            <option value="daily" ${s.freq === "daily" ? "selected" : ""}>Her gün</option></select></label>
          ${f("s", "time", "Bakım hatırlatma saati", "time")}${f("s", "brushAM", "Sabah fırçalama saati", "time")}${f("s", "brushPM", "Akşam fırçalama saati", "time")}
          ${f("s", "stepGoal", "Günlük adım hedefi", "number", 'inputmode="numeric"')}
          <button class="btn sm" data-act="notif">${notifOK && s.notif ? "Bildirimler açık ✓" : "Bildirimleri aç"}</button>
          <p class="muted">Bildirimler uygulama açıkken gelir. Kapalıyken bildirim için uygulamanın telefona kurulabilir hale getirilmesi gerekir.</p></section>
        <section class="card"><h2>💾 Yedekleme</h2>
          <p class="muted">Verilerin ve fotoğrafların sadece bu cihazda duruyor. Düzenli yedek al; telefon değiştirirsen yedekten geri yükleyebilirsin.</p>
          <div class="inline"><button class="btn sm" data-act="backup">Yedeği indir</button>
          <label class="btn sm ghost file" style="margin:0">Geri yükle<input type="file" accept="application/json,.json" hidden data-chg="restore"></label></div></section>
        <section class="card"><button class="btn sm ghost danger" data-act="reset">Tüm verileri sıfırla</button></section>`;
    },
  };

  KB.act.field = (d, el) => {
    (d.g === "p" ? KB.S.profile : KB.S.settings)[d.k] = el.value;
    KB.save();
    if (d.k === "theme") KB.applyTheme();
    const b = document.getElementById("bmi");
    if (b) b.innerHTML = bmi();
  };
  KB.act.notif = async () => {
    if (!("Notification" in window)) return alert("Bu tarayıcı bildirimleri desteklemiyor.");
    const r = await Notification.requestPermission();
    KB.S.settings.notif = r === "granted";
    KB.save(); KB.render();
  };
  KB.act.retake = () => KB.retake();
  KB.act.reset = () => {
    if (confirm("Tüm veriler silinsin mi? (Fotoğraflar hariç)")) { localStorage.removeItem("kb-bakim-v2"); location.reload(); }
  };
})();
