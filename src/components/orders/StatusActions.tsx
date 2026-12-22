import { motion } from "framer-motion";
import { MessageCircle, Trash2 } from "lucide-react";
import { useState } from "react";
import { buildWhatsAppUrl, formatStatusWhatsAppMessage } from "../../utils/whatsapp";
import { ORDER_STATUS_LABELS, type SavedOrder } from "../utils/orders";

export default function StatusActions({
  order,
  onDelete,
}: {
  order: SavedOrder;
  onDelete: () => void;
}) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const href = buildWhatsAppUrl(
    formatStatusWhatsAppMessage({
      orderCode: order.orderCode,
      statusLabel: ORDER_STATUS_LABELS[order.status],
      items: order.items,
      subtotal: order.subtotal,
      customer: order.customer,
    }),
  );

  return (
    <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-between">
      <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileTap={{ scale: 0.98 }}
      className="relative mt-4 flex min-h-[44px] items-center justify-center gap-2 overflow-hidden rounded-lg bg-espresso px-4 text-sm font-semibold text-surface"
    >
      <motion.span
        initial={{ scaleX: 0 }}
        whileHover={{ scaleX: 1 }}
        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 origin-left bg-caramel"
      />
      <MessageCircle className="relative z-10 h-4 w-4" strokeWidth={1.5} />
      <span className="relative z-10">Tanya Admin via WhatsApp</span>
      </motion.a>
      {!order.isDemo && (
        confirmDelete ? (
          <motion.div
            role="alertdialog"
            aria-label="Konfirmasi hapus riwayat"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center justify-end gap-2"
          >
            <button
              type="button"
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
        ) : (
          <button
            type="button"
            onClick={() => setConfirmDelete(true)}
            className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-3 text-sm text-taupe hover:bg-sand"
          >
            <Trash2 className="h-4 w-4" strokeWidth={1.5} />
            Hapus Riwayat
          </button>
        )
      )}
    </div>
  );
}
