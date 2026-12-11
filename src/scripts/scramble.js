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

// ─────────────────────────────────────────────
// なめらかなスクランブル（本文の [[ ]] 部分用）
// ・数字は 1 から 9 のどれかがランダムに出て、最後に正しい数字になる（6+ なら最後に 6）
// ・文字は同じ単語の中の文字がランダムに出る（years なら y e a r s のどれか）
// ・+ や記号、スペースは動かさない
// ・入れ替わるたびに、少し上から、ぼけた状態から、ふわっと出てくる。切り替えは最初は速く、だんだんゆっくりになって落ち着く
// ・1文字ずつ枠の幅を最終の文字に合わせて固定するので、横にがたつかない
const DIGITS = "123456789";
const lerp = (a, b, t) => a + (b - a) * t;
const pick = (pool, not) => { const p = pool.filter((c) => c !== not); return p.length ? p[Math.floor(Math.random() * p.length)] : not; };

export function prepareSmooth(el) {
  const text = el.textContent.trim();
  el.dataset.text = text;
  el.setAttribute("aria-label", text);
  el.style.width = "";
  el.textContent = "";
  const words = text.split(" ");
  el._slots = [];
  words.forEach((word, wi) => {
    if (wi) el.append(" ");
    const letters = [...word].filter((c) => /\p{L}/u.test(c));
    [...word].forEach((c) => {
      const s = document.createElement("span");
      s.className = "sc";
      s.textContent = c;
      el.append(s);
      const pool = /\d/.test(c) ? [...DIGITS] : /\p{L}/u.test(c) ? letters : null;
      el._slots.push({ s, c, pool });
    });
  });
  // 正しい文字で幅を測って固定
  el._slots.forEach((o) => { o.s.style.width = o.s.getBoundingClientRect().width + "px"; });
  // 動く前から、正しい文字が一瞬見えてしまわないよう、ランダムな状態にしておく
  if (!reduceMotion) el._slots.forEach((o) => { if (o.pool) o.s.textContent = pick(o.pool, o.c); });
}

export function smoothScramble(el, delay = 0) {
  if (!el._slots) return;
  (el._timers || []).forEach(clearTimeout);
  el._timers = [];
  const slots = el._slots.filter((o) => o.pool);
  if (reduceMotion) { slots.forEach((o) => { o.s.textContent = o.c; }); return; }
  const n = slots.length;
  const D = 1200 + n * 50;   // 全体の時間（6+ years で約1.5秒）
  slots.forEach((o, i) => {
    const lockAt = D * (0.5 + 0.5 * (i / Math.max(1, n - 1)));   // 左から順に落ち着く
    let t = 0;
    const swap = (ch, dur) => {
      o.s.textContent = ch;
      o.s.animate(
        [{ opacity: 0.5, filter: "blur(2px)", transform: "translateY(-0.08em)" }, { opacity: 1, filter: "blur(0)", transform: "none" }],
        { duration: dur, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
      );
    };
    const step = () => {
      const p = Math.min(1, t / lockAt);
      const gap = lerp(150, 380, p * p);   // だんだんゆっくりに（1文字あたり4から6回だけ入れ替わる）
      if (t + gap >= lockAt) {
        el._timers.push(setTimeout(() => swap(o.c, 650), lockAt - t));   // 最後は長めにふわっと落ち着く
        return;
      }
      el._timers.push(setTimeout(() => { swap(pick(o.pool, o.s.textContent), gap * 1.8); t += gap; step(); }, gap));
    };
    el._timers.push(setTimeout(step, delay));
  });
}
