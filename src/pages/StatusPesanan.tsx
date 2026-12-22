import { useRef, useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  CalendarCheck,
  Check,
  Copy,
  Flame,
  Info,
  MessageCircle,
  PackageSearch,
  RotateCcw,
  Search,
  Trash2,
  Truck,
  X,
  ArrowRight,
} from "lucide-react";
import { formatRupiah } from "../components/utils/format";
import {
  advanceOrderStatus,
  createDemoOrder,
  deleteSavedOrder,
  formatOrderDateTime,
  getSavedOrders,
  ORDER_STATUS_LABELS,
  ORDER_STATUS_ORDER,
  resetOrderStatus,
  saveOrder,
  type OrderStatus,
  type SavedOrder,
} from "../components/utils/orders";
import { ADMIN_WHATSAPP_NUMBER } from "../components/checkout/whatsappFormat";

const STATUS_DETAILS: Record<
  OrderStatus,
  { title: string; description: string; icon: typeof Info }
> = {
  menunggu_konfirmasi: {
    title: "Menunggu Konfirmasi",
    description: "Pesanan tercatat dan menunggu konfirmasi admin melalui WhatsApp.",
    icon: MessageCircle,
  },
  terjadwal_sangrai: {
    title: "Terjadwal Batch Sangrai",
    description: "Pembayaran terkonfirmasi, masuk antrean sangrai rutin Senin, Rabu, atau Jumat.",
    icon: CalendarCheck,
  },
  disangrai_dikemas: {
    title: "Disangrai & Dikemas",
    description: "Biji disangrai segar, digiling sesuai pilihan, lalu dikemas rapat.",
    icon: Flame,
  },
  dikirim_selesai: {
    title: "Dikirim / Selesai",
    description: "Pesanan telah diserahkan ke kurir sesuai metode pengiriman pilihan Anda.",
    icon: Truck,
  },
};

