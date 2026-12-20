// Aylık takip: ay listesi, kilo, ilerleme fotoğrafları
(function () {
  KB.views.track = {
    label: "Takip", icon: "📈",
    render() {
      const S = KB.S, mk = KB.mkey(), done = S.month[mk] || [];
      const n = done.length, tot = KB.D.monthly.length;
      const ws = Object.keys(S.weights).sort().slice(-6)
        .map(k => `<span class="pill">${k.slice(5)}/${k.slice(2, 4)}: ${KB.esc(S.weights[k])} kg</span>`).join(" ");
      return `<header><h1>Aylık Takip</h1><p class="muted">${new Date().toLocaleDateString("tr-TR", { month: "long", year: "numeric" })}</p></header>
        <section class="card"><div class="row"><h2>Bu ayın bakımları</h2><span class="pill">${n}/${tot}</span></div>
          <div class="progress"><div style="width:${(n / tot) * 100}%"></div></div>
          ${KB.D.monthly.map(t => `<label class="task ${done.includes(t.id) ? "done" : ""}">
            <input type="checkbox" data-chg="mtick" data-id="${t.id}" ${done.includes(t.id) ? "checked" : ""}>
            <span>${KB.esc(t.t)}</span></label>`).join("")}</section>
        <section class="card"><h2>Kilo</h2>
          <div class="inline"><input id="mw" type="number" inputmode="decimal" placeholder="Bu ayki kilon (kg)" value="${KB.esc(S.weights[mk] || "")}">
          <button class="btn sm" data-act="saveW">Kaydet</button></div><p>${ws || '<span class="muted">Henüz kayıt yok.</span>'}</p></section>
        <section class="card"><h2>İlerleme fotoğrafları</h2>
          <p class="muted">Fotoğraflar sadece bu cihazda, tarayıcında saklanır; internete yüklenmez.</p>
          <label class="btn sm file">📷 Fotoğraf ekle<input type="file" accept="image/*" hidden data-chg="photo"></label>
          <div id="gal" class="gal"></div></section>`;
    },
    async after() {
      const g = document.getElementById("gal");
      if (!g) return;
      const all = await KB.photos.all();
      g.innerHTML = all.length ? all.map(p => `<figure><img src="${p.img}" alt="Cilt fotoğrafı ${KB.esc(p.date)}">
        <figcaption>${KB.esc(p.date)} <button class="x" data-act="delPhoto" data-id="${p.id}" title="Sil">✕</button></figcaption></figure>`).join("")
        : '<p class="muted">Henüz fotoğraf yok. Ayda bir aynı ışıkta çekersen farkı görürsün.</p>';
    },
  };

  KB.act.mtick = d => {
    const mk = KB.mkey(), a = (KB.S.month[mk] ??= []), i = a.indexOf(d.id);
    i >= 0 ? a.splice(i, 1) : a.push(d.id);
    KB.save(); KB.render();
  };
  KB.act.saveW = () => {
    const v = document.getElementById("mw").value;
    if (v) { KB.S.weights[KB.mkey()] = v; KB.S.profile.weight = v; KB.save(); KB.render(); }
  };
  KB.act.photo = async (d, el) => {
    const f = el.files[0];
    if (!f) return;
    try {
      const img = await KB.photos.shrink(f);
      await KB.photos.add({ id: Date.now(), date: KB.dkey(), img });
      KB.render();
    } catch (e) { alert("Fotoğraf eklenemedi, başka bir görsel dene."); }
  };
  KB.act.delPhoto = async d => {
    if (confirm("Bu fotoğraf silinsin mi?")) { await KB.photos.del(Number(d.id)); KB.render(); }
  };
})();
