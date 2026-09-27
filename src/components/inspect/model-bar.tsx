"use client";

import { ArrowsClockwise } from "@phosphor-icons/react";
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
    <div className="w-full p-4 rounded bg-bone border border-stone/50 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-xs">
      {/* Moderation Status Indicator */}
      <div className="flex items-center gap-2 text-xs sm:text-sm font-sans text-ink">
        <span className="size-2 rounded-full bg-forest"></span>
        <span className="font-medium">Antrean Moderasi Aktif</span>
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
          <span>Kecepatan:</span>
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
