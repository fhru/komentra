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

      const msg = modalAction === "delete"
        ? `${deletedCount} komentar berhasil dihapus dari video.`
        : `${deletedCount} akun pembuat spam berhasil disembunyikan.`;
      setActionSuccessMessage(msg);
      setTimeout(() => setActionSuccessMessage(null), 4000);

      const newSpam = remaining.filter((c) => c.isGambling).length;
      const newClean = remaining.filter((c) => !c.isGambling).length;
      onStatsChange?.(newSpam, newClean);
    }, 600);
  };

  return (
    <div className="w-full flex flex-col gap-4">
      {/* Action Success Alert Notification */}
      {/* Action Success Alert Notification using shadcn Alert */}
      {actionSuccessMessage && (
        <Alert className="p-3 px-4 rounded bg-forest/15 border border-forest/30 text-forest text-xs font-sans flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Check size={14} weight="bold" />
            <AlertDescription className="text-forest text-xs m-0 p-0 font-sans">
              {actionSuccessMessage}
            </AlertDescription>
          </div>
          <button
            type="button"
            onClick={() => setActionSuccessMessage(null)}
            className="text-forest hover:text-forest/80 cursor-pointer font-medium text-xs"
          >
            Tutup
          </button>
        </Alert>
      )}

      {/* Main Toolbar & Filters */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Filter Tabs using shadcn Tabs */}
        <Tabs
          value={filter}
          onValueChange={(val) => {
            if (val === "all" || val === "spam" || val === "clean") {
              setFilter(val);
            }
          }}
          className="self-start sm:self-auto"
        >
          <TabsList className="bg-bone border border-stone/50 p-1 h-auto rounded gap-1">
            <TabsTrigger value="all" className="px-3 py-1.5 text-xs sm:text-sm font-sans rounded data-[state=active]:bg-ink data-[state=active]:text-parchment text-driftwood">
              Semua Komentar ({comments.length})
            </TabsTrigger>
            <TabsTrigger value="spam" className="flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-sans rounded data-[state=active]:bg-ink data-[state=active]:text-parchment text-driftwood">
              <span className="size-1.5 rounded-full bg-crimson"></span>
              Spam Judi ({spamCount})
            </TabsTrigger>
            <TabsTrigger value="clean" className="flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-sans rounded data-[state=active]:bg-ink data-[state=active]:text-parchment text-driftwood">
              <span className="size-1.5 rounded-full bg-forest"></span>
              Komentar Aman ({cleanCount})
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Secondary Actions: Quick Select, Toggle Leetspeak, Search */}
        <div className="flex flex-wrap items-center gap-2.5">
          {spamCount > 0 && (
            <Button
              variant="secondary"
              size="sm"
              onClick={handleSelectAllSpam}
              className="bg-linen text-ink hover:bg-stone/40 h-8 px-3 rounded text-xs font-medium"
            >
              <CheckSquare size={13} data-icon="inline-start" />
              Pilih Semua Spam ({spamCount})
            </Button>
          )}

          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowNormalized(!showNormalized)}
            className={`h-8 px-3 rounded text-xs sm:text-sm font-sans border transition-colors ${
              showNormalized
                ? "border-ember text-ember bg-ember/10 font-medium"
                : "border-stone/50 text-driftwood hover:text-ink"
            }`}
          >
            {showNormalized ? (
              <>
                <EyeSlash size={13} data-icon="inline-start" />
                Teks Normalisasi Aktif
              </>
            ) : (
              <>
                <Eye size={13} data-icon="inline-start" />
                Lihat Normalisasi
              </>
            )}
          </Button>

          {/* Search Box using shadcn Input */}
          <div className="relative w-full sm:w-56">
            <MagnifyingGlass size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-ash z-10 pointer-events-none" />
            <Input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari komentar..."
              className="w-full bg-bone border border-stone/50 pl-7 pr-3 text-xs sm:text-sm font-sans text-ink placeholder:text-mist h-8"
            />
          </div>
        </div>
      </div>

      {/* Floating Bulk Action Bar when items selected */}
      {selectedIds.size > 0 && (
        <div className="p-3 px-4 rounded bg-bone border border-stone/70 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 animate-in fade-in duration-150">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-sans text-ink">
            <span className="font-semibold font-mono text-ember bg-ember/15 px-2 py-0.5 rounded">
              {selectedIds.size}
            </span>
            <span>komentar dipilih</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedIds(new Set())}
              className="text-xs text-driftwood hover:text-ink h-7.5 px-2.5 rounded"
            >
              Batal Pilihan
            </Button>

            <Button
              variant="secondary"
              size="sm"
              onClick={() => handleOpenActionModal("hide")}
              className="bg-linen text-ink hover:bg-stone/40 text-xs h-7.5 px-3 rounded font-medium"
            >
              <UserMinus size={13} data-icon="inline-start" />
              Sembunyikan Pengguna
            </Button>

            <Button
              size="sm"
              onClick={() => handleOpenActionModal("delete")}
              className="bg-crimson text-parchment hover:bg-crimson/90 text-xs h-7.5 px-3.5 rounded font-medium"
            >
              <TrashSimple size={13} data-icon="inline-start" />
              Hapus Terpilih ({selectedIds.size})
            </Button>
          </div>
        </div>
      )}

      {/* Comment List Rows */}
      {filteredComments.length === 0 ? (
        <Card className="bg-bone border border-stone/50 p-12 text-center flex flex-col items-center justify-center gap-2">
          <Funnel size={28} className="text-ash" />
          <span className="text-sm font-medium text-ink">Tidak ada komentar di daftar ini</span>
          <span className="text-xs text-driftwood">Semua komentar pada kategori ini telah selesai ditinjau.</span>
        </Card>
      ) : (
        <div className="flex flex-col gap-2.5">
          {/* Master Select Bar */}
          {/* Master Select Bar using shadcn Checkbox */}
          <div className="flex items-center justify-between px-3 py-1.5 text-xs font-sans text-ash border-b border-stone/30">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <Checkbox
                checked={selectedIds.size === filteredComments.length && filteredComments.length > 0}
                onCheckedChange={handleToggleSelectAllVisible}
              />
              <span>Pilih Semua di Tampilan</span>
            </label>
            <span>{filteredComments.length} baris komentar</span>
          </div>

          {filteredComments.map((comment) => {
            const isSelected = selectedIds.has(comment.id);
            return (
              <Card
                key={comment.id}
                className={`p-4 transition-all flex flex-col gap-3 shadow-xs border ${
                  isSelected
                    ? "bg-bone/90 border-ink"
                    : comment.isGambling
                    ? "bg-bone border-stone/60 hover:border-crimson/40"
                    : "bg-bone border-stone/50 hover:border-stone"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    {/* shadcn Checkbox */}
                    <Checkbox
                      checked={isSelected}
                      onCheckedChange={() => handleToggleRow(comment.id)}
                      className="mt-0.5"
                    />

                    {/* shadcn Avatar */}
                    <Avatar className="size-8 rounded-full shrink-0 border border-stone/40 bg-parchment">
                      <AvatarImage src={comment.authorAvatar} alt={comment.authorName} className="object-cover" />
                      <AvatarFallback className="text-xs font-sans text-ink">
                        {comment.authorName.slice(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    {/* Comment Details */}
                    <div className="flex flex-col gap-1.5 flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-medium text-ink truncate">
                          {comment.authorName}
                        </span>
                        <span className="text-xs font-sans text-ash">
                          {comment.publishedAt}
                        </span>
                      </div>

                      {/* Comment Content (Raw or Normalized) */}
                      <p className="text-sm sm:text-base font-sans text-ink leading-relaxed break-words bg-parchment/60 p-3 rounded border border-stone/30">
                        {showNormalized ? comment.normalizedText : comment.rawText}
                      </p>

                      {showNormalized && comment.isGambling && (
                        <div className="text-xs font-sans text-ash flex items-center gap-1.5 pt-0.5">
                          <span className="text-mist">Teks Asli:</span>
                          <span className="line-through text-driftwood truncate">
                            {comment.rawText}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Status Badge & Row Actions */}
                  <div className="flex flex-col sm:flex-row items-end sm:items-center gap-2 shrink-0">
                    {comment.isGambling ? (
                      <Badge variant="destructive" className="bg-crimson/15 text-crimson border-none font-sans text-xs px-2.5 py-1 inline-flex items-center gap-1 rounded font-medium">
                        <WarningOctagon size={13} weight="fill" />
                        Spam ({(comment.confidence * 100).toFixed(1)}%)
                      </Badge>
                    ) : (
                      <Badge variant="secondary" className="bg-forest/15 text-forest border-none font-sans text-xs px-2.5 py-1 inline-flex items-center gap-1 rounded font-medium">
                        <CheckCircle size={13} weight="fill" />
                        Aman ({(comment.confidence * 100).toFixed(1)}%)
                      </Badge>
                    )}

                    {/* Individual Row Action Buttons */}
                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleOpenActionModal("hide", comment.id)}
                        className="size-7 p-0 text-driftwood hover:text-ink rounded"
                        title="Sembunyikan pengguna ini dari channel"
                        aria-label="Sembunyikan pengguna"
                      >
                        <UserMinus size={14} />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleOpenActionModal("delete", comment.id)}
                        className="size-7 p-0 text-crimson hover:bg-crimson/10 rounded"
                        title="Hapus komentar ini secara permanen"
                        aria-label="Hapus komentar"
                      >
                        <TrashSimple size={14} />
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
