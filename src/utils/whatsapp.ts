import { BRAND } from "../config/brand";
import { formatRupiah } from "../components/utils/format";
import type { CartItem, ShippingForm } from "../reducers/Reducer";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function formatCheckoutWhatsAppMessage(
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
    "Ongkir: dikonfirmasi setelah pesanan masuk",
    `Pengiriman: ${shipping.shipping}`,
    "",
    `Penerima: ${shipping.name.trim()}`,
    `WhatsApp: ${shipping.phone.trim()}`,
    `Alamat: ${shipping.address.trim()}`,
  ].join("\n");
}

type StatusWhatsAppItem = {
  name: string;
  size: string;
  grinding: string;
  qty: number;
  subtotal: number;
};

type StatusWhatsAppCustomer = {
  name: string;
  phone: string;
  address: string;
  shippingMethod: string;
};

export function formatStatusWhatsAppMessage(input: {
  orderCode: string;
  statusLabel: string;
  items: StatusWhatsAppItem[];
  subtotal: number;
  customer: StatusWhatsAppCustomer;
}): string {
  const itemSummary = input.items
    .map(
      (item) =>
        `- ${item.name} (${item.size}, ${item.grinding}) x${item.qty} - ${formatRupiah(item.subtotal)}`,
    )
    .join("\n");

  return [
    "Halo Nalar Roastery, saya ingin menanyakan pesanan:",
    "",
    `Kode Pesanan: ${input.orderCode}`,
    `Status: ${input.statusLabel}`,
    "",
    itemSummary,
    "",
    `Subtotal: ${formatRupiah(input.subtotal)}`,
    `Penerima: ${input.customer.name}`,
    `WhatsApp: ${input.customer.phone}`,
    `Alamat: ${input.customer.address}`,
    `Pengiriman: ${input.customer.shippingMethod}`,
  ].join("\n");
}
