import type { FormEvent } from "react";
import { motion } from "framer-motion";
import { Search, X } from "lucide-react";

type Props = {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (event: FormEvent) => void;
};

export default function StatusSearch({ value, onChange, onSubmit }: Props) {
  return (
    <motion.form
      initial={{ y: 12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.28, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
      onSubmit={onSubmit}
      className="mt-5 flex flex-col gap-2.5 sm:flex-row"
    >
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-taupe" strokeWidth={1.5} />
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Masukkan kode pesanan (mis. NLR-DEMO-01)"
          className="h-11 w-full rounded-lg border border-sand-border bg-surface pl-10 pr-12 text-sm text-ink outline-none transition-colors focus:border-coffee"
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            aria-label="Bersihkan pencarian"
            className="absolute right-0.5 top-1/2 grid min-h-[44px] min-w-[44px] -translate-y-1/2 place-items-center rounded-full text-taupe hover:bg-sand"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        )}
      </div>
      <button
        type="submit"
        className="h-11 min-h-[44px] rounded-lg bg-espresso px-5 text-sm font-semibold text-surface hover:bg-coffee"
      >
        Cari
      </button>
    </motion.form>
  );
}
