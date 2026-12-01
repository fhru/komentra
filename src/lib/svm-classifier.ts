import svmModelRaw from "@/data/svm-model.json";
import slangDictRaw from "@/data/slang-dict.json";

interface SvmModelData {
  meta: {
    model: string;
    classes: number[];
    ngram_range: [number, number];
    sublinear_tf: boolean;
    norm: string;
    token_pattern: string;
    vocab_size: number;
  };
  intercept: number;
  features: Record<string, [number, number]>; // term -> [idf, weight]
}

const svmModel = svmModelRaw as unknown as SvmModelData;
const csvSlangDict = slangDictRaw as Record<string, string>;

const EMOJI_PATTERN =
  /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F900}-\u{1F9FF}\u{1FA70}-\u{1FAFF}\u{1FA00}-\u{1FA6F}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{2B50}\u{1F1E6}-\u{1F1FF}]+/gu;

const HOMOGLYPH_MAP: Record<string, string> = {
  "\u0430": "a", "\u0410": "a",
  "\u0440": "p", "\u0420": "p",
  "\u0456": "i", "\u0406": "i",
  "\u0435": "e", "\u0415": "e",
  "\u043E": "o", "\u041E": "o",
  "\u0441": "c", "\u0421": "c",
  "\u0443": "y", "\u0423": "y",
  "\u0445": "x", "\u0425": "x",
  "\u03B5": "e",
  "\u{10297}": "t",
  "\u211D": "r", "\u2102": "c", "\u210D": "h",
};

const HOMOGLYPH_REGEX = new RegExp(
  `[${Object.keys(HOMOGLYPH_MAP).join("")}]`,
  "gu"
);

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

const EXTRA_SLANG: Record<string, string> = {
  yg: "yang", dgn: "dengan", utk: "untuk", bgt: "banget", bgtu: "begitu",
  sdh: "sudah", udh: "sudah", udah: "sudah", blm: "belum", klo: "kalau",
  kalo: "kalau", kl: "kalau", ga: "tidak", gak: "tidak", ngga: "tidak",
  nggak: "tidak", ngak: "tidak", tdk: "tidak", tak: "tidak", tp: "tapi",
  aja: "saja", doang: "saja", jd: "jadi", jdi: "jadi", bisaa: "bisa",
  bener: "benar", bnr: "benar", dpt: "dapat", bbrp: "beberapa",
  krn: "karena", krna: "karena", lg: "lagi", lgi: "lagi", sy: "saya",
  gw: "saya", gue: "saya", lu: "kamu", lo: "kamu", km: "kamu",
  bng: "bang", bg: "bang", kak: "kakak", ustd: "ustadz", ust: "ustadz",
  jg: "juga", jga: "juga", org: "orang", d: "di", dr: "dari", dri: "dari",
  gmn: "bagaimana", gimana: "bagaimana", knp: "kenapa", knpa: "kenapa",
  sm: "sama", spp: "siapa", spa: "siapa", makasi: "terima kasih",
  makasih: "terima kasih", mksih: "terima kasih", thx: "terima kasih",
  mantap: "mantap", mantul: "mantap", gokil: "hebat", wkwk: "tertawa",
};

// Merge extra slang with CSV dictionary (CSV takes precedence, matching Python)
const SLANG_DICT: Record<string, string> = {
  ...EXTRA_SLANG,
  ...csvSlangDict,
};

/**
 * Tier 2 Lexical Normalization (1:1 port of backend TextNormalizer.clean_lexical)
 */
export function normalizeLexical(input: string): string {
  if (typeof input !== "string" || !input) return "";

  // 1. Tier 1 Minimal Cleaning
  let text = input
    .replace(/https?:\/\/\S+|www\.\S+/g, " ")
    .replace(/@[\w.-]+/g, " ")
    .replace(/<.*?>/g, " ")
    .replace(EMOJI_PATTERN, " ")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();

  // 2. Cyrillic / Greek / Lycian homoglyph de-obfuscation
  text = text.replace(HOMOGLYPH_REGEX, (ch) => HOMOGLYPH_MAP[ch] ?? ch);

  // 3. Decorative brackets removal
  text = text
    .replace(/[【】「」『』〈〉《》]/g, "")
    .replace(/\[([a-zA-Z0-9])\]/g, "$1")
    .replace(/\(([a-zA-Z0-9])\)/g, "$1");

  // 4. Spaced characters joining (e.g. 'h 0 k i 7 7 7' -> 'h0ki777')
  text = text.replace(/\b(?:[a-zA-Z0-9]\s+){3,}[a-zA-Z0-9]\b/g, (m) =>
    m.replace(/\s+/g, "")
  );

  // 5. Unicode NFKD Decomposition (math bold/italic fonts to ASCII)
  text = text.normalize("NFKD");

  // 6. Zero-width and non-breaking spaces removal
  text = text.replace(/[\u200b\u200c\u200d\u200e\u200f\ufeff\u00a0]/g, " ");

  // 7. Strip combining diacritical marks
  text = text.replace(/\p{M}/gu, "");

  // 8. Re-lowercase
  text = text.toLowerCase();

  // 9. Repeated elongation reduction (>2 repetitions)
  text = text.replace(/([a-zA-Z])\1{2,}/g, "$1");

  // 10. Gambling leetspeak substitution
  for (const [pattern, replacement] of LEETSPEAK_RULES) {
    text = text.replace(pattern, replacement);
  }

  // 11. Slang dictionary mapping
  const words = text.split(/\s+/).filter(Boolean);
  const normalizedWords = words.map((w) => SLANG_DICT[w] ?? w);
  text = normalizedWords.join(" ");

  // 12. Normalize whitespace
  return text.replace(/\s+/g, " ").trim();
}

