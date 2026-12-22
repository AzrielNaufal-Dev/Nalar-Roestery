import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import coffees from "../../data/coffees.json";
import { ROAST_VALUES } from "../../config/roast";
import MagneticCatalogButton from "./MagneticCatalogButton";

const easeEditorial = [0.22, 1, 0.36, 1] as const;

const originCards = [
  { name: "Aceh", id: "gayo-pantan-musara", color: "#D8C7B2", roast: ROAST_VALUES.light },
  { name: "Bali", id: "kintamani-catur", color: "#B88B61", roast: ROAST_VALUES.medium },
  { name: "Sulawesi Selatan", id: "toraja-sapan", color: "#54372B", roast: ROAST_VALUES.dark },
  { name: "NTT", id: "flores-bajawa", color: "#2E2D2B", roast: ROAST_VALUES.dark },
];

export default function OriginSpectrum() {
  const originRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: originRef,
    offset: ["start 82%", "center 48%"],
  });
  const originScale = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <section ref={originRef} className="relative bg-sand/40 px-4 py-12 sm:px-6 md:py-14 md:px-12">
      <motion.span
        style={{ scaleX: originScale }}
        className="absolute left-4 right-4 top-7 hidden h-[3px] origin-left bg-gradient-to-r from-roast-light via-roast-medium-dark to-roast-dark lg:block sm:left-6 md:left-12 md:right-12"
      />
      <motion.span
        style={{ scaleY: originScale }}
        className="absolute bottom-20 left-5 top-20 w-[3px] origin-top bg-gradient-to-b from-roast-light via-roast-medium via-roast-medium-dark to-roast-dark lg:hidden"
      />
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h2 className="font-display text-2xl font-bold text-ink md:text-3xl">Jejak Asal Nusantara</h2>
          <p className="mt-2 text-sm text-taupe">Biji pilihan langsung dari berbagai pelosok negeri</p>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-4 pl-5 sm:grid-cols-2 sm:pl-5 lg:grid-cols-4 lg:pl-0">
          {originCards.map((origin, index) => {
            const coffee = coffees.find((item) => item.id === origin.id);
            if (!coffee) return null;
            return (
              <motion.div
                key={origin.name}
                initial={{ y: 18, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: index * 0.08, ease: easeEditorial }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  to={`/?roast=${encodeURIComponent(origin.roast)}`}
                  className="group block rounded-xl border border-sand-border bg-surface p-4 text-left shadow-xs transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-[3px] hover:border-caramel/60 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel/60"
                >
                  <div className="flex items-center gap-2.5">
                    <motion.span
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: "spring", stiffness: 340, damping: 22, delay: index * 0.08 }}
                      className="h-3 w-3 shrink-0 rounded-full ring-0 ring-caramel/30 transition-[box-shadow] duration-200 group-hover:ring-4 group-focus-visible:ring-4"
                      style={{ backgroundColor: origin.color }}
                    />
                    <h3 className="flex-1 font-display text-sm font-bold text-ink">{origin.name}</h3>
                    <ArrowRight className="h-4 w-4 text-coffee transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.5} />
                  </div>
                  <div className="mt-4 border-t border-sand-border pt-3">
                    <p className="text-sm font-semibold text-ink">{coffee.name}</p>
                    <p className="mt-1 text-xs leading-5 text-taupe">{coffee.tasting.join(", ")}</p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
        <div className="mt-8 text-center"><MagneticCatalogButton /></div>
      </div>
    </section>
  );
}
