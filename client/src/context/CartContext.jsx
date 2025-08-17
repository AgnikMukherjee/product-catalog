import { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const exists = cart.find((item) => item._id === product._id);
    if (exists) {
      setCart(cart.map((item) =>
        item._id === product._id ? { ...item, qty: item.qty + 1 } : item
      ));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const updateQty = (id, qty) => {
    setCart(cart.map((item) =>
      item._id === id ? { ...item, qty } : item
    ));
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, updateQty }}>
      {children}
    </CartContext.Provider>
  );
};
