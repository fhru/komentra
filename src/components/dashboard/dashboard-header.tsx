"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowsClockwise,
  CheckCircle,
  Info,
  SignOut,
  YoutubeLogo,
} from "@phosphor-icons/react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { MOCK_CHANNEL } from "@/lib/mock-data";
import { useSession, signOut } from "@/lib/auth-client";

export function DashboardHeader({ onScanAll }: { onScanAll?: () => void }) {
  const router = useRouter();
  const { data: session } = useSession();
  const user = session?.user;

  const channelName = user?.name || MOCK_CHANNEL.name;
  const avatarUrl = user?.image || MOCK_CHANNEL.avatarUrl;
  const handle = user?.email
    ? `@${user.email.split("@")[0]}`
    : MOCK_CHANNEL.handle;
  const initials =
    channelName
      .split(" ")
      .map((part) => part[0])
      .filter(Boolean)
      .join("")
      .slice(0, 2)
      .toUpperCase() || "KM";

  const handleSignOut = async () => {
    await signOut();
    router.push("/");
    router.refresh();
  };

  return (
    <div className="w-full flex flex-col gap-7">
      {/* Demo / Session Status Banner */}
      <Alert className="p-4 sm:px-5 rounded bg-bone border border-stone/60 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <div className="flex items-start sm:items-center gap-2.5">
          <Info size={18} className="text-ember shrink-0 mt-0.5 sm:mt-0" weight="fill" />
          <AlertDescription className="text-sm sm:text-base text-driftwood p-0 m-0 font-sans leading-relaxed">
            {user
              ? `Masuk sebagai ${user.name} (${user.email}). Menampilkan ringkasan moderasi channel YouTube kamu.`
              : "Lagi pakai data simulasi channel buat mode demo. Login Google OAuth aktif otomatis kalau kredensial sudah diisi."}
          </AlertDescription>
        </div>
        <div className="flex items-center gap-2 font-sans text-sm font-medium text-forest shrink-0">
          <CheckCircle size={16} weight="fill" />
          <span>{user ? "Sesi Google Aktif" : "Mode Simulasi"}</span>
        </div>
      </Alert>

      {/* Top Breadcrumb & Sign Out */}
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="text-base text-driftwood hover:text-ink inline-flex items-center gap-2 transition-colors font-medium"
        >
          <ArrowLeft size={18} />
          Kembali ke Beranda
        </Link>
        {user && (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleSignOut}
            className="text-base text-driftwood hover:text-crimson h-9 px-3 cursor-pointer flex items-center gap-2"
          >
            <SignOut size={16} />
            <span>Keluar</span>
          </Button>
        )}
      </div>

      {/* Channel Profile Row */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-stone/40">
        <div className="flex items-center gap-5">
          <Avatar className="size-16 sm:size-20 rounded border border-stone/60 bg-bone shrink-0">
            <AvatarImage src={avatarUrl} alt={channelName} className="object-cover" />
            <AvatarFallback className="text-lg font-medium font-sans text-ink">
              {initials}
            </AvatarFallback>
          </Avatar>

          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-[-0.025em] text-ink leading-[1.1]">
                {channelName}
              </h1>
              <span className="text-sm font-medium font-sans text-driftwood bg-bone border border-stone/60 px-3 py-1 rounded">
                {user ? "OAuth Aktif" : "Terverifikasi"}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-base sm:text-lg text-driftwood font-sans">
              <span className="text-ink font-medium">{handle}</span>
              <span className="text-stone">|</span>
              <span>{MOCK_CHANNEL.subscribers}</span>
              <span className="text-stone">|</span>
              <span>{MOCK_CHANNEL.totalVideos} Video</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
          <Button
            variant="secondary"
            size="lg"
            onClick={onScanAll}
            className="bg-linen text-ink hover:bg-stone/50 h-11 sm:h-12 px-5 rounded text-sm sm:text-base font-medium whitespace-nowrap active:scale-[0.98] transition-all cursor-pointer justify-center"
          >
            <ArrowsClockwise size={17} data-icon="inline-start" />
            Scan Semua Video
          </Button>
          <a
            href="https://studio.youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({
              size: "lg",
              className:
                "bg-ink text-parchment hover:bg-ink/90 h-11 sm:h-12 px-5 rounded text-sm sm:text-base font-medium whitespace-nowrap active:scale-[0.98] transition-all justify-center",
            })}
          >
            <YoutubeLogo size={18} data-icon="inline-start" weight="fill" />
            YouTube Studio
          </a>
        </div>
      </div>
    </div>
  );
}
