// Bugün ekranı: günlük görevler, su, seri, günün ipucu
(function () {
  const WATER_GOAL = 8;

  KB.views.home = {
    label: "Bugün", icon: "🏠",
    render() {
      const S = KB.S, now = new Date(), day = KB.day(), tasks = KB.tasksFor(now), pr = KB.progress(now);
      const sk = KB.D.skins[KB.skin()];
      const doy = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 864e5);
      const groups = ["Sabah", "Akşam", "Haftalık bakım"].map(g => {
        const items = tasks.filter(t => t.g === g);
        if (!items.length) return "";
        return `<h3>${g}</h3>` + items.map(t => `
          <label class="task ${day.tasks.includes(t.id) ? "done" : ""}">
            <input type="checkbox" data-chg="tick" data-id="${t.id}" ${day.tasks.includes(t.id) ? "checked" : ""}>
            <span>${KB.esc(t.t)}${t.d ? `<small>${KB.esc(t.d)}</small>` : ""}</span></label>`).join("");
      }).join("");
      return `
        <header><h1>Merhaba${S.profile.name ? " " + KB.esc(S.profile.name) : ""}</h1>
          <p class="muted">${now.toLocaleDateString("tr-TR", { weekday: "long", day: "numeric", month: "long" })} · ${sk.n} cilt</p></header>
        <div id="banner" class="banner" hidden></div>
        <section class="card">
          <div class="row"><h2>Bugünün bakımı</h2><span class="pill">🔥 ${KB.streak()} gün seri</span></div>
          <div class="progress"><div style="width:${(pr.n / pr.total) * 100}%"></div></div>
          <p class="muted">${pr.n} / ${pr.total} tamamlandı</p>${groups}</section>
        <section class="card"><h2>Su</h2>
          <div class="water"><button class="round" data-act="water" data-d="-1">−</button>
          <b>${day.water}</b><span class="muted">/ ${WATER_GOAL} bardak</span>
          <button class="round" data-act="water" data-d="1">+</button></div></section>
        <section class="card tip"><h3>Günün ipucu</h3><p>${KB.esc(KB.D.tips[doy % KB.D.tips.length])}</p></section>`;
    },
    after() { KB.rem.tick(); },
  };

  KB.act.tick = (d, el) => {
    const t = KB.day().tasks, i = t.indexOf(d.id);
    i >= 0 ? t.splice(i, 1) : t.push(d.id);
    KB.save(); KB.render();
  };
  KB.act.water = d => {
    const day = KB.day();
    day.water = Math.max(0, day.water + Number(d.d));
    KB.save(); KB.render();
  };
})();
