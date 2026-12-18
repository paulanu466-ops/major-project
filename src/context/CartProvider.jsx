import { useMemo, useReducer } from "react";
import { CartContext } from "./cart-context.js";

function cartReducer(state, action) {
    switch (action.type) {
        case "add": {
            const { product, quantity, size, color } = action.item;
            const key = `${product.id}-${size}-${color?.hex ?? "default"}`;
            const existing = state.items.find((item) => item.key === key);
            const items = existing
                ? state.items.map((item) => item.key === key
                    ? { ...item, quantity: item.quantity + quantity }
                    : item)
                : [...state.items, { key, product, quantity, size, color }];

            return { ...state, items };
        }
        case "update-quantity":
            return {
                ...state,
                items: state.items.map((item) => item.key === action.key
                    ? { ...item, quantity: Math.max(1, action.quantity) }
                    : item),
            };
        case "remove": {
            const items = state.items.filter((item) => item.key !== action.key);
            return { items, giftWrap: items.length > 0 && state.giftWrap };
        }
        case "set-gift-wrap":
            return { ...state, giftWrap: state.items.length > 0 && action.checked };
        default:
            return state;
    }
}

export default function CartProvider({ children }) {
    const [state, dispatch] = useReducer(cartReducer, { items: [], giftWrap: false });

    const value = useMemo(() => {
        const itemCount = state.items.reduce((count, item) => count + item.quantity, 0);
        const itemSubtotal = state.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
        const subtotal = itemSubtotal + (state.giftWrap && state.items.length > 0 ? 10 : 0);

        return {
            items: state.items,
            itemCount,
            itemSubtotal,
            giftWrap: state.giftWrap,
            subtotal,
            addItem: (item) => dispatch({ type: "add", item }),
            updateQuantity: (key, quantity) => dispatch({ type: "update-quantity", key, quantity }),
            removeItem: (key) => dispatch({ type: "remove", key }),
            setGiftWrap: (checked) => dispatch({ type: "set-gift-wrap", checked }),
        };
    }, [state]);

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
