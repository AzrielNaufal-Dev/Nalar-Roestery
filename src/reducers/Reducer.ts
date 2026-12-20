type CartItem = {
  id: string;
  name: string;
  size: "200g" | "500g" | "1kg";
  grinding: "Biji Utuh" | "Halus/Espresso" | "Sedang";
  price: number;
  quantity: number;
};

type CartState = {
  items: CartItem[];
};

type CartAction =
  | { type: "ADD"; payload: Omit<CartItem, "quantity"> }
  | { type: "INCREASE"; payload: string }
  | { type: "DECREASE"; payload: string }
  | { type: "REMOVE"; payload: string };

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
        };
      }

      return {
        ...state,
        items: [
          ...state.items,
          { ...action.payload, id: uniqueId, quantity: 1 },
        ],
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
      return {
        ...state,
        items: state.items
          .map((item) =>
            item.id === action.payload
              ? { ...item, quantity: item.quantity - 1 }
              : item,
          )
          .filter((item) => item.quantity > 0),
      };
    }

    case "REMOVE": {
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      };
    }

    default:
      return state;
  }
}
