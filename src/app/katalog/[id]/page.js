"use client";
import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function DetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart, checkoutWA } = useCart();

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data));
  }, [id]);

  if (!product) return <div className="p-20 text-center font-bold">Loading Product...</div>;

  return (
    <main className="min-h-screen bg-slate-100 p-8 flex items-center justify-center">
      <div className="max-w-5xl w-full bg-white rounded-[2rem] shadow-2xl p-10 flex flex-col md:flex-row gap-10">
        <div className="w-full md:w-1/2 p-10 bg-slate-50 rounded-2xl">
          <img src={product.image} className="w-full h-80 object-contain" />
        </div>
        <div className="w-full md:w-1/2 space-y-6">
          <h1 className="text-3xl font-black text-slate-800">{product.title}</h1>
          <p className="text-slate-600 text-sm leading-relaxed">{product.description}</p>
          <div className="text-5xl font-black text-purple-700">Rp {Math.round(product.price * 15000)}</div>
          
          <div className="flex gap-4 pt-10">
            {/* FITUR KLIK: Buy Now langsung Checkout */}
            <button 
              onClick={() => { addToCart(product); setTimeout(checkoutWA, 500); }}
              className="flex-1 bg-purple-600 text-white font-black py-4 rounded-xl shadow-lg hover:bg-purple-700"
            >
              BUY NOW
            </button>
            <button 
              onClick={() => addToCart(product)}
              className="flex-1 bg-orange-500 text-white font-black py-4 rounded-xl shadow-lg hover:bg-orange-600"
            >
              + KERANJANG
            </button>
          </div>
          <Link href="/katalog" className="block text-center text-slate-400 font-bold hover:text-purple-600 mt-4 underline">Kembali ke Katalog</Link>
        </div>
      </div>
    </main>
  );
}