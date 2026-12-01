"use client";

import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import { Button, buttonVariants } from "@/components/ui/button";

export function CTASection() {
  return (
    <section className="w-full py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-bone border border-stone/60 rounded p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8 lg:gap-12 shadow-xs">
          <div className="flex flex-col gap-4 max-w-[700px]">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-[-0.03em] text-ink leading-[1.06]">
              Mau bersihin komentar channel kamu?
            </h2>

            <p className="text-lg sm:text-xl text-driftwood leading-relaxed max-w-[48ch]">
              Langsung hubungkan channel YouTube kamu, atau tes dulu pakai demo di atas.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full lg:w-auto shrink-0">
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
              Coba Demo
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
