import { useState, useEffect, useRef, useCallback } from "react"; 
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { servicesContent } from "@/content";
import { EliteTouch } from "./EliteTouch";

gsap.registerPlugin(ScrollTrigger);

export function Services() {
  const headerRef = useScrollReveal<HTMLDivElement>();

  const galleryImages = [
    "/images/work1.jpg",
    "/images/work2.jpg",
    "/images/work3.jpg",
    "/images/work4.jpg",
    "/images/work5.jpg",
    "/images/work6.jpg",
  ];
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  
  const desktopGalleryRef = useRef<HTMLDivElement>(null);
  const galleryRefs = useRef<HTMLDivElement[]>([]);
  const setGalleryRef = useCallback((el: HTMLDivElement | null, i: number) => {
    if (el) galleryRefs.current[i] = el;
  }, []);

  useEffect(() => {
    if (!desktopGalleryRef.current) return;
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      galleryRefs.current.forEach((el, index) => {
        if (!el) return;
        const yOffset = index % 2 === 0 ? -100 : -250; 
        gsap.fromTo(el, { y: 50 }, {
          y: yOffset,
          ease: "none",
          scrollTrigger: {
            trigger: desktopGalleryRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.5,
          },
        });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="services" className="pt-8 md:pt-16" style={{ background: "var(--cream)", overflow: "hidden" }}>
      <style>{`
        .mobile-track { display: flex; width: max-content; animation: mobileMarquee 25s linear infinite; }
        @keyframes mobileMarquee { 0% { transform: translateX(0); } 100% { transform: translateX(calc(-50% - 0.5rem)); } }
        .mobile-track.paused { animation-play-state: paused !important; }
      `}</style>

      {/* النص العلوي - تم تصغير الخط الدهبي لدرجة text-base عشان يظبط على سطرين */}
      <div className="content-max mb-8 md:mb-16">
        <div ref={headerRef} className="text-center max-w-4xl mx-auto px-4 md:px-0">
          <h2 className="text-base md:text-3xl lg:text-4xl font-semibold leading-relaxed" style={{ color: "var(--gold)" }}>
            {servicesContent.headline}
          </h2>
          <p className="text-sm md:text-lg lg:text-xl font-medium mt-3 md:mt-6 leading-relaxed" style={{ color: "#4b5563" }}>
            {servicesContent.subtext}
          </p>
        </div>
      </div>

      {/* شبكة الكمبيوتر */}
      <div className="hidden md:block content-max mb-32" ref={desktopGalleryRef}>
        <div className="grid grid-cols-3 gap-10 px-4">
          {galleryImages.map((src, i) => (
            <div
              key={`desktop-${i}`}
              ref={(el) => setGalleryRef(el, i)}
              className={`relative rounded-[2rem] overflow-hidden shadow-2xl cursor-pointer group ${i % 3 === 1 ? "mt-32" : i % 3 === 2 ? "mt-12" : ""}`}
              style={{ height: i % 2 === 0 ? "400px" : "550px" }}
              onClick={() => setSelectedImage(src)}
            >
              <img src={src} alt="أعمال" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
            </div>
          ))}
        </div>
      </div>

      {/* شريط الموبايل مع حجم الصور الكبير */}
      <div className="md:hidden w-full mb-16 relative overflow-hidden" dir="ltr">
        <div className={`mobile-track gap-4 px-4 ${selectedImage ? 'paused' : ''}`}>
          {[...galleryImages, ...galleryImages].map((src, i) => (
            <div 
              key={`mob-${i}`} 
              className="relative shrink-0 rounded-2xl overflow-hidden shadow-[0_8px_20px_rgba(0,0,0,0.08)] cursor-pointer" 
              style={{ width: "82vw", maxWidth: "350px", aspectRatio: "1/1" }} 
              onClick={() => setSelectedImage(src)}
            >
              <img src={src} alt="أعمال" className="w-full h-full object-cover" loading="lazy" />
            </div>
          ))}
        </div>
      </div>

      {/* استدعاء قسم إيليت تاتش */}
      <EliteTouch />

      {/* الـ Overlay */}
      {selectedImage && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-4" onClick={() => setSelectedImage(null)}>
          <button className="absolute top-6 right-6 text-white text-xl" onClick={() => setSelectedImage(null)}>✕</button>
          <img src={selectedImage} alt="تكبير" className="max-w-full max-h-[90vh] object-contain rounded-2xl" />
        </div>
      )}
    </section>
  );
}