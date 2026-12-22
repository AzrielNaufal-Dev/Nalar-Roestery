import { useEffect, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { ENABLE_DEMO_MODE } from "../config/features";
import {
  advanceOrderStatus,
  createDemoOrder,
  deleteSavedOrder,
  getSavedOrders,
  ORDER_STATUS_ORDER,
  resetOrderStatus,
  saveOrder,
  type SavedOrder,
} from "../components/utils/orders";

export function useSavedOrders() {
  const [searchParams] = useSearchParams();
  const initialCode = searchParams.get("code")?.trim() ?? "";
  const [orders, setOrders] = useState<SavedOrder[]>(getSavedOrders);
  const [searchValue, setSearchValue] = useState(initialCode);
  const [activeCode, setActiveCode] = useState<string | null>(() => {
    if (initialCode) {
      return (
        getSavedOrders().find(
          (order) =>
            order.orderCode.toUpperCase() === initialCode.toUpperCase(),
        )?.orderCode ?? null
      );
    }
    return getSavedOrders()[0]?.orderCode ?? null;
  });
  const [notFoundCode, setNotFoundCode] = useState<string | null>(
    initialCode &&
      getSavedOrders().every(
        (order) =>
          order.orderCode.toUpperCase() !== initialCode.toUpperCase(),
      )
      ? initialCode
      : null,
  );
  const [isAdvancing, setIsAdvancing] = useState(false);
  const advancingRef = useRef(false);
  const advanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scrollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (advanceTimerRef.current) clearTimeout(advanceTimerRef.current);
      if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
    },
    [],
  );

  const activeOrder =
    orders.find((order) => order.orderCode === activeCode) ?? null;
  const activeStatusIndex = activeOrder
    ? Math.max(0, ORDER_STATUS_ORDER.indexOf(activeOrder.status))
    : 0;

  const runSearch = (event: FormEvent) => {
    event.preventDefault();
    const code = searchValue.trim();
    if (!code) {
      setNotFoundCode(null);
      setActiveCode(orders[0]?.orderCode ?? null);
      return;
    }

    const found = orders.find(
      (order) => order.orderCode.toUpperCase() === code.toUpperCase(),
    );
    if (found) {
      setNotFoundCode(null);
      setActiveCode(found.orderCode);
    } else {
      setNotFoundCode(code);
      setActiveCode(null);
    }
  };

  const resetSearch = () => {
    setSearchValue("");
    setNotFoundCode(null);
    setActiveCode(orders[0]?.orderCode ?? null);
  };

  const createDemo = () => {
    if (!ENABLE_DEMO_MODE) return;
    const demo = createDemoOrder();
    if (!demo) return;
    const nextOrders = saveOrder(demo);
    setOrders(nextOrders);
    setSearchValue(demo.orderCode);
    setNotFoundCode(null);
    setActiveCode(demo.orderCode);
  };

  const selectOrder = (orderCode: string, scrollToDetail?: () => void) => {
    setActiveCode(orderCode);
    setSearchValue(orderCode);
    setNotFoundCode(null);
    if (scrollToDetail) {
      if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = setTimeout(scrollToDetail, 80);
    }
  };

  const advanceStatus = () => {
    if (!activeOrder || advancingRef.current) return;
    advancingRef.current = true;
    setIsAdvancing(true);
    advanceOrderStatus(activeOrder.orderCode);
    setOrders(getSavedOrders());
    if (advanceTimerRef.current) clearTimeout(advanceTimerRef.current);
    advanceTimerRef.current = setTimeout(() => {
      advancingRef.current = false;
      setIsAdvancing(false);
    }, 300);
  };

  const resetStatus = () => {
    if (!activeOrder) return;
    setOrders(resetOrderStatus(activeOrder.orderCode));
  };

  const deleteOrder = () => {
    if (!activeOrder) return;
    const nextOrders = deleteSavedOrder(activeOrder.orderCode);
    setOrders(nextOrders);
    setActiveCode(nextOrders[0]?.orderCode ?? null);
    setSearchValue("");
  };

  return {
    orders,
    activeOrder,
    activeStatusIndex,
    activeCode,
    searchValue,
    setSearchValue,
    notFoundCode,
    isAdvancing,
    runSearch,
    resetSearch,
    createDemo,
    selectOrder,
    advanceStatus,
    resetStatus,
    deleteOrder,
  };
}
