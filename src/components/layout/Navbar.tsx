import { ShoppingCart } from "lucide-react";
import { NavLink } from "react-router-dom";
import logo from "../../assets/brand/logo_brand.png";

type NavItem = {
  label: string;
  to: string;
  isCart?: boolean;
};

const contentsNav: NavItem[] = [
  { label: "Katalog Kopi", to: "/" },
  { label: "Tentang Kami", to: "/tentang" },
  { label: "Keranjang", to: "/", isCart: true },
  { label: "Status Pesanan", to: "/status-pesanan" },
];

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  isActive
    ? "flex items-center gap-2 text-caramel font-semibold border-b-2 border-caramel h-22.5"
    : "flex items-center gap-2 text-ink hover:text-caramel hover:border-b-2 hover:border-caramel hover:h-22.5";

type NavbarProps = {
  onOpenCart: () => void;
  cartCount?: number;
};

function Navbar({ onOpenCart, cartCount = 0 }: NavbarProps) {
  return (
    <div className="flex justify-between items-center h-23 px-8 border-sand-border border">
      <div className="flex items-center">
        <img src={logo} alt="logo_brand" className="w-20" />

        <div className="text-espresso">
          <h1 className="font-display font-extrabold text-2xl tracking-wide">NALAR</h1>
          <span className="font-sans ">ROASTERY</span>
        </div>
      </div>

      <nav>
        <ul className="flex items-center gap-4">
          {contentsNav.map((content) => (
            <li key={content.label}>
              {content.isCart ? (
                <button
                  type="button"
                  onClick={onOpenCart}
                  className="flex items-center text-ink hover:text-amber-900 cursor-pointer"
                >
                  <ShoppingCart /> {content.label} (<span>{cartCount}</span>)
                </button>
              ) : (
                <NavLink
                  to={content.to}
                  end={content.to === "/"}
                  className={navLinkClass}
                >
                  {content.label}
                </NavLink>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
export default Navbar;
