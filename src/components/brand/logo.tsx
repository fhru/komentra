import Link from "next/link";

interface LogoProps {
  size?: number;
  className?: string;
  showWordmark?: boolean;
  href?: string | null;
}

export function Logo({
  size = 24,
  className = "",
  showWordmark = true,
  href = "/",
}: LogoProps) {
  const content = (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoIcon size={size} className="shrink-0 transition-transform duration-150 group-hover:scale-[1.04]" />

      {showWordmark && (
        <span className="font-sans text-lg font-semibold tracking-[-0.03em] text-ink group-hover:text-ink/80 transition-colors leading-none">
          Komentra
        </span>
      )}
    </span>
  );

  if (href) {
    return (
      <Link
        href={href}
        className="inline-flex items-center focus:outline-none focus-visible:ring-1 focus-visible:ring-ink rounded group cursor-pointer"
        aria-label="Komentra - Kembali ke Beranda"
      >
        {content}
      </Link>
    );
  }

  return content;
}

export function LogoIcon({
  size = 24,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Komentra Logo"
    >
      {/* Solid Bold Container (4px radius matching design system) */}
      <rect width="28" height="28" rx="4" className="fill-ink" />

      {/* Bold Geometric K Pillar */}
      <rect x="7" y="6.5" width="3.8" height="15" rx="0.8" className="fill-parchment" />

      {/* Bold Geometric K Lower Leg */}
      <path
        d="M11.8 14.2L16.8 21.5H21.2L15.1 13.1L11.8 14.2Z"
        className="fill-parchment"
      />

      {/* Bold Ember Accent Upper Arm */}
      <path
        d="M11.8 13.8L16.9 6.5H21.2L15.1 14.8L11.8 13.8Z"
        className="fill-ember"
      />
    </svg>
  );
}
