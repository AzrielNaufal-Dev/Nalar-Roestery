import bannerTentang from "../assets/img/banner_tentang_kami.jpeg";
import editorialTentang from "../assets/img/editorial_tentang_kami.jpeg";
import coffees from "../data/coffees.json";
import {
  ArrowRight,
  AtSign,
  Calendar,
  Coffee,
  Flame,
  MapPin,
  Tag,
  type LucideIcon,
} from "lucide-react";
import {
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef, useState, type MouseEvent } from "react";
import { Link } from "react-router-dom";
import { BRAND } from "../config/brand";
import { ROAST_VALUES } from "../config/roast";

const easeEditorial = [0.22, 1, 0.36, 1] as const;

const originCards = [
  { name: "Aceh", id: "gayo-pantan-musara", color: "#D8C7B2", roast: ROAST_VALUES.light },
  { name: "Bali", id: "kintamani-catur", color: "#B88B61", roast: ROAST_VALUES.medium },
  { name: "Sulawesi Selatan", id: "toraja-sapan", color: "#54372B", roast: ROAST_VALUES.dark },
  { name: "NTT", id: "flores-bajawa", color: "#2E2D2B", roast: ROAST_VALUES.dark },
];

const values: Array<{
  icon: LucideIcon;
  title: string;
  description: string;
  motion: "flame" | "tag" | "coffee";
}> = [
  {
    icon: Flame,
    title: "Sangrai Segar (Small Batch)",
    description: "Disangrai berkala agar aroma optimal.",
    motion: "flame",
  },
  {
    icon: Tag,
    title: "Asal & Profil Rasa Jelas",
    description: "Daerah asal, roast level, dan tasting notes transparan.",
    motion: "tag",
  },
  {
    icon: Coffee,
    title: "Ramah untuk Semua",
    description: "Cocok untuk V60, French press, atau espresso.",
    motion: "coffee",
  },
];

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

function MagneticCatalogButton() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20 });
  const springY = useSpring(y, { stiffness: 260, damping: 20 });
  const [magneticEnabled] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: fine)").matches,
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
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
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
        <ArrowRight
          className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
          strokeWidth={1.5}
        />
      </Link>
    </motion.div>
  );
}

export default function Tentang() {
  const heroRef = useRef<HTMLElement>(null);
  const storyRef = useRef<HTMLElement>(null);
  const originRef = useRef<HTMLElement>(null);
  const storyInView = useInView(storyRef, { once: true, amount: 0.15 });
  const [isDesktop] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(min-width: 768px)").matches,
  );

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroImageY = useTransform(heroProgress, [0, 1], ["0%", "14%"]);
  const heroImageScale = useTransform(heroProgress, [0, 1], [1.12, 1.04]);
  const heroTextY = useTransform(heroProgress, [0, 1], [0, 28]);
  const heroTextOpacity = useTransform(heroProgress, [0, 1], [1, 0.2]);

  const { scrollYProgress: storyProgress } = useScroll({
    target: storyRef,
    offset: ["start end", "end start"],
  });
  const photoY = useTransform(storyProgress, [0, 1], [-14, 14]);
  const textY = useTransform(storyProgress, [0, 1], [10, -10]);

  const { scrollYProgress: originProgress } = useScroll({
    target: originRef,
    offset: ["start 82%", "center 48%"],
  });
  const originScale = useSpring(originProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <main className="flex-1 bg-ivory">
      <section ref={heroRef} className="relative h-48 w-full overflow-hidden md:h-52">
        <motion.img
          src={bannerTentang}
          alt="Tentang Nalar Roastery"
          style={{ y: heroImageY, scale: heroImageScale }}
          className="h-full w-full object-cover object-right"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(78,47,30,0.96)_0%,rgba(78,47,30,0.82)_100%)] md:bg-[linear-gradient(to_right,#5c2d16_0%,rgba(92,45,22,0.9)_48%,rgba(92,45,22,0.45)_78%,rgba(92,45,22,0)_100%)]" />
        <motion.div
          style={{ y: heroTextY, opacity: heroTextOpacity }}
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

      <section ref={storyRef} className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-14 md:px-12">
        <div className="grid items-center gap-6 md:grid-cols-2 md:gap-10 lg:gap-12">
          <motion.div
            style={isDesktop ? { y: photoY } : undefined}
            animate={{
              clipPath: storyInView
                ? "inset(0 0% 0 0)"
                : "inset(0 100% 0 0)",
            }}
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
                animate={
                  storyInView
                    ? { y: "0%", opacity: 1 }
                    : { y: "105%", opacity: 0 }
                }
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

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
          className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5"
        >
          {values.map(({ icon: Icon, title, description, motion: iconMotion }) => (
            <motion.article
              key={title}
              variants={{
                hidden: { y: 20, opacity: 0 },
                visible: { y: 0, opacity: 1, transition: { duration: 0.55, ease: easeEditorial } },
              }}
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
      </section>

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
                      <ArrowRight
                        className="h-4 w-4 text-coffee transition-transform duration-200 group-hover:translate-x-1"
                        strokeWidth={1.5}
                      />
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

          <div className="mt-8 text-center">
            <MagneticCatalogButton />
          </div>
        </div>
      </section>

      <section className="w-full border-t border-sand-border bg-sand/70">
        <div className="mx-auto grid max-w-7xl gap-3 px-4 py-6 pb-[max(2rem,env(safe-area-inset-bottom))] text-sm text-taupe sm:px-6 md:grid-cols-3 md:items-center md:px-12 md:py-5 md:pb-5">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-coffee" strokeWidth={1.5} />
            <span>{BRAND.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-coffee" strokeWidth={1.5} />
            <span>Jadwal Sangrai: {BRAND.roastSchedule}</span>
          </div>
          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 transition-colors hover:text-coffee"
          >
            <AtSign className="h-4 w-4 text-coffee" strokeWidth={1.5} />
            <span>{BRAND.instagramHandle}</span>
          </a>
        </div>
      </section>
    </main>
  );
}
