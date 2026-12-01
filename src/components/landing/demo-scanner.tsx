"use client";

import { useRef, useState } from "react";
import {
  ArrowsClockwise,
  CheckCircle,
  WarningOctagon,
  Sparkle,
  X,
} from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SAMPLE_PRESETS, predictComments, type SinglePrediction } from "@/lib/api-client";

export function DemoScanner() {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [inputText, setInputText] = useState(SAMPLE_PRESETS[0].text);
  const [isScanning, setIsScanning] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [activePresetIndex, setActivePresetIndex] = useState<number>(0);
  const [result, setResult] = useState<SinglePrediction | null>(null);
  const [latency, setLatency] = useState<number | null>(null);

  const hasFreshResult = result !== null && result.text.trim() === inputText.trim();

  const handleScan = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const trimmed = inputText.trim();
    if (!trimmed || isScanning) return;

    setIsScanning(true);
    setErrorMsg(null);

    try {
      const response = await predictComments([
        { id: `demo-${Date.now()}`, text: trimmed },
      ]);

      if (response.predictions.length > 0) {
        setResult(response.predictions[0]);
        setLatency(response.latency_per_comment_ms || response.latency_ms);
      }
    } catch {
      setErrorMsg("Layanan deteksinya lagi belum nyambung. Coba lagi sebentar ya.");
    } finally {
      setIsScanning(false);
    }
  };

  const handleSelectPreset = (index: number) => {
    setActivePresetIndex(index);
    setInputText(SAMPLE_PRESETS[index].text);
    setErrorMsg(null);
    textareaRef.current?.focus();
  };

  const handleClear = () => {
    setInputText("");
    setActivePresetIndex(-1);
    setErrorMsg(null);
    textareaRef.current?.focus();
  };

  return (
    <section id="demo" className="w-full py-12 sm:py-16 lg:py-20 scroll-mt-16">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
        <div className="flex flex-col gap-3 max-w-[780px]">
          <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-normal tracking-[-0.025em] text-ink leading-[1.08]">
            Cobain langsung deteksinya
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-driftwood max-w-[54ch] leading-relaxed">
            Klik salah satu contoh komentar buat ngisi form, atau ketik sendiri lalu tekan tombol cek.
          </p>
        </div>

        <Card className="bg-bone border border-stone/60 shadow-sm p-6 sm:p-8 lg:p-10 flex flex-col gap-7 sm:gap-8 rounded">
          {/* Status Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-stone/40">
            <div className="flex items-center gap-2.5 text-base font-sans text-ink">
              <span className="size-2.5 rounded-full bg-forest shrink-0" />
              <span className="font-medium">Model siap dipakai</span>
            </div>
            <span className="text-sm sm:text-base font-sans text-driftwood">
              Cek promosi judi vs komentar biasa
            </span>
          </div>

          {/* Quick Presets (Populate input only, no auto-scan) */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm sm:text-base font-medium text-ink">
                Contoh komentar
              </span>
              <span className="text-sm text-driftwood hidden sm:inline">
                Klik kartu buat ngisi kolom di bawah
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {SAMPLE_PRESETS.map((preset, idx) => {
                const isSelected = activePresetIndex === idx;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => handleSelectPreset(idx)}
                    aria-pressed={isSelected}
                    className={`text-left p-4 sm:p-5 rounded border transition-all flex flex-col gap-2.5 cursor-pointer active:scale-[0.99] ${
                      isSelected
                        ? "bg-parchment border-ink text-ink shadow-xs ring-1 ring-ink/15"
                        : "bg-parchment/45 border-stone/60 text-driftwood hover:text-ink hover:border-stone hover:bg-parchment/80"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium text-base text-ink truncate">
                        {preset.label}
                      </span>
                      <span
                        className={`text-xs sm:text-sm font-medium px-2.5 py-0.5 rounded shrink-0 ${
                          preset.category === "gambling"
                            ? "bg-crimson/12 text-crimson"
                            : "bg-forest/12 text-forest"
                        }`}
                      >
                        {preset.category === "gambling" ? "Spam" : "Aman"}
                      </span>
                    </div>
                    <p className="text-sm text-driftwood line-clamp-2 font-sans leading-relaxed">
                      {preset.text}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Composer-Style Comment Input Form */}
          <form onSubmit={handleScan} className="flex flex-col gap-2.5">
            <label htmlFor="comment-input" className="text-base font-medium text-ink">
              Tulis komentar di sini
            </label>

            <div className="rounded border border-stone bg-parchment focus-within:border-ink transition-colors overflow-hidden">
              <textarea
                ref={textareaRef}
                id="comment-input"
                rows={3}
                value={inputText}
                onChange={(e) => {
                  setInputText(e.target.value);
                  setActivePresetIndex(-1);
                }}
                onKeyDown={(e) => {
                  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
                    handleScan();
                  }
                }}
                className="w-full bg-transparent px-5 pt-4 pb-3 text-base sm:text-lg font-sans text-ink placeholder:text-driftwood/70 leading-relaxed resize-none focus:outline-none"
                placeholder="Ketik atau tempel komentar YouTube yang mau dicek..."
              />

              {/* Form Bottom Toolbar */}
              <div className="px-4 sm:px-5 py-3 border-t border-stone/40 bg-bone/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3 text-sm text-driftwood">
                  <span className="font-mono">{inputText.length} karakter</span>
                  {inputText.length > 0 && (
                    <button
                      type="button"
                      onClick={handleClear}
                      className="inline-flex items-center gap-1 text-driftwood hover:text-ink transition-colors cursor-pointer"
                    >
                      <X size={14} />
                      <span>Kosongkan</span>
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <span className="hidden md:inline text-xs font-mono text-driftwood">
                    Ctrl + Enter
                  </span>
                  <Button
                    type="submit"
                    disabled={isScanning || !inputText.trim()}
                    className="w-full sm:w-auto bg-ink text-parchment hover:bg-ink/90 text-base h-11 sm:h-12 px-6 rounded shrink-0 font-medium justify-center whitespace-nowrap active:scale-[0.98] transition-all cursor-pointer disabled:opacity-50"
                  >
                    {isScanning ? (
                      <>
                        <ArrowsClockwise size={18} className="animate-spin" data-icon="inline-start" />
                        Lagi dicek...
                      </>
                    ) : (
                      <>
                        <Sparkle size={18} data-icon="inline-start" />
                        Cek Komentar
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>

            {errorMsg && (
              <p className="text-sm sm:text-base text-crimson font-medium pt-1">
                {errorMsg}
              </p>
            )}
          </form>

          {/* Analysis Result Area (Hidden when input changes) */}
          {isScanning ? (
            <div className="rounded border border-stone/60 bg-parchment p-5 sm:p-7 lg:p-8 flex flex-col gap-6 animate-pulse">
              <div className="flex items-center justify-between border-b border-stone/35 pb-5">
                <div className="h-9 w-52 rounded bg-linen" />
                <div className="h-7 w-44 rounded bg-linen hidden sm:block" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="h-28 rounded bg-bone" />
                <div className="h-28 rounded bg-bone" />
              </div>
            </div>
          ) : hasFreshResult && result ? (
            <div className="rounded border border-stone/70 bg-parchment p-5 sm:p-7 lg:p-8 flex flex-col gap-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone/35 pb-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-base font-medium text-driftwood">Hasil:</span>
                  {result.is_gambling ? (
                    <Badge
                      variant="destructive"
                      className="bg-crimson/15 text-crimson border-none font-sans text-base sm:text-lg px-3.5 py-1.5 inline-flex items-center gap-2 rounded font-medium"
                    >
                      <WarningOctagon size={18} weight="fill" />
                      Terdeteksi Spam Judi
                    </Badge>
                  ) : (
                    <Badge
                      variant="secondary"
                      className="bg-forest/15 text-forest border-none font-sans text-base sm:text-lg px-3.5 py-1.5 inline-flex items-center gap-2 rounded font-medium"
                    >
                      <CheckCircle size={18} weight="fill" />
                      Komentar Aman
                    </Badge>
                  )}
                </div>

                <div className="flex items-center justify-between md:justify-end gap-6 text-base font-sans text-driftwood pt-3 md:pt-0 border-t md:border-t-0 border-stone/25">
                  <span className="flex items-baseline gap-2">
                    <span>Keyakinan</span>
                    <strong className="text-ink font-medium font-mono text-xl sm:text-2xl">
                      {(result.confidence * 100).toFixed(1)}%
                    </strong>
                  </span>
                  <span className="text-stone">|</span>
                  <span className="flex items-baseline gap-2">
                    <span>Waktu cek</span>
                    <strong className="text-ink font-medium font-mono text-xl sm:text-2xl">
                      {(latency ?? 0).toFixed(1)} ms
                    </strong>
                  </span>
                </div>
              </div>

              {/* Side-by-side Text Comparison */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center justify-between text-base font-sans">
                    <span className="font-medium text-ink">Komentar asli</span>
                    <span className="text-driftwood text-sm font-mono">asli</span>
                  </div>
                  <div className="min-h-[112px] p-5 rounded bg-bone/80 border border-stone/50 text-base sm:text-lg font-sans text-ink leading-relaxed break-words">
                    {result.text}
                  </div>
                </div>

                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center justify-between text-base font-sans">
                    <span className="font-medium text-ink">Setelah dirapihin</span>
                    <span className="text-ember font-medium text-sm font-mono">anti-leetspeak</span>
                  </div>
                  <div className="min-h-[112px] p-5 rounded bg-bone/80 border border-stone/50 text-base sm:text-lg font-sans text-ink leading-relaxed break-words">
                    {result.normalized_text}
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </Card>
      </div>
    </section>
  );
}
