import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, RotateCcw, Trash2 } from "lucide-react";
import { ENABLE_DEMO_MODE } from "../../config/features";
import type { SavedOrder } from "../utils/orders";

type Props = {
  order: SavedOrder;
  isAdvancing: boolean;
  onAdvance: () => void;
  onReset: () => void;
  onDelete: () => void;
};

export default function StatusDemoPanel({
  order,
  isAdvancing,
  onAdvance,
  onReset,
  onDelete,
}: Props) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  if (!ENABLE_DEMO_MODE || !order.isDemo) return null;

  return (
    <div className="mt-4 rounded-xl border border-dashed border-sand-border bg-sand/50 p-3.5 sm:p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-coffee">Mode Demo</p>
      {order.status !== "dikirim_selesai" ? (
        <button
          type="button"
          disabled={isAdvancing}
          onClick={onAdvance}
          className="mt-3 flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-sand-border bg-sand px-4 text-sm font-semibold text-ink hover:bg-sand-border/60 disabled:opacity-60"
        >
          <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          Simulasikan Tahap Berikutnya
        </button>
      ) : (
        <div className="mt-3">
          <p className="text-sm text-taupe">Semua tahap selesai</p>
          <button
            type="button"
            onClick={onReset}
            className="mt-2 flex min-h-[44px] items-center gap-2 rounded-lg border border-sand-border bg-sand px-4 text-sm font-semibold text-ink"
          >
            <RotateCcw className="h-4 w-4" strokeWidth={1.5} />
            Reset ke Awal
          </button>
        </div>
      )}
      {!confirmDelete ? (
        <button
          type="button"
          onClick={() => setConfirmDelete(true)}
          className="mt-3 flex min-h-[44px] items-center gap-2 rounded-lg px-3 text-sm text-taupe hover:bg-sand hover:text-ink"
        >
          <Trash2 className="h-4 w-4" strokeWidth={1.5} />
          Hapus Data Demo
        </button>
      ) : (
        <motion.div
          role="alertdialog"
          aria-label="Konfirmasi hapus data demo"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          className="mt-3 flex items-center gap-2"
        >
          <button
            type="button"
            autoFocus
            onClick={() => setConfirmDelete(false)}
            className="min-h-[44px] px-3 text-taupe"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={onDelete}
            className="min-h-[44px] rounded-lg bg-espresso px-3 font-semibold text-surface"
          >
            Ya, Hapus
          </button>
        </motion.div>
      )}
    </div>
  );
}
