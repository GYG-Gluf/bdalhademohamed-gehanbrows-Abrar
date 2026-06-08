import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { warrantyContent, siteConfig } from "@/content";
import { trackWhatsAppClick } from "@/utils/tracking";

// لازم نسجل الـ ScrollTrigger عشان حركة السكرول
gsap.registerPlugin(ScrollTrigger);

export function Warranty() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // 1. حركة الـ Parallax الحقيقية: الصورة بتتحرك مع حركة الماوس أو صباعك على الشاشة
      gsap.fromTo(
        bgRef.current,
        { yPercent: -15 }, // بتبدأ من فوق شوية
        {
          yPercent: 15,    // بتنزل لتحت وإنت بتعمل سكرول
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom", // تبدأ حركة لما القسم يظهر من تحت
            end: "bottom top",   // تخلص حركة لما القسم يختفي من فوق
            scrub: true,         // دي اللي بتربط حركة الصورة بحركة السكرول بتاعك بالمللي
          },
        }
      );

      // 2. أنيميشن ظهور الكارت الزجاجي
      gsap.fromTo(
        cardRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none none",
          },
        }
      );

      // 3. أنيميشن الدرع
      gsap.fromTo(
        iconRef.current,
        { scale: 0.3, opacity: 0, rotateY: 180 },
        {
          scale: 1,
          opacity: 1,
          rotateY: 0,
          duration: 1.2,
          delay: 0.2,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none none",
          },
        }
      );

      // 4. أنيميشن النصوص والزرار
      gsap.fromTo(
        ".warranty-text",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 0.8,
          delay: 0.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none none",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{
        padding: "clamp(60px, 8vh, 120px) clamp(16px, 4vw, 48px)",
        backgroundColor: "#0f0f0f" 
      }}
    >
      {/* طبقة الصورة المتحركة (خلينا حجمها أكبر من القسم عشان تلاقي مساحة تتحرك فيها) */}
      <div
        ref={bgRef}
        className="absolute -top-[20%] -bottom-[20%] left-0 right-0 z-0 bg-center bg-cover bg-no-repeat"
        style={{
          backgroundImage: `url('/images/warranty-bg.jpg')`,
        }}
      />

      {/* طبقة التظليل الأسود (ثابتة فوق الصورة) */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background: `linear-gradient(rgba(15, 15, 15, 0.75), rgba(15, 15, 15, 0.9))`
        }}
      />

      <div className="content-max relative z-10 mx-auto" style={{ maxWidth: 850 }}>
        
        {/* الكارت الزجاجي */}
        <div 
          ref={cardRef}
          className="relative group bg-[#1a1a1a]/60 backdrop-blur-xl border border-[#d4af37]/30 rounded-[2rem] p-8 md:p-16 text-center transition-all duration-500 hover:border-[#d4af37]/60"
          style={{
            boxShadow: "0 20px 50px -10px rgba(0, 0, 0, 0.7)",
          }}
        >
          
          {/* أيقونة الدرع */}
          <div className="flex justify-center mb-6 md:mb-8">
            <div
              ref={iconRef}
              className="w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center relative bg-black/50 border border-[#d4af37]/50 shadow-2xl"
            >
              <div className="absolute inset-0 rounded-full animate-ping opacity-20" style={{ background: "var(--gold)" }}></div>
              <svg
                width="40"
                height="40"
                viewBox="0 0 40 40"
                fill="none"
                stroke="var(--gold)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="relative z-10 w-10 h-10 md:w-12 md:h-12"
              >
                <path d="M20 4L8 9V19C8 28 13.5 35 20 37C26.5 35 32 28 32 19V9L20 4Z" />
                <path d="M15 20L18 23L25 16" />
              </svg>
            </div>
          </div>

          <h2 className="h1-text warranty-text" style={{ color: "var(--gold)" }}>
            {warrantyContent.headline}
          </h2>

          <p
            className="body-large mt-5 md:mt-6 warranty-text mx-auto"
            style={{
              color: "rgba(255, 255, 255, 0.85)", 
              lineHeight: 1.8,
              maxWidth: "650px"
            }}
          >
            {warrantyContent.body}
          </p>

          <div className="mt-10 md:mt-12 warranty-text">
            <a
              href={siteConfig.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('Warranty_Button')}
              className="inline-flex items-center justify-center px-8 md:px-10 py-3 md:py-4 rounded-full font-bold text-base md:text-lg transition-all duration-300 hover:scale-105 hover:-translate-y-1"
              style={{
                background: "var(--gold)",
                color: "var(--midnight)",
                fontFamily: "Cairo, sans-serif",
                boxShadow: "0 10px 25px -5px rgba(212, 165, 116, 0.3)",
              }}
            >
              {warrantyContent.cta}
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}