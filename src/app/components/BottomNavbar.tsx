"use client";
import { ShoppingBag, User, Home, BookOpen, Search } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function BottomNavbar() {
  const pathname = usePathname();

  return (
    <div className="md:hidden fixed bottom-0 left-0 w-full bg-white/80 backdrop-blur-lg border-t border-gray-100 px-6 py-4 flex justify-between items-center z-50">
      {/* منو ۱: منو */}
      <Link href="/menu" className="p-2 text-gray-500">
        <BookOpen className="w-6 h-6" />
      </Link>

      {/* منو ۲: جستجو */}
      <Link href="/search" className="p-2 text-gray-500">
        <Search className="w-6 h-6" />
      </Link>

      {/* لوگوی آلپ به جای خانه (مرکز صفحه) */}
      <Link href="/" className="bg-alpPrimary p-4 rounded-full -mt-10 shadow-lg border-4 border-white">
        <span className="text-white font-black"><img src="./components/alplogo.png" className="w-8 h-8" /></span>
      </Link>

      {/* منو ۳: سبد خرید */}
      <Link href="/cart" className="p-2 text-gray-500">
        <ShoppingBag className="w-6 h-6" />
      </Link>

      {/* منو ۴: پروفایل */}
      <Link href="/profile" className="p-2 text-gray-500">
        <User className="w-6 h-6" />
      </Link>
    </div>
  );
}