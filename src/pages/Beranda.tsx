import banner from "../assets/img/banner.jpeg";
import RoastForm from "../components/catalog/RoastForm";
import RoastFilter from "../components/catalog/RoastFilter";
import ProductCard from "../components/catalog/ProductCard";
import coffees from "../data/coffees.json";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useOutletContext, useSearchParams } from "react-router-dom";
import type { CartState, CartAction } from "../reducers/Reducer";
import type { Dispatch } from "react";
import { Check, ShoppingCart } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import { formatRupiah } from "../components/utils/format";
import { ROAST_VALUES } from "../config/roast";

type CatalogContext = {
  cart: CartState;
  dispatch: Dispatch<CartAction>;
  openCart: () => void;
};

export default function Beranda() {
  const { cart, openCart } = useOutletContext<CatalogContext>();
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRoast, setSelectedRoast] = useState<string>(() => {
    const roastParam = searchParams.get("roast");
    if (
      roastParam === ROAST_VALUES.light ||
      roastParam === ROAST_VALUES.medium ||
      roastParam === ROAST_VALUES.dark
    ) {
      return roastParam;
    }
    return ROAST_VALUES.all;
  });
  const [toast, setToast] = useState("");
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const catalogRef = useRef<HTMLElement>(null);

  useEffect(
    () => () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    },
    [],
  );

  useEffect(() => {
    if (!searchParams.get("roast")) return;
    const timer = window.setTimeout(() => {
      catalogRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
    return () => window.clearTimeout(timer);
  }, [searchParams]);

  const showToast = (message: string) => {
    setToast(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(""), 1800);
  };

  const subtotal = cart.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  const cartCount = cart.items.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const searchedProducts = normalizedQuery
    ? coffees.filter((item) =>
        [item.name, item.origin, ...item.tasting]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery),
      )
    : [...coffees];

  const rankedProducts =
    selectedRoast === "Semua Kopi"
      ? searchedProducts
      : [...searchedProducts]
          .map((item, index) => ({
            item,
            index,
            matches: item.roast === selectedRoast,
          }))
          .sort((a, b) => {
            if (a.matches === b.matches) return a.index - b.index;
            return a.matches ? -1 : 1;
          })
          .map(({ item }) => item);

  return (
    <div className={`relative flex min-h-screen flex-col ${cartCount > 0 ? "pb-24 md:pb-8" : "pb-8"}`}>
      <section className="relative h-48 w-full shrink-0 overflow-hidden md:h-52 lg:h-44">
        <motion.img
          src={banner}
          alt="Nalar Roastery"
          initial={{ scale: 1.04 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="h-full w-full object-cover object-right"
        />

        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4e2f1e_0%,rgba(78,47,30,0.96)_58%,rgba(78,47,30,0.55)_78%,rgba(78,47,30,0)_100%)] md:bg-[linear-gradient(to_right,#5c2d16_0%,#5c2d16_48%,rgba(92,45,22,0.75)_70%,rgba(92,45,22,0)_100%)]" />

        <div className="absolute inset-0 z-10 flex h-full flex-col justify-center px-6 text-white md:px-12">
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="pb-3 text-3xl font-bold tracking-tighter md:pb-5 md:text-4xl xl:text-5xl"
          >
            Seduh Kopi dengan Nalar.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
            className="text-sm leading-relaxed text-stone-100 md:text-base"
          >
            Biji Kopi Specialty Lokal Nusantara. <br />
            Sangrai Segar, Pesan Instan via WhatsApp.
          </motion.p>
        </div>
      </section>

      <section>
        <div className="mx-4 my-4 flex flex-col items-stretch gap-4 sm:mx-6 md:mx-12 md:my-5 md:flex-row md:items-center md:justify-start md:gap-6">
          <RoastForm
            value={searchQuery}
            onChange={setSearchQuery}
          />
          <RoastFilter
            activeRoast={selectedRoast}
            onSelectRoast={setSelectedRoast}
          />
        </div>
      </section>

      <section ref={catalogRef} className="scroll-mt-20 bg-ivory">
        <ProductCard
          products={rankedProducts}
          onResetSearch={() => setSearchQuery("")}
          onAdded={(message) => showToast(message)}
        />
      </section>

      <AnimatePresence>
        {cartCount > 0 && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 30 }}
            className="fixed inset-x-3 bottom-3 z-30 flex items-center justify-between rounded-2xl border border-sand-border bg-surface px-3 py-3 shadow-[0_12px_32px_rgba(46,45,43,0.18)] md:hidden"
            style={{ bottom: "calc(12px + env(safe-area-inset-bottom))" }}
          >
            <div>
              <p className="text-xs text-taupe">
                {cartCount} item
              </p>
              <strong className="text-sm tabular-nums text-espresso">
                {formatRupiah(subtotal)}
              </strong>
            </div>
            <button
              type="button"
              onClick={openCart}
              className="flex h-11 items-center gap-2 rounded-xl bg-espresso px-4 text-sm font-bold text-surface"
            >
              <ShoppingCart className="h-4 w-4" />
              Lihat Keranjang
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className={`pointer-events-none fixed left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-espresso px-4 py-2.5 text-xs font-semibold text-surface shadow-lg ${
              cartCount > 0 ? "bottom-20" : "bottom-4"
            } md:bottom-4`}
            role="status"
          >
            <Check className="h-4 w-4" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
