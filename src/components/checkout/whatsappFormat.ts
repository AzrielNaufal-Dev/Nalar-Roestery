import type { CartItem, ShippingForm } from "../../reducers/Reducer";
import { formatRupiah } from "../utils/format";

export function formatWhatsAppMessage(
  items: CartItem[],
  shipping: ShippingForm,
  subtotal: number,
): string {
  return [
    "Halo Nalar Roastery, saya ingin memesan:",
    "",
    ...items.map(
      (item) =>
        `- ${item.name} (${item.size}, ${item.grinding}) x${item.quantity} - ${formatRupiah(item.price * item.quantity)}`,
    ),
    "",
    `Subtotal: ${formatRupiah(subtotal)}`,
    `Ongkir: dikonfirmasi setelah pesanan masuk`,
    `Pengiriman: ${shipping.shipping}`,
    "",
    `Penerima: ${shipping.name.trim()}`,
    `WhatsApp: ${shipping.phone.trim()}`,
    `Alamat: ${shipping.address.trim()}`,
  ].join("\n");
}
