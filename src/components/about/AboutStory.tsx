import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import editorialTentang from "../../assets/img/editorial_tentang_kami.jpeg";

const easeEditorial = [0.22, 1, 0.36, 1] as const;

function KeywordUnderline({ children }: { children: string }) {
  return (
    <span className="relative inline-block">
      {children}
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, delay: 0.12, ease: easeEditorial }}
        className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left bg-caramel/65"
      />
    </span>
  );
}

export default function AboutStory() {
  const storyRef = useRef<HTMLElement>(null);
  const storyInView = useInView(storyRef, { once: true, amount: 0.15 });
  const [isDesktop] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(min-width: 768px)").matches,
  );
  const { scrollYProgress } = useScroll({
    target: storyRef,
    offset: ["start end", "end start"],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], [-14, 14]);
  const textY = useTransform(scrollYProgress, [0, 1], [10, -10]);

  return (
    <section ref={storyRef} className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-14 md:px-12">
      <div className="grid items-center gap-6 md:grid-cols-2 md:gap-10 lg:gap-12">
        <motion.div
          style={isDesktop ? { y: photoY } : undefined}
          animate={{ clipPath: storyInView ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)" }}
          transition={{ duration: 0.85, ease: easeEditorial }}
          className="aspect-[3/2] w-full overflow-hidden rounded-2xl border border-sand-border shadow-sm"
        >
          <motion.img
            src={editorialTentang}
            alt="Cerita sangrai dan filosofi Nalar"
            animate={{ scale: storyInView ? 1 : 1.14 }}
            transition={{ duration: 1.05, ease: easeEditorial }}
            className="h-full w-full object-cover"
          />
        </motion.div>
        <motion.div style={isDesktop ? { y: textY } : undefined}>
          <span className="block overflow-hidden">
            <motion.h2
              initial={false}
              animate={storyInView ? { y: "0%", opacity: 1 } : { y: "105%", opacity: 0 }}
              transition={{ duration: 0.65, ease: easeEditorial }}
              className="font-display text-2xl font-bold text-ink md:text-3xl"
            >
              Filosofi Nalar
            </motion.h2>
          </span>
          <motion.p
            initial={{ y: 14, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: easeEditorial }}
            className="mt-5 text-sm leading-7 text-taupe md:text-base"
          >
            Kami percaya minum kopi specialty tidak perlu terasa rumit atau bikin minder.
            Lewat nama <KeywordUnderline>Nalar</KeywordUnderline>, kami ingin membantu memahami rasa,
            asal biji, dan cara seduh secara masuk akal dan jujur—tanpa bahasa yang terlalu teknis.
          </motion.p>
          <motion.p
            initial={{ y: 14, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.08, ease: easeEditorial }}
            className="mt-4 text-sm leading-7 text-taupe md:text-base"
          >
            Bermula dari home roasting skala kecil, kini kami bermitra dengan petani kopi lokal di{" "}
            <KeywordUnderline>Aceh</KeywordUnderline>, <KeywordUnderline>Bali</KeywordUnderline>,{" "}
            <KeywordUnderline>Toraja</KeywordUnderline>, dan <KeywordUnderline>Flores</KeywordUnderline>.
            {" "}Fokus kami simpel: harga yang wajar bagi petani, kualitas sangrai yang konsisten bagi penikmat.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
