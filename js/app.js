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

  // Alt menü simgeleri (satır çizgili SVG)
  const ICONS = {
    home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
    plan: '<rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    track: '<path d="M23 6l-9.5 9.5-5-5L1 18"/><path d="M17 6h6v6"/>',
    well: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    oral: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
    me: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  };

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
      `<button class="${k === cur ? "on" : ""}" data-act="go" data-v="${k}"><svg viewBox="0 0 24 24">${ICONS[k]}</svg>${KB.views[k].label}</button>`).join("")}</nav>`;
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
