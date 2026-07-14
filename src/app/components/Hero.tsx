"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { Leaf, ArrowLeft } from "lucide-react";
import { cn } from "../cn"; // آدرس فایل cn که در مرحله قبل ساختیم

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // افکت پارالاکس نرم برای پس‌زمینه و عکس
  const yText = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const yImage = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const scaleImage = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#FAFAFA] pt-20">
      
      {/* افکت Spotlight (نورافکن لوکس) در پس‌زمینه */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-[#1A4D2E]/10 rounded-full blur-[120px] mix-blend-multiply" />
        <div className="absolute top-1/2 -left-20 w-[500px] h-[500px] bg-[#FF9F29]/10 rounded-full blur-[100px] mix-blend-multiply" />
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-16 items-center relative z-10">
        
        {/* بخش متن با پارالاکس */}
        <motion.div style={{ y: yText }} className="flex flex-col gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/40 backdrop-blur-xl border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] w-fit"
          >
            <Leaf className="w-5 h-5 text-[#1A4D2E]" />
            <span className="text-sm font-semibold tracking-wide text-gray-800">هنر تغذیه سالم، ویژه شما</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl md:text-8xl font-black text-gray-900 leading-[1.1] tracking-tighter"
          >
            طعمِ <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-l from-[#1A4D2E] to-[#4ade80]">
              سلامتیِ ناب.
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-500 max-w-lg leading-relaxed font-light"
          >
            تجربه‌ای پریمیوم از غذاهای رژیمی و کتوژنیک. طراحی شده توسط سرآشپزهای بین‌المللی برای سبک زندگی لوکس و سالمِ شما.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}
            className="flex items-center gap-6 mt-4"
          >
            <button className="group relative px-8 py-4 rounded-full bg-[#1A4D2E] text-white font-bold text-lg overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_20px_40px_-15px_rgba(26,77,46,0.5)] flex items-center gap-3">
              <span className="relative z-10">منوی اختصاصی</span>
              <ArrowLeft className="w-5 h-5 relative z-10 group-hover:-translate-x-1 transition-transform" />
              {/* افکت نوری داخل دکمه */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#1A4D2E] via-[#24663d] to-[#1A4D2E] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </button>
          </motion.div>
        </motion.div>

        {/* بخش تصویر با Parallax و Next/Image */}
        <motion.div style={{ y: yImage, scale: scaleImage }} className="relative w-full aspect-square flex justify-center items-center group">
          {/* حلقه‌های نورانی متحرک دور غذا (Glowing Background Beams) */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#1A4D2E]/20 to-transparent rounded-full blur-3xl group-hover:scale-110 transition-transform duration-1000" />
          
          <motion.div 
            initial={{ scale: 0.8, opacity: 0, rotate: -10 }} 
            animate={{ scale: 1, opacity: 1, rotate: 0 }} 
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-[85%] h-[85%] z-10"
          >
            {/* استفاده از next/image با placeholder بلور شده برای لودینگ لوکس */}
            <Image
              src="/alplogo.png" // اینجا بعداً عکس بشقاب غذای واقعی با فرمت png شفاف جایگزین میشه
              alt="Premium Diet Meal"
              fill
              className="object-contain drop-shadow-[0_30px_30px_rgba(0,0,0,0.15)] group-hover:drop-shadow-[0_40px_40px_rgba(26,77,46,0.2)] transition-all duration-700"
              priority
              // اگر عکس واقعی داشتی این آپشن‌های زیر رو فعال کن تا در زمان لودینگ، افکت بلورِ محشر بده:
              placeholder="blur"
              blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==" 
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}