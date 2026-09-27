"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, List, X } from "@phosphor-icons/react";
import { buttonVariants } from "@/components/ui/button";
import { Logo } from "@/components/brand/logo";

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  return (
    <header className="h-[56px] bg-parchment/90 backdrop-blur-sm sticky top-0 z-40 w-full">
      <div className="max-w-[1300px] h-full mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-[1fr_auto_1fr] items-center">
        {/* Left: Logo */}
        <div className="flex items-center justify-start">
          <Logo size={20} />
        </div>

        {/* Center: Navigation (100% dead center) */}
        <nav className="hidden md:flex items-center justify-center gap-7 text-sm text-driftwood">
          <a href="#demo" className="hover:text-ink transition-colors">
            Demo
          </a>
          <a href="#features" className="hover:text-ink transition-colors">
            Fitur
          </a>
          <a href="#workflow" className="hover:text-ink transition-colors">
            Workflow
          </a>
          <a href="#privacy" className="hover:text-ink transition-colors">
            Privacy
          </a>
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center justify-end gap-2">
          <a
            href="#demo"
            className={buttonVariants({
              variant: "ghost",
              size: "sm",
              className: "text-sm text-driftwood hover:text-ink h-8 px-2.5 cursor-pointer hidden sm:inline-flex",
            })}
          >
            Demo
          </a>
          <Link
            href="/login"
            className={buttonVariants({
              size: "sm",
              className: "text-xs sm:text-sm bg-ink text-parchment hover:bg-ink/90 h-8 sm:h-8.5 px-3 sm:px-4 rounded font-medium whitespace-nowrap",
            })}
          >
            Connect Channel
            <ArrowRight size={14} data-icon="inline-end" />
          </Link>

          {/* Mobile Hamburger Toggle Button */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden size-8 flex items-center justify-center rounded text-driftwood hover:text-ink hover:bg-stone/20 transition-colors cursor-pointer"
            aria-label={isMobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          >
            {isMobileMenuOpen ? <X size={18} /> : <List size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-[56px] left-0 w-full bg-parchment/98 backdrop-blur-md border-b border-stone/40 px-6 py-5 flex flex-col gap-4 shadow-lg animate-in fade-in slide-in-from-top-2 duration-150">
          <nav className="flex flex-col gap-3 text-sm text-driftwood">
            <a
              href="#demo"
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-1 hover:text-ink transition-colors font-medium"
            >
              Demo
            </a>
            <a
              href="#features"
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-1 hover:text-ink transition-colors font-medium"
            >
              Fitur
            </a>
            <a
              href="#workflow"
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-1 hover:text-ink transition-colors font-medium"
            >
              Workflow
            </a>
            <a
              href="#privacy"
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-1 hover:text-ink transition-colors font-medium"
            >
              Privacy
            </a>
            <Link
              href="/dashboard"
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-1 hover:text-ink transition-colors font-medium text-ember"
            >
              Dashboard
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
