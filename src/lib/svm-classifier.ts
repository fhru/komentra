import rawModel from "./svm-model.json" with { type: "json" };
import rawSlangDictionary from "./slang-dictionary.json" with { type: "json" };

export interface SvmModelData {
  model_name: string;
  intercept: number;
  weights: readonly number[];
  vocabulary: Record<string, number>;
  idf: readonly number[];
  ngram_range: readonly number[];
  sublinear_tf: boolean;
  norm: string;
  lowercase?: boolean;
}

export interface ClassificationResult {
  is_gambling: boolean;
  confidence: number;
  score: number;
  normalized_text: string;
}

export interface BatchClassificationItem {
  id: string;
  text: string;
  normalized_text: string;
  is_gambling: boolean;
  confidence: number;
  score: number;
  label: number;
}

export const model: SvmModelData = rawModel;
export const slangDictionary: Record<string, string> = rawSlangDictionary;

const EMOJI_REGEX =
  /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F900}-\u{1F9FF}\u{1FA70}-\u{1FAFF}\u{1FA00}-\u{1FA6F}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{2B50}\u{1F1E6}-\u{1F1FF}]/gu;

const HOMOGLYPH_MAP: Record<string, string> = {
  "\u0430": "a",
  "\u0410": "a",
  "\u0440": "p",
  "\u0420": "p",
  "\u0456": "i",
  "\u0406": "i",
  "\u0435": "e",
  "\u0415": "e",
  "\u043E": "o",
  "\u041E": "o",
  "\u0441": "c",
  "\u0421": "c",
  "\u0443": "y",
  "\u0423": "y",
  "\u0445": "x",
  "\u0425": "x",
  "\u03B5": "e",
  "\uD800\uDE97": "t",
  "\u211D": "r",
  "\u2102": "c",
  "\u210D": "h",
};

const HOMOGLYPH_REGEX =
  /[\u0430\u0410\u0440\u0420\u0456\u0406\u0435\u0415\u043E\u041E\u0441\u0421\u0443\u0423\u0445\u0425\u03B5\u{10297}\u211D\u2102\u210D]/gu;

const LEETSPEAK_RULES: Array<[RegExp, string]> = [
  [/\bg4c0+r\b/g, "gacor"],
  [/\bg4cor\b/g, "gacor"],
  [/\bgac0+r\b/g, "gacor"],
  [/\bg\.a\.c\.o\.r\b/g, "gacor"],
  [/\bg-a-c-o-r\b/g, "gacor"],
  [/\bm4xw1+n\b/g, "maxwin"],
  [/\bm4xwin\b/g, "maxwin"],
  [/\bmaxw1+n\b/g, "maxwin"],
  [/\bm\.a\.x\.w\.i\.n\b/g, "maxwin"],
  [/\bd3p0+\b/g, "depo"],
  [/\bdep0+\b/g, "depo"],
  [/\bd3po\b/g, "depo"],
  [/\bw\.d\b/g, "wd"],
  [/\bw\/d\b/g, "wd"],
  [/\bw-d\b/g, "wd"],
  [/\bjud1\b/g, "judi"],
  [/\bj\.u\.d\.i\b/g, "judi"],
  [/\bj-u-d-1\b/g, "judi"],
  [/\bj-u-d-i\b/g, "judi"],
  [/\bsl0+t\b/g, "slot"],
  [/\bsl0tt\b/g, "slot"],
  [/\bs\.l\.o\.t\b/g, "slot"],
  [/\br\.t\.p\b/g, "rtp"],
  [/\br-t-p\b/g, "rtp"],
  [/\bpr4gm4t1+c\b/g, "pragmatic"],
  [/\bpr4gmatic\b/g, "pragmatic"],
  [/\bzeu5\b/g, "zeus"],
  [/\bt0g3+l\b/g, "togel"],
  [/\bt0gel\b/g, "togel"],
  [/\bb0+z\b/g, "bos"],
  [/\bb0+s\b/g, "bos"],
  [/\bcu4+n\b/g, "cuan"],
  [/\bc-u-a-n\b/g, "cuan"],
  [/\bj\.p\b/g, "jackpot"],
  [/\bjepe\b/g, "jackpot"],
  [/\bs1tu+s\b/g, "situs"],
  [/\bb0nu+s\b/g, "bonus"],
  [/\br0n660l4w3\b/g, "ronggolawe"],
  [/\bw3t0n\b/g, "weton"],
  [/\bweton88\b/g, "weton88"],
  [/\balexis17\b/g, "alexis17"],
];

