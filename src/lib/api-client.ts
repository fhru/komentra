import { classifyBatch, normalizeLexical } from "@/lib/svm-classifier";

export interface CommentItem {
  id: string;
  text: string;
}

export interface SinglePrediction {
  id: string;
  text: string;
  normalized_text: string;
  is_gambling: boolean;
  confidence: number;
  label: number;
}

export interface PredictionResponse {
  model_used: string;
  total_comments: number;
  flagged_count: number;
  latency_ms: number;
  latency_per_comment_ms: number;
  predictions: SinglePrediction[];
}

export const SAMPLE_PRESETS: Array<{
  label: string;
  category: "gambling" | "normal";
  text: string;
}> = [
  {
    label: "Kamuflase Font Unicode",
    category: "gambling",
    text: "Gue kira Ani bakal biasa aja, eh 𝐊𝐨𝐢𝐒𝐋𝐎𝐓🌈 kasih yang spesial!",
  },
  {
    label: "Sisipan Spam di Komentar",
    category: "gambling",
    text: "Penjelasannya sederhana tapi mudah dimengerti. Semoga channel ini terus berkembang pesat. 𝗛 0 𝗞 I 𝟳 𝟳 𝟳",
  },
  {
    label: "Apresiasi Video Nyata",
    category: "normal",
    text: "Woww, jadi tahu banyak hal setelah nonton ini. Bener2 seruu bangett",
  },
  {
    label: "Umpan Balik Penonton",
    category: "normal",
    text: "bikin mikir ulang, makasih insightnya",
  },
];

// Tier 2 Lexical Normalizer export for client preview
export function simulateNormalizer(text: string): string {
  return normalizeLexical(text);
}

export async function predictComments(
  comments: CommentItem[]
): Promise<PredictionResponse> {
  const startTime = performance.now();

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3500);

    const res = await fetch("/api/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ comments }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (res.ok) {
      return (await res.json()) as PredictionResponse;
    }
  } catch {
    // Graceful fallback to client in-memory SVM inference if offline or API unreachable
  }

  // Fallback to pure client in-memory SVM classification
  const elapsed = performance.now() - startTime;
  const batchResults = classifyBatch(comments);
  const flagged = batchResults.filter((p) => p.is_gambling).length;

  return {
    model_used: "Deteksi Otomatis Komentra",
    total_comments: comments.length,
    flagged_count: flagged,
    latency_ms: Number(elapsed.toFixed(2)),
    latency_per_comment_ms: Number(
      (elapsed / (comments.length || 1)).toFixed(2)
    ),
    predictions: batchResults.map((item) => ({
      id: item.id,
      text: item.text,
      normalized_text: item.normalized_text,
      is_gambling: item.is_gambling,
      confidence: item.confidence,
      label: item.label,
    })),
  };
}
