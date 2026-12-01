"use client";

import { VideoCamera, ChatCircleDots, ShieldWarning, Sparkle } from "@phosphor-icons/react";
import { Card } from "@/components/ui/card";
import { MOCK_STATS, MOCK_CHANNEL } from "@/lib/mock-data";

export function MetricCards() {
  const cards = [
    {
      title: "Video dicek",
      value: `${MOCK_STATS.totalScannedVideos} / ${MOCK_CHANNEL.totalVideos}`,
      sub: "Video aktif yang sudah dipindai",
      icon: VideoCamera,
      accent: "text-ink",
    },
    {
      title: "Komentar dipindai",
      value: MOCK_STATS.totalCommentsScanned.toLocaleString("id-ID"),
      sub: "Total komentar yang diperiksa",
      icon: ChatCircleDots,
      accent: "text-ink",
    },
    {
      title: "Spam ketangkep",
      value: MOCK_STATS.totalSpamDetected.toLocaleString("id-ID"),
      sub: "Komentar promosi judi",
      icon: ShieldWarning,
      accent: "text-crimson",
    },
    {
      title: "Tingkat bersih",
      value: `${MOCK_STATS.cleanRatePct}%`,
      sub: `Cek terakhir ${MOCK_STATS.lastScanAt}`,
      icon: Sparkle,
      accent: "text-forest",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 w-full">
      {cards.map((item) => {
        const Icon = item.icon;
        return (
          <Card
            key={item.title}
            className="bg-bone border border-stone/60 p-6 sm:p-7 flex flex-col justify-between gap-5 shadow-xs rounded"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm sm:text-base font-medium text-driftwood">
                {item.title}
              </span>
              <Icon size={22} className={item.accent} />
            </div>

            <div className="flex flex-col gap-1.5">
              <span
                className={`text-3xl sm:text-4xl lg:text-[42px] font-mono font-normal tracking-tight leading-none ${item.accent}`}
              >
                {item.value}
              </span>
              <span className="text-sm sm:text-base text-driftwood">
                {item.sub}
              </span>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
