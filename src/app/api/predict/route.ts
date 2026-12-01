import { NextRequest, NextResponse } from "next/server";
import { predictBatchSvm } from "@/lib/svm-classifier";

interface IncomingComment {
  id?: unknown;
  text?: unknown;
}

interface RequestPayload {
  comments?: unknown;
}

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

  const result = predictBatchSvm(comments);
  return NextResponse.json(result);
}
