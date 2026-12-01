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
      <DialogContent className="bg-bone border border-stone/60 p-7 sm:p-8 max-w-[500px] rounded">
        <DialogHeader className="flex flex-col gap-3">
          <div className="flex items-center gap-2.5 text-crimson">
            <WarningOctagon size={24} weight="fill" />
            <DialogTitle className="text-xl sm:text-2xl font-medium text-ink tracking-tight">
              {isDelete ? "Hapus komentar terpilih?" : "Sembunyikan akun ini?"}
            </DialogTitle>
          </div>
          <DialogDescription className="text-base text-driftwood leading-relaxed pt-1">
            {isDelete ? (
              <>
                Kamu bakal menghapus permanen{" "}
                <strong className="text-ink font-semibold font-mono">
                  {selectedCount} komentar
                </strong>{" "}
                langsung dari video YouTube lewat YouTube Data API.
              </>
            ) : (
              <>
                Kamu bakal menyembunyikan{" "}
                <strong className="text-ink font-semibold font-mono">
                  {selectedCount} akun
                </strong>{" "}
                dari channel kamu supaya komentar mereka gak muncul lagi di publik.
              </>
            )}
          </DialogDescription>
        </DialogHeader>

        <div className="p-4 rounded bg-parchment border border-stone/50 text-sm font-mono text-driftwood leading-relaxed">
          Aksi ini langsung diteruskan ke YouTube Studio dan gak bisa dibatalin.
        </div>

        <DialogFooter className="flex items-center justify-end gap-3 pt-2">
          <Button
            variant="ghost"
            size="default"
            onClick={onClose}
            disabled={isProcessing}
            className="text-base text-driftwood hover:text-ink h-11 px-5 rounded cursor-pointer"
          >
            Batal
          </Button>
          <Button
            size="default"
            onClick={onConfirm}
            disabled={isProcessing}
            className="text-base bg-crimson text-white hover:bg-crimson/90 h-11 px-6 rounded font-medium active:scale-[0.98] transition-all cursor-pointer"
          >
            {isProcessing ? (
              <>
                <ArrowsClockwise size={17} className="animate-spin" data-icon="inline-start" />
                Memproses...
              </>
            ) : isDelete ? (
              "Hapus Permanen"
            ) : (
              "Sembunyikan Akun"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
