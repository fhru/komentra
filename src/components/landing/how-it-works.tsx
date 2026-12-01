"use client";

import { IdentificationCard, MagnifyingGlass, TrashSimple } from "@phosphor-icons/react";

export function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "Hubungkan akun Google",
      desc: "Login pakai akun Google kamu buat kasih izin moderasi lewat YouTube Data API resmi.",
      icon: IdentificationCard,
    },
    {
      num: "02",
      title: "Scan komentar video",
      desc: "Pilih video yang mau dicek, lalu biarin sistem nyari komentar promosi judi secara otomatis.",
      icon: MagnifyingGlass,
    },
    {
      num: "03",
      title: "Hapus yang gak perlu",
      desc: "Cek ulang daftar spam yang ketangkep, terus hapus komentar atau blokir akunnya sekali klik.",
      icon: TrashSimple,
    },
  ];

  return (
    <section id="workflow" className="w-full py-16 sm:py-24 scroll-mt-16">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12 sm:gap-16">
        {/* Section Header */}
        <div className="flex flex-col gap-4 max-w-[780px]">
          <h2 className="text-4xl sm:text-5xl lg:text-[56px] font-normal tracking-[-0.025em] text-ink leading-[1.08]">
            Cara pakainya simpel aja.
          </h2>
          <p className="text-lg sm:text-xl text-driftwood leading-relaxed max-w-[54ch]">
            Cukup tiga langkah dari login sampai komentar spam bersih dari video kamu.
          </p>
        </div>

        {/* Open Editorial 3-Column Index */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="border-t border-stone/70 pt-8 flex flex-col gap-6 group"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-5xl sm:text-6xl font-normal tracking-tighter text-ember leading-none">
                    {step.num}
                  </span>
                  <div className="size-11 rounded bg-bone border border-stone/60 flex items-center justify-center text-ink group-hover:border-ink transition-colors">
                    <Icon size={22} />
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <h3 className="text-2xl sm:text-3xl font-normal tracking-[-0.015em] text-ink leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-base sm:text-lg text-driftwood leading-relaxed">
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
