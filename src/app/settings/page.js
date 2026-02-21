"use client";
import Link from "next/link";
import { useState } from "react";

export default function SettingsPage() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <main className={`min-h-screen p-8 transition-colors ${darkMode ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-800'}`}>
      <div className="max-w-2xl mx-auto bg-white/10 backdrop-blur-md border rounded-[2rem] p-10 shadow-2xl">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-black italic">APP SETTINGS</h1>
          <Link href="/" className="text-sm font-bold bg-purple-600 text-white px-4 py-2 rounded-full">KEMBALI</Link>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between p-4 border rounded-2xl">
            <div>
              <p className="font-bold uppercase text-xs tracking-widest">Dark Mode (CSR Demo)</p>
              <p className="text-[10px] opacity-60 italic">Implementasi Client-Side Rendering</p>
            </div>
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className={`w-14 h-8 rounded-full transition-all relative ${darkMode ? 'bg-purple-600' : 'bg-slate-300'}`}
            >
              <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${darkMode ? 'left-7' : 'left-1'}`} />
            </button>
          </div>
          <div className="p-4 border border-dashed rounded-2xl opacity-50 text-center text-[10px] uppercase font-bold tracking-widest">Fitur Lain Segera Hadir</div>
        </div>
      </div>
    </main>
  );
}