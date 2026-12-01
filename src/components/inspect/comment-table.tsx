"use client";

import { useState } from "react";
import {
  MagnifyingGlass,
  WarningOctagon,
  CheckCircle,
  TrashSimple,
  UserMinus,
  CheckSquare,
  Funnel,
  Eye,
  EyeSlash,
  Check,
} from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DeleteModal } from "@/components/inspect/delete-modal";
import type { CommentRecord } from "@/lib/mock-data";

interface CommentTableProps {
  initialComments: CommentRecord[];
  onStatsChange?: (flagged: number, clean: number) => void;
}

export function CommentTable({ initialComments, onStatsChange }: CommentTableProps) {
  const [comments, setComments] = useState<CommentRecord[]>(initialComments);
  const [filter, setFilter] = useState<"all" | "spam" | "clean">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [showNormalized, setShowNormalized] = useState(false);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalAction, setModalAction] = useState<"delete" | "hide">("delete");
  const [isProcessing, setIsProcessing] = useState(false);
  const [actionSuccessMessage, setActionSuccessMessage] = useState<string | null>(null);

  // Filter calculations
  const filteredComments = comments.filter((c) => {
    const matchesFilter =
      filter === "all" ? true : filter === "spam" ? c.isGambling : !c.isGambling;
    const matchesSearch =
      c.rawText.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.authorName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const spamCount = comments.filter((c) => c.isGambling).length;
  const cleanCount = comments.filter((c) => !c.isGambling).length;

  // Selection handlers
  const handleSelectAllSpam = () => {
    const spamIds = new Set(comments.filter((c) => c.isGambling).map((c) => c.id));
    setSelectedIds(spamIds);
  };

  const handleToggleSelectAllVisible = () => {
    if (selectedIds.size === filteredComments.length && filteredComments.length > 0) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filteredComments.map((c) => c.id)));
    }
  };

  const handleToggleRow = (id: string) => {
    const updated = new Set(selectedIds);
    if (updated.has(id)) {
      updated.delete(id);
    } else {
      updated.add(id);
    }
    setSelectedIds(updated);
  };

  // Execution handlers
  const handleOpenActionModal = (action: "delete" | "hide", targetId?: string) => {
    if (targetId) {
      setSelectedIds(new Set([targetId]));
    }
    setModalAction(action);
    setIsModalOpen(true);
  };

  const handleConfirmAction = () => {
    setIsProcessing(true);
    setTimeout(() => {
      const remaining = comments.filter((c) => !selectedIds.has(c.id));
      const deletedCount = selectedIds.size;
      setComments(remaining);
      setSelectedIds(new Set());
      setIsProcessing(false);
      setIsModalOpen(false);

      const msg =
        modalAction === "delete"
          ? `${deletedCount} komentar sudah dihapus dari video.`
          : `${deletedCount} akun spam sudah disembunyikan dari channel.`;
      setActionSuccessMessage(msg);
      setTimeout(() => setActionSuccessMessage(null), 4000);

      const newSpam = remaining.filter((c) => c.isGambling).length;
      const newClean = remaining.filter((c) => !c.isGambling).length;
      onStatsChange?.(newSpam, newClean);
    }, 600);
  };

  return (
    <div className="w-full flex flex-col gap-5">
      {/* Action Success Alert */}
      {actionSuccessMessage && (
        <Alert className="p-4 sm:px-5 rounded bg-forest/15 border border-forest/35 text-forest text-sm sm:text-base font-sans flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Check size={18} weight="bold" className="shrink-0" />
            <AlertDescription className="text-forest text-sm sm:text-base m-0 p-0 font-sans font-medium">
              {actionSuccessMessage}
            </AlertDescription>
          </div>
          <button
            type="button"
            onClick={() => setActionSuccessMessage(null)}
            className="text-forest hover:text-forest/80 cursor-pointer font-medium text-sm sm:text-base shrink-0"
          >
            Tutup
          </button>
        </Alert>
      )}

      {/* Main Toolbar & Filters (All uniform h-12 = 48px) */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <Tabs
          value={filter}
          onValueChange={(val) => {
            if (val === "all" || val === "spam" || val === "clean") {
              setFilter(val);
            }
          }}
          className="self-start xl:self-auto"
        >
          <TabsList className="bg-bone border border-stone/60 p-1 group-data-horizontal/tabs:h-12 h-12 rounded gap-1">
            <TabsTrigger
              value="all"
              className="h-full px-4 text-sm sm:text-base font-sans rounded text-driftwood hover:text-ink data-active:bg-ink data-active:text-parchment dark:data-active:bg-ink dark:data-active:text-parchment dark:data-active:border-transparent cursor-pointer"
            >
              Semua ({comments.length})
            </TabsTrigger>
            <TabsTrigger
              value="spam"
              className="h-full flex items-center gap-2 px-4 text-sm sm:text-base font-sans rounded text-driftwood hover:text-ink data-active:bg-ink data-active:text-parchment dark:data-active:bg-ink dark:data-active:text-parchment dark:data-active:border-transparent cursor-pointer"
            >
              <span className="size-2 rounded-full bg-crimson shrink-0" />
              Spam ({spamCount})
            </TabsTrigger>
            <TabsTrigger
              value="clean"
              className="h-full flex items-center gap-2 px-4 text-sm sm:text-base font-sans rounded text-driftwood hover:text-ink data-active:bg-ink data-active:text-parchment dark:data-active:bg-ink dark:data-active:text-parchment dark:data-active:border-transparent cursor-pointer"
            >
              <span className="size-2 rounded-full bg-forest shrink-0" />
              Aman ({cleanCount})
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Secondary Actions */}
        <div className="flex flex-wrap items-center gap-3">
          {spamCount > 0 && (
            <Button
              variant="secondary"
              size="default"
              onClick={handleSelectAllSpam}
              className="bg-linen text-ink hover:bg-stone/50 h-12 px-4 rounded text-sm sm:text-base font-medium whitespace-nowrap active:scale-[0.98] transition-all cursor-pointer"
            >
              <CheckSquare size={17} data-icon="inline-start" />
              Pilih Semua Spam ({spamCount})
            </Button>
          )}

          <Button
            variant="ghost"
            size="default"
            onClick={() => setShowNormalized(!showNormalized)}
            className={`h-12 px-4 rounded text-sm sm:text-base font-sans border transition-colors whitespace-nowrap cursor-pointer ${
              showNormalized
                ? "border-ember text-ember bg-ember/10 font-medium"
                : "border-stone/60 bg-bone text-driftwood hover:text-ink"
            }`}
          >
            {showNormalized ? (
              <>
                <EyeSlash size={17} data-icon="inline-start" />
                Normalisasi Aktif
              </>
            ) : (
              <>
                <Eye size={17} data-icon="inline-start" />
                Lihat Normalisasi
              </>
            )}
          </Button>

          {/* Search Box */}
          <div className="relative w-full sm:w-64">
            <MagnifyingGlass
              size={18}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-driftwood z-10 pointer-events-none"
            />
            <Input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari komentar..."
              className="w-full bg-bone border border-stone/60 pl-11 pr-4 text-base font-sans text-ink placeholder:text-driftwood/70 h-12 rounded"
            />
          </div>
        </div>
      </div>

      {/* Floating Bulk Action Bar */}
      {selectedIds.size > 0 && (
        <div className="p-4 sm:p-5 rounded bg-bone border border-ink/40 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 animate-in fade-in duration-150">
          <div className="flex items-center gap-3 text-base font-sans text-ink">
            <span className="font-semibold font-mono text-ember bg-ember/15 px-3 py-1 rounded text-base">
              {selectedIds.size}
            </span>
            <span className="font-medium">komentar dipilih</span>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            <Button
              variant="ghost"
              size="default"
              onClick={() => setSelectedIds(new Set())}
              className="text-sm sm:text-base text-driftwood hover:text-ink h-10 px-3.5 rounded cursor-pointer"
            >
              Batal
            </Button>

            <Button
              variant="secondary"
              size="default"
              onClick={() => handleOpenActionModal("hide")}
              className="bg-linen text-ink hover:bg-stone/50 text-sm sm:text-base h-10 px-4 rounded font-medium whitespace-nowrap active:scale-[0.98] transition-all cursor-pointer"
            >
              <UserMinus size={16} data-icon="inline-start" />
              Sembunyikan Akun
            </Button>

            <Button
              size="default"
              onClick={() => handleOpenActionModal("delete")}
              className="bg-crimson text-white hover:bg-crimson/90 text-sm sm:text-base h-10 px-5 rounded font-medium whitespace-nowrap active:scale-[0.98] transition-all cursor-pointer"
            >
              <TrashSimple size={16} data-icon="inline-start" />
              Hapus ({selectedIds.size})
            </Button>
          </div>
        </div>
      )}

      {/* Comment List */}
      {filteredComments.length === 0 ? (
        <Card className="bg-bone border border-stone/60 p-14 text-center flex flex-col items-center justify-center gap-3 rounded">
          <Funnel size={32} className="text-driftwood" />
          <span className="text-lg sm:text-xl font-medium text-ink">
            Gak ada komentar di daftar ini
          </span>
          <span className="text-base text-driftwood">
            Semua komentar pada filter ini sudah beres ditinjau.
          </span>
        </Card>
      ) : (
        <div className="flex flex-col gap-3.5">
          {/* Master Select Bar */}
          <div className="flex items-center justify-between px-4 py-2.5 text-sm sm:text-base font-sans text-driftwood border-b border-stone/40">
            <label className="flex items-center gap-3 cursor-pointer select-none hover:text-ink transition-colors">
              <Checkbox
                checked={
                  selectedIds.size === filteredComments.length &&
                  filteredComments.length > 0
                }
                onCheckedChange={handleToggleSelectAllVisible}
              />
              <span className="font-medium">Pilih semua di halaman ini</span>
            </label>
            <span className="font-mono text-sm">
              {filteredComments.length} komentar
            </span>
          </div>

          {filteredComments.map((comment) => {
            const isSelected = selectedIds.has(comment.id);
            return (
              <Card
                key={comment.id}
                className={`p-5 sm:p-6 transition-all flex flex-col gap-4 shadow-xs border rounded ${
                  isSelected
                    ? "bg-bone border-ink ring-1 ring-ink/15"
                    : comment.isGambling
                    ? "bg-bone border-stone/60 hover:border-crimson/45"
                    : "bg-bone border-stone/60 hover:border-stone"
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1 min-w-0">
                    <Checkbox
                      checked={isSelected}
                      onCheckedChange={() => handleToggleRow(comment.id)}
                      className="mt-1.5"
                    />

                    <Avatar className="size-10 rounded border border-stone/50 bg-parchment shrink-0">
                      <AvatarImage
                        src={comment.authorAvatar}
                        alt={comment.authorName}
                        className="object-cover"
                      />
                      <AvatarFallback className="text-sm font-sans text-ink">
                        {comment.authorName.slice(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>

                    <div className="flex flex-col gap-2.5 flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="text-base font-medium text-ink truncate">
                          {comment.authorName}
                        </span>
                        <span className="text-sm font-sans text-driftwood">
                          {comment.publishedAt}
                        </span>
                      </div>

                      {/* Comment Body */}
                      <p className="text-base sm:text-lg font-sans text-ink leading-relaxed break-words bg-parchment/75 p-4 rounded border border-stone/40">
                        {showNormalized ? comment.normalizedText : comment.rawText}
                      </p>

                      {showNormalized && comment.isGambling && (
                        <div className="text-sm font-sans text-driftwood flex flex-wrap items-center gap-2 pt-0.5">
                          <span className="font-mono text-ember">Asli:</span>
                          <span className="line-through text-driftwood break-words">
                            {comment.rawText}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Status Badge & Individual Row Actions */}
                  <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-start gap-3 shrink-0 pl-10 md:pl-0">
                    {comment.isGambling ? (
                      <Badge
                        variant="destructive"
                        className="bg-crimson/15 text-crimson border-none font-sans text-sm px-3 py-1 inline-flex items-center gap-1.5 rounded font-medium"
                      >
                        <WarningOctagon size={15} weight="fill" />
                        Spam ({(comment.confidence * 100).toFixed(1)}%)
                      </Badge>
                    ) : (
                      <Badge
                        variant="secondary"
                        className="bg-forest/15 text-forest border-none font-sans text-sm px-3 py-1 inline-flex items-center gap-1.5 rounded font-medium"
                      >
                        <CheckCircle size={15} weight="fill" />
                        Aman ({(comment.confidence * 100).toFixed(1)}%)
                      </Badge>
                    )}

                    <div className="flex items-center gap-1.5">
                      <Button
                        variant="ghost"
                        size="default"
                        onClick={() => handleOpenActionModal("hide", comment.id)}
                        className="size-9 p-0 text-driftwood hover:text-ink hover:bg-stone/25 rounded cursor-pointer"
                        title="Sembunyikan akun ini dari channel"
                        aria-label="Sembunyikan akun"
                      >
                        <UserMinus size={18} />
                      </Button>
                      <Button
                        variant="ghost"
                        size="default"
                        onClick={() => handleOpenActionModal("delete", comment.id)}
                        className="size-9 p-0 text-crimson hover:bg-crimson/12 rounded cursor-pointer"
                        title="Hapus komentar ini"
                        aria-label="Hapus komentar"
                      >
                        <TrashSimple size={18} />
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Confirmation Modal */}
      <DeleteModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleConfirmAction}
        selectedCount={selectedIds.size}
        actionType={modalAction}
        isProcessing={isProcessing}
      />
    </div>
  );
}
