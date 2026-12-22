import type { CartItem, ShippingForm } from "../../reducers/Reducer";
import { formatRupiah } from "../utils/format";

export const ADMIN_WHATSAPP_NUMBER = "628883838694";

export function formatWhatsAppMessage(
  items: CartItem[],
  shipping: ShippingForm,
  subtotal: number,
  orderCode?: string,
): string {
  return [
    "Halo Nalar Roastery, saya ingin memesan:",
    "",
    ...(orderCode ? [`Kode Pesanan: ${orderCode}`, ""] : []),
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
