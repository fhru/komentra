"use client";

import { useState } from "react";
import { InspectHeader } from "@/components/inspect/inspect-header";
import { ModelBar } from "@/components/inspect/model-bar";
import { CommentTable } from "@/components/inspect/comment-table";
import type { VideoItem, CommentRecord } from "@/lib/mock-data";

interface InspectWorkspaceProps {
  initialVideo: VideoItem;
  initialComments: CommentRecord[];
}

export function InspectWorkspace({ initialVideo, initialComments }: InspectWorkspaceProps) {
  const [model, setModel] = useState<"svm" | "indobert">("svm");
  const [isScanning, setIsScanning] = useState(false);
  const [latencyMs, setLatencyMs] = useState(1.38);

  const [flaggedCount, setFlaggedCount] = useState(
    initialComments.filter((c) => c.isGambling).length
  );
  const [cleanCount, setCleanCount] = useState(
    initialComments.filter((c) => !c.isGambling).length
  );

  const handleModelChange = (newModel: "svm" | "indobert") => {
    setModel(newModel);
    setLatencyMs(newModel === "svm" ? 1.38 : 46.2);
  };

  const handleRescan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setLatencyMs(model === "svm" ? 1.42 : 45.8);
    }, 700);
  };

  const handleStatsChange = (newFlagged: number, newClean: number) => {
    setFlaggedCount(newFlagged);
    setCleanCount(newClean);
  };

  return (
    <div className="w-full flex flex-col gap-6">
      <InspectHeader video={initialVideo} />
      <ModelBar
        model={model}
        onModelChange={handleModelChange}
        totalComments={flaggedCount + cleanCount}
        flaggedCount={flaggedCount}
        cleanCount={cleanCount}
        latencyMs={latencyMs}
        isScanning={isScanning}
        onRescan={handleRescan}
      />
      <CommentTable
        initialComments={initialComments}
        onStatsChange={handleStatsChange}
      />
    </div>
  );
}
