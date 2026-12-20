import { Minus, Plus, Trash2 } from "lucide-react";
import type { Dispatch } from "react";
import Gayo from "../../assets/img/gayo_pantan_musara.jpeg";
import Kintamani from "../../assets/img/kintamani_catur.jpeg";
import Toraja from "../../assets/img/toraja_sapan.jpeg";
import Flores from "../../assets/img/flores_bajawa.jpeg";
import type { CartAction, CartState } from "../../reducers/Reducer";
import { formatRupiah } from "../utils/format";
import { AnimatePresence, motion } from "framer-motion";

type Props = {
  cart: CartState;
  dispatch: Dispatch<CartAction>;
  onCheckout: () => void;
};

const productImages: Record<string, string> = {
  "gayo-pantan-musara": Gayo,
  "kintamani-catur": Kintamani,
  "toraja-sapan": Toraja,
  "flores-bajawa": Flores,
};

export default function CartItemsStep({ cart, dispatch, onCheckout }: Props) {
  const selectedItems = cart.items.filter((item) =>
    cart.selectedIds.includes(item.id),
  );
  const subtotal = selectedItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  const allSelected =
    cart.items.length > 0 &&
    selectedItems.length === cart.items.length;

  const getImage = (id: string) => {
    const key = Object.keys(productImages).find((itemId) =>
      id.startsWith(itemId),
    );
    return key ? productImages[key] : Gayo;
  };

  return (
    <>
      <label className="flex shrink-0 items-center gap-2 border-b border-sand-border px-4 py-2.5 text-sm font-medium text-ink sm:px-5">
        <input
          type="checkbox"
          checked={allSelected}
          onChange={() => dispatch({ type: "TOGGLE_SELECT_ALL" })}
          className="size-4 accent-coffee"
        />
        Pilih semua ({selectedItems.length}/{cart.items.length})
      </label>

      <section className="drawer-list px-3 py-2 sm:px-4" tabIndex={0}>
        {cart.items.length === 0 ? (
          <div className="grid h-full place-items-center text-sm text-taupe">
            Keranjang masih kosong
          </div>
        ) : (
          <div className="divide-y divide-sand-border">
            <AnimatePresence initial={false}>
            {cart.items.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, height: 0, scale: 0.98 }}
                transition={{ duration: 0.18 }}
                className="py-3"
              >
                <div className="flex items-start gap-2.5">
                  <input
                    type="checkbox"
                    checked={cart.selectedIds.includes(item.id)}
                    onChange={() =>
                      dispatch({ type: "TOGGLE_SELECT", payload: item.id })
                    }
                    className="mt-1 size-4 shrink-0 accent-coffee"
                    aria-label={`Pilih ${item.name}`}
                  />
                  <img
                    src={getImage(item.id)}
                    alt={item.name}
                    className="h-16 w-16 shrink-0 rounded-md object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-bold text-ink">{item.name}</h3>
                        <p className="text-[11px] text-taupe">
                          Ukuran {item.size} - {item.grinding}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          dispatch({ type: "REMOVE", payload: item.id })
                        }
                        className="grid size-10 place-items-center rounded-md text-taupe hover:bg-sand hover:text-coffee"
                        aria-label={`Hapus ${item.name}`}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <div>
                        <strong className="text-sm tabular-nums text-espresso">
                          {formatRupiah(item.price * item.quantity)}
                        </strong>
                        {item.quantity > 1 && (
                          <p className="text-[10px] text-taupe">
                            {formatRupiah(item.price)} / item
                          </p>
                        )}
                      </div>
                      <div className="flex h-10 items-center overflow-hidden rounded-md border border-sand-border">
                        <button
                          type="button"
                          onClick={() =>
                            dispatch({ type: "DECREASE", payload: item.id })
                          }
                          className="grid size-10 place-items-center text-taupe"
                          aria-label={`Kurangi ${item.name}`}
                        >
                          <Minus size={13} />
                        </button>
                        <span className="grid h-10 min-w-10 place-items-center border-x border-sand-border text-xs font-semibold tabular-nums text-ink">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            dispatch({ type: "INCREASE", payload: item.id })
                          }
                          className="grid size-10 place-items-center text-taupe"
                          aria-label={`Tambah ${item.name}`}
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
            </AnimatePresence>
          </div>
        )}
      </section>

      <footer className="drawer-footer shrink-0 border-t border-sand-border bg-surface px-4 py-3 sm:px-5">
        <div className="flex items-center justify-between">
          <span className="text-sm text-espresso">Subtotal</span>
          <motion.strong
            key={subtotal}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.16 }}
            className="text-base tabular-nums text-espresso"
          >
            {formatRupiah(subtotal)}
          </motion.strong>
        </div>
        <p className="mt-1 text-[11px] text-taupe">Ongkir belum dikonfirmasi</p>
        <button
          type="button"
          disabled={selectedItems.length === 0}
          onClick={onCheckout}
          className="mt-3 h-11 w-full rounded-md bg-espresso px-4 text-sm font-bold text-surface disabled:cursor-not-allowed disabled:opacity-40"
        >
          Lanjut ke Checkout
        </button>
      </footer>
    </>
  );
}
