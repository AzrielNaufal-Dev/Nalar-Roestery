// src/layouts/MainLayout.tsx
import { useCallback, useEffect, useReducer, useRef, useState } from "react";
import { Outlet, useLocation, useNavigationType } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "../components/layout/Navbar";
import Drawer from "../components/layout/Drawer";
import {
  cartReducer,
  initialCartState,
  type CartState,
} from "../reducers/Reducer";
import { safeReadStorage, safeWriteStorage } from "../utils/storage";

const CART_STORAGE_KEY = "nalar-roastery-cart-v2";
const LEGACY_CART_STORAGE_KEY = "nalar-roastery-cart";

function getInitialCartState(): CartState {
  try {
    localStorage.removeItem(LEGACY_CART_STORAGE_KEY);
  } catch {
    // Legacy data cleanup is optional if storage is blocked.
  }

  return safeReadStorage(CART_STORAGE_KEY, isCartState, initialCartState);
}

function isCartState(value: unknown): value is CartState {
  if (typeof value !== "object" || value === null) return false;
  const state = value as Record<string, unknown>;
  const items = state.items;
  const selectedIds = state.selectedIds;
  const shipping = state.shipping;

  return (
    Array.isArray(items) &&
    items.every(
      (item) =>
        typeof item === "object" &&
        item !== null &&
        typeof (item as Record<string, unknown>).id === "string" &&
        typeof (item as Record<string, unknown>).name === "string" &&
        typeof (item as Record<string, unknown>).size === "string" &&
        typeof (item as Record<string, unknown>).grinding === "string" &&
        typeof (item as Record<string, unknown>).price === "number" &&
        typeof (item as Record<string, unknown>).quantity === "number",
    ) &&
    Array.isArray(selectedIds) &&
    selectedIds.every((id) => typeof id === "string") &&
    typeof shipping === "object" &&
    shipping !== null &&
    typeof (shipping as Record<string, unknown>).name === "string" &&
    typeof (shipping as Record<string, unknown>).phone === "string" &&
    typeof (shipping as Record<string, unknown>).address === "string" &&
    typeof (shipping as Record<string, unknown>).shipping === "string" &&
    (state.step === "cart" ||
      state.step === "checkout" ||
      state.step === "summary")
  );
}

export default function MainLayout() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const scrollPositions = useRef<Record<string, number>>({});
  const currentScrollKey = `${location.pathname}${location.search}`;
  const [isCartOpen, setIsCartOpen] = useState(false);
  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);
  const [cart, dispatch] = useReducer(
    cartReducer,
    undefined,
    getInitialCartState,
  );

  useEffect(() => {
    safeWriteStorage(CART_STORAGE_KEY, cart);
  }, [cart]);

  useEffect(() => {
    const previousKey = currentScrollKey;
    const positions = scrollPositions.current;
    return () => {
      positions[previousKey] = window.scrollY;
    };
  }, [currentScrollKey]);

  return (
    <div className="min-h-screen w-full flex flex-col overflow-x-clip">
      <Navbar
        onOpenCart={openCart}
        cartCount={cart.items.reduce((total, item) => total + item.quantity, 0)}
      />

      <main className="flex-1 flex flex-col">
        <AnimatePresence
          mode="wait"
          onExitComplete={() => {
            const nextPosition =
              navigationType === "POP"
                ? scrollPositions.current[currentScrollKey] ?? 0
                : 0;
            window.scrollTo({ top: nextPosition, behavior: "instant" });
          }}
        >
          <motion.div
            key={`${location.pathname}${location.search}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="flex min-h-0 flex-1 flex-col"
          >
            <Outlet context={{ cart, dispatch, openCart }} />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Kirim status & fungsi penutup ke Drawer */}
      <Drawer
        isOpen={isCartOpen}
        onClose={closeCart}
        cart={cart}
        dispatch={dispatch}
      />
    </div>
  );
}
