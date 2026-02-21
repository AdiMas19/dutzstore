import "./globals.css";
import { CartProvider } from "../context/CartContext";

export const metadata = {
  title: "DutzStore - Best Clothing",
  description: "Marketplace baju pria terbaik",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        {/* Membungkus seluruh aplikasi dengan CartProvider agar fitur keranjang aktif */}
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}