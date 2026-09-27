"use client";

import Link from "next/link";
import { ArrowRight, ShieldCheck } from "@phosphor-icons/react";
import { Button, buttonVariants } from "@/components/ui/button";
export function CTASection() {
  return (
    <section className="w-full py-12 sm:py-16 md:py-20">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6">
        <div className="bg-bone border border-stone/60 rounded p-6 sm:p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 sm:gap-8 shadow-xs">
          <div className="flex flex-col gap-3.5 max-w-[660px]">
            <div className="flex items-center gap-2 text-ink">
              <ShieldCheck size={22} weight="fill" />
              <span className="text-xs sm:text-sm font-mono text-driftwood">Proteksi komentar channel</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-normal tracking-tight text-ink leading-tight">
              Bersihkan kolom komentar channel Anda sekarang.
            </h2>

            <p className="text-sm sm:text-base text-driftwood leading-relaxed max-w-[58ch]">
              Hubungkan channel YouTube Anda untuk memindai komentar bot dan menghapusnya secara otomatis.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto shrink-0">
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
              Try Demo Scanner
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
