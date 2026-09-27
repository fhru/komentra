"use client";

import Link from "next/link";
import { Sparkle, ArrowRight, Play } from "@phosphor-icons/react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
export function Hero() {
  return (
    <section className="w-full pt-10 sm:pt-16 pb-8 sm:pb-10 px-4 sm:px-6">
      <div className="max-w-[820px] mx-auto text-center flex flex-col items-center gap-5 sm:gap-6">
        <Badge
          variant="outline"
          className="border-stone/60 text-xs sm:text-sm font-sans text-driftwood py-1 px-3.5 bg-bone inline-flex items-center gap-1.5 rounded"
        >
          <Sparkle size={14} className="text-ember" weight="fill" />
          Moderasi komentar YouTube
        </Badge>

        <h1 className="text-3xl sm:text-5xl md:text-6xl font-normal tracking-tight text-ink leading-[1.15] sm:leading-[1.12]">
          Deteksi dan bersihkan komentar spam judi di channel YouTube Anda.
        </h1>

        <p className="text-sm sm:text-base md:text-lg text-driftwood leading-relaxed max-w-[56ch]">
          Komentra memeriksa variasi teks leetspeak dan tautan bot scam, lalu menghapus komentar terpilih lewat YouTube Data API.
        </p>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full sm:w-auto pt-2">
          <Link
            href="/login"
            className={buttonVariants({
              size: "default",
              className: "w-full sm:w-auto bg-ink text-parchment hover:bg-ink/90 h-11 px-6 rounded text-sm font-medium justify-center",
            })}
          >
            Connect Channel
            <ArrowRight size={15} data-icon="inline-end" />
          </Link>
          <Button
            variant="secondary"
            size="default"
            className="w-full sm:w-auto bg-linen text-ink hover:bg-stone/40 h-11 px-5 rounded text-sm font-medium justify-center"
            onClick={() => {
              const el = document.getElementById("demo");
              el?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <Play size={14} data-icon="inline-start" weight="fill" />
            Try Demo Scanner
          </Button>
        </div>
      </div>
    </section>
  );
}
