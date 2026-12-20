// Başlangıç: 5 soruluk cilt testi + isim/boy/kilo
(function () {
  let step = -1, answers = [], result = ""; // -1: karşılama, 0-4: sorular, 5: sonuç

  KB.onboard = function (root) {
    const q = KB.D.quiz;
    if (step === -1) {
      root.innerHTML = `<main class="center"><div class="logo">🌿</div><h1>Kişisel Bakım</h1>
        <p class="muted">Cilt tipini 5 kısa soruyla belirleyelim, sana özel haftalık bakım planı hazırlayalım.</p>
        <button class="btn" data-act="obStart">Başlayalım</button></main>`;
    } else if (step < q.length) {
      const it = q[step];
      root.innerHTML = `<main><p class="muted">Soru ${step + 1} / ${q.length}</p>
        <div class="progress"><div style="width:${(step / q.length) * 100}%"></div></div>
        <h2>${KB.esc(it.q)}</h2>
        ${it.o.map(o => `<button class="opt" data-act="obAns" data-v="${o[1]}">${KB.esc(o[0])}</button>`).join("")}</main>`;
    } else {
      const sk = KB.D.skins[result], p = KB.S.profile;
      root.innerHTML = `<main><h2>Cilt tipin: ${sk.n}</h2><p>${KB.esc(sk.d)}</p>
        <div class="card"><label>Adın<input id="obName" placeholder="İsteğe bağlı" value="${KB.esc(p.name)}"></label>
        <label>Boy (cm)<input id="obH" type="number" inputmode="numeric" placeholder="175" value="${KB.esc(p.height)}"></label>
        <label>Kilo (kg)<input id="obW" type="number" inputmode="decimal" placeholder="75" value="${KB.esc(p.weight)}"></label>
        <label>Yaş (kalori hesabı için)<input id="obA" type="number" inputmode="numeric" placeholder="30" value="${KB.esc(p.age)}"></label></div>
        <button class="btn" data-act="obDone">Planımı oluştur</button></main>`;
    }
  };

  const redraw = () => KB.onboard(document.getElementById("app"));
  KB.act.obStart = () => { step = 0; answers = []; redraw(); };
  KB.act.obAns = d => {
    answers.push(d.v); step++;
    if (step === KB.D.quiz.length) result = KB.scoreQuiz(answers);
    redraw();
  };
  KB.act.obDone = () => {
    const p = KB.S.profile;
    p.skin = result;
    p.name = document.getElementById("obName").value.trim();
    p.height = document.getElementById("obH").value;
    p.weight = document.getElementById("obW").value;
    p.age = document.getElementById("obA").value;
    p.done = true;
    step = -1; answers = [];
    KB.save(); KB.go("home");
  };
  // Profil ekranından testi yeniden başlat
  KB.retake = () => { KB.S.profile.done = false; step = -1; answers = []; KB.save(); KB.render(); };
})();
