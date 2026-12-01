"use client";

import { ArrowsClockwise, Lightning } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface ModelBarProps {
  totalComments: number;
  flaggedCount: number;
  cleanCount: number;
  latencyMs: number;
  isScanning: boolean;
  onRescan: () => void;
}

export function ModelBar({
  totalComments,
  flaggedCount,
  cleanCount,
  latencyMs,
  isScanning,
  onRescan,
}: ModelBarProps) {
  return (
    <div className="w-full p-5 sm:p-6 rounded bg-bone border border-stone/60 flex flex-col lg:flex-row lg:items-center justify-between gap-5 shadow-xs">
      {/* Left: Active SVM Engine Indicator */}
      <div className="flex items-center gap-3 text-sm sm:text-base font-sans text-ink">
        <span className="size-2.5 rounded-full bg-forest shrink-0" />
        <div className="flex items-center gap-2">
          <Lightning size={17} weight="fill" className="text-ember shrink-0" />
          <span className="font-medium">Linear SVM aktif</span>
        </div>
      </div>

      {/* Right: Aggregate Counts, Latency & Rescan */}
      <div className="flex flex-wrap items-center gap-4 sm:gap-5 text-sm sm:text-base font-sans">
        <div className="flex items-center gap-2">
          <span className="text-driftwood">Total</span>
          <span className="text-ink font-semibold font-mono text-lg">{totalComments}</span>
        </div>

        <span className="text-stone">|</span>

        <div className="flex items-center gap-2">
          <span className="text-driftwood">Spam</span>
          <Badge
            variant="destructive"
            className="bg-crimson/15 text-crimson border-none font-mono text-sm sm:text-base px-2.5 py-0.5 rounded font-semibold"
          >
            {flaggedCount}
          </Badge>
        </div>

        <span className="text-stone">|</span>

        <div className="flex items-center gap-2">
          <span className="text-driftwood">Aman</span>
          <Badge
            variant="secondary"
            className="bg-forest/15 text-forest border-none font-mono text-sm sm:text-base px-2.5 py-0.5 rounded font-semibold"
          >
            {cleanCount}
          </Badge>
        </div>

        <span className="text-stone hidden sm:inline">|</span>

        <div className="flex items-center gap-2 text-driftwood">
          <span>Kecepatan</span>
          <span className="text-ink font-semibold font-mono text-base sm:text-lg">
            {latencyMs.toFixed(1)} ms
          </span>
        </div>

        <Button
          variant="secondary"
          size="default"
          onClick={onRescan}
          disabled={isScanning}
          className="bg-linen text-ink hover:bg-stone/50 h-10 sm:h-11 px-4 rounded text-sm sm:text-base font-medium ml-auto lg:ml-2 whitespace-nowrap active:scale-[0.98] transition-all cursor-pointer"
        >
          <ArrowsClockwise
            size={16}
            className={isScanning ? "animate-spin" : ""}
            data-icon="inline-start"
          />
          {isScanning ? "Lagi dicek..." : "Scan Ulang"}
        </Button>
      </div>
    </div>
  );
}
