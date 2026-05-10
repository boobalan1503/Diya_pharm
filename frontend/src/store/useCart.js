import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCart = create(
  persist(
    (set, get) => ({
      items: [],
      addToCart: (product, qty = 1) => {
        const currentItems = get().items;
        const existing = currentItems.find((i) => i.id === product.id);
        if (existing) {
          set({
            items: currentItems.map((i) =>
              i.id === product.id ? { ...i, qty: i.qty + qty } : i
            ),
          });
        } else {
          set({ items: [...currentItems, { ...product, qty }] });
        }
      },
      clearCart: () => set({ items: [] }),
    }),
    { name: 'diya-cart-storage' }
  )
);