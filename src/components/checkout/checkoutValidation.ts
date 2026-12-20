import type { ShippingForm } from "../../reducers/Reducer";

export type ShippingErrors = Partial<Record<keyof ShippingForm, string>>;

export function normalizeIndonesianPhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("62")) return digits;
  if (digits.startsWith("0")) return `62${digits.slice(1)}`;
  return digits;
}

export function validateShipping(shipping: ShippingForm): ShippingErrors {
  const errors: ShippingErrors = {};
  const name = shipping.name.trim();
  const address = shipping.address.trim();
  const normalizedPhone = normalizeIndonesianPhone(shipping.phone);

  if (name.length < 2) {
    errors.name = "Nama penerima minimal 2 karakter.";
  }
  if (!normalizedPhone.startsWith("62") ||
      normalizedPhone.length < 10 ||
      normalizedPhone.length > 15) {
    errors.phone = "Masukkan nomor WhatsApp Indonesia yang valid.";
  }
  if (address.length < 10) {
    errors.address = "Alamat lengkap minimal 10 karakter.";
  }
  if (!shipping.shipping) {
    errors.shipping = "Pilih metode pengiriman.";
  }

  return errors;
}
