import { useState, useRef, useCallback, useEffect } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { galleryContent } from "@/content";

function BeforeAfterSlider({ beforeSrc, afterSrc, label }: { beforeSrc: string; afterSrc: string; label: string }) {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // متغيرات عشان نحفظ حركة الماوس واللمس
  const isDraggingRef = useRef(false);
  const touchStateRef = useRef<{ startX: number; startY: number; isHorizontal: boolean | null }>({
    startX: 0,
    startY: 0,
    isHorizontal: null,
  });

  // دالة تحديث السلايدر
  const updateSlider = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = rect.right - clientX;
    const percentage = Math.max(5, Math.min(95, (x / rect.width) * 100));
    setSliderPos(percentage);
  }, []);

  // --- 1. أحداث الماوس (للكمبيوتر واللاب توب) ---
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    isDraggingRef.current = true;
    updateSlider(e.clientX);
  }, [updateSlider]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDraggingRef.current) return;
      updateSlider(e.clientX);
    };
    const handleMouseUp = () => {
      isDraggingRef.current = false;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [updateSlider]);

  // --- 2. أحداث اللمس الذكية (للموبايل - الحل السحري) ---
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleTouchStart = (e: TouchEvent) => {
      touchStateRef.current = {
        startX: e.touches[0].clientX,
        startY: e.touches[0].clientY,
        isHorizontal: null,
      };
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!touchStateRef.current) return;

      const currentX = e.touches[0].clientX;
      const currentY = e.touches[0].clientY;
      const deltaX = Math.abs(currentX - touchStateRef.current.startX);
      const deltaY = Math.abs(currentY - touchStateRef.current.startY);

      // هنا بنحدد اتجاه حركة الصباع في أول لمسة
      if (touchStateRef.current.isHorizontal === null) {
        if (deltaX > deltaY) {
          touchStateRef.current.isHorizontal = true; // بتسحب يمين/شمال
        } else {
          touchStateRef.current.isHorizontal = false; // بتسحب فوق/تحت
        }
      }

      // لو بتسحب يمين أو شمال (عايزة السلايدر)
      if (touchStateRef.current.isHorizontal) {
        if (e.cancelable) e.preventDefault(); // نمنع سكرول الشاشة نهائي عشان متهتزش
        updateSlider(currentX); // نحرك السلايدر بنعومة
      }
      // لو بتسحب فوق وتحت، الكود هيسكت خالص والموبايل هيعمل سكرول عادي جداً!
    };

    const handleTouchEnd = () => {
      touchStateRef.current.isHorizontal = null; // تفريغ الذاكرة لللمسة الجاية
    };

    container.addEventListener("touchstart", handleTouchStart, { passive: true });
    // لازم passive: false عشان أمر preventDefault يشتغل ويمنع الاهتزاز
    container.addEventListener("touchmove", handleTouchMove, { passive: false });
    container.addEventListener("touchend", handleTouchEnd, { passive: true });
    container.addEventListener("touchcancel", handleTouchEnd, { passive: true });

    return () => {
      container.removeEventListener("touchstart", handleTouchStart);
      container.removeEventListener("touchmove", handleTouchMove);
      container.removeEventListener("touchend", handleTouchEnd);
      container.removeEventListener("touchcancel", handleTouchEnd);
    };
  }, [updateSlider]);

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden cursor-col-resize select-none group"
      style={{
        aspectRatio: "4/5",
        borderRadius: 24, 
        boxShadow: "0 10px 40px rgba(0,0,0,0.12)", 
        border: "2px solid rgba(197,168,128,0.3)",
        touchAction: "pan-y" // بنقول للمتصفح جهز نفسك للسكرول الرأسي
      }}
      onMouseDown={handleMouseDown}
    >
      <img
        src={afterSrc}
        alt={`${label} - بعد`}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        loading="lazy"
        draggable={false}
      />

      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
      >
        <img
          src={beforeSrc}
          alt={`${label} - قبل`}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          loading="lazy"
          draggable={false}
        />
      </div>

      {/* عصا السلايدر */}
      <div
        className="absolute top-0 bottom-0 w-[3px] bg-white cursor-col-resize z-10 pointer-events-none"
        style={{ right: `${sliderPos}%`, transform: "translateX(50%)" }}
      >
        <div
          className="absolute top-1/2 right-1/2 -translate-y-1/2 translate-x-1/2 w-11 h-11 rounded-full bg-white flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
          style={{
            border: "2px solid var(--gold)",
            boxShadow: "0 2px 12px rgba(0,0,0,0.2)",
          }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="var(--gold)">
            <path d="M6 4L3 8L6 12" />
            <path d="M10 4L13 8L10 12" />
          </svg>
        </div>
      </div>

      <span
        className="absolute top-4 right-4 z-10 px-4 py-1.5 rounded-full text-xs font-bold pointer-events-none"
        style={{ background: "rgba(0,0,0,0.6)", color: "white", backdropFilter: "blur(4px)", fontFamily: "Cairo, sans-serif" }}
      >
        بعد
      </span>
      <span
        className="absolute top-4 left-4 z-10 px-4 py-1.5 rounded-full text-xs font-bold pointer-events-none"
        style={{ background: "rgba(255,255,255,0.8)", color: "black", backdropFilter: "blur(4px)", fontFamily: "Cairo, sans-serif" }}
      >
        قبل
      </span>
    </div>
  );
}

export function BeforeAfter() {
  const headerRef = useScrollReveal<HTMLDivElement>();
  const cardsRef = useScrollReveal<HTMLDivElement>({
    scale: 0.95,
    stagger: 0.12,
    duration: 0.9,
    start: "top 75%",
    childSelector: ".ba-card",
  });

  const realImages = [
    { before: "/images/before1.jpg", after: "/images/after1.jpg", label: "تقنية المايكروبليدنج" },
    { before: "/images/before2.jpg", after: "/images/after2.jpg", label: "توريد الشفايف" },
    { before: "/images/before3.jpg", after: "/images/after3.jpg", label: "تاتو الحواجب" }
  ];

  return (
    <section id="gallery" className="pt-0 pb-16 md:pt-0 md:pb-24" style={{ background: "var(--cream)" }}>
      <div className="content-max">
        
        {/* التعديل الجذري في قسم النص هنا */}
        <div ref={headerRef} className="text-center px-4 mb-8 md:mb-12">
          <h2 className="text-[1.6rem] md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 leading-relaxed" style={{ color: "var(--text-primary)" }}>
            ✨ لأن جمالك يستحق الأفضل ✨
          </h2>
          
          <div className="mx-auto flex flex-col gap-2 md:gap-3" style={{ maxWidth: 650 }}>
            <p className="font-semibold text-[1.1rem] md:text-[1.3rem] leading-relaxed" style={{ color: "var(--gold)" }}>
              لا تشيلين هم، مع تقنياتنا المبتكرة وفريقنا العالمي
            </p>
            <p className="font-bold text-[1.2rem] md:text-[1.5rem] leading-relaxed" style={{ color: "var(--midnight)" }}>
              ضمان ذهبي بدون شروط على ثبات اللون
            </p>
          </div>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          {realImages.map((img, i) => (
            <div key={i} className="ba-card">
              <BeforeAfterSlider beforeSrc={img.before} afterSrc={img.after} label={img.label} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}