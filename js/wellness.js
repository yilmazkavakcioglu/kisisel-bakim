// Sağlık: detoks suyu tarifleri + basit egzersizler (süre ve kalori)
(function () {
  let tab = "ex";
  const kcal = e => Math.round((e.met * 3.5 * KB.weight()) / 200 * e.min);

  KB.views.well = {
    label: "Sağlık", icon: "💧",
    render() {
      const head = `<header><h1>Sağlık</h1></header>
        <div class="seg"><button class="${tab === "ex" ? "on" : ""}" data-act="wtab" data-v="ex">Egzersiz</button>
        <button class="${tab === "dt" ? "on" : ""}" data-act="wtab" data-v="dt">Detoks suları</button></div>`;
      if (tab === "dt") {
        return head + `<p class="muted">${KB.esc(KB.D.detoxNote)}</p>` + KB.D.detox.map(r => `
          <section class="card"><h2>${KB.esc(r.n)}</h2>
          <ul>${r.i.map(x => `<li>${KB.esc(x)}</li>`).join("")}</ul><p>${KB.esc(r.s)}</p></section>`).join("");
      }
      const done = KB.day().ex;
      const total = KB.D.exercises.filter(e => done.includes(e.id)).reduce((s, e) => s + kcal(e), 0);
      return head + `<section class="card"><div class="row"><h2>Bugün</h2><span class="pill">🔥 ${total} kcal</span></div>
        <p class="muted">Kalori, kilona (${KB.weight()} kg) göre yaklaşık hesaplanır.</p></section>` +
        KB.D.exercises.map(e => `<label class="card task ex ${done.includes(e.id) ? "done" : ""}">
          <input type="checkbox" data-chg="extick" data-id="${e.id}" ${done.includes(e.id) ? "checked" : ""}>
          <span><b>${KB.esc(e.n)}</b><small>${e.min} dk · ≈ ${kcal(e)} kcal</small><small>${KB.esc(e.how)}</small></span></label>`).join("");
    },
  };
  KB.act.wtab = d => { tab = d.v; KB.render(); };
  KB.act.extick = d => {
    const a = KB.day().ex, i = a.indexOf(d.id);
    i >= 0 ? a.splice(i, 1) : a.push(d.id);
    KB.save(); KB.render();
  };
})();
