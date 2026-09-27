import { NextRequest, NextResponse } from "next/server";

interface IncomingComment {
  id?: unknown;
  text?: unknown;
}

interface RequestPayload {
  comments?: unknown;
}

const BACKEND_URL = process.env.ML_BACKEND_URL || "http://127.0.0.1:8000";

export async function POST(req: NextRequest): Promise<NextResponse> {
  let body: RequestPayload | null = null;
  try {
    body = (await req.json()) as RequestPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON in request body" },
      { status: 400 }
    );
  }

  if (!body || !Array.isArray(body.comments)) {
    return NextResponse.json(
      { error: "Expected { comments: Array<{ id: string, text: string }> }" },
      { status: 400 }
    );
  }

  const rawComments = body.comments as IncomingComment[];
  const comments: Array<{ id: string; text: string }> = rawComments.map(
    (item, index) => ({
      id: typeof item?.id === "string" ? item.id : `comment-${index}`,
      text: typeof item?.text === "string" ? item.text : "",
    })
  );

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    const backendRes = await fetch(`${BACKEND_URL}/api/v1/predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model: "indobert", comments }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (backendRes.ok) {
      const data = (await backendRes.json()) as {
        total_comments: number;
        flagged_count: number;
        latency_ms: number;
        latency_per_comment_ms: number;
        predictions: Array<{
          id: string;
          text: string;
          normalized_text: string;
          is_gambling: boolean;
          confidence: number;
          label: number;
        }>;
      };

      return NextResponse.json({
        model_used: "Deteksi Otomatis Komentra",
        total_comments: data.total_comments,
        flagged_count: data.flagged_count,
        latency_ms: data.latency_ms,
        latency_per_comment_ms: data.latency_per_comment_ms,
        predictions: data.predictions,
      });
    }

    return NextResponse.json(
      { error: "Gagal memproses prediksi dari backend IndoBERT" },
      { status: backendRes.status }
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Koneksi timeout";
    return NextResponse.json(
      { error: `Layanan deteksi IndoBERT sedang tidak tersedia: ${message}` },
      { status: 503 }
    );
  }
}
