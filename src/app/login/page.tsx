"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowsClockwise, Info } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Logo } from "@/components/brand/logo";
import { authClient } from "@/lib/auth-client";

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    setNotification(null);

    try {
      const res = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/dashboard",
      });

      if (res?.error) {
        setNotification(
          "Google OAuth belum diset di .env. Lanjut ke dashboard mode simulasi..."
        );
        setTimeout(() => {
          router.push("/dashboard");
        }, 1200);
      }
    } catch {
      setNotification(
        "Koneksi Google OAuth belum tersedia. Lanjut ke dashboard mode simulasi..."
      );
      setTimeout(() => {
        router.push("/dashboard");
      }, 1200);
    }
  };

  return (
    <div className="min-h-[100dvh] bg-background text-foreground flex flex-col justify-between p-6 font-sans selection:bg-ember/30 selection:text-ink">
      {/* Top Bar */}
      <div className="max-w-[1300px] w-full mx-auto">
        <Link
          href="/"
          className="text-sm sm:text-base text-driftwood hover:text-ink inline-flex items-center gap-2 transition-colors"
        >
          <ArrowLeft size={16} />
          Beranda
        </Link>
      </div>

      {/* Simple Centered Login Card */}
      <main className="w-full max-w-[440px] mx-auto flex flex-col items-center gap-6 my-auto">
        <Logo size={28} className="[&_span:last-child]:text-xl" />

        <Card className="w-full bg-bone border border-stone/60 p-7 sm:p-9 flex flex-col gap-6 shadow-xs rounded">
          <div className="flex flex-col gap-2 text-center items-center">
            <h1 className="text-2xl sm:text-3xl font-normal tracking-tight text-ink">
              Masuk ke Komentra
            </h1>
            <p className="text-sm sm:text-base text-driftwood leading-relaxed">
              Hubungkan channel YouTube kamu buat mulai bersihin komentar spam.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {notification && (
              <div className="p-3.5 bg-parchment border border-stone/60 rounded text-sm text-driftwood flex items-start gap-2.5 leading-relaxed">
                <Info size={18} className="text-ember shrink-0 mt-0.5" weight="fill" />
                <span>{notification}</span>
              </div>
            )}

            <Button
              onClick={handleGoogleLogin}
              disabled={isLoading}
              className="w-full h-12 bg-ink text-parchment hover:bg-ink/90 rounded text-base font-medium flex items-center justify-center gap-3 transition-all active:scale-[0.98] cursor-pointer"
            >
              {isLoading ? (
                <>
                  <ArrowsClockwise size={18} className="animate-spin" />
                  Menghubungkan...
                </>
              ) : (
                <>
                  <svg className="size-4.5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="#4285F4"
                      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.65v3.03h3.88c2.28-2.09 3.665-5.17 3.665-9.12z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.03c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.13C3.27 21.44 7.33 24 12 24z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.28 14.29c-.25-.72-.38-1.49-.38-2.29s.13-1.57.38-2.29V6.57H1.25C.45 8.16 0 9.98 0 12s.45 3.84 1.25 5.43l4.03-3.14z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.27 2.56 1.25 6.57l4.03 3.14c.95-2.83 3.6-4.96 6.72-4.96z"
                    />
                  </svg>
                  Masuk dengan Google
                </>
              )}
            </Button>
          </div>
        </Card>
      </main>

      {/* Footer */}
      <div className="max-w-[1300px] w-full mx-auto text-center">
        <span className="text-sm font-mono text-driftwood">2026 Komentra</span>
      </div>
    </div>
  );
}
