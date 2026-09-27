"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { MagnifyingGlass, WarningOctagon, CheckCircle, ArrowRight, Funnel } from "@phosphor-icons/react";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MOCK_VIDEOS } from "@/lib/mock-data";

export function VideoList() {
  const [filter, setFilter] = useState<"all" | "needs_review" | "clean">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredVideos = MOCK_VIDEOS.filter((video) => {
    const matchesFilter =
      filter === "all" ? true : video.status === filter;
    const matchesSearch =
      video.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const needsReviewCount = MOCK_VIDEOS.filter((v) => v.status === "needs_review").length;
  const cleanCount = MOCK_VIDEOS.filter((v) => v.status === "clean").length;

  return (
    <div className="w-full flex flex-col gap-6 pt-4">
      {/* Search & Filter Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Filter Tabs using shadcn Tabs */}
        <Tabs
          value={filter}
          onValueChange={(val) => {
            if (val === "all" || val === "needs_review" || val === "clean") {
              setFilter(val);
            }
          }}
          className="self-start sm:self-auto"
        >
          <TabsList className="bg-bone border border-stone/50 p-1 h-auto rounded gap-1">
            <TabsTrigger value="all" className="px-3 py-1.5 text-xs sm:text-sm font-sans rounded data-[state=active]:bg-ink data-[state=active]:text-parchment text-driftwood">
              Semua ({MOCK_VIDEOS.length})
            </TabsTrigger>
            <TabsTrigger value="needs_review" className="flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-sans rounded data-[state=active]:bg-ink data-[state=active]:text-parchment text-driftwood">
              <span className="size-1.5 rounded-full bg-crimson"></span>
              Perlu Review ({needsReviewCount})
            </TabsTrigger>
            <TabsTrigger value="clean" className="flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-sans rounded data-[state=active]:bg-ink data-[state=active]:text-parchment text-driftwood">
              <span className="size-1.5 rounded-full bg-forest"></span>
              Bersih ({cleanCount})
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Search Input using shadcn Input */}
        <div className="relative w-full sm:w-72">
          <MagnifyingGlass size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ash z-10 pointer-events-none" />
          <Input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari judul video..."
            className="w-full bg-bone border border-stone/50 pl-8 pr-3 text-xs sm:text-sm font-sans text-ink placeholder:text-mist h-9"
          />
        </div>
      </div>

      {/* Video Cards Grid */}
      {filteredVideos.length === 0 ? (
        <Card className="bg-bone border border-stone/50 p-12 text-center flex flex-col items-center justify-center gap-2">
          <Funnel size={28} className="text-ash" />
          <span className="text-sm font-medium text-ink">Tidak ada video yang cocok</span>
          <span className="text-xs text-driftwood">Coba ubah kata kunci pencarian atau ganti filter status.</span>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredVideos.map((video) => (
            <Card
              key={video.id}
              className="bg-bone border border-stone/50 overflow-hidden flex flex-col justify-between shadow-xs hover:border-stone transition-all group"
            >
              {/* Thumbnail Container */}
              <div className="relative w-full aspect-video bg-parchment overflow-hidden">
                <Image
                  src={video.thumbnailUrl}
                  alt={video.title}
                  width={640}
                  height={360}
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-200"
                />
                <span className="absolute bottom-2 right-2 bg-ink/85 text-parchment font-mono text-xs px-2 py-0.5 rounded backdrop-blur-xs">
                  {video.duration}
                </span>

                {/* Status Overlay Tag */}
                <div className="absolute top-2 left-2">
                  {video.status === "needs_review" ? (
                    <Badge variant="destructive" className="bg-crimson text-parchment border-none font-sans text-xs px-2.5 py-0.5 inline-flex items-center gap-1 rounded font-medium shadow-xs">
                      <WarningOctagon size={13} weight="fill" />
                      {video.flaggedSpamCount} Spam
                    </Badge>
                  ) : (
                    <Badge variant="secondary" className="bg-forest text-parchment border-none font-sans text-xs px-2.5 py-0.5 inline-flex items-center gap-1 rounded font-medium shadow-xs">
                      <CheckCircle size={13} weight="fill" />
                      Bersih
                    </Badge>
                  )}
                </div>
              </div>

              {/* Video Info Body */}
              <div className="p-4 flex flex-col gap-3 flex-1 justify-between">
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-sm font-medium text-ink line-clamp-2 leading-snug group-hover:text-ember transition-colors">
                    {video.title}
                  </h3>
                  <div className="flex items-center gap-2 text-xs font-sans text-ash">
                    <span>{video.viewCount}</span>
                    <span className="text-stone">|</span>
                    <span>{video.publishedAt}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-stone/30 flex items-center justify-between gap-2">
                  <div className="text-xs font-sans text-driftwood">
                    <span className="text-ink font-semibold font-mono">{video.totalComments}</span> komentar
                  </div>

                  <Link
                    href={`/inspect/${video.id}`}
                    className={buttonVariants({
                      size: "sm",
                      className: "text-xs bg-ink text-parchment hover:bg-ink/90 h-8 px-3 rounded font-medium",
                    })}
                  >
                    Inspect
                    <ArrowRight size={13} data-icon="inline-end" />
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
