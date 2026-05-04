import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const CartContext = createContext(null);

const STORAGE_KEY = 'dcx_cart_v1';

function readInitialCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readInitialCart);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // If storage is unavailable, keep cart in-memory only.
    }
  }, [items]);

  const addToCart = useCallback((product) => {
    if (!product || typeof product !== 'object') return;
    setItems((prev) => [...prev, product]);
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const removeItemAt = useCallback((index) => {
    if (typeof index !== 'number' || index < 0) return;
    setItems((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const value = useMemo(
    () => ({ items, addToCart, clearCart, removeItemAt }),
    [items, addToCart, clearCart, removeItemAt],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}

