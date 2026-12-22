import { useCallback, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";

export function useDrawerSheet() {
  const panelRef = useRef<HTMLElement>(null);
  const dragStartY = useRef<number | null>(null);
  const [sheetHeight, setSheetHeight] = useState("60dvh");
  const [isDragging, setIsDragging] = useState(false);

  const resetSheet = useCallback(() => setSheetHeight("60dvh"), []);
  const expandSheet = useCallback(() => {
    setSheetHeight("95dvh");
    panelRef.current?.style.setProperty("--sheet-height", "95dvh");
  }, []);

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
      sheetHeight === "95dvh" ? viewportHeight * 0.95 : viewportHeight * 0.6;
    const nextHeight = Math.max(
      viewportHeight * 0.48,
      Math.min(viewportHeight * 0.95, currentHeight - delta),
    );
    panelRef.current?.style.setProperty("--sheet-height", `${nextHeight}px`);
  };

  const endDrag = (
    event: ReactPointerEvent<HTMLDivElement>,
    onClose: () => void,
  ) => {
    if (dragStartY.current === null) return;
    const delta = event.clientY - dragStartY.current;
    const viewportHeight = window.innerHeight;

    if (delta > viewportHeight * 0.18) {
      onClose();
    } else if (delta < -viewportHeight * 0.12) {
      expandSheet();
    } else {
      if (sheetHeight === "95dvh") {
        expandSheet();
      } else {
        resetSheet();
        panelRef.current?.style.setProperty("--sheet-height", "60dvh");
      }
    }
    dragStartY.current = null;
    setIsDragging(false);
  };

  return {
    panelRef,
    sheetHeight,
    setSheetHeight,
    isDragging,
    resetSheet,
    expandSheet,
    startDrag,
    moveDrag,
    endDrag,
  };
}
