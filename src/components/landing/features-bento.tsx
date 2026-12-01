"use client";

import { Sparkle, Cpu, ShieldCheck, LockKey, ArrowRight } from "@phosphor-icons/react";
import { Card } from "@/components/ui/card";

export function FeaturesBento() {
  return (
    <section id="features" className="w-full py-16 sm:py-24 scroll-mt-16">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10 sm:gap-14">
        <div className="flex flex-col gap-4 max-w-[780px]">
          <h2 className="text-4xl sm:text-5xl lg:text-[56px] font-normal tracking-[-0.025em] text-ink leading-[1.08]">
            Biar kolom komentar tetap rapi.
          </h2>
          <p className="text-lg sm:text-xl text-driftwood leading-relaxed max-w-[54ch]">
            Bantu kreator nyaring bot promosi judi yang sering lolos dari filter biasa.
          </p>
        </div>

        {/* Asymmetric 12-column Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
          {/* Tile 1 (7 cols): Dual-Engine Classification */}
          <Card className="lg:col-span-7 bg-bone border border-stone/60 p-7 sm:p-10 rounded flex flex-col justify-between gap-8 shadow-xs">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded bg-parchment border border-stone/50 flex items-center justify-center text-ember shrink-0">
                  <Sparkle size={20} weight="fill" />
                </div>
                <span className="text-base font-medium text-driftwood">
                  Deteksi otomatis
                </span>
              </div>
              <span className="font-mono text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-ink">
                1.4 ms
              </span>
            </div>

            <div className="flex flex-col gap-3 max-w-[52ch]">
              <h3 className="text-2xl sm:text-3xl font-normal tracking-[-0.015em] text-ink leading-snug">
                Pisahin spam dari komentar penonton
              </h3>
              <p className="text-base sm:text-lg text-driftwood leading-relaxed">
                Menyaring komentar promosi judi pakai Linear SVM + TF-IDF yang ringan, cepat, dan siap jalan tanpa server GPU.
              </p>
            </div>
          </Card>

          {/* Tile 2 (5 cols): Anti-Leetspeak Normalization */}
          <Card className="lg:col-span-5 bg-linen/75 border border-stone/60 p-7 sm:p-10 rounded flex flex-col justify-between gap-8 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded bg-parchment border border-stone/50 flex items-center justify-center text-ink shrink-0">
                <Cpu size={20} />
              </div>
              <span className="text-base font-medium text-driftwood">
                Rapihin teks
              </span>
            </div>

            <div className="rounded bg-parchment border border-stone/50 px-5 py-4 flex flex-wrap items-center gap-3 font-mono text-base sm:text-lg">
              <span className="text-crimson line-through decoration-crimson/60">
                𝐇 0 𝐊 I 7 7 7
              </span>
              <ArrowRight size={18} className="text-ember shrink-0" />
              <span className="text-forest font-medium">hoki777</span>
            </div>

            <div className="flex flex-col gap-2.5">
              <h3 className="text-2xl sm:text-3xl font-normal tracking-[-0.015em] text-ink leading-snug">
                Baca ejaan alay dan simbol
              </h3>
              <p className="text-base sm:text-lg text-driftwood leading-relaxed">
                Angka pengganti huruf, font aneh, sampai spasi tersembunyi diubah balik jadi teks normal.
              </p>
            </div>
          </Card>

          {/* Tile 3 (5 cols): Bulk Moderation Actions */}
          <Card className="lg:col-span-5 bg-linen/75 border border-stone/60 p-7 sm:p-10 rounded flex flex-col justify-between gap-8 shadow-xs">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded bg-parchment border border-stone/50 flex items-center justify-center text-ink shrink-0">
                  <ShieldCheck size={20} />
                </div>
                <span className="text-base font-medium text-driftwood">
                  Aksi cepat
                </span>
              </div>
              <span className="font-mono text-3xl sm:text-4xl font-normal tracking-tight text-ink">
                1-klik
              </span>
            </div>

            <div className="flex flex-col gap-2.5">
              <h3 className="text-2xl sm:text-3xl font-normal tracking-[-0.015em] text-ink leading-snug">
                Hapus atau blokir langsung
              </h3>
              <p className="text-base sm:text-lg text-driftwood leading-relaxed">
                Centang komentar yang mencurigakan di daftar karantina, lalu hapus barengan lewat YouTube API.
              </p>
            </div>
          </Card>

          {/* Tile 4 (7 cols): Zero Data Retention */}
          <Card
            id="privacy"
            className="lg:col-span-7 bg-bone border border-stone/60 p-7 sm:p-10 rounded flex flex-col justify-between gap-8 shadow-xs scroll-mt-20"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded bg-parchment border border-stone/50 flex items-center justify-center text-forest shrink-0">
                  <LockKey size={20} />
                </div>
                <span className="text-base font-medium text-forest">
                  Privasi aman
                </span>
              </div>
              <span className="font-mono text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-ink">
                0 byte
              </span>
            </div>

            <div className="flex flex-col gap-3 max-w-[54ch]">
              <h3 className="text-2xl sm:text-3xl font-normal tracking-[-0.015em] text-ink leading-snug">
                Komentar penonton gak disimpan
              </h3>
              <p className="text-base sm:text-lg text-driftwood leading-relaxed">
                Teks komentar cuma diproses sementara di memori pas lagi dicek, gak pernah masuk database.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
