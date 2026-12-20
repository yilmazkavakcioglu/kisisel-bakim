// Takip: aylık liste, kilo grafiği, ilerleme fotoğrafları, ürün rafı
(function () {
  let pendingProd = null; // ürün için seçilen fotoğraf (data URL), kaydedilene kadar bellekte

  const chart = () => {
    const pts = Object.keys(KB.S.weights).sort().slice(-12).map(k => ({ k, v: parseFloat(KB.S.weights[k]) })).filter(p => p.v > 0);
    if (pts.length < 2) return '<p class="muted">Grafik için en az 2 ayın kilosunu kaydet.</p>';
    const W = 300, H = 132, L = 30, R = 12, T = 12, B = 26;
    const min = Math.min(...pts.map(p => p.v)) - 1, max = Math.max(...pts.map(p => p.v)) + 1;
    const x = i => L + (i * (W - L - R)) / (pts.length - 1), y = v => T + ((max - v) / (max - min)) * (H - T - B);
    const d = pts.map((p, i) => (i ? "L" : "M") + x(i).toFixed(1) + " " + y(p.v).toFixed(1)).join(" ");
    const grid = [min, (min + max) / 2, max].map(v => `<line class="gl" x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}"/><text x="${L - 4}" y="${y(v) + 3}" text-anchor="end">${v.toFixed(0)}</text>`).join("");
    const dots = pts.map((p, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(p.v).toFixed(1)}" r="4"/>` +
      (pts.length <= 6 || i % 2 === 0 ? `<text x="${x(i).toFixed(1)}" y="${H - 8}" text-anchor="middle">${p.k.slice(5)}/${p.k.slice(2, 4)}</text>` : "")).join("");
    const diff = pts[pts.length - 1].v - pts[0].v;
    return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Aylık kilo grafiği">${grid}
      <path d="${d}" pathLength="1" class="ln"/>${dots}</svg>
      <p class="muted">İlk kayıttan bu yana: <b>${diff > 0 ? "+" : ""}${diff.toFixed(1).replace(".", ",")} kg</b></p>`;
  };

  const left = p => (p.exp ? Math.ceil((new Date(p.exp + "T00:00") - new Date()) / 864e5) : null);

  KB.views.track = {
    label: "Takip", icon: "📈",
    render() {
      const S = KB.S, mk = KB.mkey(), done = S.month[mk] || [];
      const n = done.length, tot = KB.D.monthly.length;
      const prods = (S.products || []).slice().sort((a, b) => (a.exp || "9999").localeCompare(b.exp || "9999"));
      const prodHtml = prods.map(p => {
        const l = left(p);
        const st = l === null ? "" : l < 0 ? '<span class="pill bad">Süresi doldu</span>' : l <= 30 ? `<span class="pill warn">${l} gün kaldı</span>` : `<span class="pill">${KB.esc(p.exp)}</span>`;
        return `<div class="prod"><div class="pimg"><span>🧴</span><img data-pimg="${p.id}" alt="" hidden></div>
          <div class="pi"><b>${KB.esc(p.name)}</b>${st}</div><button class="x" data-act="delProd" data-id="${p.id}" title="Sil">✕</button></div>`;
      }).join("");
      return KB.head("track", "Aylık Takip", new Date().toLocaleDateString("tr-TR", { month: "long", year: "numeric" })) + `
        <section class="card"><div class="row"><h2>✅ Bu ayın bakımları</h2><span class="pill">${n}/${tot}</span></div>
          ${KB.bar("month", Math.round((n / tot) * 100))}
          ${KB.D.monthly.map(t => `<label class="task ${done.includes(t.id) ? "done" : ""}">
            <input type="checkbox" data-chg="mtick" data-id="${t.id}" ${done.includes(t.id) ? "checked" : ""}>
            <span>${KB.esc(t.t)}</span></label>`).join("")}</section>
        <section class="card"><h2>⚖️ Kilo</h2>
          <div class="inline"><input id="mw" type="number" inputmode="decimal" placeholder="Bu ayki kilon (kg)" value="${KB.esc(S.weights[mk] || "")}">
          <button class="btn sm" data-act="saveW">Kaydet</button></div>${chart()}</section>
        <section class="card"><h2>🧴 Ürün rafım</h2>
          <p class="muted">Kullandığın ürünleri ve son kullanma tarihlerini ekle, tarih yaklaşınca hatırlatayım. Fotoğraf eklemek isteğe bağlı.</p>
          ${prodHtml || '<p class="muted">Henüz ürün yok.</p>'}
          <div class="prodform"><input id="pname" placeholder="Ürün adı (ör. Nemlendirici)">
            <label class="muted" style="margin:8px 0 0">Son kullanma tarihi (isteğe bağlı)<input id="pexp" type="date"></label>
            <div class="inline" style="margin-top:10px"><label class="btn sm ghost file" style="margin:0">📷 <span id="pphotoLbl">Ürün fotoğrafı</span>
              <input type="file" accept="image/*" capture="environment" hidden data-chg="pphoto"></label>
              <button class="btn sm" data-act="addProd">Ekle</button></div></div></section>
        <section class="card"><h2>📸 İlerleme fotoğrafları</h2>
          <p class="muted">Fotoğraflar sadece bu cihazda, tarayıcında saklanır; internete yüklenmez.</p>
          <label class="btn sm file">📷 Fotoğraf ekle<input type="file" accept="image/*" hidden data-chg="photo"></label>
          <div id="gal" class="gal"></div></section>`;
    },
    async after() {
      const g = document.getElementById("gal");
      if (g) {
        const all = await KB.photos.all();
        g.innerHTML = all.length ? all.map(p => `<figure><img src="${p.img}" alt="Cilt fotoğrafı ${KB.esc(p.date)}">
          <figcaption>${KB.esc(p.date)} <button class="x" data-act="delPhoto" data-id="${p.id}" title="Sil">✕</button></figcaption></figure>`).join("")
          : '<p class="muted">Henüz fotoğraf yok. Ayda bir aynı ışıkta çekersen farkı görürsün.</p>';
      }
      for (const img of document.querySelectorAll("img[data-pimg]")) {
        const r = await KB.photos.get("pr" + img.dataset.pimg);
        if (r && r.img) { img.src = r.img; img.hidden = false; img.previousElementSibling.hidden = true; }
      }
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

  // Ürün rafı
  KB.act.pphoto = async (d, el) => {
    const f = el.files[0];
    if (!f) return;
    try {
      pendingProd = await KB.photos.shrink(f, 360);
      document.getElementById("pphotoLbl").textContent = "✅ Fotoğraf seçildi";
    } catch (e) { alert("Fotoğraf okunamadı, başka bir görsel dene."); }
  };
  KB.act.addProd = async () => {
    const name = document.getElementById("pname").value.trim();
    if (!name) return KB.toast("Ürün adını yaz");
    const id = Date.now(), exp = document.getElementById("pexp").value;
    (KB.S.products ??= []).push({ id, name, exp });
    if (pendingProd) await KB.photos.add({ id: "pr" + id, kind: "product", img: pendingProd });
    pendingProd = null;
    KB.save(); KB.render(); KB.toast("🧴 Ürün eklendi");
  };
  KB.act.delProd = async d => {
    if (!confirm("Bu ürün silinsin mi?")) return;
    KB.S.products = KB.S.products.filter(p => String(p.id) !== d.id);
    await KB.photos.del("pr" + d.id);
    KB.save(); KB.render();
  };
})();
