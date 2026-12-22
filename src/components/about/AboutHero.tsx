import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import bannerTentang from "../../assets/img/banner_tentang_kami.jpeg";

const easeEditorial = [0.22, 1, 0.36, 1] as const;

export default function AboutHero() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.12, 1.04]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 28]);
  const textOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.2]);

  return (
    <section ref={heroRef} className="relative h-48 w-full overflow-hidden md:h-52">
      <motion.img
        src={bannerTentang}
        alt="Tentang Nalar Roastery"
        style={{ y: imageY, scale: imageScale }}
        className="h-full w-full object-cover object-right"
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(78,47,30,0.96)_0%,rgba(78,47,30,0.82)_100%)] md:bg-[linear-gradient(to_right,#5c2d16_0%,rgba(92,45,22,0.9)_48%,rgba(92,45,22,0.45)_78%,rgba(92,45,22,0)_100%)]" />
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center text-white md:items-start md:px-12 md:text-left"
      >
        <span className="block overflow-hidden">
          <motion.span
            initial={{ y: "105%", opacity: 0.3 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 0.75, ease: easeEditorial }}
            className="block font-display text-3xl font-bold tracking-tight md:text-4xl xl:text-5xl"
          >
            Di Balik Setiap Biji
          </motion.span>
        </span>
        <motion.p
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, delay: 0.16, ease: easeEditorial }}
          className="mt-3 max-w-xl text-sm leading-relaxed text-stone-100 md:text-base"
        >
          Mengenal filosofi sangrai yang jujur, masuk akal, dan ramah untuk semua.
        </motion.p>
      </motion.div>
    </section>
  );
}
