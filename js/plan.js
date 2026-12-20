// Bakım planı: "Rutin" (her gün + haftalık düzen) ve "Özel bakım" (ara ara yapılan bakımlar)
(function () {
  let tab = "rt";
  const GE = { "Yüz": "🧖‍♂️", "Saç ve sakal": "💈", "Dudak ve göz çevresi": "👀", "El ve ayak": "🦶", "Vücut": "🛁" };

  KB.views.plan = {
    label: "Plan", icon: "📅",
    render() {
      const sk = KB.skin(), info = KB.D.skins[sk];
      const head = KB.head("plan", "Bakım Planı", `${info.n} cilt için erkek bakım seti`) + `
        <div class="seg"><button class="${tab === "rt" ? "on" : ""}" data-act="ptab" data-v="rt">🧼 Rutin</button>
        <button class="${tab === "ox" ? "on" : ""}" data-act="ptab" data-v="ox">✨ Özel bakım</button></div>`;

      if (tab === "ox") {
        const groups = {};
        (KB.D.special || []).forEach(s => (groups[s.g] ??= []).push(s));
        return head + `<p class="muted">Her gün yapılmayan, ara ara uygulanan bakımlar. Cilt tipine uygun olmayanlar soluk gösterilir.</p>` +
          Object.keys(groups).map(g => `<section class="card"><h2>${GE[g] || "🌿"} ${KB.esc(g)}</h2>${groups[g].map(s => {
            const off = (s.skip || []).includes(sk);
            return `<div class="sp ${off ? "off" : ""}"><div class="row"><b>${KB.esc(s.n)}</b><span class="pill">${KB.esc(s.f)}</span></div>
              <p class="muted">${KB.esc(s.d)}</p>${off ? '<small class="muted">Cilt tipin için önerilmez.</small>' : ""}</div>`;
          }).join("")}</section>`).join("");
      }

      const r = KB.D.routine[sk], care = KB.careDays(), today = new Date().getDay();
      const list = a => `<ol>${a.map(x => `<li>${KB.esc(x)}</li>`).join("")}</ol>`;
      const week = [1, 2, 3, 4, 5, 6, 0].map(i => {
        const w = KB.D.weekly[i], skipped = (w.skip || []).includes(sk);
        return `<div class="wday ${i === today ? "today" : ""}">
          <b>${KB.D.days[i]}${care.includes(i) ? " 🔔" : ""}</b>
          <div><strong>${KB.esc(skipped ? "Nazik temizlik" : w.t)}</strong>
          <small>${KB.esc(skipped ? "Cilt tipin için bu gün ek işlem yok, rutini yeterli." : w.d)}</small></div></div>`;
      }).join("");
      return head + `<section class="card"><h2>☀️ Her gün</h2><h3>Sabah</h3>${list(r.am)}<h3>Akşam</h3>${list(r.pm)}
          <p class="muted">Diş fırçalama sabah ve akşam rutine dahil.</p></section>
        <section class="card"><h2>🗓️ Haftalık düzen</h2>${week}
          <p class="muted">🔔 hatırlatma günleri (Profil'den değiştirebilirsin).</p></section>`;
    },
  };
  KB.act.ptab = d => { tab = d.v; KB.render(); };
})();
