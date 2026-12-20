import type { Dispatch } from "react";
import type { CartAction, CartState } from "../../reducers/Reducer";
import { formatRupiah } from "../utils/format";
import { validateShipping } from "./checkoutValidation";
import { formatWhatsAppMessage } from "./whatsappFormat";

type Props = {
  cart: CartState;
  dispatch: Dispatch<CartAction>;
  subtotal: number;
  selectedItems: CartState["items"];
  onClose: () => void;
};

export default function OrderSummaryStep({
  cart,
  dispatch,
  subtotal,
  selectedItems,
  onClose,
}: Props) {
  const valid =
    selectedItems.length > 0 &&
    Object.keys(validateShipping(cart.shipping)).length === 0;
  const text = formatWhatsAppMessage(
    selectedItems,
    cart.shipping,
    subtotal,
  );

  return (
    <>
      <section className="drawer-list px-4 py-4 sm:px-5">
        <div className="rounded-lg border border-sand-border bg-white p-3">
          {selectedItems.map((item) => (
            <div
              key={item.id}
              className="flex justify-between gap-3 border-b border-sand-border py-2 last:border-0"
            >
              <div>
                <p className="text-sm font-bold text-ink">{item.name}</p>
                <p className="text-[11px] text-taupe">
                  {item.size} - {item.grinding} x{item.quantity}
                </p>
              </div>
              <strong className="text-sm tabular-nums text-espresso">
                {formatRupiah(item.price * item.quantity)}
              </strong>
            </div>
          ))}
        </div>

        <div className="mt-3 space-y-2 rounded-lg border border-sand-border p-3 text-sm">
          <div>
            <p className="text-[11px] text-taupe">Penerima</p>
            <p className="font-semibold text-ink">
              {cart.shipping.name || "-"}
            </p>
            <p className="text-xs text-taupe">{cart.shipping.phone || "-"}</p>
          </div>
          <div>
            <p className="text-[11px] text-taupe">Alamat Lengkap</p>
            <p className="text-xs text-ink">{cart.shipping.address || "-"}</p>
          </div>
          <div>
            <p className="text-[11px] text-taupe">Pengiriman</p>
            <p className="text-xs text-ink">{cart.shipping.shipping}</p>
          </div>
        </div>
      </section>

      <footer className="drawer-footer shrink-0 border-t border-sand-border bg-surface px-4 py-3 sm:px-5">
        <div className="flex justify-between text-sm">
          <span className="text-taupe">Subtotal</span>
          <strong className="tabular-nums text-espresso">
            {formatRupiah(subtotal)}
          </strong>
        </div>
        <p className="mt-1 text-xs text-taupe">
          Ongkir dihitung dan dikonfirmasi melalui WhatsApp.
        </p>
        <a
          href={
            valid
              ? `https://wa.me/628883838694?text=${encodeURIComponent(text)}`
              : undefined
          }
          aria-disabled={!valid}
          tabIndex={valid ? 0 : -1}
          target="_blank"
          rel="noreferrer"
          onClick={(event) => {
            if (!valid) event.preventDefault();
          }}
          className={`mt-3 flex h-11 items-center justify-center rounded-md px-4 text-sm font-bold text-surface ${
            valid
              ? "bg-espresso"
              : "pointer-events-none cursor-not-allowed bg-espresso/40"
          }`}
        >
          Kirim ke WhatsApp
        </a>
        <button
          type="button"
          onClick={() => {
            dispatch({ type: "RESET_CART" });
            onClose();
          }}
          className="mt-2 h-10 w-full rounded-md border border-sand-border text-sm font-semibold text-ink"
        >
          Selesai / Kembali ke Katalog
        </button>
      </footer>
    </>
  );
}
