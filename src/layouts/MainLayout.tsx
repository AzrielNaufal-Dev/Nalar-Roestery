// src/layouts/MainLayout.tsx
import { useCallback, useEffect, useReducer, useState } from "react";
import { Outlet } from "react-router-dom";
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
    <div className="h-screen flex flex-col min-h-screen">
      {/* Kirim fungsi pembuka ke Navbar */}
      <header className="shrink-0">
        <Navbar
          onOpenCart={openCart}
          cartCount={cart.items.reduce((total, item) => total + item.quantity, 0)}
        />
      </header>

      <main className="flex-1 flex flex-col">
        <Outlet context={{ cart, dispatch }} />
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
