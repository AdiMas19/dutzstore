"use client";
import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
    alert(`${product.title} berhasil ditambah ke Tas Belanja!`);
  };

  
  const checkoutWA = () => {
    if (cart.length === 0) return alert("Tas Belanja kosong!");
    
    const nomorWA = "6281952096369"; 
    let listBarang = cart.map((item, i) => `${i+1}. ${item.title} (Rp ${Math.round(item.price * 15000)})`).join("%0A");
    let total = cart.reduce((sum, item) => sum + (item.price * 15000), 0);
    
    const pesan = `Halo DutzStore! Saya ingin beli:%0A${listBarang}%0A%0A*Total: Rp ${Math.round(total)}*`;
    window.open(`https://wa.me/${nomorWA}?text=${pesan}`, "_blank");
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, checkoutWA }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);