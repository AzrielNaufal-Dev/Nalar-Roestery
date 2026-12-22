import { useState } from "react";
import { generateOrderCode } from "../components/utils/orders";

export function useOrderCode() {
  const [orderCode, setOrderCode] = useState(generateOrderCode);
  const refreshOrderCode = () => setOrderCode(generateOrderCode());
  return { orderCode, refreshOrderCode };
}
