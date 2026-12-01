"use client";

import { Logo } from "@/components/brand/logo";
import { ThemeToggle } from "@/components/theme-toggle";

export function Footer() {
  return (
    <footer className="w-full bg-parchment border-t border-stone/40 py-10 sm:py-12">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3.5">
          <Logo size={22} className="[&_span:last-child]:text-lg" />
          <span className="text-sm sm:text-base text-driftwood hidden sm:inline border-l border-stone/60 pl-3.5">
            Bantu bersihin komentar YouTube
          </span>
        </div>

        <div className="flex items-center gap-5">
          <span className="text-sm sm:text-base font-mono text-driftwood">
            2026 Komentra
          </span>
          <ThemeToggle />
        </div>
      </div>
    </footer>
  );
}
