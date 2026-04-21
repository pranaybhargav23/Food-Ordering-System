import React, { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  // cart is an object: { [itemId]: { ...itemData, qty: number } }
  const [cartItems, setCartItems] = useState({});

  const addToCart = React.useCallback((item) => {
    setCartItems((prev) => {
      const existing = prev[item.id];
      if (existing) {
        return { ...prev, [item.id]: { ...existing, qty: existing.qty + 1 } };
      }
      return { ...prev, [item.id]: { ...item, qty: 1 } };
    });
  }, []);

  const removeFromCart = React.useCallback((item) => {
    setCartItems((prev) => {
      const existing = prev[item.id];
      if (!existing) return prev;
      if (existing.qty <= 1) {
        const updated = { ...prev };
        delete updated[item.id];
        return updated;
      }
      return { ...prev, [item.id]: { ...existing, qty: existing.qty - 1 } };
    });
  }, []);

  const clearCart = React.useCallback(() => {
    setCartItems({});
  }, []);

  const getItemQty = React.useCallback((itemId) => {
    return cartItems[itemId]?.qty || 0;
  }, [cartItems]);

  const totalItems = React.useMemo(() => Object.values(cartItems).reduce((sum, item) => sum + item.qty, 0), [cartItems]);
  const totalPrice = React.useMemo(() => Object.values(cartItems).reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  ), [cartItems]);

  const contextValue = React.useMemo(() => ({
    cartItems,
    addToCart,
    removeFromCart,
    clearCart,
    getItemQty,
    totalItems,
    totalPrice,
  }), [cartItems, addToCart, removeFromCart, clearCart, getItemQty, totalItems, totalPrice]);

  return (
    <CartContext.Provider value={contextValue}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
