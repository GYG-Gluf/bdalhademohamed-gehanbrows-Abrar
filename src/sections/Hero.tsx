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
    const tl = gsap.timeline({ delay: 0.3 });
    tl.fromTo(bgRef.current, { opacity: 0 }, { opacity: 1, duration: 1.2, ease: "power2.out" });
    tl.fromTo(preRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, "-=0.7");
    tl.fromTo(titleRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out" }, "-=0.5");
    tl.fromTo(subRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, "-=0.6");
    tl.fromTo(ctaRef.current?.children || [], { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power3.out" }, "-=0.4");
    return () => { tl.kill(); };
  }, []);

  return (
    <section id="hero" ref={sectionRef} className="relative w-full min-h-[100dvh] flex items-center justify-center overflow-hidden" style={{ background: "var(--midnight)" }}>
      <div ref={bgRef} className="absolute inset-0 opacity-0" style={{ backgroundImage: "url(/images/hero-bg.jpg)", backgroundSize: "cover", backgroundPosition: "center" }} />
      <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.5) 60%, rgba(0,0,0,0.9) 100%)", zIndex: 2 }} />
      <ShimmerCanvas />
      
      <div className="relative z-10 text-center px-6 mt-[280px] md:mt-[480px] pb-20" style={{ maxWidth: 800 }}>
        <p ref={preRef} className="section-label mb-4 opacity-0" style={{ letterSpacing: "0.08em", color: "var(--gold)" }}>
          {heroContent.preHeadline}
        </p>
        
        {/* إضافة pt-4 و pb-10 لمنع قص أي نقط سفلية نهائياً */}
        <h1 ref={titleRef} className="display-text gold-shimmer opacity-0 text-5xl md:text-7xl font-bold pt-4 pb-10 leading-loose">
          {heroContent.headline}
        </h1>
        
        <p ref={subRef} className="body-large mt-2 mx-auto opacity-0" style={{ color: "rgba(255,255,255,0.8)", maxWidth: 650 }}>
          {heroContent.subHeadline}
        </p>
        <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-12">
          <a href={siteConfig.whatsappLink} target="_blank" rel="noopener noreferrer" className="pill-btn pill-btn-primary opacity-0 py-4 px-10">
            {heroContent.ctaPrimary}
          </a>
          <a href="#gallery" onClick={(e) => { e.preventDefault(); document.querySelector("#gallery")?.scrollIntoView({ behavior: "smooth" }); }} className="pill-btn pill-btn-outline opacity-0 py-4 px-10">
            {heroContent.ctaSecondary}
          </a>
        </div>
      </div>
    </section>
  );
}