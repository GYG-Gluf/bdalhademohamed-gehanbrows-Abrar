import { useRef, useEffect } from "react";
import gsap from "gsap";
import { warrantyContent, siteConfig } from "@/content";

export function Warranty() {
  const sectionRef = useRef<HTMLElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        iconRef.current,
        { scale: 0.5, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.8,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none none",
          },
        }
      );

      gsap.fromTo(
        ".warranty-text",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.8,
          delay: 0.2,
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
      style={{
        background: "var(--gold)",
        padding: "clamp(100px, 12vh, 160px) clamp(20px, 4vw, 48px)",
      }}
    >
      <div className="text-center mx-auto" style={{ maxWidth: 700 }}>
        {/* Shield Icon */}
        <div ref={iconRef} className="flex justify-center">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center"
            style={{ background: "rgba(255,255,255,0.15)" }}
          >
            <svg
              width="40"
              height="40"
              viewBox="0 0 40 40"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 4L8 9V19C8 28 13.5 35 20 37C26.5 35 32 28 32 19V9L20 4Z" />
              <path d="M15 20L18 23L25 16" />
            </svg>
          </div>
        </div>

        <h2
          className="h1-text mt-6 warranty-text"
          style={{ color: "white" }}
        >
          {warrantyContent.headline}
        </h2>

        <p
          className="body-large mt-5 warranty-text"
          style={{
            color: "rgba(255,255,255,0.9)",
            lineHeight: 1.8,
          }}
        >
          {warrantyContent.body}
        </p>

        <a
          href={siteConfig.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="pill-btn pill-btn-white mt-10 inline-flex warranty-text"
        >
          {warrantyContent.cta}
        </a>
      </div>
    </section>
  );
}
