import { motion } from "framer-motion";
import { MessageCircle, PackageSearch } from "lucide-react";
import { buildWhatsAppUrl, formatStatusWhatsAppMessage } from "../../utils/whatsapp";

type Props = {
  code: string;
  onReset: () => void;
};

export default function StatusNotFound({ code, onReset }: Props) {
  return (
    <motion.div
      key={`not-found-${code}`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="mt-6 rounded-2xl border border-sand-border bg-surface p-6 text-center"
    >
      <PackageSearch className="mx-auto h-9 w-9 text-coffee" strokeWidth={1.5} />
      <p className="mt-3 font-semibold text-ink">
        Kode pesanan <span className="tabular-nums">{code}</span> tidak ditemukan di browser ini.
      </p>
      <p className="mt-2 text-sm text-taupe">
        Data MVP hanya tersimpan di browser tempat checkout dilakukan.
      </p>
      <div className="mt-4 flex flex-col justify-center gap-2 sm:flex-row">
        <a
          href={buildWhatsAppUrl(
            formatStatusWhatsAppMessage({
              orderCode: code,
              statusLabel: "Menunggu Konfirmasi",
              items: [],
              subtotal: 0,
              customer: { name: "-", phone: "-", address: "-", shippingMethod: "-" },
            }),
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-espresso px-4 text-sm font-semibold text-surface hover:bg-coffee"
        >
          <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
          Tanya Admin via WhatsApp
        </a>
        <button
          type="button"
          onClick={onReset}
          className="min-h-[44px] rounded-lg border border-sand-border bg-surface px-4 text-sm font-semibold text-ink"
        >
          Tampilkan Semua / Reset
        </button>
      </div>
    </motion.div>
  );
}
