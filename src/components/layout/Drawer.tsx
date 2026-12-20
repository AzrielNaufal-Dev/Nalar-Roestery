import { ArrowLeft, X } from "lucide-react";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type Dispatch,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { createPortal } from "react-dom";
import type { CartAction, CartState } from "../../reducers/Reducer";
import CartItemsStep from "../checkout/CartItemsStep";
import ShippingFormStep from "../checkout/ShippingFormStep";
import OrderSummaryStep from "../checkout/OrderSummaryStep";

type DrawerProps = {
  isOpen: boolean;
  onClose: () => void;
  cart: CartState;
  dispatch: Dispatch<CartAction>;
};

export default function Drawer({
  isOpen,
  onClose,
  cart,
  dispatch,
}: DrawerProps) {
  const panelRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const dragStartY = useRef<number | null>(null);
  const [sheetHeight, setSheetHeight] = useState("60dvh");
  const [isDragging, setIsDragging] = useState(false);

  const selectedItems = useMemo(
    () => cart.items.filter((item) => cart.selectedIds.includes(item.id)),
    [cart.items, cart.selectedIds],
  );
  const subtotal = selectedItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    setSheetHeight("60dvh");
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        dispatch({ type: "SET_STEP", payload: "cart" });
        onClose();
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose, dispatch]);

  useEffect(() => {
    if (isOpen) contentRef.current?.focus();
  }, [isOpen, cart.step]);

  if (!isOpen) return null;

  const closeDrawer = () => {
    dispatch({ type: "SET_STEP", payload: "cart" });
    onClose();
  };

  const setStep = (step: CartState["step"]) =>
    dispatch({ type: "SET_STEP", payload: step });

  const startDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (window.matchMedia("(min-width: 768px)").matches) return;
    dragStartY.current = event.clientY;
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const moveDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (dragStartY.current === null) return;
    const delta = event.clientY - dragStartY.current;
    const viewportHeight = window.innerHeight;
    const currentHeight =
      sheetHeight === "95dvh"
        ? viewportHeight * 0.95
        : viewportHeight * 0.6;
    const nextHeight = Math.max(
      viewportHeight * 0.48,
      Math.min(viewportHeight * 0.95, currentHeight - delta),
    );
    panelRef.current?.style.setProperty("--sheet-height", `${nextHeight}px`);
  };

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (dragStartY.current === null) return;
    const delta = event.clientY - dragStartY.current;
    const viewportHeight = window.innerHeight;

    if (delta > viewportHeight * 0.18) {
      closeDrawer();
    } else if (delta < -viewportHeight * 0.12) {
      setSheetHeight("95dvh");
      panelRef.current?.style.setProperty("--sheet-height", "95dvh");
    } else {
      const next = sheetHeight === "95dvh" ? "95dvh" : "60dvh";
      setSheetHeight(next);
      panelRef.current?.style.setProperty("--sheet-height", next);
    }

    dragStartY.current = null;
    setIsDragging(false);
  };

  const headerTitle =
    cart.step === "cart"
      ? `Keranjang Belanja (${cart.items.length})`
      : cart.step === "checkout"
        ? "Detail Pengiriman"
        : "Ringkasan Pesanan";

  return createPortal(
    <div
      className="drawer-backdrop fixed inset-0 z-50 flex items-end justify-end bg-ink/40 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label={headerTitle}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) closeDrawer();
      }}
    >
      <aside
        ref={panelRef}
        className={`drawer-panel flex flex-col bg-surface shadow-[-12px_0_32px_rgba(46,45,43,0.18)] ${
          isDragging ? "drawer-dragging" : ""
        }`}
        style={{ "--sheet-height": sheetHeight } as CSSProperties}
      >
        <div
          className="drawer-drag-zone shrink-0"
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <div className="drawer-handle" aria-hidden="true" />
        </div>

        <header className="relative flex shrink-0 items-center justify-between border-b border-sand-border px-4 py-3 sm:px-5">
          {cart.step === "cart" ? (
            <h2 className="font-display text-lg font-bold text-ink">
              {headerTitle}
            </h2>
          ) : (
            <>
              <button
                type="button"
                onClick={() =>
                  setStep(cart.step === "checkout" ? "cart" : "checkout")
                }
                className="flex items-center gap-1 text-sm font-semibold text-coffee"
              >
                <ArrowLeft size={18} />
                {cart.step === "checkout" ? "Kembali" : "Ubah Data"}
              </button>
              <h2 className="absolute left-1/2 -translate-x-1/2 font-display text-base font-bold text-ink">
                {headerTitle}
              </h2>
            </>
          )}
          <button
            type="button"
            onClick={closeDrawer}
            className="grid size-9 place-items-center rounded-full text-taupe hover:bg-sand hover:text-ink"
            aria-label="Tutup keranjang"
          >
            <X size={22} />
          </button>
        </header>

        <div ref={contentRef} tabIndex={-1} className="flex min-h-0 flex-1 flex-col outline-none">
          {cart.step === "cart" && (
            <CartItemsStep
              cart={cart}
              dispatch={dispatch}
              onCheckout={() => setStep("checkout")}
            />
          )}
          {cart.step === "checkout" && (
            <ShippingFormStep
              cart={cart}
              dispatch={dispatch}
              subtotal={subtotal}
              onSubmit={() => setStep("summary")}
            />
          )}
          {cart.step === "summary" && (
            <OrderSummaryStep
              cart={cart}
              dispatch={dispatch}
              subtotal={subtotal}
              selectedItems={selectedItems}
              onClose={onClose}
            />
          )}
        </div>
      </aside>
    </div>,
    document.body,
  );
}
