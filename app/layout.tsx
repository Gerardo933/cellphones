import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Accesorios Móviles | Estefani Meza",
  description: "Tienda de accesorios para celulares — diseños únicos y personalizados hechos a mano",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${geist.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-gray-50">
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer className="bg-violet-900 text-violet-200 text-center py-5 text-sm">
          <p className="font-semibold text-white">Accesorios Móviles</p>
          <p className="mt-1">Diseñado por Meza Romero Estefani Guadalupe · {new Date().getFullYear()}</p>
        </footer>
      </body>
    </html>
  );
}
