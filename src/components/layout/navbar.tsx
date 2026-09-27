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
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-2 rounded p-1 hover:bg-stone/20 transition-colors cursor-pointer outline-hidden">
                <Avatar className="size-8 rounded border border-stone/50 bg-bone">
                  {user.image && (
                    <AvatarImage
                      src={user.image}
                      alt={user.name || "User"}
                      className="object-cover"
                    />
                  )}
                  <AvatarFallback className="text-xs font-sans text-ink">
                    {user.name ? user.name.slice(0, 2).toUpperCase() : "KM"}
                  </AvatarFallback>
                </Avatar>
                <span className="text-xs font-medium text-ink max-w-[120px] truncate hidden sm:inline-block">
                  {user.name}
                </span>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-52 p-1.5 bg-bone border border-stone/50 rounded shadow-md"
              >
                <div className="px-2 py-1.5 flex flex-col gap-0.5">
                  <p className="text-xs font-medium text-ink truncate">{user.name}</p>
                  <p className="text-[11px] text-driftwood truncate">{user.email}</p>
                </div>
                <DropdownMenuSeparator className="my-1 bg-stone/40" />
                <DropdownMenuItem
                  onClick={() => router.push("/dashboard")}
                  className="rounded text-xs text-ink cursor-pointer hover:bg-stone/20 flex items-center justify-between"
                >
                  <span>Dashboard</span>
                  <ArrowRight size={12} className="text-driftwood" />
                </DropdownMenuItem>
                <DropdownMenuSeparator className="my-1 bg-stone/40" />
                <DropdownMenuItem
                  onClick={handleSignOut}
                  className="rounded text-xs text-crimson cursor-pointer hover:bg-crimson/10 flex items-center justify-between"
                >
                  <span>Sign Out</span>
                  <SignOut size={12} />
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link
              href="/login"
              className={buttonVariants({
                size: "sm",
                className:
                  "text-xs sm:text-sm bg-ink text-parchment hover:bg-ink/90 h-8 sm:h-8.5 px-3 sm:px-4 rounded font-medium whitespace-nowrap",
              })}
            >
              Connect Channel
              <ArrowRight size={14} data-icon="inline-end" />
            </Link>
          )}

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
            {user ? (
              <div className="pt-2 border-t border-stone/30 flex flex-col gap-2">
                <div className="flex items-center gap-2 py-1">
                  <Avatar className="size-7 rounded border border-stone/50 bg-bone">
                    {user.image && (
                      <AvatarImage
                        src={user.image}
                        alt={user.name || "User"}
                        className="object-cover"
                      />
                    )}
                    <AvatarFallback className="text-xs font-sans text-ink">
                      {user.name ? user.name.slice(0, 2).toUpperCase() : "KM"}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col min-w-0">
                    <span className="text-xs font-medium text-ink truncate">{user.name}</span>
                    <span className="text-[11px] text-driftwood truncate">{user.email}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    handleSignOut();
                  }}
                  className="text-left py-1 text-xs text-crimson hover:underline font-medium flex items-center gap-1.5 cursor-pointer"
                >
                  <SignOut size={14} />
                  Sign Out
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-1 text-ink font-medium flex items-center justify-between"
              >
                Connect Channel
                <ArrowRight size={14} />
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
