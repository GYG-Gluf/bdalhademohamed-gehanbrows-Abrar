import { useState, useEffect, useRef } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { branchesContent, siteConfig } from "@/content";

// ترتيب النصوص بشكل متناسق عشان تظهر كلها على سطرين وتدي شكل احترافي
const myBranches = [
  {
    city: "الرياض",
    address: "حي الملقا 📌\nطريق الأمير محمد بن سعد بن عبد العزيز",
    phone: "0543934454",
    image: "/images/riyadh.jpg",
  },
  {
    city: "جدة",
    address: "حي طيبة شارع عبدالرحمن بن حارث 📌\nمقابل كلية جدة العالمية",
    phone: "0543934454", 
    image: "/images/jeddah.jpg",
  },
  {
    city: "الخبر",
    address: "طريق الأمير فيصل بن فهد، العليا 📌\nبمول ستي ووك",
    phone: "0543934454", 
    image: "/images/khobar.jpg",
  },
];

export function Branches() {
  const headerRef = useScrollReveal<HTMLDivElement>();
  const cardsRef = useScrollReveal<HTMLDivElement>({
    y: 40,
    stagger: 0.1,
    start: "top 80%",
    childSelector: ".branch-card",
  });

  // State الخاص بتكبير صورة الفرع
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // --- برمجة الأوتو سكرول (Auto-scroll) للموبايل ---
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      const el = scrollRef.current;
      if (el && window.innerWidth < 768) {
        const isRtl = window.getComputedStyle(el).direction === 'rtl';
        const cardWidth = el.firstElementChild?.clientWidth || 300;
        const gap = 20; 
        const scrollAmount = cardWidth + gap;

        const maxScroll = el.scrollWidth - el.clientWidth;
        const currentScroll = Math.abs(el.scrollLeft);

        if (currentScroll >= maxScroll - 20) {
          el.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          el.scrollBy({ left: isRtl ? -scrollAmount : scrollAmount, behavior: 'smooth' });
        }
      }
    }, 2500); 

    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <section
      id="branches"
      className="section-padding relative"
      style={{ background: "var(--midnight)" }}
    >
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      <div className="content-max">
        {/* Header */}
        <div ref={headerRef} className="text-center px-4">
          <h2 className="h2-text" style={{ color: "var(--gold)" }}>
            {branchesContent.label}
          </h2>
          <h2 className="h1-text mt-2 md:mt-3" style={{ color: "white" }}>
            {branchesContent.headline}
          </h2>
          <p
            className="body-text mt-3 md:mt-4"
            style={{ color: "rgba(255,255,255,0.6)" }}
          >
            {branchesContent.subtext}
          </p>
        </div>

        {/* Branch Cards */}
        <div ref={cardsRef} className="relative mt-10 md:mt-16 mx-auto" style={{ maxWidth: 1100 }}>
          <div
            ref={scrollRef}
            className="flex overflow-x-auto md:grid md:grid-cols-3 gap-5 md:gap-6 pb-6 px-4 md:px-0 snap-x snap-mandatory hide-scrollbar"
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => {
              setTimeout(() => setIsPaused(false), 3000);
            }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {myBranches.map((branch, i) => (
              <div
                key={i}
                className="branch-card flex flex-col text-center overflow-hidden shrink-0 snap-center w-[85vw] sm:w-[350px] md:w-auto"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(212, 165, 116, 0.2)",
                  borderRadius: 20,
                }}
              >
                {/* التعديل 1: تكبير الصورة وخاصية الضغط للتكبير */}
                <div 
                  className="w-full h-52 md:h-64 relative bg-black/40 cursor-pointer group"
                  onClick={() => setSelectedImage(branch.image)}
                >
                  <img
                    src={branch.image}
                    alt={`فرع ${branch.city}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* علامة تكبير فخمة تظهر عند الوقوف على الصورة */}
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                     <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="11" cy="11" r="8"></circle>
                        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                        <line x1="11" y1="8" x2="11" y2="14"></line>
                        <line x1="8" y1="11" x2="14" y2="11"></line>
                     </svg>
                  </div>
                </div>

                <div className="p-5 md:p-6 flex flex-col flex-grow items-center">
                  <h3 className="text-2xl md:text-3xl font-bold" style={{ color: "var(--gold)" }}>
                    {branch.city}
                  </h3>
                  
                  {/* توحيد مقاس النصوص ومساحتها عشان الزراير تبقى على خط واحد */}
                  <div className="min-h-[60px] md:min-h-[72px] flex items-center justify-center w-full mt-3 mb-5 md:mt-4 md:mb-6">
                    <p
                      className="body-text whitespace-pre-line leading-relaxed text-sm md:text-base w-full"
                      style={{ color: "rgba(255,255,255,0.8)" }}
                    >
                      {branch.address}
                    </p>
                  </div>
                  
                  <a
                    href={`https://wa.me/966${branch.phone.replace(/^0+/, "")}?text=${encodeURIComponent(`مرحباً، حابة استفسر عن الحجز في فرع ${branch.city}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex mt-auto px-6 py-2.5 md:px-8 md:py-3 rounded-full text-sm font-bold transition-all duration-300 hover:bg-[var(--gold)] hover:text-[var(--midnight)] flex items-center justify-center gap-2"
                    style={{
                      border: "1px solid var(--gold)",
                      color: "var(--gold)",
                      fontFamily: "Cairo, sans-serif",
                      width: "100%"
                    }}
                  >
                    احجزي في فرع {branch.city}
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* تلميح للعميل في الموبايل بس إنه يقدر يسحب */}
          <div className="md:hidden flex justify-center items-center gap-2 mt-[-10px] opacity-50">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2">
              <path d="M17 8l4 4m0 0l-4 4m4-4H3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="text-sm font-medium" style={{ color: "rgba(255,255,255,0.6)" }}>اسحبي للتصفح</span>
          </div>
        </div>

        {/* CTA */}
        <div className="flex flex-col items-center mt-6 md:mt-12 text-center">
          <p className="h2-text" style={{ color: "var(--gold)" }}>
            للحجز والاستفسار
          </p>
          <a
            href={siteConfig.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="pill-btn pill-btn-primary mt-4 md:mt-5 text-sm md:text-base"
            style={{ padding: "12px 32px" }}
          >
            {branchesContent.cta}
          </a>
        </div>
      </div>

      {/* التعديل 2: الـ Overlay الخاص بتكبير صورة الفرع */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-4" 
          onClick={() => setSelectedImage(null)}
        >
          <button 
            className="absolute top-6 right-6 text-white text-3xl font-bold transition-transform hover:scale-110" 
            onClick={() => setSelectedImage(null)}
          >
            ✕
          </button>
          <img 
            src={selectedImage} 
            alt="تكبير الفرع" 
            className="max-w-full max-h-[90vh] object-contain rounded-2xl animate-[fadeIn_0.3s_ease-out]" 
          />
        </div>
      )}
    </section>
  );
}