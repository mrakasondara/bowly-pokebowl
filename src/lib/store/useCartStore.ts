import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { MenuPreset } from "../type";

interface detailsBowl {
  base?: string;
  protein?: string;
  toppings?: string[];
  sauces?: string[];
  extras?: string[];
}

export interface cartItemInterface {
  cartId?: string;
  customizeId?: string | undefined;
  name?: any;
  unitPrice?: any;
  quantity?: any;
  details?: detailsBowl;
  isCustom?: boolean;
  image?: string;
}

export interface bowlInterface {
  id?: string;
  customizeId?: string | undefined;
  name?: any;
  price?: any;
  quantity?: any;
  details?: detailsBowl;
  preset?: MenuPreset;
  image?: string;
}

interface CartStore {
  cart: cartItemInterface[];
  addItem: (item: cartItemInterface) => void;
  updateQty: (cartId: string, delta: number) => void;
  getTotalPrice: () => number;
  removeItem: (cartId: string) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      cart: [],
      isOpen: false,
      addItem: (item) =>
        set((state) => ({ cart: [...state.cart, item], isOpen: true })),
      updateQty: (cartId, delta) =>
        set((state) => ({
          cart: state.cart
            .map((item) =>
              item.cartId === cartId
                ? { ...item, quantity: Math.max(0, item.quantity + delta) }
                : item
            )
            .filter((item) => item.quantity > 0),
        })),
      getTotalPrice: () => {
        const { cart } = get();
        return cart.reduce(
          (total, item) => total + item.unitPrice * item.quantity,
          0
        );
      },
      removeItem: (cartId) =>
        set((state) => ({
          cart: state.cart.filter((item) => item.cartId !== cartId),
        })),
      clearCart: () => set({ cart: [] }),
    }),
    { name: "bowly-cart-storage" }
  )
);
