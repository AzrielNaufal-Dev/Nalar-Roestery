import { ChevronDown } from "lucide-react";
import { useState, type Dispatch, type FormEvent } from "react";
import type { CartAction, CartState } from "../../reducers/Reducer";
import { formatRupiah } from "../utils/format";
import {
  validateShipping,
  type ShippingErrors,
} from "./checkoutValidation";

type Props = {
  cart: CartState;
  dispatch: Dispatch<CartAction>;
  subtotal: number;
  onSubmit: () => void;
  onInputFocus?: () => void;
};

export default function ShippingFormStep({
  cart,
  dispatch,
  subtotal,
  onSubmit,
  onInputFocus,
}: Props) {
  const [errors, setErrors] = useState<ShippingErrors>({});

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors = validateShipping(cart.shipping);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) onSubmit();
  };

  const updateField = (
    field: "name" | "phone" | "address" | "shipping",
    value: string,
  ) => {
    dispatch({
      type: "UPDATE_SHIPPING",
      payload: { [field]: value },
    });
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
  };

  const fieldClass =
    "mt-1.5 w-full rounded-md border border-[#bbaa98] bg-white px-3 text-sm text-ink placeholder:text-taupe/80 outline-none focus:border-coffee focus:ring-2 focus:ring-coffee/15";

  return (
    <>
      <section className="drawer-list px-4 py-4 sm:px-5">
        <p className="mb-4 text-xs text-taupe">
          Detail Pengiriman - mode simulasi MVP
        </p>
        <form id="shipping-form" className="space-y-3" onSubmit={submit}>
          <label className="block text-sm font-semibold text-ink">
            Nama Penerima
            <input
              value={cart.shipping.name}
              onFocus={onInputFocus}
              onChange={(event) => updateField("name", event.target.value)}
              onBlur={() =>
                setErrors((current) => ({
                  ...current,
                  name: validateShipping(cart.shipping).name,
                }))
              }
              aria-invalid={Boolean(errors.name)}
              placeholder="Masukkan nama lengkap"
              className={`${fieldClass} h-11`}
            />
            {errors.name && (
              <span className="mt-1 block text-xs font-normal text-red-700">
                {errors.name}
              </span>
            )}
          </label>

          <label className="block text-sm font-semibold text-ink">
            No. WhatsApp
            <input
              type="tel"
              value={cart.shipping.phone}
              onFocus={onInputFocus}
              onChange={(event) => updateField("phone", event.target.value)}
              onBlur={() =>
                setErrors((current) => ({
                  ...current,
                  phone: validateShipping(cart.shipping).phone,
                }))
              }
              aria-invalid={Boolean(errors.phone)}
              placeholder="Contoh: 081234567890"
              className={`${fieldClass} h-11`}
            />
            {errors.phone && (
              <span className="mt-1 block text-xs font-normal text-red-700">
                {errors.phone}
              </span>
            )}
          </label>

          <label className="block text-sm font-semibold text-ink">
            Alamat Lengkap
            <textarea
              rows={3}
              value={cart.shipping.address}
              onFocus={onInputFocus}
              onChange={(event) => updateField("address", event.target.value)}
              onBlur={() =>
                setErrors((current) => ({
                  ...current,
                  address: validateShipping(cart.shipping).address,
                }))
              }
              aria-invalid={Boolean(errors.address)}
              placeholder="Nama jalan, nomor rumah, kelurahan, kota"
              className={`${fieldClass} resize-none py-2.5`}
            />
            {errors.address && (
              <span className="mt-1 block text-xs font-normal text-red-700">
                {errors.address}
              </span>
            )}
          </label>

          <label className="block text-sm font-semibold text-ink">
            Pengiriman
            <div className="relative mt-1.5">
              <select
                value={cart.shipping.shipping}
                onFocus={onInputFocus}
                onChange={(event) =>
                  updateField("shipping", event.target.value)
                }
                className="h-11 w-full appearance-none rounded-md border border-[#bbaa98] bg-white px-3 pr-10 text-sm text-ink outline-none focus:border-coffee focus:ring-2 focus:ring-coffee/15"
              >
                <option>Kurir Instan (GoSend/Grab)</option>
                <option>Kurir Reguler</option>
                <option>Ambil di Toko</option>
              </select>
              <ChevronDown
                size={18}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-taupe"
              />
            </div>
          </label>
        </form>
      </section>

      <footer className="drawer-footer shrink-0 border-t border-sand-border bg-surface px-4 py-3 sm:px-5">
        <div className="space-y-1 text-sm">
          <div className="flex justify-between">
            <span className="text-taupe">Subtotal</span>
            <strong className="tabular-nums text-espresso">
              {formatRupiah(subtotal)}
            </strong>
          </div>
          <div className="flex justify-between">
            <span className="text-taupe">Ongkir</span>
            <span className="text-xs text-taupe">
              Dikonfirmasi via WhatsApp
            </span>
          </div>
        </div>
        <button
          type="submit"
          form="shipping-form"
          className="mt-3 h-11 w-full rounded-md bg-espresso px-4 text-sm font-bold text-surface"
        >
          Buat Pesanan
        </button>
      </footer>
    </>
  );
}
