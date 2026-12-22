import { useMotionValue, useSpring, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, type MouseEvent } from "react";

const easeEditorial = [0.22, 1, 0.36, 1] as const;

export default function MagneticCatalogButton() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20 });
  const springY = useSpring(y, { stiffness: 260, damping: 20 });
  const [magneticEnabled] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches,
  );

  const handleMouseMove = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!magneticEnabled) return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(Math.max(-6, Math.min(6, (event.clientX - (rect.left + rect.width / 2)) * 0.12)));
    y.set(Math.max(-6, Math.min(6, (event.clientY - (rect.top + rect.height / 2)) * 0.12)));
  };

  return (
    <motion.div
      style={magneticEnabled ? { x: springX, y: springY } : undefined}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      className="inline-block"
    >
      <Link
        to="/"
        onMouseMove={handleMouseMove}
        className="group relative inline-flex items-center gap-2 overflow-hidden rounded-lg bg-espresso px-6 py-3 font-medium text-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel/60"
      >
        <motion.span
          initial={{ scaleX: 0 }}
          whileHover={{ scaleX: 1 }}
          transition={{ duration: 0.38, ease: easeEditorial }}
          className="absolute inset-0 origin-left bg-caramel"
        />
        <span className="relative z-10">Lihat Katalog Kopi</span>
        <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.5} />
      </Link>
    </motion.div>
  );
}
