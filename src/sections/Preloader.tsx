import { useState, useEffect } from "react";

export function Preloader() {
  const [isLoading, setIsLoading] = useState(true);

  // التايمر اللي بيخفي الشاشة بعد 3.5 ثانية
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3500);
    
    return () => clearTimeout(timer);
  }, []);

  // التعديل الجذري: شل حركة السكرول نهائياً (مناسب لمكتبة Lenis والموبايل)
  useEffect(() => {
    // الدالة دي بتلغي أي محاولة للسكرول سواء بالماوس أو التاتش
    const preventScroll = (e: Event) => {
      e.preventDefault();
      e.stopPropagation();
      return false;
    };

    // الدالة دي بتمنع السكرول بالكيبورد (الأسهم والمسطرة)
    const preventKeyScroll = (e: KeyboardEvent) => {
      const keys = ["Space", "ArrowUp", "ArrowDown", "PageUp", "PageDown"];
      if (keys.includes(e.code)) {
        e.preventDefault();
      }
    };

    if (isLoading) {
      // 1. قفل الـ CSS للموبايل والكمبيوتر
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
      
      // 2. إيقاف أحداث الماوس واللمس اللي بتشغل مكتبة Lenis
      window.addEventListener("wheel", preventScroll, { passive: false });
      window.addEventListener("touchmove", preventScroll, { passive: false });
      window.addEventListener("keydown", preventKeyScroll, { passive: false });
    } else {
      // فك الحظر لما التحميل يخلص
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      window.removeEventListener("wheel", preventScroll);
      window.removeEventListener("touchmove", preventScroll);
      window.removeEventListener("keydown", preventKeyScroll);
    }

    // تنظيف الأحداث (Cleanup)
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      window.removeEventListener("wheel", preventScroll);
      window.removeEventListener("touchmove", preventScroll);
      window.removeEventListener("keydown", preventKeyScroll);
    };
  }, [isLoading]);

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0a0a0a] transition-opacity duration-1000 ease-in-out ${
        isLoading ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <div className="mb-12 md:mb-16 relative">
        <div className="absolute inset-0 bg-[#c5a880] blur-[60px] md:blur-[80px] opacity-20 rounded-full animate-pulse"></div>
        
        <img
          src="/images/golden-logo.png" 
          alt="GehanBrows Logo"
          className="w-[200px] md:w-[320px] relative z-10 drop-shadow-2xl"
        />
      </div>

      <div className="text-center space-y-5 md:space-y-6 px-4" dir="rtl">
        <p className="text-white text-[1.4rem] md:text-[2.2rem] font-bold animate-[fadeInUp_0.5s_ease-out_0.2s_both] leading-relaxed">
           بدون ميكب اصحي من نومك باربي 🥰
        </p>
        
        <p className="text-[#c5a880] text-[1.2rem] md:text-[1.8rem] font-medium animate-[fadeInUp_0.5s_ease-out_0.4s_both]">
          بفضل تقنياتنا المبتكرة وفريقنا العالمى 🇧🇷
        </p>
        
        <p className="text-gray-400 text-[1.05rem] md:text-[1.3rem] animate-[fadeInUp_0.5s_ease-out_0.8s_both] pt-2">
           الرياض | جدة | الخبر 📍
        </p>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}