export default function StatusPesanan() {
  const [searchParams] = useSearchParams();
  const initialCode = searchParams.get("code")?.trim() ?? "";
  const [orders, setOrders] = useState<SavedOrder[]>(getSavedOrders);
  const [searchValue, setSearchValue] = useState(initialCode);
  const [activeCode, setActiveCode] = useState<string | null>(() => {
    if (initialCode) {
      const found = getSavedOrders().find(
        (order) =>
          order.orderCode.toUpperCase() === initialCode.toUpperCase(),
      );
      if (found) return found.orderCode;
      return null;
    }
    return getSavedOrders()[0]?.orderCode ?? null;
  });
  const [notFoundCode, setNotFoundCode] = useState<string | null>(
    initialCode && getSavedOrders().every(
      (order) =>
        order.orderCode.toUpperCase() !== initialCode.toUpperCase(),
    )
      ? initialCode
      : null,
  );
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const detailRef = useRef<HTMLDivElement>(null);

  const activeOrder =
    orders.find((order) => order.orderCode === activeCode) ?? null;
  const copyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // Clipboard can be unavailable in restricted browser contexts.
    }
    setCopiedCode(code);
    window.setTimeout(() => setCopiedCode(null), 1500);
  };

  const runSearch = (event: FormEvent) => {
    event.preventDefault();
    const code = searchValue.trim();
    if (!code) {
      setNotFoundCode(null);
      setActiveCode(orders[0]?.orderCode ?? null);
      return;
    }

    const found = orders.find(
      (order) => order.orderCode.toUpperCase() === code.toUpperCase(),
    );
    if (found) {
      setNotFoundCode(null);
      setActiveCode(found.orderCode);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setNotFoundCode(code);
      setActiveCode(null);
    }
  };

  const resetSearch = () => {
    setSearchValue("");
    setNotFoundCode(null);
    setActiveCode(orders[0]?.orderCode ?? null);
  };

  const createDemo = () => {
    const demo = createDemoOrder();
    const nextOrders = saveOrder(demo);
    setOrders(nextOrders);
    setSearchValue(demo.orderCode);
    setNotFoundCode(null);
    setActiveCode(demo.orderCode);
  };

  const selectOrder = (orderCode: string) => {
    setActiveCode(orderCode);
    setSearchValue(orderCode);
    setNotFoundCode(null);
    window.setTimeout(() => {
      detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  };

  const advanceDemo = () => {
    if (!activeOrder) return;
    advanceOrderStatus(activeOrder.orderCode);
    setOrders(getSavedOrders());
  };

  const resetDemo = () => {
    if (!activeOrder) return;
    setOrders(resetOrderStatus(activeOrder.orderCode));
  };

  const deleteOrder = () => {
    if (!activeOrder) return;
    const nextOrders = deleteSavedOrder(activeOrder.orderCode);
    setOrders(nextOrders);
    setConfirmDelete(false);
    setActiveCode(nextOrders[0]?.orderCode ?? null);
  };

  const openAdminWhatsApp = (order: SavedOrder, codeOverride?: string) => {
    const itemSummary = order.items
      .map(
        (item) =>
          `- ${item.name} (${item.size}, ${item.grinding}) x${item.qty} - ${formatRupiah(item.subtotal)}`,
      )
      .join("\n");
    const text = [
      "Halo Nalar Roastery, saya ingin menanyakan pesanan:",
      "",
      `Kode Pesanan: ${codeOverride ?? order.orderCode}`,
      `Status: ${ORDER_STATUS_LABELS[order.status]}`,
      "",
      itemSummary,
      "",
      `Subtotal: ${formatRupiah(order.subtotal)}`,
      `Penerima: ${order.customer.name}`,
      `WhatsApp: ${order.customer.phone}`,
      `Alamat: ${order.customer.address}`,
      `Pengiriman: ${order.customer.shippingMethod}`,
    ].join("\n");
    window.open(
      `https://wa.me/${ADMIN_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <main className="mx-auto w-full max-w-7xl px-4 pb-24 pt-8 sm:px-6 md:px-12 md:pb-12">
      <header>
        <h1 className="font-display text-3xl font-bold text-ink md:text-4xl">
          Status Pesanan
        </h1>
        <p className="mt-2 text-sm text-taupe md:text-base">
          Pantau perjalanan sangrai hingga pengiriman kopimu.
        </p>
        <div className="mt-4 flex items-start gap-2 text-sm text-taupe">
          <CalendarCheck className="mt-0.5 h-4 w-4 shrink-0 text-coffee" strokeWidth={1.5} />
          <span>Jadwal Sangrai: Senin, Rabu, Jumat · Kemang, Jakarta Selatan</span>
        </div>
      </header>

      <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-sand-border bg-sand/70 px-4 py-3 text-xs text-taupe sm:text-sm">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-coffee" strokeWidth={1.5} />
        <p>
          Simulasi MVP — riwayat pesanan tersimpan di browser ini tanpa database.
          Untuk pembaruan resmi dan konfirmasi ongkir, hubungi admin melalui WhatsApp.
        </p>
      </div>

      <form
        onSubmit={runSearch}
        className="mt-5 flex flex-col gap-2.5 sm:flex-row"
      >
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-taupe" strokeWidth={1.5} />
          <input
            value={searchValue}
            onChange={(event) => setSearchValue(event.target.value)}
            placeholder="Masukkan kode pesanan (mis. NLR-DEMO-01)"
            className="h-11 w-full rounded-lg border border-sand-border bg-surface pl-10 pr-11 text-sm text-ink outline-none transition-colors focus:border-coffee"
          />
          {searchValue && (
            <button
              type="button"
              onClick={() => setSearchValue("")}
              aria-label="Bersihkan pencarian"
              className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-taupe hover:bg-sand"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>
          )}
        </div>
        <button
          type="submit"
          className="h-11 rounded-lg bg-espresso px-5 text-sm font-semibold text-surface hover:bg-coffee"
        >
          Cari
        </button>
      </form>

      {notFoundCode && (
        <div className="mt-6 rounded-2xl border border-sand-border bg-surface p-6 text-center">
          <PackageSearch className="mx-auto h-9 w-9 text-coffee" strokeWidth={1.5} />
          <p className="mt-3 font-semibold text-ink">
            Kode pesanan <span className="tabular-nums">{notFoundCode}</span> tidak ditemukan di browser ini.
          </p>
          <p className="mt-2 text-sm text-taupe">
            Data MVP hanya tersimpan di browser tempat checkout dilakukan.
          </p>
          <div className="mt-4 flex flex-col justify-center gap-2 sm:flex-row">
            <button
              type="button"
              onClick={() =>
                openAdminWhatsApp(
                  {
                    orderCode: notFoundCode,
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString(),
                    status: "menunggu_konfirmasi",
                    statusHistory: [],
                    items: [],
                    customer: {
                      name: "-",
                      phone: "-",
                      address: "-",
                      shippingMethod: "-",
                    },
                    subtotal: 0,
                  },
                  notFoundCode,
                )
              }
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-espresso px-4 text-sm font-semibold text-surface hover:bg-coffee"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
              Tanya Admin via WhatsApp
            </button>
            <button
              type="button"
              onClick={resetSearch}
              className="h-11 rounded-lg border border-sand-border bg-surface px-4 text-sm font-semibold text-ink"
            >
              Tampilkan Semua / Reset
            </button>
          </div>
        </div>
      )}

      {!activeOrder && !notFoundCode && (
        <div className="mt-6 rounded-2xl border border-sand-border bg-surface p-6 text-center sm:p-10">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-sand text-coffee">
            <PackageSearch className="h-7 w-7" strokeWidth={1.5} />
          </div>
          <h2 className="mt-4 font-display text-xl font-bold text-ink">
            Belum Ada Pesanan Tersimpan
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-taupe">
            Pesanan yang kamu selesaikan dari keranjang akan tercatat otomatis di sini
            lengkap dengan kode pesanan dan tahapan sangrai.
          </p>
          <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={createDemo}
              className="h-11 rounded-lg bg-espresso px-5 text-sm font-semibold text-surface hover:bg-coffee"
            >
              Coba Contoh Pesanan (Demo)
            </button>
            <Link
              to="/"
              className="flex h-11 items-center justify-center rounded-lg border border-sand-border px-5 text-sm font-semibold text-ink"
            >
              Lihat Katalog Kopi
            </Link>
          </div>
        </div>
      )}

      {activeOrder && (
        <div ref={detailRef} className="mt-6 scroll-mt-24">
          <article className="rounded-2xl border border-sand-border bg-surface p-4 sm:p-6">
            <div className="flex flex-col gap-3 border-b border-sand-border pb-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs text-taupe">Kode Pesanan</span>
                  <strong className="tabular-nums text-ink">{activeOrder.orderCode}</strong>
                  <button
                    type="button"
                    onClick={() => copyCode(activeOrder.orderCode)}
                    className="grid h-8 w-8 place-items-center rounded-md border border-sand-border text-coffee"
                    aria-label="Salin kode pesanan"
                  >
                    {copiedCode === activeOrder.orderCode ? (
                      <Check className="h-4 w-4" strokeWidth={1.5} />
                    ) : (
                      <Copy className="h-4 w-4" strokeWidth={1.5} />
                    )}
                  </button>
                  {activeOrder.isDemo && (
                    <span className="rounded-full bg-sand px-2 py-1 text-[10px] font-semibold text-coffee">
                      Contoh Demo
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs tabular-nums text-taupe">
                  Dibuat {formatOrderDateTime(activeOrder.createdAt)}
                </p>
              </div>
              <span className="w-fit rounded-full bg-caramel px-3 py-1.5 text-xs font-semibold text-surface">
                {ORDER_STATUS_LABELS[activeOrder.status]}
              </span>
            </div>

            <div className="mt-5 flex flex-col gap-3 md:grid md:grid-cols-4">
              {ORDER_STATUS_ORDER.map((status, index) => {
                const detail = STATUS_DETAILS[status];
                const StatusIcon = detail.icon;
                const statusIndex = ORDER_STATUS_ORDER.indexOf(activeOrder.status);
                const completed = index < statusIndex;
                const active = index === statusIndex;
                const historyEntry = activeOrder.statusHistory.find(
                  (entry) => entry.status === status,
                );

                return (
                  <div
                    key={status}
                    className={`relative flex gap-3 rounded-xl border p-3 md:flex-col md:border-0 md:p-2 ${
                      active
                        ? "border-caramel/60 bg-sand/40"
                        : completed
                          ? "border-sand-border"
                          : "border-sand-border/70"
                    }`}
                  >
                    <div
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${
                        active
                          ? "bg-caramel text-surface ring-4 ring-caramel/15"
                          : completed
                            ? "bg-espresso text-surface"
                            : "bg-sand text-taupe"
                      }`}
                    >
                      <StatusIcon className="h-4 w-4" strokeWidth={1.5} />
                    </div>
                    <div>
                      <p className={`text-xs font-bold ${active || completed ? "text-ink" : "text-taupe"}`}>
                        {detail.title}
                      </p>
                      <p className="mt-1 text-[11px] leading-4 text-taupe">{detail.description}</p>
                      {historyEntry && (
                        <p className="mt-1 text-[10px] tabular-nums text-taupe">
                          {formatOrderDateTime(historyEntry.timestamp)}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-sand-border p-4">
                <h3 className="font-display text-sm font-bold text-ink">Ringkasan Item</h3>
                <div className="mt-2 divide-y divide-sand-border">
                  {activeOrder.items.map((item) => (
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
                    {formatRupiah(activeOrder.subtotal)}
                  </strong>
                </div>
                <p className="mt-2 text-xs text-taupe">Ongkir dikonfirmasi melalui WhatsApp.</p>
              </div>

              <div className="rounded-xl border border-sand-border p-4 text-sm">
                <h3 className="font-display text-sm font-bold text-ink">Pengiriman</h3>
                <div className="mt-3 space-y-2">
                  <p><span className="text-taupe">Penerima:</span> <strong className="text-ink">{activeOrder.customer.name}</strong></p>
                  <p><span className="text-taupe">No. WA:</span> <span className="tabular-nums text-ink">{activeOrder.customer.phone}</span></p>
                  <p><span className="text-taupe">Alamat:</span> <span className="text-ink">{activeOrder.customer.address}</span></p>
                  <p><span className="text-taupe">Metode:</span> <span className="text-ink">{activeOrder.customer.shippingMethod}</span></p>
                </div>
              </div>
            </div>

            {activeOrder.isDemo && (
              <div className="mt-4 rounded-xl border border-dashed border-sand-border bg-sand/50 p-3.5 sm:p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-coffee">Mode Demo</p>
                {activeOrder.status !== "dikirim_selesai" ? (
                  <button
                    type="button"
                    onClick={advanceDemo}
                    className="mt-3 flex h-10 items-center justify-center gap-2 rounded-lg border border-sand-border bg-sand px-4 text-sm font-semibold text-ink hover:bg-sand-border/60"
                  >
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                    Simulasikan Tahap Berikutnya
                  </button>
                ) : (
                  <div className="mt-3">
                    <p className="text-sm text-taupe">Semua tahap selesai</p>
                    <button
                      type="button"
                      onClick={resetDemo}
                      className="mt-2 flex h-10 items-center gap-2 rounded-lg border border-sand-border bg-sand px-4 text-sm font-semibold text-ink"
                    >
                      <RotateCcw className="h-4 w-4" strokeWidth={1.5} />
                      Reset ke Awal
                    </button>
                  </div>
                )}
              </div>
            )}

            <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={() => openAdminWhatsApp(activeOrder)}
                className="flex h-11 items-center justify-center gap-2 rounded-lg bg-espresso px-4 text-sm font-semibold text-surface hover:bg-coffee"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                Tanya Admin via WhatsApp
              </button>
              {!confirmDelete ? (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="flex h-10 items-center justify-center gap-2 rounded-lg px-3 text-sm text-taupe hover:bg-sand hover:text-ink"
                >
                  <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                  {activeOrder.isDemo ? "Hapus Data Demo" : "Hapus Riwayat"}
                </button>
              ) : (
                <div className="flex items-center justify-end gap-2 text-sm">
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(false)}
                    className="h-10 px-3 text-taupe"
                  >
                    Batal
                  </button>
                  <button
                    type="button"
                    onClick={deleteOrder}
                    className="h-10 rounded-lg bg-espresso px-3 font-semibold text-surface"
                  >
                    Ya, Hapus
                  </button>
                </div>
              )}
            </div>
          </article>

          {orders.length > 1 && (
            <section className="mt-6">
              <h2 className="font-display text-lg font-bold text-ink">Riwayat Pesanan Lainnya</h2>
              <div className="mt-3 grid gap-3">
                {orders
                  .filter((order) => order.orderCode !== activeOrder.orderCode)
                  .map((order) => (
                    <button
                      key={order.orderCode}
                      type="button"
                      onClick={() => selectOrder(order.orderCode)}
                      className="rounded-xl border border-sand-border bg-surface p-4 text-left hover:border-caramel/60"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-sm font-semibold tabular-nums text-ink">{order.orderCode}</p>
                          <p className="mt-1 text-xs tabular-nums text-taupe">
                            {formatOrderDateTime(order.createdAt)}
                          </p>
                        </div>
                        <span className="rounded-full bg-sand px-2 py-1 text-[10px] font-semibold text-coffee">
                          {ORDER_STATUS_LABELS[order.status]}
                        </span>
                      </div>
                      <div className="mt-3 flex justify-between text-xs text-taupe">
                        <span>{order.items.reduce((total, item) => total + item.qty, 0)} item</span>
                        <strong className="tabular-nums text-espresso">{formatRupiah(order.subtotal)}</strong>
                      </div>
                    </button>
                  ))}
              </div>
            </section>
          )}
        </div>
      )}
    </main>
  );
}
