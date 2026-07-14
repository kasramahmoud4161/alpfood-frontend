"use client";
import { motion } from "framer-motion";
import { Plus, Flame, Info } from "lucide-react";
import { toast } from "sonner";
import { Drawer } from "vaul";
import Image from "next/image";

interface FoodProps {
  id: number;
  name: string;
  description: string;
  price: number;
  calories: string;
}

export default function FoodCard({ food }: { food: FoodProps }) {
  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation(); // جلوگیری از باز شدن کشو وقتی دکمه افزودن رو می‌زنیم
    toast.success(`${food.name} به سبد خرید اضافه شد!`, {
      description: 'انتخابی عالی برای سلامتی شما.',
      style: { background: '#FAFAFA', borderColor: '#1A4D2E', color: '#1A4D2E' }
    });
  };

  return (
    <Drawer.Root direction="bottom">
      <Drawer.Trigger asChild>
        {/* Glowing Card: افکت نوری جذاب در هاور */}
        <motion.div
          whileHover={{ y: -8 }}
          className="group relative cursor-pointer bg-white rounded-[2rem] p-4 border border-gray-100 shadow-sm transition-all duration-500 hover:shadow-[0_0_40px_-10px_rgba(26,77,46,0.3)] flex flex-col h-full overflow-hidden"
        >
          {/* هاله نور متحرک داخل کارت */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#1A4D2E]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[2rem]" />

          <div className="absolute top-6 right-6 z-10 bg-white/80 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1 shadow-sm">
            <Flame className="w-4 h-4 text-[#FF9F29]" />
            <span className="text-xs font-bold text-gray-700">{food.calories} کالری</span>
          </div>

          <div className="w-full aspect-square bg-[#FAFAFA] rounded-full mb-6 relative overflow-hidden group-hover:scale-105 transition-transform duration-700 flex items-center justify-center border-[6px] border-white shadow-inner">
            <span className="text-gray-400 font-medium">عکس غذا</span>
          </div>

          <div className="flex-1 flex flex-col relative z-10">
            <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-[#1A4D2E] transition-colors">{food.name}</h3>
            <p className="text-sm text-gray-500 line-clamp-2 mb-4 leading-relaxed">{food.description}</p>

            <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-50">
              <div className="flex flex-col">
                <span className="text-lg font-black text-[#1A4D2E]">
                  {food.price.toLocaleString()} <span className="text-xs font-medium text-gray-400">تومان</span>
                </span>
              </div>
              <button 
                onClick={handleAddToCart}
                className="w-12 h-12 bg-gray-900 text-white rounded-full flex items-center justify-center hover:bg-[#1A4D2E] transition-all duration-300 shadow-lg hover:scale-110 active:scale-95"
              >
                <Plus className="w-6 h-6" />
              </button>
            </div>
          </div>
        </motion.div>
      </Drawer.Trigger>

      {/* کشوی موبایل (Vaul Drawer) برای نمایش جزئیات غذا */}
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50" />
        <Drawer.Content className="bg-white flex flex-col rounded-t-[2rem] h-[85vh] mt-24 fixed bottom-0 left-0 right-0 z-50 outline-none">
          <div className="p-4 bg-white rounded-t-[2rem] flex-1">
            <div className="mx-auto w-12 h-1.5 flex-shrink-0 rounded-full bg-gray-300 mb-8" />
            <div className="max-w-md mx-auto">
              <div className="w-48 h-48 bg-gray-100 rounded-full mx-auto mb-6 flex items-center justify-center shadow-lg border-4 border-white">
                 <span className="text-gray-400 text-sm">عکس بزرگ غذا</span>
              </div>
              <Drawer.Title className="font-black text-3xl mb-2 text-center text-gray-900">{food.name}</Drawer.Title>
              <p className="text-gray-500 text-center leading-relaxed mb-6">{food.description}</p>
              
              <div className="flex justify-between items-center p-4 bg-gray-50 rounded-2xl mb-8">
                <div className="text-center"><p className="text-xs text-gray-400">پروتئین</p><p className="font-bold text-[#1A4D2E]">۳۵ گرم</p></div>
                <div className="text-center"><p className="text-xs text-gray-400">کربوهیدرات</p><p className="font-bold text-[#1A4D2E]">۱۲ گرم</p></div>
                <div className="text-center"><p className="text-xs text-gray-400">کالری</p><p className="font-bold text-[#FF9F29]">{food.calories}</p></div>
              </div>

              <button 
                onClick={handleAddToCart}
                className="w-full py-4 bg-[#1A4D2E] text-white rounded-full font-bold text-lg shadow-xl shadow-[#1A4D2E]/30 active:scale-95 transition-transform"
              >
                افزودن به سبد خرید
              </button>
            </div>
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}