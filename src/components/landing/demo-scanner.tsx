"use client";

import { useState } from "react";
import { Cpu, Lightning, ArrowsClockwise, CheckCircle, WarningOctagon, Sparkle } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { SAMPLE_PRESETS, predictComments, type SinglePrediction } from "@/lib/api-client";

export function DemoScanner() {
  const [model, setModel] = useState<"svm" | "indobert">("svm");
  const [inputText, setInputText] = useState(SAMPLE_PRESETS[0].text);
  const [isScanning, setIsScanning] = useState(false);
  const [activePresetIndex, setActivePresetIndex] = useState<number>(0);
  const [result, setResult] = useState<SinglePrediction>({
    id: "sample-init",
    text: SAMPLE_PRESETS[0].text,
    normalized_text: "modal 25000 bisa withdraw ratusan juta link telegram di bio gan",
    is_gambling: true,
    confidence: 0.994,
    label: 1,
  });
  const [latency, setLatency] = useState<number>(1.38);

  const handleScan = async (textToScan: string = inputText, targetModel = model) => {
    if (!textToScan.trim()) return;
    setIsScanning(true);

    try {
      const response = await predictComments(
        [{ id: `demo-${Date.now()}`, text: textToScan }],
        targetModel
      );

      if (response.predictions.length > 0) {
        setResult(response.predictions[0]);
        setLatency(response.latency_per_comment_ms || response.latency_ms);
      }
    } finally {
      setIsScanning(false);
    }
  };

  const handleSelectPreset = (index: number) => {
    setActivePresetIndex(index);
    const text = SAMPLE_PRESETS[index].text;
    setInputText(text);
    handleScan(text, model);
  };

  const handleModelChange = (newModel: "svm" | "indobert") => {
    setModel(newModel);
    handleScan(inputText, newModel);
  };

  return (
    <section id="demo" className="w-full py-10 sm:py-16 scroll-mt-14">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl sm:text-4xl font-normal tracking-tight text-ink">
            Uji coba deteksi komentar
          </h2>
          <p className="text-sm sm:text-base text-driftwood max-w-[65ch] leading-relaxed">
            Pilih contoh komentar di bawah atau masukkan teks sendiri untuk menguji akurasi model dan normalisasi leetspeak.
          </p>
        </div>

        <Card className="bg-bone border border-stone/50 shadow-sm p-4 sm:p-6 md:p-8 flex flex-col gap-5 sm:gap-6">
          {/* Controls Header: Model Selector & Status */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pb-4 border-b border-stone/30">
            <div className="flex flex-col gap-1.5 w-full sm:w-auto">
              <span className="text-xs sm:text-sm font-sans text-driftwood">Model:</span>
              <ToggleGroup
                value={[model]}
                onValueChange={(val) => {
                  const selected = val[val.length - 1];
                  if (selected === "svm" || selected === "indobert") {
                    handleModelChange(selected);
                  }
                }}
                className="grid grid-cols-2 sm:inline-flex p-1 bg-parchment border border-stone/50 rounded gap-1 w-full sm:w-auto"
              >
                <ToggleGroupItem
                  value="svm"
                  className="flex items-center justify-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-sans rounded data-[state=on]:bg-ink data-[state=on]:text-parchment font-medium"
                >
                  <Lightning size={15} weight="fill" />
                  SVM Linear
                </ToggleGroupItem>
                <ToggleGroupItem
                  value="indobert"
                  className="flex items-center justify-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-sans rounded data-[state=on]:bg-ink data-[state=on]:text-parchment font-medium"
                >
                  <Cpu size={15} weight="fill" />
                  IndoBERT
                </ToggleGroupItem>
              </ToggleGroup>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-mono text-ash sm:self-end">
              <span className="inline-block size-2 rounded-full bg-forest"></span>
              <span>
                {model === "svm"
                  ? "Latensi: ~1.4 ms/komentar"
                  : "Akurasi: 99.1% F1"}
              </span>
            </div>
          </div>

          {/* Quick Presets */}
          <div className="flex flex-col gap-2">
            <span className="text-xs sm:text-sm font-mono text-driftwood">Sample Presets:</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {SAMPLE_PRESETS.map((preset, idx) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => handleSelectPreset(idx)}
                  className={`text-left p-3 rounded border transition-all flex flex-col gap-1.5 ${
                    activePresetIndex === idx
                      ? "bg-parchment border-ink text-ink shadow-xs"
                      : "bg-bone/80 border-stone/60 text-driftwood hover:text-ink hover:border-stone"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-medium text-xs sm:text-sm truncate">
                      {preset.label}
                    </span>
                    <span
                      className={`text-xs font-sans px-2 py-0.5 rounded ${
                        preset.category === "gambling"
                          ? "bg-crimson/10 text-crimson"
                          : "bg-forest/10 text-forest"
                      }`}
                    >
                      {preset.category === "gambling" ? "Spam" : "Normal"}
                    </span>
                  </div>
                  <p className="text-xs text-ash line-clamp-2 font-sans leading-relaxed">
                    {preset.text}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Custom Input Form */}
          <div className="flex flex-col gap-2">
            <label htmlFor="comment-input" className="text-xs sm:text-sm font-sans text-driftwood">
              Input Comment:
            </label>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <Input
                id="comment-input"
                type="text"
                value={inputText}
                onChange={(e) => {
                  setInputText(e.target.value);
                  setActivePresetIndex(-1);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleScan();
                }}
                className="flex-1 bg-parchment border border-stone px-4 text-sm sm:text-base font-sans text-ink placeholder:text-mist h-11"
                placeholder="Tulis atau tempel teks komentar penonton..."
              />
              <Button
                onClick={() => handleScan()}
                className="w-full sm:w-auto bg-ink text-parchment hover:bg-ink/90 text-sm h-11 px-5 rounded shrink-0 font-medium justify-center"
              >
                {isScanning ? (
                  <>
                    <ArrowsClockwise size={15} className="animate-spin" data-icon="inline-start" />
                    Scanning...
                  </>
                ) : (
                  <>
                    <Sparkle size={15} data-icon="inline-start" />
                    Scan Comment
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Live Analysis Showcase Result */}
          <div className="rounded border border-stone/70 bg-parchment p-4 sm:p-6 flex flex-col gap-4 sm:gap-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone/30 pb-3.5">
              <div className="flex items-center gap-2.5">
                <span className="text-xs sm:text-sm font-sans text-driftwood">Result:</span>
                {result.is_gambling ? (
                  <Badge variant="destructive" className="bg-crimson/15 text-crimson border-none font-sans text-xs sm:text-sm px-2.5 py-1 inline-flex items-center gap-1.5 rounded font-medium">
                    <WarningOctagon size={15} weight="fill" />
                    Gambling Spam Detected
                  </Badge>
                ) : (
                  <Badge variant="secondary" className="bg-forest/15 text-forest border-none font-sans text-xs sm:text-sm px-2.5 py-1 inline-flex items-center gap-1.5 rounded font-medium">
                    <CheckCircle size={15} weight="fill" />
                    Clean Comment
                  </Badge>
                )}
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4 text-xs sm:text-sm font-sans text-ash pt-2 sm:pt-0 border-t sm:border-t-0 border-stone/20">
                <span>
                  Confidence:{" "}
                  <strong className="text-ink font-semibold font-mono">
                    {(result.confidence * 100).toFixed(1)}%
                  </strong>
                </span>
                <span className="text-stone">|</span>
                <span>
                  Latency:{" "}
                  <strong className="text-ink font-semibold font-mono">
                    {latency} ms
                  </strong>
                </span>
              </div>
            </div>

            {/* Side-by-side Text Comparison */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs sm:text-sm font-sans text-driftwood">
                  <span className="font-medium">Raw Comment:</span>
                  <span className="text-mist text-xs">Original</span>
                </div>
                <div className="min-h-[88px] p-4 rounded bg-bone/70 border border-stone/40 text-sm sm:text-base font-sans text-ink leading-relaxed break-words">
                  {result.text}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs sm:text-sm font-sans text-driftwood">
                  <span className="font-medium">Normalized Text:</span>
                  <span className="text-ember font-medium text-xs">Anti-Leetspeak</span>
                </div>
                <div className="min-h-[88px] p-4 rounded bg-bone/70 border border-stone/40 text-sm sm:text-base font-sans text-ink leading-relaxed break-words">
                  {result.normalized_text}
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
