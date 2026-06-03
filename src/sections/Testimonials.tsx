import { useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { testimonialsContent } from "@/content";

export function Testimonials() {
  // 1. استدعاء الأنيميشن
  const headerRef = useScrollReveal<HTMLDivElement>();
  const cardsRef = useScrollReveal<HTMLDivElement>({
    y: 50,
    stagger: 0.12,
    start: "top 80%",
    childSelector: ".testimonial-card",
  });

  // 2. مسارات الصور
  const reviewImages = [
    "/images/review1.jpg",
    "/images/review2.jpg",
    "/images/review3.jpg",
  ];

  // 3. هنا بنعمل (State) عشان نحفظ مسار الصورة اللي العميل ضغط عليها
  // لو قيمتها null، يعني مفيش صورة مفتوحة
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section
      className="section-padding"
      style={{ background: "var(--champagne)" }}
    >
      <div className="content-max">
        
        {/* عنوان القسم */}
        <div ref={headerRef} className="text-center">
          {/* التعديل الجديد: تقسيم الألوان زي ما طلبت بالظبط */}
          <h2 className="h1-text mt-3" style={{ direction: "rtl" }}>
            <span style={{ color: "var(--gold)" }}>آراء عملائنا </span>
            <span style={{ color: "#1a1a1a" }}>من خرائط </span>
            <span style={{ display: "inline-block", direction: "ltr", fontFamily: "Arial, sans-serif", fontWeight: "bold" }}>
              <span style={{ color: "#4285F4" }}>G</span>
              <span style={{ color: "#EA4335" }}>o</span>
              <span style={{ color: "#FBBC05" }}>o</span>
              <span style={{ color: "#4285F4" }}>g</span>
              <span style={{ color: "#34A853" }}>l</span>
              <span style={{ color: "#EA4335" }}>e</span>
            </span>
          </h2>
        </div>

        {/* شبكة الكروت */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16"
        >
          {reviewImages.map((imgSrc, index) => (
            <div key={index} className="testimonial-card">
              
              <div
                className="group bg-white rounded-[2rem] overflow-hidden transition-all duration-500 hover:-translate-y-2 cursor-pointer h-full border border-[#c5a880]/15"
                style={{
                  boxShadow: "0 10px 40px -10px rgba(0,0,0,0.08)",
                }}
                // 4. أول ما العميل يضغط على الكارت، بنحط مسار الصورة دي في الـ State عشان تفتح
                onClick={() => setSelectedImage(imgSrc)}
              >
                <img 
                  src={imgSrc} 
                  alt={`Google Review ${index + 1}`} 
                  className="w-full h-auto object-contain transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* 5. الشاشة المكبرة (Lightbox) اللي بتظهر بس لما نضغط على صورة */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          // لو ضغطتي على الشاشة السودة اللي ورا الصورة، تقفل
          onClick={() => setSelectedImage(null)} 
        >
          {/* زرار الإغلاق (X) */}
          <button 
            className="absolute top-6 right-6 md:top-10 md:right-10 text-white bg-black/50 hover:bg-black border border-white/20 w-12 h-12 rounded-full flex items-center justify-center text-xl transition-all duration-300 z-[110]"
            onClick={() => setSelectedImage(null)}
          >
            ✕
          </button>
          
          {/* الصورة المكبرة في النص */}
          <img 
            src={selectedImage} 
            alt="Enlarged Review" 
            // max-h-[90vh] عشان الصورة متخرجش بره الشاشة لو العميل فاتح من موبايل
            className="max-w-full max-h-[90vh] object-contain rounded-xl shadow-2xl scale-100 animate-[fadeIn_0.3s_ease-out]"
            // السطر ده عشان لو العميل ضغط على الصورة نفسها بالغلط متقفلش
            onClick={(e) => e.stopPropagation()} 
          />
        </div>
      )}
      
    </section>
  );
}