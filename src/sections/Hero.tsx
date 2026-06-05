import { useEffect, useRef } from "react";
import gsap from "gsap";
import { heroContent, siteConfig } from "@/content";
import { ShimmerCanvas } from "@/components/ShimmerCanvas";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const preRef = useRef<HTMLParagraphElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.2 });

    // التأثير العالمي: الصورة بتبدأ بلور وزووم خفيف، وتوضح وتسحب لورا بنعومة فايقة
    tl.fromTo(bgRef.current, 
      { opacity: 0, scale: 1.15, filter: "blur(12px)" }, 
      { opacity: 1, scale: 1.05, filter: "blur(0px)", duration: 2.5, ease: "power3.out" }
    );
    
    // دخول الكلام بعد ما الصورة تبدأ توضح
    tl.fromTo(preRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, "-=1.5");
    tl.fromTo(titleRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out" }, "-=1.2");
    tl.fromTo(subRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, "-=1.0");
    tl.fromTo(ctaRef.current?.children || [], { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power3.out" }, "-=0.8");

    return () => { 
      tl.kill(); 
    };
  }, []);

  // تأثير العمق 3D مع الماوس (بيبان فخامته على اللاب توب)
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!bgRef.current) return;
    // حساب حركة الماوس عشان نحرك الصورة عكسها بنسبة بسيطة جداً (20 بيكسل كحد أقصى)
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    
    gsap.to(bgRef.current, {
      x: -x,
      y: -y,
      duration: 1.5,
      ease: "power2.out"
    });
  };

  return (
    <section 
      id="hero" 
      ref={sectionRef} 
      onMouseMove={handleMouseMove} 
      className="relative w-full min-h-[100dvh] flex items-end justify-center pb-[120px] md:pb-[40px] overflow-hidden" 
      style={{ background: "var(--midnight)" }}
    >
      
      {/* الصورة واخدة willChange عشان الحركة تفضل ناعمة جداً */}
      <div 
        ref={bgRef} 
        className="absolute inset-[-20px] opacity-0 bg-[url('/images/hero-bg.jpg')] bg-cover bg-[60%_top] md:bg-center" 
        style={{ willChange: "transform, filter" }}
      />
      
      <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.95) 100%)", zIndex: 2 }} />
      <ShimmerCanvas />
      
      <div className="relative z-10 text-center w-full px-4" style={{ maxWidth: 1000 }}>
        <p ref={preRef} className="section-label mb-1 opacity-0 !text-[13px] md:!text-[18px]" style={{ letterSpacing: "0.08em", color: "var(--gold)" }}>
          {heroContent.preHeadline}
        </p>
        
        <h1 ref={titleRef} className="display-text gold-shimmer opacity-0 font-bold pt-1 pb-3 !leading-snug mx-auto w-full !text-[25px] !max-w-[360px] md:!text-[55px] md:!max-w-[800px]">
          {heroContent.headline}
        </h1>
        
        <p ref={subRef} className="body-large mt-1 mx-auto opacity-0 !text-[15px] !max-w-[360px] md:!text-[22px] md:!max-w-[700px]" style={{ color: "rgba(255,255,255,0.8)" }}>
          {heroContent.subHeadline}
        </p>

        <div ref={ctaRef} className="flex flex-row items-center justify-center gap-3 md:gap-6 mt-5 w-full mx-auto px-1 !max-w-[400px] md:!max-w-[700px]">
          <a href={siteConfig.whatsappLink} target="_blank" rel="noopener noreferrer" className="pill-btn pill-btn-primary opacity-0 py-3 px-2 md:py-4 md:px-10 flex-1 md:flex-none text-center whitespace-nowrap !text-[15px] md:!text-[22px]">
            {heroContent.ctaPrimary}
          </a>
          <a href="#gallery" onClick={(e) => { e.preventDefault(); document.querySelector("#gallery")?.scrollIntoView({ behavior: "smooth" }); }} className="pill-btn pill-btn-outline opacity-0 py-3 px-2 md:py-4 md:px-10 flex-1 md:flex-none text-center whitespace-nowrap !text-[15px] md:!text-[22px]">
            {heroContent.ctaSecondary}
          </a>
        </div>
      </div>
    </section>
  );
}