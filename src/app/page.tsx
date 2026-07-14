"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode } from "swiper/modules";
import { getFoods } from "@/app/services/api";
import "swiper/css";
import "swiper/css/free-mode";

import Navbar from "./components/Navbar";
import BottomNavbar from "./components/BottomNavbar";
import Hero from "./components/Hero";
import FoodCard from "./components/FoodCard";

export default function Home() {
  const [foods, setFoods] = useState([]);
  const [categories, setCategories] = useState(["همه غذاها"]);
  const [activeCategory, setActiveCategory] = useState("همه غذاها");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // گرفتن مستقیم اطلاعات از بک‌اند جنگو
    getFoods()
      .then((res) => {
        setFoods(res.data);
        
        // استخراج دسته‌بندی‌های واقعی موجود در دیتابیس بک‌اند به صورت خودکار
        const uniqueCategories = ["همه غذاها", ...new Set(res.data.map((food: any) => food.category_name || food.category).filter(Boolean))];
        setCategories(uniqueCategories);
        
        setLoading(false);
      })
      .catch((err) => {
        console.error("خطا در اتصال به بک‌اند جنگو:", err);
        setLoading(false);
      });
  }, []);

  // فیلتر کردن غذاها بر اساس دسته‌بندی انتخاب شده
  const filteredFoods = activeCategory === "همه غذاها" 
    ? foods 
    : foods.filter((food: any) => (food.category_name || food.category) === activeCategory);

  return (
    <main className="min-h-screen bg-alp-light pb-24 md:pb-0 selection:bg-alp-accent selection:text-alp-primary">
      <Navbar />
      <Hero />
      
      <section className="max-w-7xl mx-auto px-6 py-24 relative z-10">
        
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-black text-alp-primary mb-3 tracking-tight">
            منوی <span className="text-transparent bg-clip-text bg-gradient-to-l from-alp-primary to-alp-accent">آلپ فود</span>
          </h2>
          <p className="text-alp-muted text-lg">تغذیه هوشمند و رژیمی، مستقیم از آشپزخانه صنعتی آلپ</p>
        </div>

        <div className="mb-12 cursor-grab active:cursor-grabbing">
          <Swiper modules={[FreeMode]} freeMode={true} slidesPerView="auto" spaceBetween={16}>
            {categories.map((cat: string, index: number) => (
              <SwiperSlide key={index} className="!w-auto">
                <button 
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-3 rounded-full font-bold text-sm transition-all duration-300 ${
                    activeCategory === cat 
                      ? "bg-alp-primary text-alp-accent shadow-xl shadow-black/10 scale-105" 
                      : "bg-white text-alp-muted border border-gray-100 hover:border-alp-accent hover:text-alp-primary"
                  }`}
                >
                  {cat}
                </button>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="w-12 h-12 border-4 border-alp-accent border-t-alp-primary rounded-full animate-spin" />
            <p className="text-alp-muted font-medium animate-pulse">در حال دریافت منوی تازه از سرور...</p>
          </div>
        ) : (
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
            }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {filteredFoods.map((food: any) => (
              <motion.div 
                key={food.id}
                variants={{ hidden: { opacity: 0, y: 25 }, visible: { opacity: 1, y: 0 } }}
              >
                <FoodCard food={{
                  id: food.id,
                  name: food.name,
                  description: food.description,
                  price: food.price,
                  calories: food.calories || "۳۸۰"
                }} />
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* نمایش پیام در صورت خالی بودن دسته‌بندی */}
        {!loading && filteredFoods.length === 0 && (
          <p className="text-center text-alp-muted py-10">هنوز غذایی در این دسته‌بندی قرار نگرفته است.</p>
        )}
      </section>

      <BottomNavbar />
    </main>
  );
}