"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowSquareOut } from "@phosphor-icons/react";
import { buttonVariants } from "@/components/ui/button";
import type { VideoItem } from "@/lib/mock-data";

export function InspectHeader({ video }: { video: VideoItem }) {
  return (
    <div className="w-full flex flex-col gap-6">
      {/* Breadcrumb Navigation */}
      <div className="flex items-center justify-between gap-4">
        <Link
          href="/dashboard"
          className="text-base text-driftwood hover:text-ink inline-flex items-center gap-2 transition-colors font-medium"
        >
          <ArrowLeft size={18} />
          Kembali ke Dashboard
        </Link>
        <span className="text-sm font-mono text-driftwood hidden sm:inline">
          ID: {video.id}
        </span>
      </div>

      {/* Active Video Banner Card */}
      <div className="bg-bone border border-stone/60 rounded p-5 sm:p-7 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-xs">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-6 flex-1 min-w-0">
          {/* Thumbnail */}
          <div className="relative w-full sm:w-52 aspect-video rounded overflow-hidden bg-parchment shrink-0 border border-stone/50">
            <Image
              src={video.thumbnailUrl}
              alt={video.title}
              width={416}
              height={234}
              className="w-full h-full object-cover"
            />
            <span className="absolute bottom-2 right-2 bg-black/80 text-white font-mono text-sm px-2.5 py-0.5 rounded backdrop-blur-xs">
              {video.duration}
            </span>
          </div>

          {/* Video Details */}
          <div className="flex flex-col gap-2.5 min-w-0">
            <h1 className="text-2xl sm:text-3xl font-normal tracking-[-0.02em] text-ink leading-snug max-w-[52ch]">
              {video.title}
            </h1>

            <div className="flex flex-wrap items-center gap-3 text-sm sm:text-base font-sans text-driftwood">
              <span>{video.viewCount}</span>
              <span className="text-stone">|</span>
              <span>{video.publishedAt}</span>
              <span className="text-stone">|</span>
              <span>
                <strong className="text-ink font-semibold font-mono">{video.totalComments}</strong>{" "}
                komentar
              </span>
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
            size: "lg",
            className:
              "w-full sm:w-auto bg-linen text-ink hover:bg-stone/50 h-11 px-5 rounded text-sm sm:text-base font-medium whitespace-nowrap active:scale-[0.98] transition-all shrink-0 justify-center",
          })}
        >
          Lihat di YouTube
          <ArrowSquareOut size={16} data-icon="inline-end" />
        </a>
      </div>
    </div>
  );
}
