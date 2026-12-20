// Çekirdek: durum (localStorage), tarih yardımcıları, fotoğraf deposu (IndexedDB)
window.KB = { views: {}, act: {}, D: {} };
(function () {
  const KEY = "kb-bakim-v2";
  const def = {
    profile: { name: "", height: "", weight: "", age: "", skin: "", done: false },
    settings: { freq: "3x", time: "20:00", brushAM: "08:00", brushPM: "21:00", notif: false, stepGoal: 8000, theme: "auto" },
    log: {},      // { "2026-12-20": { tasks:[], water:0, ex:[], oral:[] } }
    month: {},    // { "2026-12": [taskId,...] }
    weights: {},  // { "2026-12": 78 }
    products: [], // { id, name, exp:"2027-03-01" }  (foto: IndexedDB, id "pr"+id)
    exSets: {},   // { e2: 4 } egzersiz başına seçilen set sayısı
    rem: { date: "", sent: [] },
  };
  let S = null;
  try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
  S = Object.assign({}, def, S || {});
  S.profile = Object.assign({}, def.profile, S.profile);
  S.settings = Object.assign({}, def.settings, S.settings);
  KB.S = S;
  KB.save = () => localStorage.setItem(KEY, JSON.stringify(S));

  const p2 = n => String(n).padStart(2, "0");
  KB.dkey = (d = new Date()) => d.getFullYear() + "-" + p2(d.getMonth() + 1) + "-" + p2(d.getDate());
  KB.mkey = (d = new Date()) => KB.dkey(d).slice(0, 7);
  KB.hm = (d = new Date()) => p2(d.getHours()) + ":" + p2(d.getMinutes());
  KB.day = (k = KB.dkey()) => (S.log[k] ??= { tasks: [], water: 0, ex: [], oral: [] });
  KB.esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  KB.weight = () => parseFloat(S.profile.weight) || 75;

  // Fotoğraflar: IndexedDB (localStorage'a sığmaz)
  const idb = () => new Promise((res, rej) => {
    const r = indexedDB.open("kb-photos", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("p", { keyPath: "id" });
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
  const run = async (mode, fn) => {
    const db = await idb();
    return new Promise((res, rej) => {
      const q = fn(db.transaction("p", mode).objectStore("p"));
      q.onsuccess = () => res(q.result);
      q.onerror = () => rej(q.error);
    });
  };
  KB.photos = {
    all: async () => (await run("readonly", s => s.getAll())).filter(p => p.kind !== "product").sort((a, b) => b.id - a.id),
    allRaw: () => run("readonly", s => s.getAll()),   // yedek için: ürün fotoğrafları dahil
    get: id => run("readonly", s => s.get(id)),
    add: p => run("readwrite", s => s.put(p)),
    del: id => run("readwrite", s => s.delete(id)),
    clear: () => run("readwrite", s => s.clear()),
    // Fotoğrafı küçültüp JPEG data URL'e çevirir (depolamayı şişirmemek için)
    shrink: (file, max = 800) => new Promise((res, rej) => {
      const img = new Image(), url = URL.createObjectURL(file);
      img.onload = () => {
        const k = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement("canvas");
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        res(c.toDataURL("image/jpeg", 0.8));
      };
      img.onerror = rej;
      img.src = url;
    }),
  };
})();
