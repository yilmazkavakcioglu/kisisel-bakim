// Egzersiz figürleri: çizgi insan, iki poz arasında yumuşakça gidip gelir (SVG SMIL).
// Eklem sırası: 0 baş, 1 boyun, 2 kalça, 3 sol dirsek, 4 sol el, 5 sağ dirsek, 6 sağ el, 7 sol diz, 8 sol ayak, 9 sağ diz, 10 sağ ayak
(function () {
  const SEG = [[1, 2], [1, 3], [3, 4], [1, 5], [5, 6], [2, 7], [7, 8], [2, 9], [9, 10]];
  const POSE = {
    stand: [[60, 18], [60, 28], [60, 62], [48, 44], [46, 60], [72, 44], [74, 60], [55, 86], [54, 110], [65, 86], [66, 110]],
    jack: [[60, 14], [60, 24], [60, 58], [42, 32], [36, 12], [78, 32], [84, 12], [46, 82], [34, 106], [74, 82], [86, 106]],
    sstand: [[60, 18], [60, 28], [60, 62], [68, 46], [70, 62], [53, 46], [51, 62], [65, 86], [66, 110], [56, 86], [54, 110]],
    squat: [[68, 40], [64, 50], [46, 78], [78, 50], [92, 50], [76, 52], [90, 52], [72, 86], [62, 110], [70, 88], [60, 110]],
    pushUp: [[96, 56], [84, 62], [48, 78], [86, 84], [88, 104], [84, 84], [86, 104], [31, 90], [14, 102], [31, 90], [14, 102]],
    pushDown: [[96, 84], [84, 86], [48, 92], [72, 96], [88, 104], [70, 96], [86, 104], [31, 97], [14, 102], [31, 97], [14, 102]],
    plankA: [[92, 62], [80, 66], [46, 76], [78, 96], [96, 96], [76, 96], [94, 96], [30, 89], [14, 102], [30, 89], [14, 102]],
    plankB: [[92, 64], [80, 68], [46, 80], [78, 96], [96, 96], [76, 96], [94, 96], [30, 91], [14, 102], [30, 91], [14, 102]],
    crunchDown: [[18, 104], [30, 104], [70, 104], [26, 90], [20, 98], [28, 92], [22, 100], [88, 80], [100, 104], [86, 82], [98, 104]],
    crunchUp: [[46, 68], [52, 76], [70, 104], [54, 64], [46, 66], [56, 66], [48, 68], [88, 80], [100, 104], [86, 82], [98, 104]],
    fold: [[80, 94], [74, 84], [52, 62], [76, 96], [66, 108], [78, 98], [68, 108], [54, 86], [54, 110], [52, 86], [52, 110]],
  };
  const MOVES = { e1: ["stand", "jack"], e2: ["sstand", "squat"], e3: ["pushUp", "pushDown"], e4: ["plankA", "plankB"], e6: ["crunchDown", "crunchUp"], e10: ["sstand", "fold"] };

  const still = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  // a → b → a döngüsü; kolay hızlanıp yavaşlayan geçiş
  const anim = (attr, a, b) => still() ? "" :
    `<animate attributeName="${attr}" values="${a};${b};${a}" keyTimes="0;.5;1" dur="1.8s" repeatCount="indefinite" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1"/>`;

  KB.fig = id => {
    const m = MOVES[id];
    if (!m) return "";
    const A = POSE[m[0]], B = POSE[m[1]];
    const lines = SEG.map(([i, j]) => `<line x1="${A[i][0]}" y1="${A[i][1]}" x2="${A[j][0]}" y2="${A[j][1]}">
      ${anim("x1", A[i][0], B[i][0])}${anim("y1", A[i][1], B[i][1])}${anim("x2", A[j][0], B[j][0])}${anim("y2", A[j][1], B[j][1])}</line>`).join("");
    const head = `<circle cx="${A[0][0]}" cy="${A[0][1]}" r="8">${anim("cx", A[0][0], B[0][0])}${anim("cy", A[0][1], B[0][1])}</circle>`;
    return `<svg class="fig" viewBox="0 0 120 120" role="img" aria-label="Hareketin animasyonlu gösterimi"><line class="floor" x1="4" y1="114" x2="116" y2="114"/>${lines}${head}</svg>`;
  };
})();
