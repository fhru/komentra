import Link from "next/link";

interface LogoProps {
  size?: number;
  className?: string;
  showWordmark?: boolean;
  href?: string | null;
}

export function Logo({
  size = 20,
  className = "",
  showWordmark = true,
  href = "/",
}: LogoProps) {
  const content = (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      {/* Minimalist Geometric Monogram: Shield + Monogram K with Ember Core */}
      <span className="relative flex items-center justify-center shrink-0">
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-ink transition-colors"
          aria-label="Komentra Logo"
        >
          {/* Vertical Anchor Pillar */}
          <rect
            x="3.5"
            y="3.5"
            width="3.5"
            height="17"
            rx="1"
            className="fill-current"
          />

          {/* Upper Crest Angle */}
          <path
            d="M8.5 11.2L15.3 4.4C15.8 3.9 16.8 4.2 16.8 5.1V9.2L10.8 13.2L8.5 11.2Z"
            className="fill-current"
          />

          {/* Lower Foundation Angle */}
          <path
            d="M10.8 12.8L16.8 16.8V20.9C16.8 21.8 15.8 22.1 15.3 21.6L8.5 14.8L10.8 12.8Z"
            className="fill-current"
          />

          {/* AI Focus Node (Ember Accent) */}
          <rect
            x="17.5"
            y="10.5"
            width="3"
            height="3"
            rx="0.5"
            className="fill-ember"
          />
        </svg>
      </span>

      {showWordmark && (
        <span className="font-sans text-base font-medium tracking-tight text-ink group-hover:text-ink/80 transition-colors">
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

export function LogoIcon({ size = 20, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Komentra Icon"
    >
      {/* Outer Shield Form */}
      <path
        d="M12 2.5L4 5.8V11.5C4 16.4 7.4 20.9 12 22C16.6 20.9 20 16.4 20 11.5V5.8L12 2.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
        className="text-stone"
      />
      {/* Internal Monoline K */}
      <path
        d="M9 7.5V16.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        className="text-ink"
      />
      <path
        d="M14.5 8L9.5 12L15 16"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-ink"
      />
      {/* Ember Spark */}
      <circle
        cx="12"
        cy="12"
        r="1.25"
        className="fill-ember"
      />
    </svg>
  );
}
