"use client";

import { VideoCamera, ChatCircleDots, ShieldWarning, Sparkle } from "@phosphor-icons/react";
import { Card } from "@/components/ui/card";
import { MOCK_STATS, MOCK_CHANNEL } from "@/lib/mock-data";

export function MetricCards() {
  const cards = [
    {
      title: "Video Dipindai",
      value: `${MOCK_STATS.totalScannedVideos} / ${MOCK_CHANNEL.totalVideos}`,
      sub: "Video aktif terinspeksi",
      icon: VideoCamera,
      accent: "text-ink",
    },
    {
      title: "Komentar Dianalisis",
      value: MOCK_STATS.totalCommentsScanned.toLocaleString("id-ID"),
      sub: "Komentar diperiksa model",
      icon: ChatCircleDots,
      accent: "text-ink",
    },
    {
      title: "Spam Terdeteksi",
      value: MOCK_STATS.totalSpamDetected.toLocaleString("id-ID"),
      sub: "Komentar promosi judi",
      icon: ShieldWarning,
      accent: "text-crimson",
    },
    {
      title: "Tingkat Bersih",
      value: `${MOCK_STATS.cleanRatePct}%`,
      sub: `Scan terakhir ${MOCK_STATS.lastScanAt}`,
      icon: Sparkle,
      accent: "text-forest",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
      {cards.map((item) => {
        const Icon = item.icon;
        return (
          <Card
            key={item.title}
            className="bg-bone border border-stone/50 p-5 flex flex-col justify-between gap-3 shadow-xs"
          >
            <div className="flex items-center justify-between text-driftwood">
              <span className="text-xs font-mono">{item.title}</span>
              <Icon size={16} className={item.accent} />
            </div>

            <div className="flex flex-col gap-1">
              <span className={`text-2xl sm:text-3xl font-mono font-medium tracking-tight ${item.accent}`}>
                {item.value}
              </span>
              <span className="text-xs text-ash">
                {item.sub}
              </span>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
