import { useEffect, useState } from "react";
import { CartContextState } from "./cart-context";

const Cartcontext = ({ children }) => {
  const [cartdata, setcartdata] = useState(() => {
    try {
      const savedCart = localStorage.getItem("byzon-cart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.error("Unable to restore the shopping cart:", error);
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("byzon-cart", JSON.stringify(cartdata));
    } catch (error) {
      console.error("Unable to save the shopping cart:", error);
    }
  }, [cartdata]);

  const addToCart = (prop, quantity = 1) => {
    if (!prop?.id || !Number.isInteger(quantity) || quantity < 1) return;
    setcartdata((currentCart) => {
      const existingProduct = currentCart.some((item) => item.id === prop.id);
      return existingProduct
        ? currentCart.map((item) =>
            item.id === prop.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          )
        : [...currentCart, { ...prop, quantity }];
    });
  };

  const updateQuantity = (productId, action) => {
    setcartdata((currentCart) =>
      currentCart
        .map((item) => {
          if (item.id !== productId) return item;
          const quantity =
            item.quantity + (action === "increase" ? 1 : -1);
          return quantity > 0 ? { ...item, quantity } : null;
        })
        .filter(Boolean)
    );
  };

  const removeFromCart = (productId) => {
    setcartdata((currentCart) =>
      currentCart.filter((item) => item.id !== productId)
    );
  };

  return (
    <CartContextState.Provider
      value={{ addToCart, cartdata, updateQuantity, removeFromCart }}
    >
      {children}
    </CartContextState.Provider>
  );
};
export default Cartcontext;
