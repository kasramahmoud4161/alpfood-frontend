"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, User, Menu, X } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? "bg-white/70 backdrop-blur-xl border-b border-white/20 py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* لوگو */}
        <Link href="/" className="text-2xl font-black text-alpPrimary tracking-tighter">
         <img src="./components/alplogo.png"  alt="Alp Food Logo"  className="w-12 h-12 object-contain" />
        </Link>

        {/* منو دسکتاپ */}
        <div className="hidden md:flex items-center gap-10 text-sm font-medium text-gray-600">
          {["خانه", "منوی غذاها", "مجله سلامتی", "تماس با ما"].map((item) => (
            <Link key={item} href="#" className="hover:text-alpPrimary transition-colors duration-300">
              {item}
            </Link>
          ))}
        </div>

        {/* آیکون‌ها */}
        <div className="flex items-center gap-5">
          <button className="p-2 hover:bg-gray-100 rounded-full transition-all">
            <ShoppingBag className="w-5 h-5 text-alpText" />
          </button>
          <button className="md:hidden p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </motion.nav>
  );
}