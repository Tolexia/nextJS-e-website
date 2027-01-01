import { createContext, useContext, useEffect, useState } from 'react';
import { parseCartFromStorage } from '@/utils/cartImage';
import { addLine, normalizeCart, setLineQuantity } from '@/lib/cart.mjs';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setItems(normalizeCart(parseCartFromStorage()));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) {
      return;
    }
    localStorage.setItem('cart', JSON.stringify(items));
  }, [items, hydrated]);

  function addItem(item, quantity) {
    setItems((prev) => addLine(prev, item, quantity));
    setCartOpen(true);
  }

  function setQuantity(key, quantity) {
    setItems((prev) => setLineQuantity(prev, key, quantity));
  }

  function clearCart() {
    setItems([]);
  }

  const itemCount = items.reduce((sum, item) => sum + (Number(item?.nb) || 0), 0);

  return (
    <CartContext.Provider
      value={{
        items,
        itemCount,
        cartOpen,
        setCartOpen,
        addItem,
        setQuantity,
        clearCart,
        hydrated,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
}
