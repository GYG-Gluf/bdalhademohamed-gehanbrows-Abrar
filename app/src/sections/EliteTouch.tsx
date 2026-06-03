import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/content";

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
      // التأكيد على منع أي خروج عن النص: w-full max-w-[100vw] overflow-hidden
      className="relative pt-16 pb-24 md:py-32 mb-12 md:mb-20 w-full max-w-[100vw] overflow-hidden" 
      style={{ 
        background: "var(--midnight)", 
        borderTopLeftRadius: "3rem", 
        borderTopRightRadius: "3rem",
      }}
    >
      <div className="content-max flex flex-col md:flex-row items-center justify-between gap-12 md:gap-20 px-4 md:px-0 mx-auto w-full">
        
        {/* قسم النص */}
        <div ref={textRef} className="w-full md:w-1/2 flex flex-col text-center md:text-right z-10" dir="rtl">
          <p className="text-[1.1rem] md:text-3xl leading-relaxed mb-4 md:mb-8 font-semibold" style={{ color: "white" }}>
            و لإن أجمل اللحظات اللي تحتاج نكون بقمة أنوثتنا تيجي و احنا مو مستعدين لها 
            <span className="inline-block mr-2" style={{ fontFamily: '"Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif' }}>🥹</span>
          </p>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 disney-font" style={{ color: "var(--gold)" }}>
            باقة " إيليت تاتش "
          </h2>
          
          <p className="text-[1.3rem] md:text-2xl leading-relaxed mb-8 md:mb-10" style={{ color: "rgba(255,255,255,0.8)" }}>
            جمال ينام معك ويصحى قبلك و يخلي جمالك دايما مشرق حتى وانتي نايمة
          </p>
          
          <a
            href={siteConfig.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex self-center md:self-start pill-btn text-base md:text-lg"
            style={{ background: "var(--gold)", color: "var(--midnight)", border: "none" }}
          >
            اكتشفي سحر إيليت تاتش
          </a>
        </div>

        {/* قسم الصورة */}
        <div ref={imgRef} className="w-full md:w-1/2 flex justify-center mt-12 md:mt-0 px-4 md:px-0">
          
          <div className="relative w-full max-w-[280px] sm:max-w-[320px] md:max-w-[500px] lg:max-w-[650px] aspect-square flex justify-center items-center">
            
            {/* التعديل السحري: استخدمنا scale-[1.15] بدل w-[115%] عشان نكبر الدايرة من غير ما نبوظ عرض الصفحة */}
            <div className="absolute inset-0 w-full h-full scale-[1.15] rounded-full border-2 border-[var(--gold)] opacity-20 z-0 animate-pulse pointer-events-none"></div>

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
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--midnight)] via-transparent to-transparent opacity-60 md:opacity-60"></div>
              </div>
              
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}