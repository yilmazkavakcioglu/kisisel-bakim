// Bugün ekranı: günlük görevler, su, seri, günün ipucu
(function () {
  const WATER_GOAL = 8;
  const LEAF = '<svg class="LEAF" viewBox="0 0 40 40" aria-hidden="true"><path d="M4 36C4 16 16 4 36 4c0 20-12 32-32 32z"/></svg>';

  KB.views.home = {
    label: "Bugün", icon: "🏠",
    render() {
      const S = KB.S, now = new Date(), day = KB.day(), tasks = KB.tasksFor(now), pr = KB.progress(now);
      const sk = KB.D.skins[KB.skin()], pct = Math.round((pr.n / pr.total) * 100);
      const doy = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 864e5);
      const groups = ["Sabah", "Akşam", "Haftalık bakım"].map(g => {
        const items = tasks.filter(t => t.g === g);
        if (!items.length) return "";
        return `<h3>${{ "Sabah": "🌅 Sabah", "Akşam": "🌙 Akşam", "Haftalık bakım": "✨ Haftalık bakım" }[g]}</h3>` + items.map(t => `
          <label class="task ${day.tasks.includes(t.id) ? "done" : ""}">
            <input type="checkbox" data-chg="tick" data-id="${t.id}" ${day.tasks.includes(t.id) ? "checked" : ""}>
            <span>${KB.esc(t.t)}${t.d ? `<small>${KB.esc(t.d)}</small>` : ""}</span></label>`).join("");
      }).join("");
      const cups = Array.from({ length: WATER_GOAL }, (_, i) =>
        `<div class="cup ${i < day.water ? "on" : ""}" data-cup="c${i}"></div>`).join("");
      return `
        <header class="hero"><div><h1>Merhaba${S.profile.name ? " " + KB.esc(S.profile.name) : ""} <span class="em wave">👋</span></h1>
          <p class="muted">${now.toLocaleDateString("tr-TR", { weekday: "long", day: "numeric", month: "long" })} · ${sk.n} cilt</p>
          <span class="pill glass">🔥 ${KB.streak()} gün seri</span></div>
          ${KB.ring("day", pct, pct + "%")}${LEAF.replace("LEAF", "leaf l1")}${LEAF.replace("LEAF", "leaf l2")}${LEAF.replace("LEAF", "leaf l3")}</header>
        <div id="banner" class="banner" hidden></div>
        <section class="card">
          <div class="row"><h2>🧼 Bugünün bakımı</h2><span class="pill">${pr.n} / ${pr.total}</span></div>
          ${KB.bar("day", pct)}${groups}</section>
        <section class="card"><div class="row"><h2>💧 Su</h2><span class="muted">${day.water} / ${WATER_GOAL} bardak</span></div>
          <div class="cups">${cups}</div>
          <div class="water"><button class="round" data-act="water" data-d="-1" aria-label="Azalt">−</button>
          <button class="round" data-act="water" data-d="1" aria-label="Artır">+</button></div></section>
        <section class="card tip"><h3>💡 Günün ipucu</h3><p>${KB.esc(KB.D.tips[doy % KB.D.tips.length])}</p></section>`;
    },
    after() { KB.rem.tick(); },
  };

  KB.act.tick = d => {
    const was = KB.progress().all, t = KB.day().tasks, i = t.indexOf(d.id);
    i >= 0 ? t.splice(i, 1) : t.push(d.id);
    KB.save(); KB.render();
    if (!was && KB.progress().all) KB.toast("🎉 Harika, bugünün bakımı tamam!");
  };
  KB.act.water = d => {
    const day = KB.day();
    day.water = Math.max(0, day.water + Number(d.d));
    if (Number(d.d) > 0 && day.water <= WATER_GOAL) KB.pop = "c" + (day.water - 1);
    KB.save(); KB.render();
    if (Number(d.d) > 0 && day.water === WATER_GOAL) KB.toast("💧 Günlük su hedefi tamam!");
  };
})();
