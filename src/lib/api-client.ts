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

export async function predictComments(
  comments: CommentItem[]
): Promise<PredictionResponse> {
  const res = await fetch("/api/predict", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ comments }),
  });

  if (!res.ok) {
    throw new Error("Gagal menghubungi layanan deteksi komentar");
  }

  return (await res.json()) as PredictionResponse;
}
