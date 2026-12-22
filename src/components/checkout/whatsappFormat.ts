import type { CartItem, ShippingForm } from "../../reducers/Reducer";
import { BRAND } from "../../config/brand";
import {
  buildWhatsAppUrl,
  formatCheckoutWhatsAppMessage,
} from "../../utils/whatsapp";

export const ADMIN_WHATSAPP_NUMBER = BRAND.whatsappNumber;

export function formatWhatsAppMessage(
  items: CartItem[],
  shipping: ShippingForm,
  subtotal: number,
  orderCode?: string,
): string {
  return formatCheckoutWhatsAppMessage(items, shipping, subtotal, orderCode);
}

export { buildWhatsAppUrl };
