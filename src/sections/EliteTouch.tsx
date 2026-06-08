import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/content";
import { trackWhatsAppClick } from "@/utils/tracking";

gsap.registerPlugin(ScrollTrigger);

export function EliteTouch() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const models = [
    "/images/model1.jpg",
    "/images/model2.jpg",
    "/images/model3.jpg",
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % models.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [models.length]);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        textRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power2.out", scrollTrigger: { trigger: sectionRef.current, start: "top 80%" } }
      );
      gsap.fromTo(
        imgRef.current,
        { scale: 0.95, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1, delay: 0.2, ease: "power2.out", scrollTrigger: { trigger: sectionRef.current, start: "top 80%" } }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="relative pt-16 pb-24 md:py-32 mb-12 md:mb-20 w-full max-w-[100vw] overflow-hidden" 
      style={{ 
        background: "var(--midnight)", 
        borderTopLeftRadius: "3rem", 
        borderTopRightRadius: "3rem",
      }}
    >
      <style>{`
        @keyframes shineEffectElite {
          to { background-position: 200% center; }
        }
        .shimmer-text-elite {
          background: linear-gradient(
            to right, 
            var(--gold) 20%, 
            #ffffff 50%, 
            var(--gold) 80%
          );
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shineEffectElite 3s linear infinite;
          display: inline-block;
        }
      `}</style>

      <div className="content-max flex flex-col md:flex-row items-center justify-between gap-10 md:gap-20 px-4 md:px-0 mx-auto w-full">
        
        {/* التعديل الجذري للـ UX: text-right و items-start عشان كل حاجة تيجي يمين ومنظمة في الموبايل والويب */}
        <div ref={textRef} className="w-full md:w-1/2 flex flex-col text-right items-start z-10" dir="rtl">
          
          {/* الجملة الافتتاحية */}
          <p className="text-[1.1rem] md:text-[1.5rem] leading-relaxed mb-3 md:mb-5 font-semibold text-white w-full">
            مهما كانت مشكلة حواجبك او شفايفك 
            <span className="inline-block mr-1" style={{ fontFamily: '"Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif' }}>🥹✨</span>
          </p>
          
          {/* اسم الباقة */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold pt-2 pb-1 mb-4 md:mb-6 leading-normal disney-font shimmer-text-elite w-full">
            باقة " إيليت تاتش "
          </h2>
          
          {/* تفاصيل الباقة المنسقة سطر بسطر - مسافات مدروسة (gap-2) */}
          <div className="text-[1.05rem] md:text-[1.2rem] leading-relaxed mb-6 md:mb-10 flex flex-col gap-2 md:gap-3 w-full" style={{ color: "rgba(255,255,255,0.85)" }}>
            <p className="font-medium text-white text-[1.15rem] md:text-[1.3rem]">
              نامي واصحي وأنتي حلوة <span style={{ fontFamily: '"Segoe UI Emoji", sans-serif' }}>🤍</span>
            </p>
            <p>سنة ونص حواجب مرتبة مرسومة شعرة شعرة </p>
            <p>وشفايف موردة طبيعي بدون ولا نقطه روج 💋</p>
            
            <p className="mt-2 md:mt-4 font-bold text-[1.2rem] md:text-[1.4rem]" style={{ color: "var(--gold)" }}>
              أيليت تاتشٍ
            </p>
            <p className="font-medium text-white">
              باقة واحدة جمال وراحة بال<span style={{ fontFamily: '"Segoe UI Emoji", sans-serif' }}>✨</span>
            </p>
          </div>
          
          {/* الزرار واخد self-start عشان يفضل على اليمين مع النص */}
          <a
            href={siteConfig.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('EliteTouch_Button')}
            className="inline-flex self-start pill-btn text-base md:text-lg"
            style={{ background: "var(--gold)", color: "var(--midnight)", border: "none" }}
          >
            أعرفي المزيد
          </a>
        </div>

        <div ref={imgRef} className="w-full md:w-1/2 flex justify-center mt-8 md:mt-0 px-4 md:px-0">
          <div className="relative w-full max-w-[330px] sm:max-w-[380px] md:max-w-[500px] lg:max-w-[650px] aspect-square flex justify-center items-center">
            
            <div className="absolute inset-0 w-full h-full scale-[1.18] rounded-full border border-[var(--gold)] opacity-30 z-0 animate-pulse pointer-events-none"></div>

            <div className="relative w-full h-full rounded-full md:rounded-[2rem] border-[3px] border-[var(--gold)] md:border md:border-[#c5a880]/30 p-[6px] md:p-0 shadow-[0_10px_30px_rgba(0,0,0,0.5)] z-10">
              
              <div className="relative w-full h-full rounded-full md:rounded-[2rem] overflow-hidden bg-[var(--midnight)] transform-gpu">
                {models.map((src, index) => (
                  <img
                    key={index}
                    src={src}
                    alt={`Model ${index + 1}`}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
                      index === currentIndex ? "opacity-100 scale-100" : "opacity-0 scale-105"
                    }`}
                    style={{ transition: "opacity 1s ease-in-out, transform 4s linear" }}
                  />
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--midnight)] via-transparent to-transparent opacity-50 md:opacity-60"></div>
              </div>
              
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}