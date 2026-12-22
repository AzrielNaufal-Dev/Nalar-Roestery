import { AnimatePresence, motion } from "framer-motion";
import { formatRupiah } from "../utils/format";
import {
  formatOrderDateTime,
  ORDER_STATUS_LABELS,
  type SavedOrder,
} from "../utils/orders";

type Props = {
  orders: SavedOrder[];
  activeOrder: SavedOrder;
  onSelect: (orderCode: string) => void;
};

export default function StatusHistoryList({
  orders,
  activeOrder,
  onSelect,
}: Props) {
  const history = orders.filter((order) => order.orderCode !== activeOrder.orderCode);
  if (history.length === 0) return null;

  return (
    <section className="mt-6">
      <h2 className="font-display text-lg font-bold text-ink">Riwayat Pesanan Lainnya</h2>
      <div className="mt-3 grid gap-3">
        <AnimatePresence initial={false}>
          {history.map((order) => (
            <motion.button
              key={order.orderCode}
              layout
              type="button"
              onClick={() => onSelect(order.orderCode)}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96, y: -4 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-xl border border-sand-border bg-surface p-4 text-left hover:border-caramel/60"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold tabular-nums text-ink">{order.orderCode}</p>
                  <p className="mt-1 text-xs tabular-nums text-taupe">
                    {formatOrderDateTime(order.createdAt)}
                  </p>
                </div>
                <span className="rounded-full bg-sand px-2 py-1 text-[10px] font-semibold text-coffee">
                  {ORDER_STATUS_LABELS[order.status]}
                </span>
              </div>
              <div className="mt-3 flex justify-between text-xs text-taupe">
                <span>{order.items.reduce((total, item) => total + item.qty, 0)} item</span>
                <strong className="tabular-nums text-espresso">
                  {formatRupiah(order.subtotal)}
                </strong>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
