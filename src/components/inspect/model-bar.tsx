"use client";

import { Lightning, Cpu, ArrowsClockwise } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
interface ModelBarProps {
  model: "svm" | "indobert";
  onModelChange: (model: "svm" | "indobert") => void;
  totalComments: number;
  flaggedCount: number;
  cleanCount: number;
  latencyMs: number;
  isScanning: boolean;
  onRescan: () => void;
}

export function ModelBar({
  model,
  onModelChange,
  totalComments,
  flaggedCount,
  cleanCount,
  latencyMs,
  isScanning,
  onRescan,
}: ModelBarProps) {
  return (
    <div className="w-full p-4 rounded bg-bone border border-stone/50 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-xs">
      {/* Model Selection Group */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <span className="text-xs sm:text-sm font-sans text-driftwood shrink-0">Model:</span>
        <ToggleGroup
          value={[model]}
          onValueChange={(val) => {
            const selected = val[val.length - 1];
            if (selected === "svm" || selected === "indobert") {
              onModelChange(selected);
            }
          }}
          className="p-1 bg-parchment border border-stone/50 rounded gap-1"
        >
          <ToggleGroupItem
            value="svm"
            className="flex items-center justify-center gap-2 px-3.5 py-1.5 text-xs sm:text-sm font-sans rounded data-[state=on]:bg-ink data-[state=on]:text-parchment font-medium"
          >
            <Lightning size={14} weight="fill" />
            SVM Linear
          </ToggleGroupItem>
          <ToggleGroupItem
            value="indobert"
            className="flex items-center justify-center gap-2 px-3.5 py-1.5 text-xs sm:text-sm font-sans rounded data-[state=on]:bg-ink data-[state=on]:text-parchment font-medium"
          >
            <Cpu size={14} weight="fill" />
            IndoBERT
          </ToggleGroupItem>
        </ToggleGroup>
      </div>

      {/* Aggregate Counts & Latency */}
      <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm font-sans">
        <div className="flex items-center gap-2">
          <span className="text-ash">Total:</span>
          <span className="text-ink font-semibold font-mono">{totalComments}</span>
        </div>

        <span className="text-stone">|</span>

        <div className="flex items-center gap-2">
          <span className="text-ash">Spam:</span>
          <Badge variant="destructive" className="bg-crimson/15 text-crimson border-none font-mono text-xs px-2.5 py-0.5 rounded font-semibold">
            {flaggedCount}
          </Badge>
        </div>

        <span className="text-stone">|</span>

        <div className="flex items-center gap-2">
          <span className="text-ash">Aman:</span>
          <Badge variant="secondary" className="bg-forest/15 text-forest border-none font-mono text-xs px-2.5 py-0.5 rounded font-semibold">
            {cleanCount}
          </Badge>
        </div>

        <span className="text-stone">|</span>

        <div className="flex items-center gap-1.5 text-ash">
          <span>Latensi:</span>
          <span className="text-ink font-semibold font-mono">{latencyMs} ms</span>
        </div>

        {/* Rescan Button */}
        <Button
          variant="secondary"
          size="sm"
          onClick={onRescan}
          disabled={isScanning}
          className="bg-linen text-ink hover:bg-stone/40 h-8 px-3 rounded text-xs font-medium ml-auto lg:ml-2"
        >
          <ArrowsClockwise
            size={13}
            className={isScanning ? "animate-spin" : ""}
            data-icon="inline-start"
          />
          {isScanning ? "Memindai..." : "Scan Ulang"}
        </Button>
      </div>
    </div>
  );
}
