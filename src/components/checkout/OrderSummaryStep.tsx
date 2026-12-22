import { useState, type Dispatch } from "react";
import { Check, Copy } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import type { CartAction, CartState } from "../../reducers/Reducer";
import { formatRupiah } from "../utils/format";
import {
  cartItemsToSavedItems,
  generateOrderCode,
  getSavedOrders,
  saveOrder,
  type SavedOrder,
} from "../utils/orders";
import { validateShipping } from "./checkoutValidation";
import {
  ADMIN_WHATSAPP_NUMBER,
  formatWhatsAppMessage,
} from "./whatsappFormat";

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
  const navigate = useNavigate();
  const [orderCode] = useState(generateOrderCode);
  const [copied, setCopied] = useState(false);
  const valid =
    selectedItems.length > 0 &&
    Object.keys(validateShipping(cart.shipping)).length === 0;
  const text = formatWhatsAppMessage(
    selectedItems,
    cart.shipping,
    subtotal,
    orderCode,
  );

  const createSavedOrder = (whatsappSent: boolean): SavedOrder => {
    const now = new Date().toISOString();
    const existingOrder = getSavedOrders().find(
      (order) => order.orderCode === orderCode,
    );
    return {
      orderCode,
      createdAt: existingOrder?.createdAt ?? now,
      updatedAt: now,
      status: existingOrder?.status ?? "menunggu_konfirmasi",
      statusHistory: existingOrder?.statusHistory ?? [
        { status: "menunggu_konfirmasi", timestamp: now },
      ],
      whatsappSent: existingOrder?.whatsappSent ? true : whatsappSent,
      items: cartItemsToSavedItems(selectedItems),
      customer: {
        name: cart.shipping.name,
        phone: cart.shipping.phone,
        address: cart.shipping.address,
        shippingMethod: cart.shipping.shipping,
      },
      subtotal,
    };
  };

  const copyOrderCode = async () => {
    try {
      await navigator.clipboard.writeText(orderCode);
    } catch {
      // Clipboard can be unavailable in private or restricted browser contexts.
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  const finishOrder = () => {
    saveOrder(createSavedOrder(false));
    dispatch({ type: "RESET_CART" });
    onClose();
  };

  return (
    <>
      <section className="drawer-list px-4 py-4 sm:px-5">
        <div className="mb-3 flex items-center justify-between rounded-lg border border-sand-border bg-sand/50 px-3 py-2.5">
          <div>
            <p className="text-[11px] text-taupe">Kode Pesanan</p>
            <strong className="text-sm tabular-nums text-espresso">{orderCode}</strong>
          </div>
          <button
            type="button"
            onClick={copyOrderCode}
            className="flex h-9 items-center gap-1.5 rounded-md border border-sand-border bg-surface px-2.5 text-xs font-semibold text-coffee"
          >
            <AnimatePresence mode="wait" initial={false}>
              {copied ? (
                <motion.span
                  key="check"
                  initial={{ scale: 0.75, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.75, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="flex items-center gap-1.5"
                >
                  <Check className="h-4 w-4" />
                  Tersalin
                </motion.span>
              ) : (
                <motion.span
                  key="copy"
                  initial={{ scale: 0.75, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.75, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="flex items-center gap-1.5"
                >
                  <Copy className="h-4 w-4" />
                  Salin
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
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
              ? `https://wa.me/${ADMIN_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
              : undefined
          }
          aria-disabled={!valid}
          tabIndex={valid ? 0 : -1}
          target="_blank"
          rel="noreferrer"
          onClick={(event) => {
            if (!valid) event.preventDefault();
            if (valid) saveOrder(createSavedOrder(true));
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
          onClick={finishOrder}
          className="mt-2 h-10 w-full rounded-md border border-sand-border text-sm font-semibold text-ink"
        >
          Selesai / Kembali ke Katalog
        </button>
        {valid && (
          <button
            type="button"
            onClick={() => {
              saveOrder(createSavedOrder(false));
              dispatch({ type: "RESET_CART" });
              onClose();
              navigate(`/status-pesanan?code=${encodeURIComponent(orderCode)}`);
            }}
            className="mt-2 h-9 w-full text-sm font-semibold text-coffee"
          >
            Lihat Status Pesanan →
          </button>
        )}
      </footer>
    </>
  );
}