export interface SvmPredictionItem {
  id: string;
  text: string;
  normalized_text: string;
  is_gambling: boolean;
  confidence: number;
  label: number;
}

export interface SvmBatchResult {
  model_used: string;
  total_comments: number;
  flagged_count: number;
  latency_ms: number;
  latency_per_comment_ms: number;
  predictions: SvmPredictionItem[];
}

const TOKEN_REGEX = /[\p{L}\p{N}_]{2,}/gu;

/**
 * Run pure TypeScript TF-IDF + Linear SVM inference on a single normalized text.
 * Matches scikit-learn TfidfVectorizer(ngram_range=(1,2), norm='l2') + SVC(kernel='linear').
 */
function scoreNormalizedText(normalizedText: string): {
  label: number;
  confidence: number;
} {
  const tokens = normalizedText.match(TOKEN_REGEX) ?? [];
  const tfCounts = new Map<string, number>();

  for (let i = 0; i < tokens.length; i++) {
    const uni = tokens[i];
    if (Object.prototype.hasOwnProperty.call(svmModel.features, uni)) {
      tfCounts.set(uni, (tfCounts.get(uni) ?? 0) + 1);
    }
    if (i + 1 < tokens.length) {
      const bi = `${uni} ${tokens[i + 1]}`;
      if (Object.prototype.hasOwnProperty.call(svmModel.features, bi)) {
        tfCounts.set(bi, (tfCounts.get(bi) ?? 0) + 1);
      }
    }
  }

  let l2Squared = 0;
  let dotRaw = 0;

  for (const [term, tf] of tfCounts.entries()) {
    const [idf, weight] = svmModel.features[term];
    const tfidfVal = tf * idf;
    l2Squared += tfidfVal * tfidfVal;
    dotRaw += tfidfVal * weight;
  }

  const l2Norm = Math.sqrt(l2Squared);
  const decision =
    l2Norm > 0 ? svmModel.intercept + dotRaw / l2Norm : svmModel.intercept;

  const clipped = Math.max(-50, Math.min(50, decision));
  const probJudi = 1 / (1 + Math.exp(-clipped));
  const label = decision > 0 ? 1 : 0;
  const conf = label === 1 ? probJudi : 1 - probJudi;

  return {
    label,
    confidence: Number(conf.toFixed(4)),
  };
}

/**
 * Predict a batch of YouTube comments using Tier 2 Lexical Normalization + Linear SVM.
 */
export function predictBatchSvm(
  comments: Array<{ id: string; text: string }>
): SvmBatchResult {
  const total = comments.length;
  if (total === 0) {
    return {
      model_used: "SVM Linear (Tier 2 Lexical)",
      total_comments: 0,
      flagged_count: 0,
      latency_ms: 0,
      latency_per_comment_ms: 0,
      predictions: [],
    };
  }

  const t0 = performance.now();
  let flaggedCount = 0;

  const predictions: SvmPredictionItem[] = comments.map((item) => {
    const normalized = normalizeLexical(item.text);
    const { label, confidence } = scoreNormalizedText(normalized);
    const isGambling = label === 1;
    if (isGambling) flaggedCount++;

    return {
      id: item.id,
      text: item.text,
      normalized_text: normalized,
      is_gambling: isGambling,
      confidence,
      label,
    };
  });

  const latencyMs = Math.max(0.05, performance.now() - t0);
  const latencyPerComment = latencyMs / total;

  return {
    model_used: "SVM Linear (Tier 2 Lexical)",
    total_comments: total,
    flagged_count: flaggedCount,
    latency_ms: Number(latencyMs.toFixed(3)),
    latency_per_comment_ms: Number(latencyPerComment.toFixed(4)),
    predictions,
  };
}
