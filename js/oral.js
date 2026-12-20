// Ağız bakımı: günde 2 fırçalama (tik sistemi), haftalık öneriler
(function () {
  KB.views.oral = {
    label: "Ağız", icon: "🦷",
    render() {
      const day = KB.day(), st = KB.S.settings;
      const b = (id, label, time) => `<label class="task ${day.tasks.includes(id) ? "done" : ""}">
        <input type="checkbox" data-chg="tick" data-id="${id}" ${day.tasks.includes(id) ? "checked" : ""}>
        <span>${label}<small>Hatırlatma: ${KB.esc(time)}</small></span></label>`;
      const weekly = KB.D.oralWeekly.map(o => {
        const c = KB.weekCount(o.id), ok = c >= o.target;
        return `<div class="row owk"><label class="task ${day.oral.includes(o.id) ? "done" : ""}">
          <input type="checkbox" data-chg="otick" data-id="${o.id}" ${day.oral.includes(o.id) ? "checked" : ""}>
          <span>${KB.esc(o.t)}<small>${KB.esc(o.d)}</small></span></label>
          <span class="pill ${ok ? "ok" : ""}">${c}/${o.target}</span></div>`;
      }).join("");
      return KB.head("oral", "Ağız Bakımı", "Günde 2 kez, 2 dakika") + `
        <section class="card"><h2>🪥 Bugünkü fırçalama</h2>${b("bAM", "Sabah fırçalama", st.brushAM)}${b("bPM", "Akşam fırçalama", st.brushPM)}
          <p class="muted">Günde 2 kez, 2 dakika. Saatleri Profil'den değiştirebilirsin.</p></section>
        <section class="card"><h2>🎯 Bu haftanın hedefleri</h2>${weekly}
          <p class="muted">Bugün yaptıklarını işaretle, hafta Pazartesi sıfırlanır.</p></section>
        <section class="card"><h2>💡 Öneriler</h2><ul>${KB.D.oralTips.map(t => `<li>${KB.esc(t)}</li>`).join("")}</ul></section>`;
    },
  };
  KB.act.otick = d => {
    const a = KB.day().oral, i = a.indexOf(d.id);
    i >= 0 ? a.splice(i, 1) : a.push(d.id);
    KB.save(); KB.render();
  };
})();
