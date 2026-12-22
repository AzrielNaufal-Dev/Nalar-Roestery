import { formatRupiah } from "../utils/format";
import type { SavedOrder } from "../utils/orders";

export default function StatusSummary({ order }: { order: SavedOrder }) {
  return (
    <div className="mt-5 grid gap-4 md:grid-cols-2">
      <div className="rounded-xl border border-sand-border p-4">
        <h3 className="font-display text-sm font-bold text-ink">Ringkasan Item</h3>
        <div className="mt-2 divide-y divide-sand-border">
          {order.items.map((item) => (
            <div key={item.id} className="flex justify-between gap-3 py-2.5">
              <div>
                <p className="text-sm font-semibold text-ink">{item.name}</p>
                <p className="text-xs text-taupe">
                  {item.size} - {item.grinding} ×{item.qty}
                </p>
              </div>
              <strong className="text-sm tabular-nums text-espresso">
                {formatRupiah(item.subtotal)}
              </strong>
            </div>
          ))}
        </div>
        <div className="mt-2 flex justify-between border-t border-sand-border pt-3 text-sm">
          <span className="text-taupe">Subtotal</span>
          <strong className="tabular-nums text-espresso">
            {formatRupiah(order.subtotal)}
          </strong>
        </div>
        <p className="mt-2 text-xs text-taupe">Ongkir dikonfirmasi melalui WhatsApp.</p>
      </div>

      <div className="rounded-xl border border-sand-border p-4 text-sm">
        <h3 className="font-display text-sm font-bold text-ink">Pengiriman</h3>
        <div className="mt-3 space-y-2">
          <p><span className="text-taupe">Penerima:</span> <strong className="text-ink">{order.customer.name}</strong></p>
          <p><span className="text-taupe">No. WA:</span> <span className="tabular-nums text-ink">{order.customer.phone}</span></p>
          <p><span className="text-taupe">Alamat:</span> <span className="text-ink">{order.customer.address}</span></p>
          <p><span className="text-taupe">Metode:</span> <span className="text-ink">{order.customer.shippingMethod}</span></p>
        </div>
      </div>
    </div>
  );
}
