const KEY = "kisisel-bakim-v1";
const dayKey = (d = new Date()) => d.toISOString().slice(0, 10);

const defaults = {
  tasks: [
    { id: 1, text: "Yüzü yıka", group: "Sabah" },
    { id: 2, text: "Nemlendirici + güneş kremi", group: "Sabah" },
    { id: 3, text: "Diş fırçala", group: "Sabah" },
    { id: 4, text: "Makyajı temizle", group: "Akşam" },
    { id: 5, text: "Gece kremi", group: "Akşam" },
    { id: 6, text: "Diş fırçala", group: "Akşam" },
  ],
  log: {}, // { "2026-12-20": { done:[ids], water:3 } }
};

let state = JSON.parse(localStorage.getItem(KEY) || "null") || defaults;
const save = () => localStorage.setItem(KEY, JSON.stringify(state));
const today = () => (state.log[dayKey()] ??= { done: [], water: 0 });

function render() {
  document.getElementById("today").textContent =
    new Date().toLocaleDateString("tr-TR", { weekday: "long", day: "numeric", month: "long" });

  const list = document.getElementById("list");
  list.innerHTML = "";
  const t = today();
  for (const group of ["Sabah", "Akşam", "Gün içi"]) {
    const items = state.tasks.filter(x => x.group === group);
    if (!items.length) continue;
    list.insertAdjacentHTML("beforeend", `<li class="group">${group}</li>`);
    for (const task of items) {
      const li = document.createElement("li");
      const done = t.done.includes(task.id);
      li.className = "item" + (done ? " done" : "");
      li.innerHTML = `<input type="checkbox" ${done ? "checked" : ""}><span></span><button class="del" title="Sil">✕</button>`;
      li.querySelector("span").textContent = task.text;
      li.querySelector("input").onchange = () => toggle(task.id);
      li.querySelector(".del").onclick = () => remove(task.id);
      list.appendChild(li);
    }
  }

  const total = state.tasks.length;
  const n = t.done.filter(id => state.tasks.some(x => x.id === id)).length;
  document.getElementById("bar").style.width = total ? (n / total) * 100 + "%" : "0";
  document.getElementById("progressText").textContent = `${n} / ${total} tamamlandı`;
  document.getElementById("waterCount").textContent = t.water;
  document.getElementById("streak").textContent = `${streak()} gün üst üste tüm adımlar tamam 🔥`;
}

function toggle(id) {
  const t = today();
  t.done = t.done.includes(id) ? t.done.filter(x => x !== id) : [...t.done, id];
  save(); render();
}
function remove(id) {
  state.tasks = state.tasks.filter(x => x.id !== id);
  save(); render();
}
function streak() {
  let count = 0;
  const d = new Date();
  for (let i = 0; i < 365; i++) {
    const log = state.log[dayKey(d)];
    const ok = log && state.tasks.length && state.tasks.every(x => log.done.includes(x.id));
    if (ok) count++;
    else if (i > 0) break; // bugün henüz bitmediyse seriyi bozma
    d.setDate(d.getDate() - 1);
  }
  return count;
}

document.getElementById("addForm").onsubmit = e => {
  e.preventDefault();
  const text = document.getElementById("newTask").value.trim();
  if (!text) return;
  state.tasks.push({ id: Date.now(), text, group: document.getElementById("newGroup").value });
  e.target.reset(); save(); render();
};
document.getElementById("plus").onclick = () => { today().water++; save(); render(); };
document.getElementById("minus").onclick = () => { const t = today(); t.water = Math.max(0, t.water - 1); save(); render(); };

render();
