// スクランブル：自分の文字を並べ替えた状態（WORKS → OWSKR）からパラパラ切り替わり、
// ところどころ抜けた状態を経て、1文字ずつ正しい位置に落ち着く。
// メニューと、本文中の [[ ]] で囲んだ部分（data-scramble）で同じ動きを使う
export const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const shuffle = (arr) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

export function scramble(el, delay = 0) {
  if (reduceMotion) return;
  const text = el.dataset.text;
  const chars = [...text];
  const duration = 650 + chars.length * 25;   // 全体の時間（文字数が多いほど少し長く）
  const tick = 55;                             // 文字が切り替わる間隔
  // 各文字が正しい文字に落ち着くタイミング（左ほど早く、少しばらつかせる）
  const lockAt = chars.map((_, i) => duration * (0.35 + 0.55 * (i / Math.max(1, chars.length - 1))) + Math.random() * 120);
  clearInterval(el._timer);
  clearTimeout(el._start);
  el._start = setTimeout(() => {
    const t0 = performance.now();
    el._timer = setInterval(() => {
      const t = performance.now() - t0;
      // まだ落ち着いていない文字だけを並べ替えて使う（同じ文字の並べ替えになる）
      const pool = shuffle(chars.filter((c, i) => c !== " " && t < lockAt[i]));
      let k = 0;
      el.textContent = chars.map((c, i) => {
        if (c === " ") return " ";
        if (t >= lockAt[i]) return c;
        if (t > duration * 0.3 && Math.random() < 0.35) return " ";  // 文字が抜けた状態
        return pool[k++ % pool.length];
      }).join("");
      if (t >= duration + 150) { el.textContent = text; clearInterval(el._timer); }
    }, tick);
  }, delay);
}

// 正しい文字の状態で幅を測って固定する（スクランブル中にまわりの文字が動かないように）
export function prepare(el) {
  el.dataset.text = el.textContent.trim();
  el.setAttribute("aria-label", el.dataset.text);
  el.style.width = "";
  el.style.width = Math.ceil(el.getBoundingClientRect().width) + "px";
}
