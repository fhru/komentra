"use client";

import { IdentificationCard, MagnifyingGlass, TrashSimple } from "@phosphor-icons/react";
import { Card } from "@/components/ui/card";

export function HowItWorks() {
  const steps = [
    {
      title: "Connect YouTube Channel",
      desc: "Login dengan akun Google channel Anda untuk memberi izin moderasi komentar lewat YouTube Data API.",
      icon: IdentificationCard,
      meta: "Google OAuth 2.0",
    },
    {
      title: "AI Comment Scanning",
      desc: "Sistem menormalkan variasi leetspeak dan memindai setiap komentar baru pada video yang Anda pilih.",
      icon: MagnifyingGlass,
      meta: "Deteksi Otomatis",
    },
    {
      title: "Quarantine & 1-Click Clean",
      desc: "Periksa daftar komentar yang terindikasi spam judi, lalu hapus atau blokir akun bot dengan satu konfirmasi.",
      icon: TrashSimple,
      meta: "Batch Action",
    },
  ];

  return (
    <section id="workflow" className="w-full py-10 sm:py-16">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 flex flex-col gap-8 sm:gap-10">
        <div className="flex flex-col gap-2.5 max-w-[680px]">
          <h2 className="text-2xl sm:text-4xl font-normal tracking-tight text-ink">
            Tiga langkah ringkas mengamankan channel Anda.
          </h2>
          <p className="text-sm sm:text-base text-driftwood leading-relaxed max-w-[62ch]">
            Tiga langkah dari menghubungkan akun hingga membersihkan komentar spam dari video Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <Card
                key={step.title}
                className="bg-parchment border border-stone/50 p-5 sm:p-7 flex flex-col justify-between gap-5 sm:gap-6 shadow-xs"
              >
                <div className="flex flex-col gap-3.5">
                  <div className="flex items-center justify-between">
                    <div className="size-9 rounded bg-bone border border-stone/50 flex items-center justify-center text-ink">
                      <Icon size={19} />
                    </div>
                    <span className="text-xs font-mono text-ash border border-stone/50 px-2.5 py-0.5 rounded">
                      {step.meta}
                    </span>
                  </div>

                  <h3 className="text-lg font-medium text-ink pt-1">
                    {step.title}
                  </h3>

                  <p className="text-sm text-driftwood leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
