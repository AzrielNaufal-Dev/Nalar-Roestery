// src/layouts/MainLayout.tsx
import { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Drawer from "../components/Drawer";

export default function MainLayout() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div>
      {/* Kirim fungsi pembuka ke Navbar */}
      <Navbar onOpenCart={() => setIsCartOpen(true)} />

      <main>
        <Outlet />
      </main>

      {/* Kirim status & fungsi penutup ke Drawer */}
      <Drawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
}