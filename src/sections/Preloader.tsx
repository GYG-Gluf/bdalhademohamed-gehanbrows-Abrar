import { useState, useEffect } from "react";

export function Preloader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3500);
    
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0a0a0a] transition-opacity duration-1000 ease-in-out ${
        isLoading ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      {/* كبرنا المسافة تحت اللوجو عشان تليق مع الحجم الجديد */}
      <div className="mb-12 md:mb-16 relative">
        {/* كبرنا مدى الإضاءة (blur) عشان تغطي اللوجو وهو كبير */}
        <div className="absolute inset-0 bg-[#c5a880] blur-[60px] md:blur-[80px] opacity-20 rounded-full animate-pulse"></div>
        
        {/* التعديل الجذري: تكبير مقاس اللوجو بشكل ملحوظ */}
        <img
          src="/images/golden-logo.png" 
          alt="GehanBrows Logo"
          className="w-[200px] md:w-[320px] relative z-10 drop-shadow-2xl"
        />
      </div>

      {/* كبرنا المسافات بين السطور عشان القراءة تكون أريح */}
      <div className="text-center space-y-5 md:space-y-6 px-4" dir="rtl">
        {/* تكبير السطر الأول (الجملة التسويقية الأساسية) */}
        <p className="text-white text-[1.4rem] md:text-[2.2rem] font-bold animate-[fadeInUp_0.5s_ease-out_0.2s_both] leading-relaxed">
           بدون ميكب اصحي من نومك باربي 🥰
        </p>
        
        {/* تكبير السطر التاني */}
        <p className="text-[#c5a880] text-[1.2rem] md:text-[1.8rem] font-medium animate-[fadeInUp_0.5s_ease-out_0.4s_both]">
          بفضل تقنياتنا المبتكرة وفريقنا العالمى 🇧🇷
        </p>
        
        {/* تكبير الفروع */}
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