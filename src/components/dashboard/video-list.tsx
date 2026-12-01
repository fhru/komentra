"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  MagnifyingGlass,
  WarningOctagon,
  CheckCircle,
  ArrowRight,
  Funnel,
} from "@phosphor-icons/react";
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
    const matchesFilter = filter === "all" ? true : video.status === filter;
    const matchesSearch = video.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const needsReviewCount = MOCK_VIDEOS.filter(
    (v) => v.status === "needs_review"
  ).length;
  const cleanCount = MOCK_VIDEOS.filter((v) => v.status === "clean").length;

  return (
    <section className="w-full flex flex-col gap-7 pt-2">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.025em] text-ink leading-tight">
          Daftar video channel
        </h2>
        <p className="text-base sm:text-lg text-driftwood">
          Pilih video buat lihat daftar komentar dan mulai bersihin spam.
        </p>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <Tabs
          value={filter}
          onValueChange={(val) => {
            if (val === "all" || val === "needs_review" || val === "clean") {
              setFilter(val);
            }
          }}
          className="self-start md:self-auto"
        >
          <TabsList className="bg-bone border border-stone/60 p-1 group-data-horizontal/tabs:h-12 h-12 rounded gap-1">
            <TabsTrigger
              value="all"
              className="h-full px-4 text-sm sm:text-base font-sans rounded text-driftwood hover:text-ink data-active:bg-ink data-active:text-parchment dark:data-active:bg-ink dark:data-active:text-parchment dark:data-active:border-transparent cursor-pointer"
            >
              Semua ({MOCK_VIDEOS.length})
            </TabsTrigger>
            <TabsTrigger
              value="needs_review"
              className="h-full flex items-center gap-2 px-4 text-sm sm:text-base font-sans rounded text-driftwood hover:text-ink data-active:bg-ink data-active:text-parchment dark:data-active:bg-ink dark:data-active:text-parchment dark:data-active:border-transparent cursor-pointer"
            >
              <span className="size-2 rounded-full bg-crimson shrink-0" />
              Perlu Dicek ({needsReviewCount})
            </TabsTrigger>
            <TabsTrigger
              value="clean"
              className="h-full flex items-center gap-2 px-4 text-sm sm:text-base font-sans rounded text-driftwood hover:text-ink data-active:bg-ink data-active:text-parchment dark:data-active:bg-ink dark:data-active:text-parchment dark:data-active:border-transparent cursor-pointer"
            >
              <span className="size-2 rounded-full bg-forest shrink-0" />
              Bersih ({cleanCount})
            </TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="relative w-full md:w-80">
          <MagnifyingGlass
            size={18}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-driftwood z-10 pointer-events-none"
          />
          <Input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari judul video..."
            className="w-full bg-bone border border-stone/60 pl-11 pr-4 text-base font-sans text-ink placeholder:text-driftwood/70 h-12 rounded"
          />
        </div>
      </div>

      {/* Video Cards Grid */}
      {filteredVideos.length === 0 ? (
        <Card className="bg-bone border border-stone/60 p-14 text-center flex flex-col items-center justify-center gap-3 rounded">
          <Funnel size={32} className="text-driftwood" />
          <span className="text-lg sm:text-xl font-medium text-ink">
            Gak ada video yang cocok
          </span>
          <span className="text-base text-driftwood">
            Coba ganti kata kunci pencarian atau pilih filter status lain.
          </span>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVideos.map((video) => (
            <Card
              key={video.id}
              className="bg-bone border border-stone/60 overflow-hidden flex flex-col justify-between shadow-xs hover:border-ink/40 transition-all group rounded"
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
                <span className="absolute bottom-3 right-3 bg-black/80 text-white font-mono text-sm px-2.5 py-1 rounded backdrop-blur-xs">
                  {video.duration}
                </span>

                {/* Status Overlay Tag */}
                <div className="absolute top-3 left-3 z-10">
                  {video.status === "needs_review" ? (
                    <Badge
                      variant="destructive"
                      className="font-sans text-sm px-3 py-1 inline-flex items-center gap-1.5 rounded font-medium shadow-md"
                    >
                      <WarningOctagon size={15} weight="fill" />
                      {video.flaggedSpamCount} Spam
                    </Badge>
                  ) : (
                    <Badge
                      variant="forest"
                      className="font-sans text-sm px-3 py-1 inline-flex items-center gap-1.5 rounded font-medium shadow-md"
                    >
                      <CheckCircle size={15} weight="fill" />
                      Bersih
                    </Badge>
                  )}
                </div>
              </div>

              {/* Video Info Body */}
              <div className="p-5 sm:p-6 flex flex-col gap-5 flex-1 justify-between">
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg sm:text-xl font-medium text-ink line-clamp-2 leading-snug group-hover:text-ember transition-colors">
                    {video.title}
                  </h3>
                  <div className="flex items-center gap-2.5 text-sm sm:text-base font-sans text-driftwood">
                    <span>{video.viewCount}</span>
                    <span className="text-stone">|</span>
                    <span>{video.publishedAt}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-stone/40 flex items-center justify-between gap-3">
                  <div className="text-sm sm:text-base font-sans text-driftwood">
                    <span className="text-ink font-semibold font-mono text-base sm:text-lg">
                      {video.totalComments}
                    </span>{" "}
                    komentar
                  </div>

                  <Link
                    href={`/inspect/${video.id}`}
                    className={buttonVariants({
                      size: "default",
                      className:
                        "text-sm sm:text-base bg-ink text-parchment hover:bg-ink/90 h-10 px-4 rounded font-medium whitespace-nowrap active:scale-[0.98] transition-all",
                    })}
                  >
                    Cek Komentar
                    <ArrowRight size={15} data-icon="inline-end" />
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}
