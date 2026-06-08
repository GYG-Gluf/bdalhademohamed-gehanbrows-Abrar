import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { closingContent, siteConfig } from "@/content";
import { trackWhatsAppClick } from "@/utils/tracking";

gsap.registerPlugin(ScrollTrigger);

export function ClosingCTA() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".closing-headline",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none none",
          },
        }
      );

      gsap.fromTo(
        ".closing-sub,.closing-cta",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 0.8,
          delay: 0.3,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none none",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      // التعديل هنا: ضفنا hidden md:flex عشان يختفي في الموبايل ويظهر في الشاشات الكبيرة
      className="relative hidden md:flex flex-col items-center justify-center text-center overflow-hidden"
      style={{
        minHeight: "60vh",
        height: "min(60vh, 700px)",
      }}
    >
      {/* Background Image with Parallax */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "url(/images/closing-bg.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      />

      {/* Dark Overlay */}
      <div
        className="absolute inset-0"
        style={{ background: "rgba(26,26,26,0.75)" }}
      />

      {/* Content */}
      <div className="relative z-10 px-6" style={{ maxWidth: 700 }}>
        <h2 className="display-text gold-shimmer closing-headline">
          {closingContent.headline}
        </h2>

        <p
          className="body-large mt-5 closing-sub"
          style={{ color: "rgba(255,255,255,0.8)" }}
        >
          {closingContent.subtext}
        </p>

        <a
          href={siteConfig.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppClick('ClosingCTA_Button')}
          className="pill-btn pill-btn-primary mt-10 inline-flex closing-cta"
          style={{ padding: "16px 48px" }}
        >
          {closingContent.cta}
        </a>
      </div>
    </section>
  );
}