import { create } from "zustand";

export const useStore = create((set, get) => ({
  cart: [],

  addToCart: (product) =>
    set((state) => {
      const exists = state.cart.find((item) => item.id === product.id);
      if (exists) {
        return {
          cart: state.cart.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          ),
        };
      }
      return {
        cart: [...state.cart, { ...product, quantity: 1 }],
      };
    }),

  removeFromCart: (id) =>
    set((state) => ({
      cart: state.cart.filter((item) => item.id !== id),
    })),

  updateCartQuantity: (id, quantity) =>
    set((state) => ({
      cart: state.cart.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item,
      ),
    })),

  getCartCount: () => {
    const cart = get().cart;
    return cart.reduce((total, item) => total + item.quantity, 0);
  },

  getCartTotal: () => {
    const cart = get().cart;
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  },
}));
