"use client";

import { Logo } from "@/components/brand/logo";
import { ThemeToggle } from "@/components/theme-toggle";

export function Footer() {
  return (
    <footer className="w-full bg-parchment py-6 sm:py-8">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <Logo size={18} />
          <span className="text-xs text-driftwood hidden sm:inline border-l border-stone/50 pl-2.5 ml-0.5">
            YouTube Comment Moderation
          </span>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-xs font-mono text-ash">
            2026 Komentra.
          </span>
          <ThemeToggle />
        </div>
      </div>
    </footer>
  );
}
