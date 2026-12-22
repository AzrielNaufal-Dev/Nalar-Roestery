import type { CartItem } from "../../reducers/Reducer";
import coffees from "../../data/coffees.json";
import { ENABLE_DEMO_MODE } from "../../config/features";
import { BRAND } from "../../config/brand";
import { safeReadStorage, safeWriteStorage } from "../../utils/storage";

export const ORDERS_STORAGE_KEY = "nalar_roastery_orders_v1";

export type OrderStatus =
  | "menunggu_konfirmasi"
  | "terjadwal_sangrai"
  | "disangrai_dikemas"
  | "dikirim_selesai";

export type SavedOrderItem = {
  id: string;
  name: string;
  size: string;
  grinding: string;
  qty: number;
  price: number;
  subtotal: number;
};

export type SavedOrder = {
  orderCode: string;
  createdAt: string;
  updatedAt: string;
  status: OrderStatus;
  statusHistory: { status: OrderStatus; timestamp: string }[];
  isDemo?: boolean;
  whatsappSent?: boolean;
  items: SavedOrderItem[];
  customer: {
    name: string;
    phone: string;
    address: string;
    shippingMethod: string;
  };
  subtotal: number;
};

export const ORDER_STATUS_ORDER: OrderStatus[] = [
  "menunggu_konfirmasi",
  "terjadwal_sangrai",
  "disangrai_dikemas",
  "dikirim_selesai",
];

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  menunggu_konfirmasi: "Menunggu Konfirmasi",
  terjadwal_sangrai: "Terjadwal Batch Sangrai",
  disangrai_dikemas: "Disangrai & Dikemas",
  dikirim_selesai: "Dikirim / Selesai",
};

export function generateOrderCode(): string {
  const now = new Date();
  const datePart =
    String(now.getDate()).padStart(2, "0") +
    String(now.getMonth() + 1).padStart(2, "0");
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let randomPart = "";
  for (let index = 0; index < 4; index += 1) {
    randomPart += chars[Math.floor(Math.random() * chars.length)];
  }
  return `NLR-${datePart}-${randomPart}`;
}

