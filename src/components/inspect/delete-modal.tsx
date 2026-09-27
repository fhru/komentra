"use client";

import { WarningOctagon, ArrowsClockwise } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface DeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  selectedCount: number;
  actionType: "delete" | "hide";
  isProcessing: boolean;
}

export function DeleteModal({
  isOpen,
  onClose,
  onConfirm,
  selectedCount,
  actionType,
  isProcessing,
}: DeleteModalProps) {
  const isDelete = actionType === "delete";

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="bg-bone border border-stone/60 p-6 max-w-[460px] rounded">
        <DialogHeader className="flex flex-col gap-2">
          <div className="flex items-center gap-2 text-crimson">
            <WarningOctagon size={20} weight="fill" />
            <DialogTitle className="text-base font-medium text-ink">
              {isDelete ? "Konfirmasi Hapus Komentar" : "Konfirmasi Sembunyikan Pengguna"}
            </DialogTitle>
          </div>
          <DialogDescription className="text-xs text-driftwood leading-relaxed pt-1">
            {isDelete ? (
              <>
                Anda akan menghapus{" "}
                <strong className="text-ink font-semibold font-mono">
                  {selectedCount} komentar terpilih
                </strong>{" "}
                secara permanen dari video YouTube Anda melalui izin resmi YouTube Data API v3.
              </>
            ) : (
              <>
                Anda akan menyembunyikan{" "}
                <strong className="text-ink font-semibold font-mono">
                  {selectedCount} akun pelaku spam
                </strong>{" "}
                dari channel Anda sehingga komentar mereka berikutnya tidak lagi terlihat publik.
              </>
            )}
          </DialogDescription>
        </DialogHeader>

        <div className="p-3 rounded bg-parchment border border-stone/40 text-[11px] font-mono text-ash leading-relaxed">
          Tindakan ini langsung diteruskan ke server YouTube Studio dan tidak dapat dibatalkan.
        </div>

        <DialogFooter className="flex items-center justify-end gap-2.5 pt-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            disabled={isProcessing}
            className="text-xs text-driftwood hover:text-ink h-8 px-3 rounded"
          >
            Batal
          </Button>
          <Button
            size="sm"
            onClick={onConfirm}
            disabled={isProcessing}
            className="text-xs bg-crimson text-parchment hover:bg-crimson/90 h-8 px-4 rounded font-medium"
          >
            {isProcessing ? (
              <>
                <ArrowsClockwise size={13} className="animate-spin" data-icon="inline-start" />
                Memproses...
              </>
            ) : (
              isDelete ? "Hapus Permanen" : "Sembunyikan Pengguna"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
