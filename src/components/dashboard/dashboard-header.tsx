"use client";

import Link from "next/link";
import { ArrowLeft, ArrowsClockwise, CheckCircle, Info, YoutubeLogo } from "@phosphor-icons/react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { MOCK_CHANNEL } from "@/lib/mock-data";

export function DashboardHeader({ onScanAll }: { onScanAll?: () => void }) {
  return (
    <div className="w-full flex flex-col gap-6">
      {/* Demo Mode Notice Banner using shadcn Alert */}
      <Alert className="p-3 px-4 rounded bg-bone border border-stone/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5">
        <div className="flex items-center gap-2">
          <Info size={16} className="text-ember shrink-0" weight="fill" />
          <AlertDescription className="text-xs text-driftwood p-0 m-0 font-sans">
            Menampilkan data simulasi channel YouTube untuk mode pengujian. Otorisasi akun riil tersedia di tahap integrasi OAuth.
          </AlertDescription>
        </div>
        <div className="flex items-center gap-1.5 font-sans text-xs text-forest shrink-0">
          <CheckCircle size={14} weight="fill" />
          Google API Connected
        </div>
      </Alert>

      {/* Top Breadcrumb & Actions */}
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="text-xs sm:text-sm text-driftwood hover:text-ink flex items-center gap-1.5 transition-colors font-sans"
        >
          <ArrowLeft size={14} />
          Kembali ke Beranda
        </Link>
      </div>

      {/* Channel Profile Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pb-6 border-b border-stone/30">
        <div className="flex items-center gap-4">
          <Avatar className="size-14 sm:size-16 rounded border border-stone/50 bg-bone">
            <AvatarImage src={MOCK_CHANNEL.avatarUrl} alt={MOCK_CHANNEL.name} className="object-cover" />
            <AvatarFallback className="text-sm font-sans text-ink">DS</AvatarFallback>
          </Avatar>
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-normal tracking-tight text-ink">
                {MOCK_CHANNEL.name}
              </h1>
              <span className="text-xs font-sans text-ash border border-stone/50 px-2 py-0.5 rounded">
                Verified
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-driftwood font-sans">
              <span className="text-ink font-medium">{MOCK_CHANNEL.handle}</span>
              <span className="text-stone">|</span>
              <span>{MOCK_CHANNEL.subscribers}</span>
              <span className="text-stone">|</span>
              <span>{MOCK_CHANNEL.totalVideos} Video</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-auto">
          <Button
            variant="secondary"
            size="sm"
            onClick={onScanAll}
            className="bg-linen text-ink hover:bg-stone/40 h-9 px-3.5 rounded text-xs font-medium"
          >
            <ArrowsClockwise size={14} data-icon="inline-start" />
            Scan Semua Video
          </Button>
          <a
            href="https://studio.youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({
              size: "sm",
              className: "bg-ink text-parchment hover:bg-ink/90 h-9 px-3.5 rounded text-xs font-medium",
            })}
          >
            <YoutubeLogo size={14} data-icon="inline-start" weight="fill" />
            Buka YouTube Studio
          </a>
        </div>
      </div>
    </div>
  );
}
