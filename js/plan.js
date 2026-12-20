// Haftalık plan: günlük rutin + haftanın günlerine göre ek bakım seti
(function () {
  KB.views.plan = {
    label: "Plan", icon: "📅",
    render() {
      const sk = KB.skin(), info = KB.D.skins[sk], r = KB.D.routine[sk];
      const care = KB.careDays(), today = new Date().getDay();
      const list = a => `<ol>${a.map(x => `<li>${KB.esc(x)}</li>`).join("")}</ol>`;
      const order = [1, 2, 3, 4, 5, 6, 0];
      const week = order.map(i => {
        const w = KB.D.weekly[i], skipped = (w.skip || []).includes(sk);
        return `<div class="wday ${i === today ? "today" : ""}">
          <b>${KB.D.days[i]}${care.includes(i) ? " 🔔" : ""}</b>
          <div><strong>${KB.esc(skipped ? "Nazik temizlik" : w.t)}</strong>
          <small>${KB.esc(skipped ? "Cilt tipin için bu gün ek işlem yok, rutini yeterli." : w.d)}</small></div></div>`;
      }).join("");
      return `<header><h1>Haftalık Plan</h1><p class="muted">${info.n} cilt için erkek bakım seti</p></header>
        <section class="card"><h2>Her gün</h2><h3>Sabah</h3>${list(r.am)}<h3>Akşam</h3>${list(r.pm)}
          <p class="muted">Diş fırçalama sabah ve akşam rutine dahil.</p></section>
        <section class="card"><h2>Haftalık ek bakım</h2>${week}
          <p class="muted">🔔 hatırlatma günleri (Profil'den değiştirebilirsin).</p></section>`;
    },
  };
})();
