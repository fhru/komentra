"use client";

import Link from "next/link";
import { ArrowRight, Play } from "@phosphor-icons/react";
import { Button, buttonVariants } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="w-full pt-14 sm:pt-20 lg:pt-24 pb-12 sm:pb-16 lg:pb-20">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-[980px] flex flex-col items-start text-left gap-6 sm:gap-8">
          <h1 className="text-5xl sm:text-6xl lg:text-[76px] xl:text-[84px] font-normal tracking-[-0.035em] text-ink leading-[1.05]">
            Bersihin <span className="text-ember">spam judi</span> di komentar YouTube.
          </h1>

          <p className="text-lg sm:text-xl lg:text-2xl text-driftwood leading-[1.5] max-w-[48ch] font-normal">
            Komentra bantu baca tulisan alay bot judi dan hapus komentarnya langsung lewat YouTube Data API.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto pt-2">
            <Link
              href="/login"
              className={buttonVariants({
                size: "lg",
                className:
                  "w-full sm:w-auto bg-ink text-parchment hover:bg-ink/90 h-13 sm:h-14 px-7 sm:px-8 rounded text-base sm:text-lg font-medium justify-center whitespace-nowrap active:scale-[0.98] transition-all",
              })}
            >
              Hubungkan Channel
              <ArrowRight size={18} data-icon="inline-end" />
            </Link>

            <Button
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto bg-linen text-ink hover:bg-stone/50 h-13 sm:h-14 px-7 sm:px-8 rounded text-base sm:text-lg font-medium justify-center whitespace-nowrap active:scale-[0.98] transition-all cursor-pointer"
              onClick={() => {
                const el = document.getElementById("demo");
                el?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <Play size={16} data-icon="inline-start" weight="fill" />
              Coba Demo
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
