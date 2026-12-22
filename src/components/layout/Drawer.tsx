import { ArrowLeft, X } from "lucide-react";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type Dispatch,
} from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import type { CartAction, CartState } from "../../reducers/Reducer";
import CartItemsStep from "../checkout/CartItemsStep";
import ShippingFormStep from "../checkout/ShippingFormStep";
import OrderSummaryStep from "../checkout/OrderSummaryStep";
import { useDrawerSheet } from "../../hooks/useDrawerSheet";
import { useDrawerScrollLock } from "../../hooks/useDrawerScrollLock";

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
  const contentRef = useRef<HTMLDivElement>(null);
  const {
    panelRef,
    sheetHeight,
    isDragging,
    resetSheet,
    expandSheet,
    startDrag,
    moveDrag,
    endDrag,
  } = useDrawerSheet();
  const [stepDirection, setStepDirection] = useState(1);

  const selectedItems = useMemo(
    () => cart.items.filter((item) => cart.selectedIds.includes(item.id)),
    [cart.items, cart.selectedIds],
  );
  const subtotal = selectedItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  useDrawerScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        dispatch({ type: "SET_STEP", payload: "cart" });
        resetSheet();
        onClose();
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose, dispatch, resetSheet]);

  useEffect(() => {
    if (isOpen) contentRef.current?.focus();
  }, [isOpen, cart.step]);

  const closeDrawer = () => {
    dispatch({ type: "SET_STEP", payload: "cart" });
    resetSheet();
    onClose();
  };

  const setStep = (step: CartState["step"]) => {
    const currentIndex =
      cart.step === "cart" ? 0 : cart.step === "checkout" ? 1 : 2;
    const nextIndex = step === "cart" ? 0 : step === "checkout" ? 1 : 2;
    setStepDirection(nextIndex >= currentIndex ? 1 : -1);
    dispatch({ type: "SET_STEP", payload: step });
  };

  const headerTitle =
    cart.step === "cart"
      ? `Keranjang Belanja (${cart.items.length})`
      : cart.step === "checkout"
        ? "Detail Pengiriman"
        : "Ringkasan Pesanan";

  return createPortal(
    <AnimatePresence>
      {isOpen && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="drawer-backdrop fixed inset-0 z-50 flex items-end justify-end bg-ink/40 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={headerTitle}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) closeDrawer();
      }}
    >
      <motion.aside
        ref={panelRef}
        initial={window.matchMedia("(min-width: 768px)").matches ? { x: "100%" } : { y: "100%" }}
        animate={{ x: 0, y: 0 }}
        exit={window.matchMedia("(min-width: 768px)").matches ? { x: "100%" } : { y: "100%" }}
        transition={{ type: "spring", stiffness: 360, damping: 34 }}
        className={`drawer-panel flex flex-col bg-surface shadow-[-12px_0_32px_rgba(46,45,43,0.18)] ${
          isDragging ? "drawer-dragging" : ""
        }`}
        style={{ "--sheet-height": sheetHeight } as CSSProperties}
      >
        <div
          className="drawer-drag-zone shrink-0"
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={(event) => endDrag(event, closeDrawer)}
          onPointerCancel={(event) => endDrag(event, closeDrawer)}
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
            className="grid size-10 place-items-center rounded-full text-taupe hover:bg-sand hover:text-ink"
            aria-label="Tutup keranjang"
          >
            <X size={22} />
          </button>
        </header>

        <div ref={contentRef} tabIndex={-1} className="flex min-h-0 flex-1 flex-col outline-none">
          <AnimatePresence mode="wait" initial={false} custom={stepDirection}>
            {cart.step === "cart" && (
          <motion.div
            key="cart"
            custom={stepDirection}
            initial={{ opacity: 0, x: stepDirection * 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: stepDirection * -24 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="flex min-h-0 flex-1 flex-col"
          >
            <CartItemsStep
              cart={cart}
              dispatch={dispatch}
              onCheckout={() => setStep("checkout")}
            />
          </motion.div>
            )}
            {cart.step === "checkout" && (
          <motion.div
            key="checkout"
            custom={stepDirection}
            initial={{ opacity: 0, x: stepDirection * 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: stepDirection * -24 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="flex min-h-0 flex-1 flex-col"
          >
            <ShippingFormStep
              cart={cart}
              dispatch={dispatch}
              subtotal={subtotal}
              onSubmit={() => setStep("summary")}
              onInputFocus={() => {
                if (!window.matchMedia("(min-width: 768px)").matches) {
                  expandSheet();
                }
              }}
            />
          </motion.div>
            )}
            {cart.step === "summary" && (
          <motion.div
            key="summary"
            custom={stepDirection}
            initial={{ opacity: 0, x: stepDirection * 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: stepDirection * -24 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="flex min-h-0 flex-1 flex-col"
          >
            <OrderSummaryStep
              cart={cart}
              dispatch={dispatch}
              subtotal={subtotal}
              selectedItems={selectedItems}
              onClose={onClose}
            />
          </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.aside>
    </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
