"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useCart } from "../../context/CartContext";

export default function KatalogPage() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const { cart, checkoutWA } = useCart();

  useEffect(() => {
    // Mengambil data dari API Publik sesuai syarat tugas
    fetch('https://fakestoreapi.com/products/category/men\'s clothing')
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  // Fitur Cari: Menyaring produk secara dinamis (CSR)
  const filteredProducts = products.filter(item => 
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#f8f0ff] to-[#e8f4ff] font-sans pb-20">
      {/* Header Pro & Mewah */}
      <header className="bg-white/70 backdrop-blur-xl sticky top-0 z-50 border-b border-white/40 shadow-sm p-5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-6">
          <Link href="/" className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-700 to-pink-600 italic tracking-tighter">
            DUTZSTORE.COM
          </Link>
          
          {/* Input Cari yang Aktif */}
          <div className="flex-1 flex w-full bg-white/50 border-2 border-purple-100 rounded-2xl overflow-hidden focus-within:border-purple-500 focus-within:ring-4 focus-within:ring-purple-500/10 transition-all shadow-inner">
            <input 
              type="text" 
              placeholder="Cari koleksi eksklusif kamu..." 
              className="flex-1 px-6 py-3 bg-transparent outline-none font-medium text-slate-700"
              onChange={(e) => setSearch(e.target.value)}
            />
            <button className="bg-slate-900 text-white px-8 py-3 font-black hover:bg-purple-700 transition-colors">CARI</button>
          </div>

          {/* Fitur Keranjang Pro */}
          <button 
            onClick={checkoutWA}
            className="group relative bg-white border-2 border-purple-100 p-3 px-6 rounded-2xl flex items-center gap-3 hover:border-purple-500 transition-all shadow-lg active:scale-95"
          >
            <span className="text-2xl group-hover:animate-bounce">🛒</span>
            <div className="text-left">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Tas Belanja</p>
              <p className="text-sm font-bold text-slate-800">{cart.length} Barang</p>
            </div>
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-[10px] font-black w-6 h-6 flex items-center justify-center rounded-full shadow-lg animate-pulse">
                {cart.length}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Grid Produk dengan Efek Mengambang (Hover) */}
      <div className="max-w-7xl mx-auto p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredProducts.map((item) => (
            <div 
              key={item.id} 
              className="group relative bg-white/60 backdrop-blur-md border border-white/50 rounded-[2.5rem] p-6 shadow-xl hover:shadow-2xl hover:-translate-y-4 transition-all duration-500 flex flex-col h-[550px]"
            >
              {/* Image Box */}
              <div className="h-64 bg-white rounded-[2rem] p-8 flex items-center justify-center shadow-inner group-hover:scale-105 transition-transform duration-500 overflow-hidden">
                <img src={item.image} alt={item.title} className="h-full object-contain" />
              </div>

              {/* Info Box */}
              <div className="mt-8 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="text-xs font-black text-purple-400 uppercase tracking-widest mb-2">Exclusive Collection</h2>
                  <h3 className="text-lg font-bold text-slate-800 line-clamp-2 leading-tight">{item.title}</h3>
                </div>
                
                <div className="mt-6 space-y-4">
                  <p className="text-3xl font-black text-slate-900">
                    Rp {Math.round(item.price * 15000).toLocaleString('id-ID')}
                  </p>
                  <Link 
                    href={`/katalog/${item.id}`} 
                    className="block w-full text-center bg-slate-900 text-white py-4 rounded-2xl font-black tracking-widest text-xs hover:bg-purple-700 hover:shadow-lg hover:shadow-purple-500/30 transition-all active:scale-95"
                  >
                    LIHAT DETAIL
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Notifikasi jika pencarian kosong */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-4xl">🔍</p>
            <p className="text-slate-500 font-bold mt-4">Koleksi "{search}" tidak ditemukan.</p>
          </div>
        )}
      </div>
    </main>
  );
}