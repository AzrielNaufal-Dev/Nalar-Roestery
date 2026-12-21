// src/layouts/MainLayout.tsx
import { useCallback, useEffect, useReducer, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "../components/layout/Navbar";
import Drawer from "../components/layout/Drawer";
import {
  cartReducer,
  initialCartState,
  type CartState,
} from "../reducers/Reducer";

const CART_STORAGE_KEY = "nalar-roastery-cart-v2";
const LEGACY_CART_STORAGE_KEY = "nalar-roastery-cart";

function getInitialCartState(): CartState {
  try {
    localStorage.removeItem(LEGACY_CART_STORAGE_KEY);
    const saved = localStorage.getItem(CART_STORAGE_KEY);
    if (!saved) return initialCartState;
    return JSON.parse(saved) as CartState;
  } catch {
    return initialCartState;
  }
}

export default function MainLayout() {
  const location = useLocation();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);
  const [cart, dispatch] = useReducer(
    cartReducer,
    undefined,
    getInitialCartState,
  );

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  return (
    <div className="min-h-screen w-full flex flex-col overflow-x-clip">
      <Navbar
        onOpenCart={openCart}
        cartCount={cart.items.reduce((total, item) => total + item.quantity, 0)}
      />

      <main className="flex-1 flex flex-col">
        <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo({ top: 0, behavior: "instant" })}>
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
