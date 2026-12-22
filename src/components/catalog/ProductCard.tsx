import gayoPantanMusara from "../../assets/img/gayo_pantan_musara.jpeg";
import kintamaniCatur from "../../assets/img/kintamani_catur.jpeg";
import torajaSapan from "../../assets/img/toraja_sapan.jpeg";
import floresBajawa from "../../assets/img/flores_bajawa.jpeg";
import { formatRupiah } from "../utils/format";
import { Check, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useOutletContext } from "react-router-dom";
import type { Dispatch } from "react";
import type { CartAction, CartState } from "../../reducers/Reducer";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ROAST_VALUES } from "../../config/roast";

type CatalogContext = {
  cart: CartState;
  dispatch: Dispatch<CartAction>;
};

type Coffee = {
  id: string;
  name: string;
  origin: string;
  roast: string;
  tasting: string[];
  prices: Record<string, number>;
  gilingan: string[];
};

type ProductCardProps = {
  products: Coffee[];
  onResetSearch: () => void;
  onAdded: (message: string) => void;
};

const productImages: Record<string, string> = {
  "gayo-pantan-musara": gayoPantanMusara,
  "kintamani-catur": kintamaniCatur,
  "toraja-sapan": torajaSapan,
  "flores-bajawa": floresBajawa,
};

export default function ProductCard({
  products,
  onResetSearch,
  onAdded,
}: ProductCardProps) {
  const { dispatch } = useOutletContext<CatalogContext>();
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});
  const [selectedGrinding, setSelectedGrinding] = useState<Record<string, string>>({});
  const [addedId, setAddedId] = useState<string | null>(null);
  const addedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (addedTimerRef.current) clearTimeout(addedTimerRef.current);
    },
    [],
  );

  if (products.length === 0) {
    return (
      <div className="mx-6 mb-12 grid min-h-48 place-items-center rounded-xl border border-sand-border bg-surface text-center md:mx-12">
        <div>
          <p className="font-semibold text-ink">Tidak ada kopi yang cocok.</p>
          <p className="mt-1 text-xs text-taupe">
            Coba kata kunci lain atau reset pencarian.
          </p>
          <button
            type="button"
            onClick={onResetSearch}
            className="mt-4 rounded-md border border-coffee px-4 py-2 text-sm font-semibold text-coffee hover:bg-sand"
          >
            Reset Pencarian
          </button>
        </div>
      </div>
    );
  }

  return (
    <LayoutGroup>
      <motion.ul
        layout
        className="grid grid-cols-1 gap-4 px-4 pb-12 sm:grid-cols-2 sm:gap-5 sm:px-6 lg:grid-cols-4 lg:gap-6 md:px-12"
      >
        <AnimatePresence initial={false}>
          {products.map((item) => {
        const selectedSize = selectedSizes[item.id] ?? "200g";
        const selectedGrind = selectedGrinding[item.id] ?? "Biji Utuh";
        const selectedPrice = item.prices[selectedSize as keyof typeof item.prices];
        return (
        <motion.li
          key={item.id}
          layout
          transition={{ type: "spring", stiffness: 320, damping: 30 }}
          className="h-full"
        >
          <article className="h-full overflow-hidden rounded-xl border border-sand-border bg-surface shadow-[0_8px_24px_rgba(46,45,43,0.08)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(46,45,43,0.14)] motion-reduce:transition-none">
          <div className="h-52 overflow-hidden bg-sand">
            <motion.img
              src={productImages[item.id]}
              alt={item.name}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="h-full w-full object-contain motion-reduce:transform-none"
            />
          </div>
          <div className="p-4">
            <h3 className="font-display text-base font-bold text-ink">{item.name}</h3>

            <div className="mt-1.5 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-sand px-2 py-0.5 text-[10px] font-semibold text-coffee">
                {item.origin}
              </span>
              <span className="rounded-full bg-caramel px-2 py-0.5 text-[10px] font-semibold text-surface">
                {item.id === "toraja-sapan" ? ROAST_VALUES.mediumDark : item.roast}
              </span>
            </div>

            <p className="mt-2 text-xs text-taupe">
              <span>{item.tasting.join(", ")}</span>
            </p>

            <p className="mt-3 flex items-baseline gap-1.5">
              <motion.strong
                key={selectedPrice}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18 }}
                className="text-lg tabular-nums text-espresso"
              >
                <data value={selectedPrice}>
                  {formatRupiah(selectedPrice)}
                </data>
              </motion.strong>
              <span className="text-xs text-taupe">({selectedSize})</span>
            </p>

            <p className="mt-3 text-xs font-semibold text-ink">Ukuran:</p>
            <div className="mt-1.5 flex gap-1.5">
              {Object.keys(item.prices).map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSizes((current) => ({ ...current, [item.id]: size }))}
                  className={`min-h-9 rounded-md border px-2 py-1 text-xs transition-colors active:scale-95 ${
                    selectedSize === size
                      ? "border-coffee bg-coffee text-surface"
                      : "border-sand-border bg-surface text-ink hover:border-coffee"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>

            <p className="mt-3 text-xs font-semibold text-ink">Gilingan:</p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {item.gilingan.map((grind) => (
                <button
                  type="button"
                  key={grind}
                  onClick={() => setSelectedGrinding((current) => ({ ...current, [item.id]: grind }))}
                  className={`min-h-9 rounded-md border px-2 py-1 text-[10px] transition-colors active:scale-95 ${
                    selectedGrind === grind
                      ? "border-coffee bg-sand text-coffee"
                      : "border-sand-border bg-surface text-taupe hover:border-coffee"
                  }`}
                >
                  {grind}
                </button>
              ))}
            </div>

            <div className="mt-4">
              <button
                type="button"
                onClick={() => {
                  dispatch({
                    type: "ADD",
                    payload: {
                      id: item.id,
                      name: item.name,
                      size: selectedSize,
                      grinding: selectedGrind,
                      price: selectedPrice,
                    },
                  })
                  setAddedId(item.id);
                  if (addedTimerRef.current) clearTimeout(addedTimerRef.current);
                  addedTimerRef.current = setTimeout(() => setAddedId(null), 1100);
                  onAdded(`${item.name} (${selectedSize}) masuk keranjang`);
                }}
                className={`flex h-11 w-full items-center justify-center gap-2 rounded-md px-3 text-sm font-semibold text-surface transition-colors ${
                  addedId === item.id
                    ? "bg-espresso"
                    : "bg-coffee hover:bg-espresso"
                }`}
              >
                {addedId === item.id ? (
                  <>
                    <Check size={16} /> Ditambahkan
                  </>
                ) : (
                  <>
                    <Plus size={16} /> Keranjang
                  </>
                )}
              </button>
            </div>
          </div>
          </article>
        </motion.li>
        );
      })}
        </AnimatePresence>
      </motion.ul>
    </LayoutGroup>
  );
}
