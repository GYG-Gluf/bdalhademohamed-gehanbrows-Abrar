import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { trustContent } from "@/content";

gsap.registerPlugin(ScrollTrigger);

export function TrustCelebrities() {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  
  // التعديل هنا: خليناهم 3 صور بس زي ما طلبتي
  const celebrities = [
    "/images/celeb1.jpg",
    "/images/celeb2.jpg",
    "/images/celeb3.jpg",
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % celebrities.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [celebrities.length]);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgRef.current,
        { scale: 0.8, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none none",
          },
        }
      );

      gsap.fromTo(
        textRef.current?.children || [],
        { y: 40, opacity: 0 },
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
      className="section-padding"
      style={{ background: "var(--cream)" }}
    >
      <div className="content-max">
        {/* Header */}
        <div className="text-center">
          {/* التعديل هنا: كبرنا جملة "وثقت فينا نجوم التواصل" واديناها اللون الدهبي */}
          <h2 className="h2-text" style={{ color: "var(--gold)" }}>
            {trustContent.label}
          </h2>
          <h2
            className="h1-text mt-3"
            style={{ color: "var(--text-primary)" }}
          >
            {trustContent.headline}
          </h2>
        </div>

        {/* Content */}
        <div className="flex flex-col lg:flex-row items-center gap-12 mt-16">
          {/* Image */}
          <div ref={imgRef} className="w-full lg:w-1/2 flex justify-center">
            <div
              className="relative"
              style={{
                width: "min(400px, 80vw)",
                height: "min(400px, 80vw)",
              }}
            >
              {/* Gold border ring */}
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  border: "2px solid var(--gold)",
                  transform: "scale(0.95)",
                  opacity: 0.5,
                  zIndex: 20,
                }}
              />
              
              <div 
                className="absolute inset-0 rounded-full overflow-hidden"
                style={{
                  boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
                  animation: "float 6s ease-in-out infinite",
                }}
              >
                {celebrities.map((src, index) => (
                  <img
                    key={index}
                    src={src}
                    alt={`مشاهير وثقوا فينا ${index + 1}`}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
                      index === currentIndex ? "opacity-100" : "opacity-0"
                    }`}
                    loading="lazy"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Text */}
          <div ref={textRef} className="w-full lg:w-1/2 lg:pr-12">
            <p
              className="h2-text"
              style={{
                color: "var(--text-primary)",
                lineHeight: 1.6,
              }}
            >
              {trustContent.quote}
            </p>

            <p
              className="body-text mt-5 font-semibold"
              style={{ color: "var(--gold)" }}
            >
              {trustContent.names}
            </p>

            <p
              className="body-text mt-4"
              style={{ color: "var(--text-muted)" }}
            >
              {trustContent.body}
            </p>

            {/* Payment badge */}
            <div
              className="inline-flex items-center gap-2 mt-7 px-5 py-2.5 rounded-full"
              style={{
                background: "var(--rose-gold)",
              }}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <rect x="1" y="4" width="18" height="12" rx="2" stroke="var(--midnight)" strokeWidth="1.5" />
                <path d="M1 8H19" stroke="var(--midnight)" strokeWidth="1.5" />
                <path d="M4 12H8" stroke="var(--midnight)" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <span
                className="font-medium text-sm"
                style={{ color: "var(--midnight)", fontFamily: "Cairo, sans-serif" }}
              >
                {trustContent.paymentBadge}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}