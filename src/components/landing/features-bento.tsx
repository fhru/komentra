"use client";

import { Lightning, Cpu, ShieldCheck, Database, LockKey } from "@phosphor-icons/react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export function FeaturesBento() {
  return (
    <section id="models" className="w-full py-10 sm:py-16">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 flex flex-col gap-8 sm:gap-10">
        <div className="flex flex-col gap-3 max-w-[720px]">
          <Badge
            variant="outline"
            className="w-fit border-stone/60 text-xs sm:text-sm font-mono text-driftwood py-1 px-3.5 bg-bone rounded"
          >
            Spesifikasi model
          </Badge>

          <h2 className="text-2xl sm:text-4xl md:text-5xl font-normal tracking-tight text-ink leading-tight">
            Dua model sesuai kebutuhan volume komentar.
          </h2>

          <p className="text-sm sm:text-base text-driftwood leading-relaxed max-w-[62ch]">
            Pilih SVM untuk pemrosesan cepat sub-2ms pada ribuan komentar, atau IndoBERT untuk analisis semantik kalimat penuh.
          </p>
        </div>

        {/* Bento Grid: 4 Diverse Tiles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
          {/* Card 1: Model Benchmark Comparison (2 cols) */}
          <Card className="md:col-span-2 bg-bone border border-stone/50 p-5 sm:p-7 md:p-8 flex flex-col justify-between gap-5 sm:gap-6 shadow-xs">
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center gap-2">
                <div className="size-7 rounded bg-parchment border border-stone/50 flex items-center justify-center text-ink">
                  <Lightning size={16} weight="fill" />
                </div>
                <span className="text-xs sm:text-sm font-mono text-ember font-medium">Model deteksi</span>
              </div>

              <h3 className="text-lg sm:text-xl md:text-2xl font-medium text-ink">
                SVM Linear dan IndoBERT Transformer
              </h3>

              <p className="text-sm text-driftwood leading-relaxed max-w-[56ch]">
                SVM menyortir ribuan baris komentar dalam hitungan milidetik. IndoBERT memahami konteks sindiran saat bot menyamarkan teks promosi.
              </p>
            </div>

            {/* Visual comparison widget */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              <div className="p-4 rounded border border-stone/40 bg-parchment flex flex-col gap-2.5">
                <div className="flex items-center justify-between text-sm font-mono">
                  <span className="text-ink font-semibold">SVM Linear</span>
                  <span className="text-forest font-medium">Sub-2ms</span>
                </div>
                <div className="w-full bg-bone h-2 rounded overflow-hidden">
                  <div className="bg-ink h-full w-[96%] rounded"></div>
                </div>
                <span className="text-xs font-mono text-ash">
                  Pindai ribuan komentar seketika
                </span>
              </div>

              <div className="p-4 rounded border border-stone/40 bg-parchment flex flex-col gap-2.5">
                <div className="flex items-center justify-between text-sm font-mono">
                  <span className="text-ink font-semibold">IndoBERT Transformer</span>
                  <span className="text-ember font-medium">99.1% F1</span>
                </div>
                <div className="w-full bg-bone h-2 rounded overflow-hidden">
                  <div className="bg-ember h-full w-[99%] rounded"></div>
                </div>
                <span className="text-xs font-mono text-ash">
                  Evaluasi makna kalimat utuh tanpa reduksi
                </span>
              </div>
            </div>
          </Card>

          {/* Card 2: Tier 2 Normalizer (1 col) */}
          <Card className="bg-bone border border-stone/50 p-5 sm:p-7 md:p-8 flex flex-col justify-between gap-5 sm:gap-6 shadow-xs">
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center gap-2">
                <div className="size-7 rounded bg-parchment border border-stone/50 flex items-center justify-center text-ink">
                  <Cpu size={16} />
                </div>
                <span className="text-xs sm:text-sm font-mono text-driftwood font-medium">Normalisasi Leetspeak</span>
              </div>

              <h3 className="text-lg sm:text-xl md:text-2xl font-medium text-ink">
                Pemulihan Ejaan Otomatis
              </h3>

              <p className="text-sm text-driftwood leading-relaxed">
                Mengubah variasi angka, simbol, dan huruf Cyrillic kembali ke kata aslinya sebelum diproses oleh model.
              </p>
            </div>

            {/* Micro visual: Normalization Mapping Pill */}
            <div className="p-3.5 rounded border border-stone/40 bg-parchment font-mono text-xs sm:text-sm flex flex-col gap-2.5">
              <div className="flex items-center justify-between text-xs text-ash border-b border-stone/30 pb-1.5">
                <span>Teks Bot</span>
                <span>Hasil Perbaikan</span>
              </div>
              <div className="flex items-center justify-between text-xs sm:text-sm">
                <span className="text-crimson bg-crimson/10 px-1.5 py-0.5 rounded font-mono">M0D4L 25RB</span>
                <span className="text-ash">&rarr;</span>
                <span className="text-forest bg-forest/10 px-1.5 py-0.5 rounded font-mono">modal 25000</span>
              </div>
              <div className="flex items-center justify-between text-xs sm:text-sm">
                <span className="text-crimson bg-crimson/10 px-1.5 py-0.5 rounded font-mono">W-D R4TUS4N</span>
                <span className="text-ash">&rarr;</span>
                <span className="text-forest bg-forest/10 px-1.5 py-0.5 rounded font-mono">withdraw ratusan</span>
              </div>
            </div>
          </Card>

          {/* Card 3: 1-Click Mass Action (1 col) */}
          <Card className="bg-bone border border-stone/50 p-5 sm:p-7 md:p-8 flex flex-col justify-between gap-5 sm:gap-6 shadow-xs">
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center gap-2">
                <div className="size-7 rounded bg-parchment border border-stone/50 flex items-center justify-center text-ink">
                  <ShieldCheck size={16} />
                </div>
                <span className="text-xs sm:text-sm font-mono text-driftwood font-medium">Aksi Moderasi</span>
              </div>

              <h3 className="text-lg sm:text-xl md:text-2xl font-medium text-ink">
                Hapus Komentar atau Blokir Akun
              </h3>

              <p className="text-sm text-driftwood leading-relaxed">
                Tinjau komentar yang terjaring karantina, lalu hapus atau sembunyikan akun bot dari channel Anda dengan satu klik.
              </p>
            </div>

            <div className="p-3.5 rounded border border-stone/40 bg-parchment flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-forest"></span>
                <span className="text-xs sm:text-sm font-mono text-ink">Izin YouTube API Resmi</span>
              </div>
              <span className="text-xs font-mono text-ash border border-stone/50 px-2 py-0.5 rounded">
                OAuth 2.0
              </span>
            </div>
          </Card>

          {/* Card 4: Zero Retention Privacy (2 cols) */}
          <Card id="privacy" className="md:col-span-2 bg-bone border border-stone/50 p-5 sm:p-7 md:p-8 flex flex-col justify-between gap-5 sm:gap-6 shadow-xs scroll-mt-16">
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center gap-2">
                <div className="size-7 rounded bg-parchment border border-stone/50 flex items-center justify-center text-ink">
                  <LockKey size={16} />
                </div>
                <span className="text-xs sm:text-sm font-mono text-forest font-medium">Privasi Pengguna</span>
              </div>

              <h3 className="text-lg sm:text-xl md:text-2xl font-medium text-ink">
                Komentar Aman Tidak Disimpan di Database
              </h3>

              <p className="text-sm text-driftwood leading-relaxed max-w-[56ch]">
                Sistem hanya memproses teks komentar di memori server selama inspeksi berjalan. Komentar aman penonton tidak pernah dicatat ke database.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              <div className="p-3.5 rounded border border-stone/40 bg-parchment flex items-start gap-3">
                <Database size={18} className="text-ash shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  <span className="text-sm font-medium text-ink">Hanya Menyimpan Agregat</span>
                  <span className="text-xs sm:text-sm text-driftwood leading-relaxed">
                    Hanya mencatat total komentar dipindai dan dibersihkan untuk statistik channel.
                  </span>
                </div>
              </div>

              <div className="p-3.5 rounded border border-stone/40 bg-parchment flex items-start gap-3">
                <ShieldCheck size={18} className="text-forest shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  <span className="text-sm font-medium text-ink">Integrasi YouTube Resmi</span>
                  <span className="text-xs sm:text-sm text-driftwood leading-relaxed">
                    Menggunakan izin resmi Google Cloud OAuth 2.0 tanpa scraping ilegal.
                  </span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
