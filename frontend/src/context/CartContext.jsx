import React, { createContext, useState } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem('cartItems');
    return saved ? JSON.parse(saved) : [];
  });

  const saveItems = (newItems) => {
    setItems(newItems);
    localStorage.setItem('cartItems', JSON.stringify(newItems));
  };

  const addToCart = (pizza, size, quantity = 1) => {
    const itemKey = `${pizza.id}-${size.id}`;
    const existingItem = items.find(item => item.cartKey === itemKey);

    if (existingItem) {
      saveItems(items.map(item =>
        item.cartKey === itemKey
          ? { ...item, so_luong: item.so_luong + quantity }
          : item
      ));
    } else {
      const price = pizza.gia_co_ban * size.he_so_gia;
      saveItems([
        ...items,
        {
          cartKey: itemKey,
          pizza_id: pizza.id,
          size_id: size.id,
          ten: pizza.ten,
          gia_co_ban: pizza.gia_co_ban,
          size_name: size.ten,
          he_so_gia: size.he_so_gia,
          don_gia: price,
          so_luong: quantity,
          hinh_anh: pizza.hinh_anh_chinh
        }
      ]);
    }
  };

  const removeFromCart = (cartKey) => {
    saveItems(items.filter(item => item.cartKey !== cartKey));
  };

  const updateQuantity = (cartKey, quantity) => {
    if (quantity <= 0) {
      removeFromCart(cartKey);
    } else {
      saveItems(items.map(item =>
        item.cartKey === cartKey ? { ...item, so_luong: quantity } : item
      ));
    }
  };

  const clearCart = () => {
    saveItems([]);
  };

  const getTotalPrice = () => {
    return items.reduce((total, item) => total + (item.don_gia * item.so_luong), 0);
  };

  return (
    <CartContext.Provider value={{
      items,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      getTotalPrice
    }}>
      {children}
    </CartContext.Provider>
  );
};
