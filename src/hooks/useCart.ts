'use client';

import { useCallback, useEffect, useState } from 'react';
import { clearStoredCart, getStoredCart, saveStoredCart } from '@/lib/storage';
import { CartItem } from '@/lib/types';

// Cart state and persistence hook (corresponding to temp/js/cart-actions.js + storage.js + badge.js)
export function useCart(onNotify: (message: string) => void) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setCart(getStoredCart());
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    saveStoredCart(cart);
  }, [cart, isLoaded]);

  const addToCart = useCallback(
    (item: Omit<CartItem, 'qty'>) => {
      const key = item.cartKey || String(item.id);
      setCart((prev) => {
        const existing = prev.find((c) => (c.cartKey || String(c.id)) === key);
        if (existing) {
          return prev.map((c) =>
            (c.cartKey || String(c.id)) === key ? { ...c, qty: c.qty + 1 } : c
          );
        }
        return [...prev, { ...item, cartKey: key, qty: 1 }];
      });
      onNotify(`${item.name} added to cart!`);
    },
    [onNotify]
  );

  const increaseItemQty = useCallback((key: string) => {
    setCart((prev) =>
      prev.map((c) =>
        (c.cartKey || String(c.id)) === key ? { ...c, qty: c.qty + 1 } : c
      )
    );
  }, []);

  const decreaseItemQty = useCallback((key: string) => {
    setCart((prev) =>
      prev
        .map((c) =>
          (c.cartKey || String(c.id)) === key ? { ...c, qty: c.qty - 1 } : c
        )
        .filter((c) => c.qty > 0)
    );
  }, []);

  const removeItemFromCart = useCallback((key: string) => {
    setCart((prev) => prev.filter((c) => (c.cartKey || String(c.id)) !== key));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    clearStoredCart();
  }, []);

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  return {
    cart,
    totalItems,
    addToCart,
    increaseItemQty,
    decreaseItemQty,
    removeItemFromCart,
    clearCart
  };
}
