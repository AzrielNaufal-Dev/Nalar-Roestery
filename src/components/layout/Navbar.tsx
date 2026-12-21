import { Menu, ShoppingCart, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, useScroll, useSpring } from "framer-motion";
import logo from "../../assets/brand/logo_brand.png";

type NavItem = {
  label: string;
  to: string;
};

const contentsNav: NavItem[] = [
  { label: "Katalog Kopi", to: "/" },
  { label: "Tentang Kami", to: "/tentang" },
  { label: "Status Pesanan", to: "/status-pesanan" },
];

type NavbarProps = {
  onOpenCart: () => void;
  cartCount?: number;
};

function Navbar({ onOpenCart, cartCount = 0 }: NavbarProps) {
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const readingProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });
  const headerRef = useRef<HTMLElement>(null);
  const previousCountRef = useRef(cartCount);
  const mountedCountRef = useRef(false);
  const badgeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [badgeBump, setBadgeBump] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        menuOpen &&
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    const previousCount = previousCountRef.current;
    previousCountRef.current = cartCount;

    if (mountedCountRef.current && cartCount > previousCount && cartCount > 0) {
      setBadgeBump(true);
      if (badgeTimerRef.current) clearTimeout(badgeTimerRef.current);
      badgeTimerRef.current = setTimeout(() => setBadgeBump(false), 250);
    }
    mountedCountRef.current = true;

    return () => {
      if (badgeTimerRef.current) {
        clearTimeout(badgeTimerRef.current);
        badgeTimerRef.current = null;
      }
    };
  }, [cartCount]);

  const focusClass =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel/60 focus-visible:ring-offset-2";

  const cartBadgeClass =
    cartCount > 0
      ? "bg-espresso text-surface"
      : "bg-sand text-taupe";

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-40 h-16 w-full border-b border-sand-border transition-all duration-300 md:h-[72px] motion-reduce:transition-none ${
        isScrolled
          ? "bg-ivory/95 shadow-sm backdrop-blur-md"
          : "bg-ivory/90 backdrop-blur-md"
      }`}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-caramel"
        style={{ scaleX: readingProgress }}
      />
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          aria-label="Beranda Nalar Roastery"
          className={`group flex items-center gap-2.5 rounded-md ${focusClass}`}
        >
          <img
            src={logo}
            alt="Nalar Roastery"
            className="h-11 w-11 object-contain transition-transform duration-300 motion-reduce:transition-none group-hover:scale-105 md:h-12 md:w-12"
          />
          <div className="flex flex-col">
            <span className="font-display text-lg font-extrabold leading-none tracking-wide text-espresso md:text-xl">
              NALAR
            </span>
            <span className="mt-1 font-sans text-[10px] font-medium leading-none tracking-[0.26em] text-coffee md:text-[11px]">
              ROASTERY
            </span>
          </div>
        </Link>

        <nav
          aria-label="Navigasi utama"
          className="hidden h-full items-center md:flex"
        >
          <ul className="flex h-full items-center gap-7 lg:gap-9">
            {contentsNav.map((content) => (
              <li key={content.label} className="h-full">
                <NavLink
                  to={content.to}
                  end={content.to === "/"}
                  className={({ isActive }) =>
                    `relative flex h-full items-center whitespace-nowrap text-sm transition-colors motion-reduce:transition-none ${
                      isActive
                        ? "font-semibold text-caramel"
                        : "font-medium text-ink duration-200 hover:text-caramel"
                    } ${focusClass}`
                  }
                >
                  {content.label}
                  {location.pathname === content.to && (
                    <motion.span
                      layoutId="navbar-active-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-caramel"
                    />
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Buka keranjang, ${cartCount} item`}
            className={`relative grid h-10 w-10 place-items-center rounded-full border border-sand-border bg-surface text-ink shadow-xs transition-colors hover:border-espresso/40 hover:bg-sand/60 hover:text-espresso md:flex md:h-auto md:w-auto md:rounded-full md:px-4 md:py-2 ${focusClass}`}
          >
            <span className="flex items-center gap-2">
              <ShoppingCart className="h-4 w-4" />
              <span className="hidden text-sm font-medium md:inline">
                Keranjang
              </span>
            </span>
            <span
              className={`absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-semibold tabular-nums transition-transform duration-250 md:static md:ml-0 md:flex ${cartBadgeClass} ${
                badgeBump ? "scale-125" : "scale-100"
              } motion-reduce:transition-none`}
            >
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className={`grid h-10 w-10 place-items-center rounded-full text-ink transition-colors hover:bg-sand md:hidden ${focusClass}`}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        aria-label="Navigasi utama mobile"
        className={`absolute left-0 right-0 top-full overflow-hidden border-b border-sand-border bg-surface/95 shadow-md backdrop-blur-md transition-all duration-200 motion-reduce:transition-none md:hidden ${
          menuOpen
            ? "max-h-64 translate-y-0 opacity-100"
            : "pointer-events-none max-h-0 -translate-y-1 opacity-0"
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3 sm:px-6">
          {contentsNav.map((content) => (
            <NavLink
              key={content.label}
              to={content.to}
              end={content.to === "/"}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2.5 text-sm transition-colors ${focusClass} ${
                  isActive
                    ? "bg-sand font-semibold text-caramel"
                    : "font-medium text-ink hover:bg-sand/70"
                }`
              }
            >
              {content.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
