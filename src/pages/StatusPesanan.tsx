import { useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { useSavedOrders } from "../hooks/useSavedOrders";
import { useCopyFeedback } from "../hooks/useCopyFeedback";
import { formatOrderDateTime, ORDER_STATUS_LABELS } from "../components/utils/orders";
import StatusHeader from "../components/orders/StatusHeader";
import StatusSearch from "../components/orders/StatusSearch";
import StatusEmptyState from "../components/orders/StatusEmptyState";
import StatusNotFound from "../components/orders/StatusNotFound";
import StatusTimeline from "../components/orders/StatusTimeline";
import StatusSummary from "../components/orders/StatusSummary";
import StatusDemoPanel from "../components/orders/StatusDemoPanel";
import StatusActions from "../components/orders/StatusActions";
import StatusHistoryList from "../components/orders/StatusHistoryList";

export default function StatusPesanan() {
  const detailRef = useRef<HTMLDivElement>(null);
  const state = useSavedOrders();
  const { copied, failed, copyText } = useCopyFeedback();
  const scrollToDetail = () =>
    detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <main className="mx-auto w-full max-w-7xl px-4 pb-24 pt-8 sm:px-6 md:px-12 md:pb-12">
      <StatusHeader />
      <StatusSearch value={state.searchValue} onChange={state.setSearchValue} onSubmit={state.runSearch} />
      <AnimatePresence mode="wait">
        {state.notFoundCode && (
          <StatusNotFound key={`not-found-${state.notFoundCode}`} code={state.notFoundCode} onReset={state.resetSearch} />
        )}
        {!state.activeOrder && !state.notFoundCode && (
          <StatusEmptyState key="empty-state" onCreateDemo={state.createDemo} />
        )}
        {state.activeOrder && (
          <motion.div
            ref={detailRef}
            key={`order-${state.activeOrder.orderCode}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 scroll-mt-24"
          >
            <article className="rounded-2xl border border-sand-border bg-surface p-4 sm:p-6">
              <div className="flex flex-col gap-3 border-b border-sand-border pb-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs text-taupe">Kode Pesanan</span>
                    <strong className="tabular-nums text-ink">{state.activeOrder.orderCode}</strong>
                    <button
                      type="button"
                      onClick={() => {
                        if (state.activeOrder) void copyText(state.activeOrder.orderCode);
                      }}
                      aria-label="Salin kode pesanan"
                      className="grid min-h-[44px] min-w-[44px] place-items-center rounded-md border border-sand-border text-coffee"
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        {copied ? (
                          <motion.span key="check" initial={{ scale: 0.75, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.75, opacity: 0 }} transition={{ duration: 0.15 }}>
                            <Check className="h-4 w-4" strokeWidth={1.5} />
                          </motion.span>
                        ) : (
                          <motion.span key="copy" initial={{ scale: 0.75, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.75, opacity: 0 }} transition={{ duration: 0.15 }}>
                            <Copy className="h-4 w-4" strokeWidth={1.5} />
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </button>
                    {failed && <span role="status" className="text-xs text-caramel">Gagal menyalin</span>}
                    {state.activeOrder.isDemo && <span className="rounded-full bg-sand px-2 py-1 text-[10px] font-semibold text-coffee">Contoh Demo</span>}
                  </div>
                  <p className="mt-1 text-xs tabular-nums text-taupe">
                    Dibuat {formatOrderDateTime(state.activeOrder.createdAt)}
                  </p>
                </div>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={state.activeOrder.status}
                    initial={{ y: 6, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -6, opacity: 0 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="w-fit rounded-full bg-caramel px-3 py-1.5 text-xs font-semibold text-surface"
                  >
                    {ORDER_STATUS_LABELS[state.activeOrder.status]}
                  </motion.span>
                </AnimatePresence>
              </div>
              <StatusTimeline order={state.activeOrder} />
              <StatusSummary order={state.activeOrder} />
              <StatusDemoPanel
                order={state.activeOrder}
                isAdvancing={state.isAdvancing}
                onAdvance={state.advanceStatus}
                onReset={state.resetStatus}
                onDelete={state.deleteOrder}
              />
              <StatusActions order={state.activeOrder} onDelete={state.deleteOrder} />
            </article>
            <StatusHistoryList
              orders={state.orders}
              activeOrder={state.activeOrder}
              onSelect={(orderCode) => state.selectOrder(orderCode, scrollToDetail)}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
