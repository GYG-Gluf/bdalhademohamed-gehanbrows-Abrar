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
      <div className="mb-10 relative">
        <div className="absolute inset-0 bg-[#c5a880] blur-[40px] opacity-20 rounded-full animate-pulse"></div>
        {/* استخدمنا صيغة png وشيلنا الـ mixBlendMode */}
        <img
          src="/images/golden-logo.png" 
          alt="GehanBrows Logo"
          className="w-40 md:w-48 relative z-10"
        />
      </div>

      <div className="text-center space-y-4 px-4" dir="rtl">
        <p className="text-white text-xl md:text-2xl font-bold animate-[fadeInUp_0.5s_ease-out_0.2s_both]">
          🥰 اهلا بك فى عالم الجمال بدون ميكب
        </p>
        <p className="text-[#c5a880] text-lg md:text-xl font-medium animate-[fadeInUp_0.5s_ease-out_0.4s_both]">
          💁‍♀️ سبع سنوات سوينا أكثر من 1750 حالة
        </p>
        <p className="text-gray-300 text-md md:text-lg animate-[fadeInUp_0.5s_ease-out_0.6s_both]">
          🇧🇷 فريق أخصائيات برازيلي عالمي
        </p>
        <p className="text-gray-400 text-sm md:text-md animate-[fadeInUp_0.5s_ease-out_0.8s_both]">
          📍 الرياض | جدة | الخبر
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