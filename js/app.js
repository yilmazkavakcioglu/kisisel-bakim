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

  KB.render = () => {
    const app = document.getElementById("app"), y = scrollY;
    if (!KB.S.profile.done) { KB.onboard(app); return; }
    const v = KB.views[cur];
    app.innerHTML = `<main>${v.render()}</main><nav>${order.map(k =>
      `<button class="${k === cur ? "on" : ""}" data-act="go" data-v="${k}"><i>${KB.views[k].icon}</i>${KB.views[k].label}</button>`).join("")}</nav>`;
    scrollTo(0, y);
    if (v.after) v.after();
  };

  KB.act.go = d => KB.go(d.v);

  const dispatch = (attr, e) => {
    const el = e.target.closest("[" + attr + "]");
    if (!el) return;
    const fn = KB.act[el.getAttribute(attr)];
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
