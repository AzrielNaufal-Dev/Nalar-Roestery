import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { PackageSearch } from "lucide-react";
import { ENABLE_DEMO_MODE } from "../../config/features";

type Props = { onCreateDemo: () => void };

export default function StatusEmptyState({ onCreateDemo }: Props) {
  return (
    <motion.div
      key="empty-state"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="mt-6 rounded-2xl border border-sand-border bg-surface p-6 text-center sm:p-10"
    >
      <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-sand text-coffee">
        <PackageSearch className="h-7 w-7" strokeWidth={1.5} />
      </div>
      <h2 className="mt-4 font-display text-xl font-bold text-ink">Belum Ada Pesanan Tersimpan</h2>
      <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-taupe">
        Pesanan yang kamu selesaikan dari keranjang akan tercatat otomatis di sini
        lengkap dengan kode pesanan dan tahapan sangrai.
      </p>
      <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-center">
        {ENABLE_DEMO_MODE && (
          <button
            type="button"
            onClick={onCreateDemo}
            className="relative min-h-[44px] overflow-hidden rounded-lg bg-espresso px-5 text-sm font-semibold text-surface"
          >
            <motion.span
              initial={{ scaleX: 0 }}
              whileHover={{ scaleX: 1 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 origin-left bg-caramel"
            />
            <motion.span whileTap={{ scale: 0.98 }} className="relative z-10">
              Coba Contoh Pesanan (Demo)
            </motion.span>
          </button>
        )}
        <Link
          to="/"
          className="flex min-h-[44px] items-center justify-center rounded-lg border border-sand-border px-5 text-sm font-semibold text-ink"
        >
          Lihat Katalog Kopi
        </Link>
      </div>
    </motion.div>
  );
}
