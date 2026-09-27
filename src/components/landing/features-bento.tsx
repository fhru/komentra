"use client";

import { Sparkle, Cpu, ShieldCheck, LockKey } from "@phosphor-icons/react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export function FeaturesBento() {
  return (
    <section id="features" className="w-full py-10 sm:py-16">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 flex flex-col gap-8 sm:gap-10">
        <div className="flex flex-col gap-3 max-w-[720px]">
          <Badge
            variant="outline"
            className="w-fit border-stone/60 text-xs sm:text-sm font-sans text-driftwood py-1 px-3.5 bg-bone rounded"
          >
            Fitur utama
          </Badge>

          <h2 className="text-2xl sm:text-4xl md:text-5xl font-normal tracking-tight text-ink leading-tight">
            Pemeriksaan komentar otomatis untuk channel YouTube.
          </h2>

          <p className="text-sm sm:text-base text-driftwood leading-relaxed max-w-[62ch]">
            Mendeteksi promosi judi online yang terselubung dan membantu kreator membersihkan komentar secara terpusat.
          </p>
        </div>

        {/* Asymmetrical Bento Grid with Abstract Geometric Graphics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Card 1: Wide 2-Column Asymmetric Tile - Neural Stream */}
          <Card className="md:col-span-2 bg-bone border border-stone/50 p-6 sm:p-8 flex flex-col md:flex-row justify-between gap-6 shadow-xs overflow-hidden relative group">
            <div className="flex flex-col justify-between gap-6 flex-1 z-10">
              <div className="flex items-center gap-2.5">
                <div className="size-8 rounded bg-parchment border border-stone/50 flex items-center justify-center text-ink shrink-0">
                  <Sparkle size={17} className="text-ember" weight="fill" />
                </div>
                <span className="text-xs sm:text-sm font-sans text-driftwood">
                  Klasifikasi teks otomatis
                </span>
              </div>

              <div className="flex flex-col gap-2 max-w-[48ch]">
                <h3 className="text-xl sm:text-2xl font-medium text-ink">
                  Pemisahan Komentar Dua Kategori
                </h3>
                <p className="text-sm text-driftwood leading-relaxed">
                  Memisahkan komentar penonton asli dari bot promosi judi berdasarkan evaluasi pola kalimat dan kosakata secara otomatis.
                </p>
              </div>
            </div>

            {/* Geometric Vector Graphic: Abstract Stream Lattice */}
            <div className="w-full md:w-[220px] h-[150px] md:h-auto rounded bg-parchment border border-stone/40 flex items-center justify-center p-3 relative overflow-hidden shrink-0">
              <svg className="w-full h-full" viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Background Grid Dots */}
                <pattern id="dot-grid-1" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
                  <circle cx="2" cy="2" r="0.75" className="fill-stone/50" />
                </pattern>
                <rect width="200" height="140" fill="url(#dot-grid-1)" />

                {/* Flow Lines */}
                <path d="M10 30C60 30 70 70 120 70C150 70 170 45 190 45" className="stroke-stone/60" strokeWidth="1.5" />
                <path d="M10 70C50 70 80 70 120 70C160 70 170 95 190 95" className="stroke-stone/40" strokeWidth="1.5" strokeDasharray="3 3" />
                <path d="M10 110C60 110 70 70 120 70C160 70 170 95 190 95" className="stroke-stone/60" strokeWidth="1.5" />

                {/* Central Focus Node */}
                <circle cx="120" cy="70" r="14" className="fill-bone stroke-stone" strokeWidth="1.5" />
                <circle cx="120" cy="70" r="5" className="fill-ember" />

                {/* Output Targets */}
                <circle cx="190" cy="45" r="4" className="fill-forest" />
                <circle cx="190" cy="95" r="4" className="fill-crimson" />
              </svg>
            </div>
          </Card>

          {/* Card 2: 1-Column Square Tile - Decoding Matrix */}
          <Card className="bg-bone border border-stone/50 p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-xs overflow-hidden group">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2.5">
                <div className="size-8 rounded bg-parchment border border-stone/50 flex items-center justify-center text-ink shrink-0">
                  <Cpu size={17} />
                </div>
                <span className="text-xs sm:text-sm font-sans text-driftwood">
                  Normalisasi teks
                </span>
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="text-lg sm:text-xl font-medium text-ink">
                  Pemulihan Ejaan Leetspeak
                </h3>
                <p className="text-sm text-driftwood leading-relaxed">
                  Mengubah manipulasi angka, simbol, karakter spasi, dan huruf mirip kembali ke bentuk kata dasar.
                </p>
              </div>
            </div>

            {/* Geometric Vector Graphic: Abstract Matrix Glyph */}
            <div className="w-full h-[120px] rounded bg-parchment border border-stone/40 flex items-center justify-center p-3 relative overflow-hidden">
              <svg className="w-full h-full" viewBox="0 0 160 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Obfuscated to Plain Graphic */}
                <g className="stroke-stone" strokeWidth="1.2">
                  {/* Left Facet: Camouflage Grid */}
                  <rect x="25" y="25" width="40" height="50" rx="3" className="fill-bone/80 stroke-stone" />
                  <path d="M35 42L45 58M45 42L35 58" className="stroke-crimson" strokeWidth="1.5" />
                  <circle cx="55" cy="50" r="3" className="fill-stone/50" />

                  {/* Transition Arrow */}
                  <path d="M75 50H88M88 50L84 46M88 50L84 54" className="stroke-ember" strokeWidth="1.5" strokeLinecap="round" />

                  {/* Right Facet: Restored Glyph */}
                  <rect x="98" y="25" width="40" height="50" rx="3" className="fill-bone/80 stroke-stone" />
                  <path d="M110 60V40L122 52M122 40L110 52V60" className="stroke-forest" strokeWidth="1.5" strokeLinecap="round" />
                </g>
              </svg>
            </div>
          </Card>

          {/* Card 3: 1-Column Square Tile - Moderation Shield */}
          <Card className="bg-bone border border-stone/50 p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-xs overflow-hidden group">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2.5">
                <div className="size-8 rounded bg-parchment border border-stone/50 flex items-center justify-center text-ink shrink-0">
                  <ShieldCheck size={17} />
                </div>
                <span className="text-xs sm:text-sm font-sans text-driftwood">
                  Aksi moderasi
                </span>
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="text-lg sm:text-xl font-medium text-ink">
                  Hapus Komentar atau Blokir Akun
                </h3>
                <p className="text-sm text-driftwood leading-relaxed">
                  Pilih komentar berisiko di karantina, lalu hapus atau sembunyikan akun bot lewat YouTube Data API.
                </p>
              </div>
            </div>

            {/* Geometric Vector Graphic: Precision Shield Planes */}
            <div className="w-full h-[120px] rounded bg-parchment border border-stone/40 flex items-center justify-center p-3 relative overflow-hidden">
              <svg className="w-full h-full" viewBox="0 0 160 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Isometric Shield Planes */}
                <g className="stroke-stone" strokeWidth="1.2">
                  <path d="M80 18L50 32V56C50 72 65 84 80 88C95 84 110 72 110 56V32L80 18Z" className="fill-bone/90 stroke-stone" />
                  <path d="M80 25L58 36V54C58 67 70 76 80 80C90 76 102 67 102 54V36L80 25Z" className="stroke-stone/50" strokeDasharray="3 3" />
                  <circle cx="80" cy="52" r="5" className="fill-forest" />
                </g>
              </svg>
            </div>
          </Card>

          {/* Card 4: Wide 2-Column Asymmetric Tile - Zero Retention Vault */}
          <Card id="privacy" className="md:col-span-2 bg-bone border border-stone/50 p-6 sm:p-8 flex flex-col md:flex-row justify-between gap-6 shadow-xs overflow-hidden relative group scroll-mt-16">
            <div className="flex flex-col justify-between gap-6 flex-1 z-10">
              <div className="flex items-center gap-2.5">
                <div className="size-8 rounded bg-parchment border border-stone/50 flex items-center justify-center text-ink shrink-0">
                  <LockKey size={17} className="text-forest" />
                </div>
                <span className="text-xs sm:text-sm font-sans text-forest font-medium">
                  Kebijakan privasi
                </span>
              </div>

              <div className="flex flex-col gap-2 max-w-[48ch]">
                <h3 className="text-xl sm:text-2xl font-medium text-ink">
                  Komentar Aman Tidak Disimpan
                </h3>
                <p className="text-sm text-driftwood leading-relaxed">
                  Teks komentar hanya diproses di memori server selama inspeksi berjalan. Komentar penonton yang bersih tidak pernah disimpan ke database.
                </p>
              </div>
            </div>

            {/* Geometric Vector Graphic: Ephemeral Memory Safe */}
            <div className="w-full md:w-[220px] h-[150px] md:h-auto rounded bg-parchment border border-stone/40 flex items-center justify-center p-3 relative overflow-hidden shrink-0">
              <svg className="w-full h-full" viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Isometric Cube / Vault */}
                <g className="stroke-stone" strokeWidth="1.2">
                  {/* Top Face */}
                  <polygon points="100,35 140,55 100,75 60,55" className="fill-bone" />
                  {/* Left Face */}
                  <polygon points="60,55 100,75 100,115 60,95" className="fill-bone/70" />
                  {/* Right Face */}
                  <polygon points="100,75 140,55 140,95 100,115" className="fill-bone/50" />

                  {/* Concentric Ephemeral Fade Rings */}
                  <ellipse cx="100" cy="55" rx="55" ry="25" className="stroke-stone/30" strokeDasharray="4 4" />
                  <ellipse cx="100" cy="55" rx="75" ry="35" className="stroke-stone/20" strokeDasharray="6 6" />

                  {/* Center Keyhole Core */}
                  <circle cx="100" cy="62" r="3" className="fill-forest" />
                </g>
              </svg>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
