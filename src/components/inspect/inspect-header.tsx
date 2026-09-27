"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowSquareOut, VideoCamera } from "@phosphor-icons/react";
import { buttonVariants } from "@/components/ui/button";
import type { VideoItem } from "@/lib/mock-data";

export function InspectHeader({ video }: { video: VideoItem }) {
  return (
    <div className="w-full flex flex-col gap-6">
      {/* Breadcrumb Navigation */}
      <div className="flex items-center justify-between">
        <Link
          href="/dashboard"
          className="text-xs sm:text-sm text-driftwood hover:text-ink flex items-center gap-1.5 transition-colors font-sans"
        >
          <ArrowLeft size={14} />
          Kembali ke Dashboard
        </Link>
        <span className="text-xs font-mono text-ash hidden sm:inline">
          ID Video: {video.id}
        </span>
      </div>

      {/* Active Video Banner Card */}
      <div className="bg-bone border border-stone/50 rounded p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          {/* Thumbnail */}
          <div className="relative w-full sm:w-40 aspect-video rounded overflow-hidden bg-parchment shrink-0 border border-stone/40">
            <Image
              src={video.thumbnailUrl}
              alt={video.title}
              width={320}
              height={180}
              className="w-full h-full object-cover"
            />
            <span className="absolute bottom-1.5 right-1.5 bg-ink/85 text-parchment font-mono text-xs px-2 py-0.5 rounded backdrop-blur-xs">
              {video.duration}
            </span>
          </div>

          {/* Details */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-sans text-driftwood flex items-center gap-1">
                <VideoCamera size={13} />
                Moderasi Komentar Video
              </span>
            </div>

            <h1 className="text-base sm:text-lg font-medium text-ink leading-snug max-w-[65ch]">
              {video.title}
            </h1>

            <div className="flex flex-wrap items-center gap-2 text-xs font-sans text-ash pt-0.5">
              <span>{video.viewCount}</span>
              <span className="text-stone">|</span>
              <span>{video.publishedAt}</span>
              <span className="text-stone">|</span>
              <span className="text-ink font-semibold font-mono">{video.totalComments}</span> total komentar
            </div>
          </div>
        </div>

        {/* External Link */}
        <a
          href="https://youtube.com"
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants({
            variant: "secondary",
            size: "sm",
            className: "bg-linen text-ink hover:bg-stone/40 h-8 px-3 rounded text-xs font-medium self-end sm:self-center shrink-0",
          })}
        >
          Lihat di YouTube
          <ArrowSquareOut size={13} data-icon="inline-end" />
        </a>
      </div>
    </div>
  );
}
