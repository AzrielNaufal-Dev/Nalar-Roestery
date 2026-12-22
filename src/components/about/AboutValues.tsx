import { Coffee, Flame, Tag, type LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

const easeEditorial = [0.22, 1, 0.36, 1] as const;

const values: Array<{
  icon: LucideIcon;
  title: string;
  description: string;
  motion: "flame" | "tag" | "coffee";
}> = [
  { icon: Flame, title: "Sangrai Segar (Small Batch)", description: "Disangrai berkala agar aroma optimal.", motion: "flame" },
  { icon: Tag, title: "Asal & Profil Rasa Jelas", description: "Daerah asal, roast level, dan tasting notes transparan.", motion: "tag" },
  { icon: Coffee, title: "Ramah untuk Semua", description: "Cocok untuk V60, French press, atau espresso.", motion: "coffee" },
];

export default function AboutValues() {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
      className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5"
    >
      {values.map(({ icon: Icon, title, description, motion: iconMotion }) => (
        <motion.article
          key={title}
          variants={{ hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { duration: 0.55, ease: easeEditorial } } }}
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.985 }}
          className="relative flex h-full items-start gap-4 overflow-hidden rounded-2xl border border-sand-border bg-surface p-5"
        >
          <motion.span
            initial={{ scaleX: 0 }}
            whileHover={{ scaleX: 1 }}
            transition={{ duration: 0.38, ease: easeEditorial }}
            className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-espresso to-caramel"
          />
          <motion.span
            whileHover={
              iconMotion === "flame"
                ? { scale: [1, 1.14, 1.04], color: "#A66230" }
                : iconMotion === "tag"
                  ? { rotate: [0, -12, 5, 0] }
                  : { y: [0, -3.5, 0] }
            }
            transition={{ duration: 0.45, ease: easeEditorial }}
          >
            <Icon className="h-6 w-6 shrink-0 text-coffee" strokeWidth={1.5} />
          </motion.span>
          <div>
            <h3 className="font-display text-sm font-bold text-ink md:text-base">{title}</h3>
            <p className="mt-1.5 text-sm leading-6 text-taupe">{description}</p>
          </div>
        </motion.article>
      ))}
    </motion.div>
  );
}
