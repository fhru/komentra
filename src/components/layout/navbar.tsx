"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, List, SignOut, X } from "@phosphor-icons/react";
import { buttonVariants } from "@/components/ui/button";
import { Logo } from "@/components/brand/logo";
import { useSession, signOut } from "@/lib/auth-client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function Navbar() {
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { data: session } = useSession();
  const user = session?.user;

  const handleSignOut = async () => {
    await signOut();
    router.push("/");
    router.refresh();
  };

  return (
    <header className="h-[68px] bg-parchment/92 backdrop-blur-sm border-b border-stone/35 sticky top-0 z-40 w-full">
      <div className="max-w-[1300px] h-full mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-[1fr_auto_1fr] items-center">
        {/* Left: Logo */}
        <div className="flex items-center justify-start">
          <Logo size={24} className="[&_span:last-child]:text-lg sm:[&_span:last-child]:text-xl" />
        </div>

        {/* Center: Navigation */}
        <nav className="hidden md:flex items-center justify-center gap-8 text-base text-driftwood">
          <a href="#demo" className="hover:text-ink transition-colors whitespace-nowrap">
            Demo
          </a>
          <a href="#features" className="hover:text-ink transition-colors whitespace-nowrap">
            Fitur
          </a>
          <a href="#workflow" className="hover:text-ink transition-colors whitespace-nowrap">
            Cara Kerja
          </a>
          <a href="#privacy" className="hover:text-ink transition-colors whitespace-nowrap">
            Privasi
          </a>
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center justify-end gap-3">
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-2.5 rounded p-1.5 hover:bg-stone/20 transition-colors cursor-pointer outline-hidden">
                <Avatar className="size-9 rounded border border-stone/50 bg-bone">
                  {user.image && (
                    <AvatarImage
                      src={user.image}
                      alt={user.name || "User"}
                      className="object-cover"
                    />
                  )}
                  <AvatarFallback className="text-sm font-sans text-ink">
                    {user.name ? user.name.slice(0, 2).toUpperCase() : "KM"}
                  </AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium text-ink max-w-[140px] truncate hidden sm:inline-block">
                  {user.name}
                </span>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-56 p-1.5 bg-bone border border-stone/50 rounded shadow-md"
              >
                <div className="px-2.5 py-2 flex flex-col gap-0.5">
                  <p className="text-sm font-medium text-ink truncate">{user.name}</p>
                  <p className="text-xs text-driftwood truncate">{user.email}</p>
                </div>
                <DropdownMenuSeparator className="my-1 bg-stone/40" />
                <DropdownMenuItem
                  onClick={() => router.push("/dashboard")}
                  className="rounded text-sm text-ink cursor-pointer hover:bg-stone/20 flex items-center justify-between py-2"
                >
                  <span>Dashboard</span>
                  <ArrowRight size={15} className="text-driftwood" />
                </DropdownMenuItem>
                <DropdownMenuSeparator className="my-1 bg-stone/40" />
                <DropdownMenuItem
                  onClick={handleSignOut}
                  className="rounded text-sm text-crimson cursor-pointer hover:bg-crimson/10 flex items-center justify-between py-2"
                >
                  <span>Sign Out</span>
                  <SignOut size={15} />
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link
              href="/login"
              className={buttonVariants({
                size: "default",
                className:
                  "text-sm sm:text-base bg-ink text-parchment hover:bg-ink/90 h-10 px-4 sm:px-5 rounded font-medium whitespace-nowrap active:scale-[0.98] transition-all",
              })}
            >
              Hubungkan Channel
              <ArrowRight size={16} data-icon="inline-end" />
            </Link>
          )}

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden size-10 flex items-center justify-center rounded text-driftwood hover:text-ink hover:bg-stone/20 transition-colors cursor-pointer"
            aria-label={isMobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          >
            {isMobileMenuOpen ? <X size={22} /> : <List size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-[68px] left-0 w-full bg-parchment/98 backdrop-blur-md border-b border-stone/40 px-6 py-6 flex flex-col gap-5 shadow-lg animate-in fade-in slide-in-from-top-2 duration-150">
          <nav className="flex flex-col gap-3.5 text-lg text-driftwood">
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
              Cara Kerja
            </a>
            <a
              href="#privacy"
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-1 hover:text-ink transition-colors font-medium"
            >
              Privasi
            </a>
            <Link
              href="/dashboard"
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-1 hover:text-ink transition-colors font-medium text-ember"
            >
              Dashboard
            </Link>
            {user ? (
              <div className="pt-3 border-t border-stone/30 flex flex-col gap-3">
                <div className="flex items-center gap-3 py-1">
                  <Avatar className="size-9 rounded border border-stone/50 bg-bone">
                    {user.image && (
                      <AvatarImage
                        src={user.image}
                        alt={user.name || "User"}
                        className="object-cover"
                      />
                    )}
                    <AvatarFallback className="text-sm font-sans text-ink">
                      {user.name ? user.name.slice(0, 2).toUpperCase() : "KM"}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col min-w-0">
                    <span className="text-base font-medium text-ink truncate">{user.name}</span>
                    <span className="text-sm text-driftwood truncate">{user.email}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    handleSignOut();
                  }}
                  className="text-left py-1 text-base text-crimson hover:underline font-medium flex items-center gap-2 cursor-pointer"
                >
                  <SignOut size={18} />
                  Sign Out
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="pt-3 border-t border-stone/30 text-ink font-medium flex items-center justify-between text-lg"
              >
                Hubungkan Channel
                <ArrowRight size={18} />
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