export function getSavedOrders(): SavedOrder[] {
  const parsed = safeReadStorage(
    ORDERS_STORAGE_KEY,
    (value): value is unknown[] => Array.isArray(value),
    [],
  );
  return parsed
    .map(normalizeSavedOrder)
    .filter((order): order is SavedOrder => order !== null)
    .sort((a, b) =>
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

export function saveOrder(order: SavedOrder): SavedOrder[] {
  const orders = getSavedOrders();
  const existingIndex = orders.findIndex(
    (item) => item.orderCode === order.orderCode,
  );
  const nextOrders =
    existingIndex >= 0
      ? orders.map((item, index) => (index === existingIndex ? order : item))
      : [order, ...orders];

  const limitedOrders = nextOrders.slice(0, 20);
  safeWriteStorage(ORDERS_STORAGE_KEY, limitedOrders);
  return limitedOrders;
}

export function advanceOrderStatus(orderCode: string): SavedOrder[] {
  const now = new Date().toISOString();
  return saveOrderState(orderCode, (order) => {
    const currentIndex = ORDER_STATUS_ORDER.indexOf(order.status);
    const nextStatus = ORDER_STATUS_ORDER[Math.min(currentIndex + 1, 3)];
    if (nextStatus === order.status) return order;
    const lastStatus = order.statusHistory.at(-1)?.status;
    if (lastStatus === nextStatus) return order;
    return {
      ...order,
      status: nextStatus,
      updatedAt: now,
      statusHistory: [
        ...order.statusHistory,
        { status: nextStatus, timestamp: now },
      ],
    };
  });
}

export function resetOrderStatus(orderCode: string): SavedOrder[] {
  const now = new Date().toISOString();
  return saveOrderState(orderCode, (order) => ({
    ...order,
    status: "menunggu_konfirmasi",
    updatedAt: now,
    statusHistory: [
      { status: "menunggu_konfirmasi", timestamp: now },
    ],
  }));
}

export function deleteSavedOrder(orderCode: string): SavedOrder[] {
  const nextOrders = getSavedOrders().filter(
    (order) => order.orderCode !== orderCode,
  );
  safeWriteStorage(ORDERS_STORAGE_KEY, nextOrders);
  return nextOrders;
}

function saveOrderState(
  orderCode: string,
  updater: (order: SavedOrder) => SavedOrder,
): SavedOrder[] {
  const orders = getSavedOrders();
  const updated = orders.map((order) =>
    order.orderCode === orderCode ? updater(order) : order,
  );
  safeWriteStorage(ORDERS_STORAGE_KEY, updated);
  return updated;
}

export function createDemoOrder(): SavedOrder | null {
  if (!ENABLE_DEMO_MODE) return null;
  const gayo = coffees.find((item) => item.id === "gayo-pantan-musara");
  const toraja = coffees.find((item) => item.id === "toraja-sapan");
  const now = new Date().toISOString();

  const gayoPrice = gayo?.prices["200g"] ?? 85000;
  const torajaPrice = toraja?.prices["500g"] ?? 170000;

  return {
    orderCode: "NLR-DEMO-01",
    createdAt: now,
    updatedAt: now,
    status: "terjadwal_sangrai",
    statusHistory: [
      { status: "menunggu_konfirmasi", timestamp: now },
      { status: "terjadwal_sangrai", timestamp: now },
    ],
    isDemo: true,
    whatsappSent: false,
    items: [
      {
        id: "gayo-pantan-musara-demo",
        name: gayo?.name ?? "Gayo Pantan Musara",
        size: "200g",
        grinding: "Biji Utuh",
        qty: 1,
        price: gayoPrice,
        subtotal: gayoPrice,
      },
      {
        id: "toraja-sapan-demo",
        name: toraja?.name ?? "Toraja Sapan",
        size: "500g",
        grinding: "Sedang",
        qty: 1,
        price: torajaPrice,
        subtotal: torajaPrice,
      },
    ],
    customer: {
      name: "Pelanggan Demo",
      phone: "6288800000000",
      address: BRAND.location,
      shippingMethod: "Kurir Instan (GoSend/Grab)",
    },
    subtotal: gayoPrice + torajaPrice,
  };
}

export function formatOrderDateTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "-";
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function isSavedOrderItem(value: unknown): value is SavedOrderItem {
  if (typeof value !== "object" || value === null) return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.id === "string" &&
    typeof item.name === "string" &&
    typeof item.size === "string" &&
    typeof item.grinding === "string" &&
    typeof item.qty === "number" &&
    Number.isFinite(item.qty) &&
    item.qty >= 0 &&
    typeof item.price === "number" &&
    Number.isFinite(item.price) &&
    item.price >= 0 &&
    typeof item.subtotal === "number" &&
    Number.isFinite(item.subtotal) &&
    item.subtotal >= 0
  );
}

function normalizeSavedOrder(value: unknown): SavedOrder | null {
  if (typeof value !== "object" || value === null) return null;
  const order = value as Record<string, unknown>;
  if (typeof order.orderCode !== "string" || !order.orderCode.trim()) return null;

  const status = ORDER_STATUS_ORDER.includes(order.status as OrderStatus)
    ? (order.status as OrderStatus)
    : "menunggu_konfirmasi";
  const createdAt =
    typeof order.createdAt === "string" ? order.createdAt : new Date().toISOString();
  const updatedAt =
    typeof order.updatedAt === "string" ? order.updatedAt : createdAt;
  const statusHistory = Array.isArray(order.statusHistory)
    ? order.statusHistory
        .filter(
          (entry) =>
            typeof entry === "object" &&
            entry !== null &&
            ORDER_STATUS_ORDER.includes(
              (entry as Record<string, unknown>).status as OrderStatus,
            ) &&
            typeof (entry as Record<string, unknown>).timestamp === "string",
        )
        .map((entry) => entry as { status: OrderStatus; timestamp: string })
    : [{ status, timestamp: updatedAt }];
  const items = Array.isArray(order.items)
    ? order.items.filter(isSavedOrderItem)
    : [];
  const customerValue =
    typeof order.customer === "object" && order.customer !== null
      ? (order.customer as Record<string, unknown>)
      : {};
  const subtotal =
    typeof order.subtotal === "number" &&
    Number.isFinite(order.subtotal) &&
    order.subtotal >= 0
      ? order.subtotal
      : items.reduce((total, item) => total + item.subtotal, 0);

  return {
    orderCode: order.orderCode,
    createdAt,
    updatedAt,
    status,
    statusHistory,
    isDemo: typeof order.isDemo === "boolean" ? order.isDemo : undefined,
    whatsappSent:
      typeof order.whatsappSent === "boolean" ? order.whatsappSent : undefined,
    items,
    customer: {
      name:
        typeof customerValue.name === "string" ? customerValue.name : "-",
      phone:
        typeof customerValue.phone === "string" ? customerValue.phone : "-",
      address:
        typeof customerValue.address === "string"
          ? customerValue.address
          : "-",
      shippingMethod:
        typeof customerValue.shippingMethod === "string"
          ? customerValue.shippingMethod
          : "-",
    },
    subtotal,
  };
}

export function cartItemsToSavedItems(items: CartItem[]): SavedOrderItem[] {
  return items.map((item) => ({
    id: item.id,
    name: item.name,
    size: item.size,
    grinding: item.grinding,
    qty: item.quantity,
    price: item.price,
    subtotal: item.price * item.quantity,
  }));
}
