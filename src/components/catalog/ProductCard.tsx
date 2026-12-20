import gayoPantanMusara from "../../assets/img/gayo_pantan_musara.jpeg";
import kintamaniCatur from "../../assets/img/kintamani_catur.jpeg";
import torajaSapan from "../../assets/img/toraja_sapan.jpeg";
import floresBajawa from "../../assets/img/flores_bajawa.jpeg";
import { formatRupiah } from "../utils/format";
import { Plus } from "lucide-react";
import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import type { Dispatch } from "react";
import type { CartAction, CartState } from "../../reducers/Reducer";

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
}: ProductCardProps) {
  const { dispatch } = useOutletContext<CatalogContext>();
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});
  const [selectedGrinding, setSelectedGrinding] = useState<Record<string, string>>({});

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
    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 px-6 md:px-12 pb-12">
      {products.map((item) => {
        const selectedSize = selectedSizes[item.id] ?? "200g";
        const selectedGrind = selectedGrinding[item.id] ?? "Biji Utuh";
        const selectedPrice = item.prices[selectedSize as keyof typeof item.prices];
        return (
        <li
          key={item.id}
          className="overflow-hidden rounded-xl border border-sand-border bg-surface shadow-[0_8px_24px_rgba(46,45,43,0.08)]"
        >
          <div className="h-52 overflow-hidden bg-sand">
            <img
              src={productImages[item.id]}
              alt={item.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-4">
            <h3 className="font-display text-base font-bold text-ink">{item.name}</h3>

            <div className="mt-1.5 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-sand px-2 py-0.5 text-[10px] font-semibold text-coffee">
                {item.origin}
              </span>
              <span className="rounded-full bg-caramel px-2 py-0.5 text-[10px] font-semibold text-surface">
                {item.roast}
              </span>
            </div>

            <p className="mt-2 text-xs text-taupe">
              <span>{item.tasting.join(", ")}</span>
            </p>

            <p className="mt-3 flex items-baseline gap-1.5">
              <strong className="text-lg text-espresso">
                <data value={selectedPrice}>
                  {formatRupiah(selectedPrice)}
                </data>
              </strong>
              <span className="text-xs text-taupe">({selectedSize})</span>
            </p>

            <p className="mt-3 text-xs font-semibold text-ink">Ukuran:</p>
            <div className="mt-1.5 flex gap-1.5">
              {Object.keys(item.prices).map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSizes((current) => ({ ...current, [item.id]: size }))}
                  className={`rounded-md border px-2 py-1 text-xs transition-colors cursor-pointer ${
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
                  className={`rounded-md border px-2 py-1 text-[10px] transition-colors cursor-pointer ${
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
                onClick={() =>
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
                }
                className="flex w-full items-center justify-center gap-2 rounded-md bg-coffee px-3 py-2 text-sm font-semibold text-surface transition-colors hover:bg-espresso cursor-pointer"
              >
                <Plus size={16} /> Keranjang
              </button>
            </div>
          </div>
        </li>
        );
      })}
    </ul>
  );
}
