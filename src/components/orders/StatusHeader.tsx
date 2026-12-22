import { CalendarCheck, Info } from "lucide-react";
import { motion } from "framer-motion";
import { BRAND } from "../../config/brand";

export default function StatusHeader() {
  return (
    <header>
      <span className="block overflow-hidden">
        <motion.h1
          initial={{ y: "105%" }}
          animate={{ y: "0%" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-3xl font-bold text-ink md:text-4xl"
        >
          Status Pesanan
        </motion.h1>
      </span>
      <motion.p
        initial={{ y: 12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.28, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="mt-2 text-sm text-taupe md:text-base"
      >
        Pantau perjalanan sangrai hingga pengiriman kopimu.
      </motion.p>
      <motion.div
        initial={{ y: 12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.28, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
        className="mt-4 flex items-start gap-2 text-sm text-taupe"
      >
        <CalendarCheck className="mt-0.5 h-4 w-4 shrink-0 text-coffee" strokeWidth={1.5} />
        <span>Jadwal Sangrai: {BRAND.roastSchedule} · {BRAND.location}</span>
      </motion.div>
      <motion.div
        initial={{ y: 12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.28, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="mt-6 flex items-start gap-2.5 rounded-xl border border-sand-border bg-sand/70 px-4 py-3 text-xs text-taupe sm:text-sm"
      >
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-coffee" strokeWidth={1.5} />
        <p>
          Simulasi MVP — riwayat pesanan tersimpan di browser ini tanpa database.
          Untuk pembaruan resmi dan konfirmasi ongkir, hubungi admin melalui WhatsApp.
        </p>
      </motion.div>
    </header>
  );
}
