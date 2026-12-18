// src/layouts/MainLayout.tsx
import { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Drawer from "../components/layout/Drawer";

export default function MainLayout() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div className="h-screen flex flex-col min-h-screen">
      {/* Kirim fungsi pembuka ke Navbar */}
      <header className="shrink-0">
        <Navbar onOpenCart={() => setIsCartOpen(true)} />
      </header>

      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>

      {/* Kirim status & fungsi penutup ke Drawer */}
      <Drawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
}
