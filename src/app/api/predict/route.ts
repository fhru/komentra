import { NextRequest, NextResponse } from "next/server";
import { classifyBatch } from "@/lib/svm-classifier";

interface IncomingComment {
  id?: unknown;
  text?: unknown;
}

interface RequestPayload {
  comments?: unknown;
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  const startTime = performance.now();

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
  // Attempt live IndoBERT inference from FastAPI microservice
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4000);

    const backendRes = await fetch("http://127.0.0.1:8000/api/v1/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model: "indobert", comments }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (backendRes.ok) {
      const data = await backendRes.json();
      return NextResponse.json({
        model_used: "IndoBERT Transformer",
        total_comments: data.total_comments,
        flagged_count: data.flagged_count,
        latency_ms: data.latency_ms,
        latency_per_comment_ms: data.latency_per_comment_ms,
        predictions: data.predictions,
      });
    }
  } catch {
    // Fallback to local classifier if backend microservice is offline
  }

  const predictions = classifyBatch(comments);
  const elapsed = performance.now() - startTime;

  const flagged_count = predictions.filter((p) => p.is_gambling).length;
  const latency_ms = Number(elapsed.toFixed(2));
  const latency_per_comment_ms = Number(
    (elapsed / (comments.length || 1)).toFixed(2)
  );

  return NextResponse.json({
    model_used: "Deteksi Otomatis Komentra",
    total_comments: comments.length,
    flagged_count,
    latency_ms,
    latency_per_comment_ms,
    predictions,
  });
}
