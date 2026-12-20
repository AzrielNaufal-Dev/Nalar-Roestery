export type CartItem = {
  id: string;
  name: string;
  size: string;
  grinding: string;
  price: number;
  quantity: number;
};

export type ShippingForm = {
  name: string;
  phone: string;
  address: string;
  shipping: string;
};

export type CheckoutStep = "cart" | "checkout" | "summary";

export type CartState = {
  items: CartItem[];
  selectedIds: string[];
  shipping: ShippingForm;
  step: CheckoutStep;
};

export type CartAction =
  | { type: "ADD"; payload: Omit<CartItem, "quantity"> }
  | { type: "INCREASE"; payload: string }
  | { type: "DECREASE"; payload: string }
  | { type: "REMOVE"; payload: string }
  | { type: "TOGGLE_SELECT"; payload: string }
  | { type: "TOGGLE_SELECT_ALL" }
  | { type: "UPDATE_SHIPPING"; payload: Partial<ShippingForm> }
  | { type: "SET_STEP"; payload: CheckoutStep }
  | { type: "RESET_CART" };

export const initialCartState: CartState = {
  items: [],
  selectedIds: [],
  shipping: {
    name: "",
    phone: "",
    address: "",
    shipping: "Kurir Instan (GoSend/Grab)",
  },
  step: "cart",
};

export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD": {
      const uniqueId = `${action.payload.id}-${action.payload.size}-${action.payload.grinding}`;
      const existingItem = state.items.find((item) => item.id === uniqueId);

      if (existingItem) {
        return {
          ...state,
          items: state.items.map((item) =>
            item.id === uniqueId
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          ),
          selectedIds: state.selectedIds.includes(uniqueId)
            ? state.selectedIds
            : [...state.selectedIds, uniqueId],
        };
      }

      return {
        ...state,
        items: [
          ...state.items,
          { ...action.payload, id: uniqueId, quantity: 1 },
        ],
        selectedIds: [...state.selectedIds, uniqueId],
      };
    }

    case "INCREASE": {
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      };
    }

    case "DECREASE": {
      const items = state.items
        .map((item) =>
          item.id === action.payload
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        )
        .filter((item) => item.quantity > 0);
      return {
        ...state,
        items,
        selectedIds: state.selectedIds.filter((id) =>
          items.some((item) => item.id === id),
        ),
      };
    }

    case "REMOVE": {
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
        selectedIds: state.selectedIds.filter((id) => id !== action.payload),
      };
    }

    case "TOGGLE_SELECT":
      return {
        ...state,
        selectedIds: state.selectedIds.includes(action.payload)
          ? state.selectedIds.filter((id) => id !== action.payload)
          : [...state.selectedIds, action.payload],
      };

    case "TOGGLE_SELECT_ALL":
      return {
        ...state,
        selectedIds:
          state.selectedIds.length === state.items.length
            ? []
            : state.items.map((item) => item.id),
      };

    case "UPDATE_SHIPPING":
      return {
        ...state,
        shipping: { ...state.shipping, ...action.payload },
      };

    case "SET_STEP":
      return { ...state, step: action.payload };

    case "RESET_CART":
      return {
        ...initialCartState,
        items: [],
        selectedIds: [],
        step: "cart",
      };

    default:
      return state;
  }
}
