import type { Metadata, Viewport } from "next";
import { Vazirmatn } from "next/font/google"; // یکی از زیباترین و خواناترین فونت‌های مدرن فارسی
import { Toaster } from "sonner";
import "./globals.css";

// کانفیگ فونت با بالاترین سرعت لود (بدون پرش متن)
const vazirmatn = Vazirmatn({ 
  subsets: ["arabic", "latin"],
  display: 'swap',
  variable: '--font-vazirmatn',
});

// تنظیمات سئو و متادیتا برای موتورهای جستجو و شبکه‌های اجتماعی
export const metadata: Metadata = {
  title: "آلپ فود | طعم سلامتی، فراتر از تصور",
  description: "تجربه‌ای پریمیوم از غذاهای رژیمی، کتوژنیک و وگان. طراحی شده توسط سرآشپزهای بین‌المللی برای سبک زندگی لوکس و سالمِ شما.",
  keywords: ["رستوران رژیمی", "غذای کتوژنیک", "آلپ فود", "سفارش غذای سالم", "غذای وگان"],
  authors: [{ name: "Alp Food Team" }],
  openGraph: {
    title: "آلپ فود | هنر تغذیه سالم",
    description: "بهترین انتخاب برای تناسب اندام با خوشمزه‌ترین غذاهای رژیمی.",
    siteName: "Alp Food",
    locale: "fa_IR",
    type: "website",
  },
};

// تنظیمات رنگ نوار بالای مرورگر (مخصوص موبایل) برای ست شدن با برند شما
export const viewport: Viewport = {
  themeColor: "#1A4D2E", 
  width: "device-width",
  initialScale: 1,
  maximumScale: 1, // جلوگیری از زوم شدن ناخواسته در موبایل هنگام فرم پر کردن
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // dir="rtl" کل سایت رو راست‌چین می‌کنه
    <html lang="fa" dir="rtl" className={vazirmatn.variable}>
      <body className={`${vazirmatn.className} bg-[#FAFAFA] text-[#0F172A] antialiased selection:bg-[#1A4D2E] selection:text-white flex flex-col min-h-screen`}>
        
        {/* سیستم نوتیفیکیشن لوکسِ Sonner به صورت سراسری */}
        <Toaster 
          position="top-center" 
          richColors 
          theme="light" 
          toastOptions={{
            style: {
              fontFamily: 'inherit',
              borderRadius: '16px',
              border: '1px solid #f3f4f6',
              boxShadow: '0 20px 40px -15px rgba(0,0,0,0.05)',
            }
          }}
        />
        
        {/* محتوای صفحات (مثل page.tsx) اینجا رندر میشه */}
        <main className="flex-grow">
          {children}
        </main>

      </body>
    </html>
  );
}