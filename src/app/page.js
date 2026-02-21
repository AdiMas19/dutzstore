"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function HomePage() {
  const [nama, setNama] = useState("");
  const [mounted, setMounted] = useState(false);

  // Mencegah Hydration Error (Syarat CSR yang baik)
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <main className="relative min-h-screen w-full flex items-center justify-center p-4 bg-gradient-to-br from-[#e0c3fc] via-[#8ec5fc] to-[#f06292] font-sans overflow-hidden">
      
      {/* Background Decor (Opsional: Penambah Estetika) */}
      <div className="absolute top-[-10%] left-[-10%] w-72 h-72 bg-purple-300 rounded-full blur-[100px] opacity-50"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-72 h-72 bg-pink-300 rounded-full blur-[100px] opacity-50"></div>

      <div className="relative z-10 w-full max-w-5xl bg-white/30 backdrop-blur-2xl border border-white/40 shadow-2xl rounded-[3rem] flex flex-col md:flex-row h-auto md:h-[650px] overflow-hidden transition-all duration-500 hover:shadow-purple-500/20">
        
        {/* SIDEBAR NAVIGASI - Rapi & Fungsional */}
        <nav className="w-full md:w-24 bg-white/20 backdrop-blur-md border-r border-white/20 flex flex-row md:flex-col items-center justify-center py-8 gap-10 relative z-50">
          <Link href="/" title="Home" className="group relative">
            <div className="w-12 h-12 bg-white/60 rounded-2xl flex items-center justify-center shadow-lg group-hover:bg-purple-600 group-hover:text-white transition-all duration-300 transform group-hover:rotate-12">🏠</div>
            <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity">HOME</span>
          </Link>
          
          <Link href="/katalog" title="Katalog" className="group relative">
            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center hover:bg-purple-600 hover:text-white transition-all duration-300 transform hover:-rotate-12">📂</div>
            <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity">STORE</span>
          </Link>

          <Link href="/settings" title="Settings" className="group relative">
            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center hover:bg-purple-600 hover:text-white transition-all duration-300 animate-spin-slow">⚙️</div>
            <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity">SETTING</span>
          </Link>
        </nav>

        {/* CONTENT SECTION */}
        <div className="flex-1 p-8 md:p-20 flex flex-col md:flex-row items-center gap-12">
          
          <div className="flex-1 space-y-8">
            <div className="space-y-2">
              <h2 className="text-white text-[11px] font-black tracking-[0.5em] uppercase bg-purple-700/30 w-fit px-5 py-1.5 rounded-full border border-white/20">
                DUTZSTORE EXCLUSIVE
              </h2>
              <h1 className="text-7xl md:text-9xl font-black text-slate-900 leading-[0.85] tracking-tighter">
                Pure <br /> 
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-700 to-pink-600">Elegance</span>
              </h1>
            </div>

            <p className="text-slate-800 text-xl font-medium leading-relaxed">
              Welcome back, <span className="text-purple-800 font-black underline decoration-wavy decoration-pink-400 uppercase tracking-tight">{nama || "Guest"}</span>!
            </p>
            
            <div className="space-y-5 pt-4 relative z-50">
              <div className="relative group">
                <input 
                  type="text" 
                  placeholder="Siapa namamu?" 
                  className="w-full md:w-96 bg-white/50 border-2 border-white/30 rounded-2xl py-5 px-8 text-slate-900 placeholder:text-slate-500 focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 transition-all shadow-xl text-lg font-bold"
                  onChange={(e) => setNama(e.target.value)}
                />
                <span className="absolute right-6 top-5 opacity-30 group-focus-within:opacity-100 transition-opacity">✍️</span>
              </div>

              <div className="pt-4">
                <Link href="/katalog" className="group inline-flex items-center gap-3 bg-slate-900 hover:bg-purple-700 text-white font-black py-5 px-14 rounded-2xl transition-all transform hover:scale-[1.03] shadow-2xl active:scale-95">
                  <span className="tracking-[0.2em] text-sm">EXPLORE NOW</span>
                  <span className="group-hover:translate-x-2 transition-transform">→</span>
                </Link>
              </div>
            </div>
          </div>

          {/* VISUAL ELEMENT */}
          <div className="flex-1 hidden lg:block">
             <div className="relative w-full h-96 bg-gradient-to-tr from-white/40 to-white/10 rounded-[4rem] flex items-center justify-center text-[10rem] shadow-inner border border-white/40 backdrop-blur-sm group transition-all duration-700 hover:rotate-2">
                <span className="drop-shadow-2xl group-hover:scale-110 transition-transform duration-500">🧥</span>
                {/* Aksesoris Melayang */}
                <div className="absolute -top-6 -right-6 animate-bounce text-5xl">✨</div>
                <div className="absolute -bottom-6 -left-6 animate-pulse text-5xl delay-700">💎</div>
             </div>
          </div>

        </div>
      </div>
    </main>
  );
}