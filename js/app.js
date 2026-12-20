// Yönlendirme ve olay yönetimi
(function () {
  const order = ["home", "plan", "track", "well", "oral", "me"];
  let cur = "home";

  // Tema: "dark" / "light" / "auto" (auto = cihaz ayarını takip eder)
  const mq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  KB.applyTheme = () => {
    const t = KB.S.settings.theme;
    const dark = t === "dark" || (t !== "light" && !!(mq && mq.matches));
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  };
  if (mq && mq.addEventListener) mq.addEventListener("change", () => {
    if (KB.S.settings.theme !== "dark" && KB.S.settings.theme !== "light") KB.applyTheme();
  });

  KB.go = v => { cur = v; scrollTo(0, 0); KB.render(); };

  // Sekme bilgileri: emoji + vurgu rengi (alt menü ve sayfa başlığı kullanır)
  KB.TAB = {
    home: { e: "☀️", c: "#ffb23f" }, plan: { e: "🗓️", c: "#5ea6ff" }, track: { e: "📈", c: "#ff7ab8" },
    well: { e: "👟", c: "#3fd08c" }, oral: { e: "🦷", c: "#4cd0e6" }, me: { e: "😊", c: "#a98aff" },
  };
  // Renkli, hareketli emojili sayfa başlığı
  KB.head = (tab, title, sub) => `<header class="ph" style="--c:${KB.TAB[tab].c}"><span class="em big">${KB.TAB[tab].e}</span>
    <div><h1>${title}</h1>${sub ? `<p class="muted">${sub}</p>` : ""}</div></header>`;

  // Animasyonlu ilerleme: halka ve çubuk, önceki değerden yenisine akar
  KB.prev = {};
  const C = 2 * Math.PI * 38;
  KB.ring = (key, pct, label) => `<div class="ring"><svg viewBox="0 0 92 92" width="92" height="92">
    <circle class="bg" cx="46" cy="46" r="38" fill="none" stroke-width="9"/>
    <circle class="fg" data-kind="ring" data-key="${key}" data-pct="${pct}" cx="46" cy="46" r="38" fill="none" stroke-width="9" stroke-dasharray="${C}"/></svg><b>${label}</b></div>`;
  KB.bar = (key, pct) => `<div class="progress"><div data-kind="bar" data-key="${key}" data-pct="${pct}"></div></div>`;
  const animate = () => document.querySelectorAll("[data-pct]").forEach(el => {
    const k = el.dataset.key, to = Number(el.dataset.pct), from = KB.prev[k] ?? 0;
    const set = p => { if (el.dataset.kind === "ring") el.style.strokeDashoffset = C * (1 - p / 100); else el.style.width = p + "%"; };
    set(from); el.getBoundingClientRect();
    requestAnimationFrame(() => set(to));
    KB.prev[k] = to;
  });

  KB.toast = msg => {
    document.querySelectorAll(".toast").forEach(t => t.remove());
    const t = document.createElement("div");
    t.className = "toast"; t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2900);
  };

  let shown = null; // ekran değişince kartlar sırayla yükselir; tik atınca tekrar oynamaz
  KB.render = () => {
    const app = document.getElementById("app"), y = scrollY;
    if (!KB.S.profile.done) { KB.onboard(app); app.firstElementChild.classList.add("enter"); shown = null; return; }
    const v = KB.views[cur];
    app.innerHTML = `<main class="${shown !== cur ? "enter" : ""}">${v.render()}</main><nav>${order.map(k =>
      `<button class="${k === cur ? "on" : ""}" data-act="go" data-v="${k}"><span class="ni" style="--c:${KB.TAB[k].c}"><i>${KB.TAB[k].e}</i></span>${KB.views[k].label}</button>`).join("")}</nav>`;
    shown = cur;
    scrollTo(0, y);
    if (KB.pop) {
      const el = app.querySelector(`[data-id="${KB.pop}"]`)?.closest("label") || app.querySelector(`[data-cup="${KB.pop}"]`);
      if (el) el.classList.add("pop");
      KB.pop = null;
    }
    animate();
    if (v.after) v.after();
  };

  KB.act.go = d => KB.go(d.v);

  const dispatch = (attr, e) => {
    const el = e.target.closest("[" + attr + "]");
    if (!el) return;
    const fn = KB.act[el.getAttribute(attr)];
    if (attr === "data-chg" && el.dataset.id) KB.pop = el.dataset.id; // işaretlenen satır "pop" animasyonu yapar
    if (fn) fn(el.dataset, el, e);
  };
  document.addEventListener("click", e => dispatch("data-act", e));
  document.addEventListener("change", e => dispatch("data-chg", e));
  document.addEventListener("visibilitychange", () => !document.hidden && KB.rem.tick());

  KB.applyTheme();
  KB.render();
  KB.rem.start();
  // Kurulabilir uygulama: yalnızca http(s) üzerinden çalışır (dosyadan açınca atlanır)
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(() => {});
})();