export function normalizeLexical(text: string): string {
  if (!text || typeof text !== "string") {
    return "";
  }

  // 1. Tier 1 Minimal Cleaning
  let s = text
    .replace(/https?:\/\/\S+|www\.\S+/g, " ")
    .replace(/@[\w.-]+/g, " ")
    .replace(/<.*?>/g, " ")
    .replace(EMOJI_REGEX, " ")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();

  // 2. Homoglyph translation
  s = s.replace(HOMOGLYPH_REGEX, (ch) => HOMOGLYPH_MAP[ch] || ch);

  // 3. Decorative brackets removal
  s = s.replace(/[【】「」『』〈〉《》]/g, "");
  s = s.replace(/\[([a-zA-Z0-9])\]/g, "$1");
  s = s.replace(/\(([a-zA-Z0-9])\)/g, "$1");

  // 4. Spaced characters joining (e.g. 'B A N T E N G')
  s = s.replace(/\b(?:[a-zA-Z0-9]\s+){3,}[a-zA-Z0-9]\b/g, (match) =>
    match.replace(/\s+/g, "")
  );

  // 5. NFKD Unicode decomposition
  s = s.normalize("NFKD");

  // 6. Zero-width and non-breaking characters removal
  s = s.replace(/[\u200b\u200c\u200d\u200e\u200f\ufeff\u00a0]/g, " ");

  // 7. Strip combining diacritical marks
  s = s.replace(/[\u0300-\u036f]/g, "");

  // 8. Re-lowercase
  s = s.toLowerCase();

  // 9. Repeated elongation reduction (>2 repetitions)
  s = s.replace(/([a-zA-Z])\1{2,}/g, "$1");

  // 10. Gambling leetspeak substitution
  for (const [regex, replacement] of LEETSPEAK_RULES) {
    s = s.replace(regex, replacement);
  }

  // 11. Slang dictionary mapping
  const words = s.split(/\s+/).filter(Boolean);
  const normalizedWords = words.map((w) => slangDictionary[w] || w);
  s = normalizedWords.join(" ");

  // 12. Redundant whitespace normalization
  s = s.replace(/\s+/g, " ").trim();

  return s;
}

export function classifyComment(text: string): ClassificationResult {
  const normalized_text = normalizeLexical(text);
  const words = normalized_text.match(/\b\w\w+\b/g) || [];

  const minN = model.ngram_range[0] || 1;
  const maxN = model.ngram_range[1] || 2;

  const ngrams: string[] = [];
  if (minN <= 1 && maxN >= 1) {
    for (let i = 0; i < words.length; i++) {
      ngrams.push(words[i]);
    }
  }
  if (maxN >= 2) {
    for (let i = 0; i < words.length - 1; i++) {
      ngrams.push(`${words[i]} ${words[i + 1]}`);
    }
  }

  const counts = new Map<number, number>();
  for (const ng of ngrams) {
    if (Object.prototype.hasOwnProperty.call(model.vocabulary, ng)) {
      const idx = model.vocabulary[ng];
      counts.set(idx, (counts.get(idx) || 0) + 1);
    }
  }

  if (counts.size === 0) {
    const score = model.intercept;
    const is_gambling = score > 0;
    const rawConf = 1 / (1 + Math.exp(-Math.abs(score)));
    const confidence = Number(
      Math.min(0.999, Math.max(0.5, rawConf)).toFixed(4)
    );
    return {
      is_gambling,
      confidence,
      score: Number(score.toFixed(4)),
      normalized_text,
    };
  }

  let normSq = 0;
  for (const [idx, count] of counts.entries()) {
    const tf = model.sublinear_tf ? 1 + Math.log(count) : count;
    const val = tf * model.idf[idx];
    normSq += val * val;
  }
  const l2Norm = Math.sqrt(normSq);

  let z = model.intercept;
  for (const [idx, count] of counts.entries()) {
    const tf = model.sublinear_tf ? 1 + Math.log(count) : count;
    const v = (tf * model.idf[idx]) / l2Norm;
    z += v * model.weights[idx];
  }

  const is_gambling = z > 0;
  const rawConf = 1 / (1 + Math.exp(-Math.abs(z)));
  const confidence = Number(
    Math.min(0.999, Math.max(0.5, rawConf)).toFixed(4)
  );

  return {
    is_gambling,
    confidence,
    score: Number(z.toFixed(4)),
    normalized_text,
  };
}

export function classifyBatch(
  comments: Array<{ id: string; text: string }>
): BatchClassificationItem[] {
  return comments.map((comment) => {
    const result = classifyComment(comment.text);
    return {
      id: comment.id,
      text: comment.text,
      normalized_text: result.normalized_text,
      is_gambling: result.is_gambling,
      confidence: result.confidence,
      score: result.score,
      label: result.is_gambling ? 1 : 0,
    };
  });
}
