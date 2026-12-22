import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarCheck,
  Check,
  Flame,
  MessageCircle,
  Truck,
  type LucideIcon,
} from "lucide-react";
import {
  formatOrderDateTime,
  ORDER_STATUS_ORDER,
  type OrderStatus,
  type SavedOrder,
} from "../utils/orders";

const STATUS_DETAILS: Record<
  OrderStatus,
  { title: string; description: string; icon: LucideIcon }
> = {
  menunggu_konfirmasi: {
    title: "Menunggu Konfirmasi",
    description: "Pesanan tercatat dan menunggu konfirmasi admin melalui WhatsApp.",
    icon: MessageCircle,
  },
  terjadwal_sangrai: {
    title: "Terjadwal Batch Sangrai",
    description: "Pembayaran terkonfirmasi, masuk antrean sangrai rutin Senin, Rabu, atau Jumat.",
    icon: CalendarCheck,
  },
  disangrai_dikemas: {
    title: "Disangrai & Dikemas",
    description: "Biji disangrai segar, digiling sesuai pilihan, lalu dikemas rapat.",
    icon: Flame,
  },
  dikirim_selesai: {
    title: "Dikirim / Selesai",
    description: "Pesanan telah diserahkan ke kurir sesuai metode pengiriman pilihan Anda.",
    icon: Truck,
  },
};

export default function StatusTimeline({ order }: { order: SavedOrder }) {
  const rawIndex = ORDER_STATUS_ORDER.indexOf(order.status);
  const activeIndex = rawIndex >= 0 ? rawIndex : 0;
  const timelineProgress = activeIndex / (ORDER_STATUS_ORDER.length - 1);

  return (
    <div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.p
          key={order.status}
          initial={{ y: 6, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -6, opacity: 0 }}
          aria-live="polite"
          className="sr-only"
        >
          Status aktif: {STATUS_DETAILS[ORDER_STATUS_ORDER[activeIndex]].title}
        </motion.p>
      </AnimatePresence>

      <div className="relative mt-5 hidden md:grid md:grid-cols-4 md:gap-3">
        <div
          aria-hidden="true"
          className="absolute left-[12.5%] right-[12.5%] top-[18px] h-[2px] origin-left bg-sand-border"
        />
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={{ scaleX: timelineProgress }}
          transition={{ type: "spring", stiffness: 180, damping: 26 }}
          className="absolute left-[12.5%] right-[12.5%] top-[18px] h-[2px] origin-left bg-gradient-to-r from-espresso to-caramel"
        />
        {ORDER_STATUS_ORDER.map((status, index) => (
          <TimelineStep
            key={status}
            status={status}
            index={index}
            activeIndex={activeIndex}
            order={order}
            desktop
          />
        ))}
      </div>

      <div className="mt-5 flex flex-col md:hidden">
        {ORDER_STATUS_ORDER.map((status, index) => (
          <TimelineStep
            key={status}
            status={status}
            index={index}
            activeIndex={activeIndex}
            order={order}
          />
        ))}
      </div>
    </div>
  );
}

function TimelineStep({
  status,
  index,
  activeIndex,
  order,
  desktop = false,
}: {
  status: OrderStatus;
  index: number;
  activeIndex: number;
  order: SavedOrder;
  desktop?: boolean;
}) {
  const detail = STATUS_DETAILS[status];
  const StatusIcon = detail.icon;
  const completed = index < activeIndex;
  const active = index === activeIndex;
  const historyEntry = order.statusHistory.find((entry) => entry.status === status);
  const segmentDone = index < activeIndex;

  if (desktop) {
    return (
      <div
        aria-current={active ? "step" : undefined}
        className={`relative flex flex-col rounded-xl border p-3 md:border-0 md:p-2 ${
          active
            ? "border-caramel/60 bg-sand/40"
            : completed
              ? "border-sand-border"
              : "border-sand-border/70"
        }`}
      >
        <motion.div
          initial={active ? { scale: 0.85 } : false}
          animate={active ? { scale: [0.85, 1.12, 1] } : { scale: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className={`relative z-10 grid h-9 w-9 place-items-center rounded-full ${
            active
              ? "bg-caramel text-surface ring-4 ring-caramel/15"
              : completed
                ? "bg-espresso text-surface"
                : "bg-sand text-taupe"
          }`}
        >
          {active && activeIndex < 3 && (
            <motion.span
              aria-hidden="true"
              animate={{ scale: [1, 1.45, 1], opacity: [0.6, 0, 0.6] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 rounded-full bg-caramel/25"
            />
          )}
          {active && activeIndex === 3 ? (
            <Check className="relative z-10 h-4 w-4" strokeWidth={1.5} />
          ) : (
            <StatusIcon className="relative z-10 h-4 w-4" strokeWidth={1.5} />
          )}
        </motion.div>
        <TimelineText detail={detail} active={active} completed={completed} historyEntry={historyEntry} />
      </div>
    );
  }

  return (
    <div
      aria-current={active ? "step" : undefined}
      className="flex items-stretch"
    >
      <div className="flex w-9 shrink-0 flex-col items-center">
        <motion.div
          initial={active ? { scale: 0.85 } : false}
          animate={active ? { scale: [0.85, 1.12, 1] } : { scale: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className={`relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full ${
            active
              ? "bg-caramel text-surface ring-4 ring-caramel/15"
              : completed
                ? "bg-espresso text-surface"
                : "bg-sand text-taupe"
          }`}
        >
          {active && activeIndex < 3 && (
            <motion.span
              aria-hidden="true"
              animate={{ scale: [1, 1.45, 1], opacity: [0.6, 0, 0.6] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 rounded-full bg-caramel/25"
            />
          )}
          {active && activeIndex === 3 ? (
            <Check className="relative z-10 h-4 w-4" strokeWidth={1.5} />
          ) : (
            <StatusIcon className="relative z-10 h-4 w-4" strokeWidth={1.5} />
          )}
        </motion.div>
        {index < ORDER_STATUS_ORDER.length - 1 && (
          <div className="relative my-1 w-[2.5px] flex-1 bg-sand-border">
            <motion.div
              initial={false}
              animate={{ scaleY: segmentDone ? 1 : 0 }}
              transition={{ type: "spring", stiffness: 180, damping: 26 }}
              className="absolute inset-0 origin-top bg-gradient-to-b from-espresso to-caramel"
            />
          </div>
        )}
      </div>
      <div className={index === ORDER_STATUS_ORDER.length - 1 ? "flex-1 pb-0" : "flex-1 pb-3"}>
        <div className={`min-h-[92px] rounded-xl border px-3.5 py-3 ${
          active
            ? "border-caramel/60 bg-sand/40"
            : completed
              ? "border-sand-border"
              : "border-sand-border/70"
        }`}>
          <TimelineText detail={detail} active={active} completed={completed} historyEntry={historyEntry} />
        </div>
      </div>
    </div>
  );
}

function TimelineText({
  detail,
  active,
  completed,
  historyEntry,
}: {
  detail: { title: string; description: string };
  active: boolean;
  completed: boolean;
  historyEntry?: { timestamp: string };
}) {
  return (
    <div>
      <p className={`text-xs font-bold ${active || completed ? "text-ink" : "text-taupe"}`}>
        {detail.title}
      </p>
      <p className="mt-1 text-[11px] leading-4 text-taupe">{detail.description}</p>
      {historyEntry && (
        <p className="mt-1 text-[10px] tabular-nums text-taupe">
          {formatOrderDateTime(historyEntry.timestamp)}
        </p>
      )}
    </div>
  );
}
