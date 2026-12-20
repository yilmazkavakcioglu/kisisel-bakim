// Sağlık: adım sayar, basit egzersizler, detoks suları
// (Kapsamlı spor takibi ayrı uygulamada olacak; burada sadece temel hareket.)
(function () {
  let tab = "st", sensor = null;
  const kcal = e => KB.exKcal(e);
  const fmt = n => (Math.round(n * 10) / 10).toString().replace(".", ",");
  const stepKcal = n => KB.stepKcal(n);
  const goal = () => parseInt(KB.S.settings.stepGoal) || 8000;

  KB.views.well = {
    label: "Hareket", icon: "👟",
    render() {
      const tabs = [["st", "👟 Adım"], ["ex", "💪 Egzersiz"], ["dt", "🍋 Detoks"]];
      const head = KB.head("well", "Hareket ve Su", "Adım, egzersiz ve detoks suları") + `<div class="seg">${tabs.map(([k, l]) =>
        `<button class="${tab === k ? "on" : ""}" data-act="wtab" data-v="${k}">${l}</button>`).join("")}</div>`;
      if (tab === "dt") {
        return head + `<p class="muted">${KB.esc(KB.D.detoxNote)}</p>` + KB.D.detox.map(r => `
          <section class="card"><h2>${KB.esc(r.n)}</h2>
          <ul>${r.i.map(x => `<li>${KB.esc(x)}</li>`).join("")}</ul><p>${KB.esc(r.s)}</p>
          ${r.b ? `<div class="why"><b>Neye iyi gelir</b><p>${KB.esc(r.b)}</p></div>` : ""}
          ${r.r ? `<div class="why"><b>Ne beklemeli</b><p>${KB.esc(r.r)}</p></div>` : ""}
          ${r.w ? `<div class="why"><b>Şişkinlik ve su tutulumu hissi</b><p>${KB.esc(r.w)}</p></div>` : ""}
          ${r.u ?`<div class="why warn"><b>Dikkat</b><p>${KB.esc(r.u)}</p></div>` : ""}</section>`).join("");
      }
      if (tab === "st") {
        const n = KB.day().steps || 0, g = goal(), pct = Math.min(100, (n / g) * 100);
        return head + `<section class="card center-t"><div class="big">${n.toLocaleString("tr-TR")}</div>
          <p class="muted">adım · hedef ${g.toLocaleString("tr-TR")}</p>
          ${KB.bar("steps", Math.round(pct))}
          <p class="muted">≈ ${KB.stepKm(n).toFixed(1)} km · ≈ ${stepKcal(n)} kcal</p>
          <div class="chips"><button class="btn sm ghost" data-act="steps" data-d="-100">−100</button>
          <button class="btn sm" data-act="steps" data-d="100">+100</button>
          <button class="btn sm" data-act="steps" data-d="1000">+1000</button></div>
          <div class="inline"><input id="stIn" type="number" inputmode="numeric" placeholder="Bugünkü toplam adımı yaz">
          <button class="btn sm" data-act="stSet">Ayarla</button></div></section>
          <section class="card"><h2>Otomatik sayım</h2>
          <p class="muted">Telefonun hareket sensörüyle adım sayar. Uygulama ekranda açıkken çalışır ve yaklaşık sonuç verir. Kesin sayım için telefonun sağlık uygulamasındaki değeri girebilirsin.</p>
          <button class="btn sm ${sensor ? "danger" : ""}" data-act="sensor">${sensor ? "Sayımı durdur" : "Sayımı başlat"}</button></section>`;
      }
      const done = KB.day().ex;
      const total = KB.D.exercises.filter(e => done.includes(e.id)).reduce((s, e) => s + kcal(e), 0);
      return head + `<section class="card"><div class="row"><h2>Bugün</h2><span class="pill">🔥 ${total} kcal</span></div>
        <p class="muted">Kalori; boy, kilo ve yaşından hesaplanan enerjine, set ve dinlenme sürelerine göre yaklaşık hesaplanır (dinlenme dahil toplam). Plank gibi tutuş hareketleri az kalori yakar; daha fazlası için set sayısını artır ya da zıplama gibi kardiyo hareketlerine ağırlık ver.${KB.S.profile.age ? "" : " Yaşını Profil'e girersen daha doğru olur."}</p></section>` +
        `<p class="muted">Ağrı ya da baş dönmesi hissedersen dur. Sağlık sorunun varsa başlamadan önce doktoruna danış.</p>` +
        KB.D.exercises.map(e => `<section class="card ex ${done.includes(e.id) ? "done" : ""}">
          <label class="task ${done.includes(e.id) ? "done" : ""}">
            <input type="checkbox" data-chg="extick" data-id="${e.id}" ${done.includes(e.id) ? "checked" : ""}>
            <span><b>${KB.esc(e.n)}</b><small>${KB.esc(e.plan)}</small><small>Toplam ≈ ${fmt(KB.exMin(e))} dk · ≈ ${kcal(e)} kcal</small></span></label>
          <div class="exbody">${KB.fig(e.id)}<ol>${(e.steps || [e.how]).map(s => `<li>${KB.esc(s)}</li>`).join("")}</ol></div>
          <div class="setrow"><span>Set sayısı</span><button class="round sm" data-act="exset" data-id="${e.id}" data-d="-1" aria-label="Set azalt">−</button>
          <b>${KB.exSets(e)}</b><button class="round sm" data-act="exset" data-id="${e.id}" data-d="1" aria-label="Set artır">+</button></div></section>`).join("");
    },
  };

  KB.act.wtab = d => { tab = d.v; KB.render(); };
  KB.act.exset = d => {
    const e = KB.D.exercises.find(x => x.id === d.id);
    if (!e) return;
    (KB.S.exSets ??= {})[d.id] = Math.min(6, Math.max(1, KB.exSets(e) + Number(d.d)));
    KB.save(); KB.render();
  };
  KB.act.extick = d => {
    const a = KB.day().ex, i = a.indexOf(d.id);
    i >= 0 ? a.splice(i, 1) : a.push(d.id);
    KB.save(); KB.render();
  };
  KB.act.steps = d => {
    const day = KB.day();
    day.steps = Math.max(0, (day.steps || 0) + Number(d.d));
    KB.save(); KB.render();
  };
  KB.act.stSet = () => {
    const v = parseInt(document.getElementById("stIn").value);
    if (v >= 0) { KB.day().steps = v; KB.save(); KB.render(); }
  };

  // Sensörle adım sayma: ivme büyüklüğü eşiği geçince adım say (en az 300 ms arayla)
  function onMotion(e) {
    const a = e.accelerationIncludingGravity;
    if (!a) return;
    const m = Math.hypot(a.x || 0, a.y || 0, a.z || 0), s = sensor;
    s.avg = s.avg * 0.9 + m * 0.1;                 // yerçekimi seviyesi
    const hi = m - s.avg > 1.8, now = Date.now();
    if (hi && !s.up && now - s.last > 300) {
      s.up = true; s.last = now;
      const day = KB.day(); day.steps = (day.steps || 0) + 1;
      if (now - s.saved > 3000) { KB.save(); s.saved = now; }
      const el = document.querySelector(".big");
      if (el) el.textContent = day.steps.toLocaleString("tr-TR");
    } else if (m - s.avg < 0.6) s.up = false;
  }
  KB.act.sensor = async () => {
    if (sensor) { window.removeEventListener("devicemotion", onMotion); sensor = null; KB.save(); return KB.render(); }
    if (!("DeviceMotionEvent" in window)) return alert("Bu cihaz hareket sensörünü desteklemiyor. Adımı elle girebilirsin.");
    if (typeof DeviceMotionEvent.requestPermission === "function") {
      try { if ((await DeviceMotionEvent.requestPermission()) !== "granted") return; } catch (e) { return; }
    }
    sensor = { avg: 9.8, up: false, last: 0, saved: 0 };
    window.addEventListener("devicemotion", onMotion);
    KB.render();
  };
})();
