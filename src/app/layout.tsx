import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Clarity Academy",
  description: "Simple and modern learning experience",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900">
        <header className="border-b border-gray-200">
          <nav className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4 text-sm">
            <h1 className="font-bold text-xl text-gray-800">Clarity</h1>
            <Link href="/" className="hover:text-gray-600">Home</Link>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
