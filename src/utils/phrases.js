// 日本語の文を、文節に近いかたまりに分けます（中央ぞろえの段落で、言葉の途中や「た。」だけで改行しないため）。
// かたまりの間にだけ改行できる場所（<wbr>）を入れ、CSS の word-break: keep-all と組み合わせて使います。
// 英語はそのまま返します。
const CJK = /[\u3000-\u30ff\u3400-\u9fff\uff00-\uffef]/;
const HIRA = /^[\u3041-\u309f]+$/;
const KATA = /^[\u30a0-\u30ff]+$/;
const NO_BEFORE = /^[、。，．・：；？！）」』】〕〉》”’ーぁぃぅぇぉっゃゅょゎァィゥェォッャュョヮヵヶ々)\],.:;!?%]/;
const NO_AFTER = /[「『（【〔〈《“‘(\[]$/;
const ENDS_CLAUSE = /[、。，．！？）」』]$/;
const seg = typeof Intl !== "undefined" && Intl.Segmenter ? new Intl.Segmenter("ja", { granularity: "word" }) : null;

export function phrases(text, lang) {
  const s = String(text ?? "");
  if (lang !== "ja" || !seg || !CJK.test(s)) return [s];
  const out = [];
  for (const { segment } of seg.segment(s)) {
    const prev = out[out.length - 1];
    const join = prev !== undefined && (
      /^\s+$/.test(segment) ||
      NO_BEFORE.test(segment) ||
      NO_AFTER.test(prev) ||
      (HIRA.test(segment) && !ENDS_CLAUSE.test(prev) && !(segment.length >= 3 && prev.length >= 4 && /[がをにはでとのもへ]$/.test(prev))) ||
      (/^[\u4e00-\u9fff]$/.test(prev) && /^[\u4e00-\u9fff]/.test(segment)) ||
      (/[0-9]か$/.test(prev) && /^[月所]/.test(segment)) ||
      (/^[\u4e00-\u9fff][\u3041-\u309f]*$/.test(segment) && /[\u4e00-\u9fff]$/.test(prev)) ||
      (/^[的者性化感用中]$/.test(segment) && CJK.test(prev.slice(-1)) && !ENDS_CLAUSE.test(prev)) ||
      (/(^|[、。\s])[各全約第毎]$/.test(prev)) ||
      (KATA.test(segment) && KATA.test(prev.slice(-1))) ||
      (/[0-9A-Za-z.]$/.test(prev) && /^[0-9A-Za-z.]/.test(segment)) ||
      (/[0-9]$/.test(prev) && /^[\u4e00-\u9fff]{1,2}$/.test(segment))
    );
    if (join) out[out.length - 1] += segment; else out.push(segment);
  }
  // かたまりの中の空白（「AI を」など）では改行しないよう、改行しない空白にする
  return out.map((c) => c.replace(/(\S)[ ]+(?=\S)/g, "$1\u00a0"));
}
