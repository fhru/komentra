"use client";

import { IdentificationCard, MagnifyingGlass, TrashSimple } from "@phosphor-icons/react";

export function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "Hubungkan Channel YouTube",
      desc: "Masuk dengan akun Google untuk memberi izin moderasi komentar lewat YouTube Data API resmi.",
      icon: IdentificationCard,
    },
    {
      num: "02",
      title: "Pemeriksaan Komentar Otomatis",
      desc: "Sistem memulihkan variasi ejaan leetspeak dan memindai komentar video untuk mendeteksi promosi judi.",
      icon: MagnifyingGlass,
    },
    {
      num: "03",
      title: "Pembersihan Massal Terarah",
      desc: "Periksa daftar komentar yang terdeteksi di antrean karantina, lalu hapus atau blokir akun bot dengan satu konfirmasi.",
      icon: TrashSimple,
    },
  ];

  return (
    <section id="workflow" className="w-full py-10 sm:py-16">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 flex flex-col gap-8 sm:gap-12">
        {/* Section Header */}
        <div className="flex flex-col gap-2.5 max-w-[680px]">
          <h2 className="text-2xl sm:text-4xl font-normal tracking-tight text-ink leading-tight">
            Tiga langkah ringkas mengamankan channel Anda.
          </h2>
          <p className="text-sm sm:text-base text-driftwood leading-relaxed max-w-[62ch]">
            Tiga langkah dari menghubungkan akun hingga membersihkan komentar spam dari video Anda.
          </p>
        </div>

        {/* Minimalist Segmented Container with 1px Hairline Dividers */}
        <div className="bg-bone border border-stone/60 rounded overflow-hidden shadow-xs grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-stone/50">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="p-7 sm:p-9 flex flex-col justify-between gap-8 hover:bg-parchment/25 transition-colors group"
              >
                {/* Top Row: Raw Minimalist Icon on Left, Quiet Numeral on Right */}
                <div className="flex items-center justify-between">
                  <Icon size={22} className="text-ink group-hover:text-ember transition-colors" />
                  <span className="font-mono text-xs text-ash tracking-widest font-medium">
                    {step.num}
                  </span>
                </div>

                {/* Bottom Row: Title & Clear Paragraph */}
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg sm:text-xl font-medium text-ink leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-sm text-driftwood leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
