import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { videoContent, siteConfig } from "@/content";

gsap.registerPlugin(ScrollTrigger);

export function VideoShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoColRef = useRef<HTMLDivElement>(null);
  const textColRef = useRef<HTMLDivElement>(null);
  
  const counterRef = useRef<HTMLSpanElement>(null);
  
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  useEffect(() => {
    if (!sectionRef.current || !videoColRef.current || !textColRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(videoColRef.current, { x: -60, opacity: 0 }, { x: 0, opacity: 1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 75%", toggleActions: "play none none none" } });
      gsap.fromTo(textColRef.current, { x: 60, opacity: 0 }, { x: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.15, scrollTrigger: { trigger: sectionRef.current, start: "top 75%", toggleActions: "play none none none" } });
      gsap.fromTo(".video-feature", { x: 20, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.1, duration: 0.6, delay: 0.4, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 75%", toggleActions: "play none none none" } });

      const counterObj = { val: 0 };
      gsap.to(counterObj, {
        val: 1750, 
        duration: 2.5, 
        ease: "power2.out", 
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none none"
        },
        onUpdate: () => {
          if (counterRef.current) {
            counterRef.current.innerText = Math.ceil(counterObj.val).toString();
          }
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding" style={{ background: "var(--midnight)" }}>
      <div className="content-max flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
        
        <div ref={videoColRef} className="w-full lg:w-[50%] flex-shrink-0 order-2 lg:order-1">
          <div
            className="relative w-full overflow-hidden mx-auto cursor-pointer group shadow-[0_15px_40px_rgba(0,0,0,0.4)]"
            style={{
              aspectRatio: "9/16",
              maxHeight: 560,
              borderRadius: "2rem",
              border: "1px solid rgba(212, 165, 116, 0.2)",
            }}
            onClick={() => setIsVideoModalOpen(true)}
          >
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300 z-10 flex items-center justify-center">
               <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-black/50 border-2 border-[var(--gold)] flex items-center justify-center backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 shadow-[0_0_20px_rgba(212,165,116,0.3)]">
                 <svg width="28" height="28" viewBox="0 0 24 24" fill="var(--gold)" className="ml-1 md:ml-2 w-6 h-6 md:w-8 md:h-8">
                   <path d="M5 3l14 9-14 9V3z" />
                 </svg>
               </div>
            </div>

            <video
              src={videoContent.videoSrc}
              autoPlay
              muted
              loop
              playsInline
              onEnded={(e) => e.currentTarget.play()} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        </div>

        <div ref={textColRef} className="w-full lg:w-[50%] order-1 lg:order-2 text-right flex flex-col items-start" dir="rtl">
          
          <div className="self-center inline-flex items-center gap-2 py-2 px-5 md:px-6 rounded-full border border-[var(--gold)]/40 mb-6 md:mb-8 text-center" style={{ background: "linear-gradient(90deg, rgba(212,165,116,0.15) 0%, rgba(212,165,116,0.05) 100%)" }}>
            <span className="text-[1.1rem] md:text-[1.25rem] font-bold tracking-wide" style={{ color: "var(--gold)" }}>
             مراكز جيهان الفارس | ثقه لها أصل وفصل
            </span>
          </div>
          
          {/* الجملة الأولى بدون مسافة كبيرة من تحت */}
          <div className="flex items-start gap-3 w-full mb-1">
            <div className="w-7 h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1 shadow-[0_0_10px_rgba(212,165,116,0.3)]" style={{ background: "var(--gold)" }}>
              <svg viewBox="0 0 14 14" fill="none" stroke="var(--midnight)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 md:w-4 md:h-4">
                <path d="M3 7L6 10L11 4" />
              </svg>
            </div>
            <h2 className="text-[1.2rem] md:text-[1.4rem] font-bold leading-relaxed text-right w-full" style={{ color: "white" }}>
              فريق برازيلي عالمي بتوجيه واشراف الماستر الشهيرة
              <span className="inline-block mr-2 disney-font gold-shimmer text-[1.4rem] md:text-[1.8rem]" style={{ color: "var(--gold)" }}>
                ( جيهان الفارس )
              </span>
            </h2>
          </div>
          
          {/* الجملة التانية مكملة ليها واخدة إزاحة بسيطة (pr-10) عشان تبدأ مع الكلام مش مع الأيقونة */}
          <div className="w-full mb-6 md:mb-8 text-right pr-10 md:pr-11">
            <p className="text-[1.05rem] md:text-[1.2rem] leading-relaxed font-medium text-right w-full" style={{ color: "rgba(255,255,255,0.85)" }}>
              واحدة من أول أربعة ادخلو المايكرو بتقنية <span className="font-bold" style={{ color: "var(--gold)" }}>فيبروز</span>
              <br className="block md:hidden" />
              {" "}للمملكة قبل ثمان سنوات ✨
            </p>
          </div>

          <div className="flex flex-col gap-5 md:gap-6 items-start w-full">
            
            {/* التعديل هنا: اللمعة انضافت لكلمة ضمان ذهبي */}
            <div className="video-feature flex items-start gap-3 w-full">
              <div className="w-6 h-6 md:w-7 md:h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-1 shadow-[0_0_10px_rgba(212,165,116,0.3)]" style={{ background: "var(--gold)" }}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="var(--midnight)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3 md:w-4 md:h-4">
                  <path d="M3 7L6 10L11 4" />
                </svg>
              </div>
              <p className="text-[1.05rem] md:text-[1.2rem] text-right leading-relaxed font-medium" style={{ color: "rgba(255,255,255,0.85)" }}>
                <span className="font-bold gold-shimmer text-[1.2rem] md:text-[1.3rem]" style={{ color: "var(--gold)" }}>ضمان ذهبي</span> على ثبات اللون
              </p>
            </div>

            <div className="video-feature flex items-start gap-3 w-full">
              <div className="w-6 h-6 md:w-7 md:h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-1 shadow-[0_0_10px_rgba(212,165,116,0.3)]" style={{ background: "var(--gold)" }}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="var(--midnight)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3 md:w-4 md:h-4">
                  <path d="M3 7L6 10L11 4" />
                </svg>
              </div>
              <p className="text-[1.05rem] md:text-[1.2rem] text-right leading-relaxed font-medium" style={{ color: "rgba(255,255,255,0.85)" }}>
                سجل موثق للاكثر من <span className="text-white font-bold" ref={counterRef}>0</span> <span className="text-white font-bold">حالة</span> تم تصويرها بعدسة جوال عادية بإضاءة الغرفة <span className="font-bold" style={{ color: "var(--gold)" }}>بدون تعديل او فلتر</span> 📸
              </p>
            </div>

            <div className="video-feature flex items-start gap-3 w-full">
              <div className="w-6 h-6 md:w-7 md:h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-1 shadow-[0_0_10px_rgba(212,165,116,0.3)]" style={{ background: "var(--gold)" }}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="var(--midnight)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3 md:w-4 md:h-4">
                  <path d="M3 7L6 10L11 4" />
                </svg>
              </div>
              <p className="text-[1.05rem] md:text-[1.2rem] text-right leading-relaxed font-medium" style={{ color: "rgba(255,255,255,0.85)" }}>
                أي صورة او فيديو بحساباتنا تم تصويره بسنابنا داخل مراكزنا بالرياض وجدة والخبر 📍💖
              </p>
            </div>
            
          </div>

          <div className="flex justify-start w-full mt-10 md:mt-12">
            <a href={siteConfig.whatsappLink} target="_blank" rel="noopener noreferrer" className="pill-btn pill-btn-primary inline-flex text-[1.1rem] md:text-xl py-3 md:py-4 px-8 md:px-10">
              اعرفي المزيد
            </a>
          </div>
        </div>
      </div>

      {isVideoModalOpen && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-md p-4 md:p-10"
          onClick={() => setIsVideoModalOpen(false)}
        >
          <button 
            className="absolute top-6 right-6 md:top-10 md:right-10 text-white bg-white/10 hover:bg-white/20 border border-white/20 w-12 h-12 rounded-full flex items-center justify-center text-xl transition-all duration-300 z-[110]"
            onClick={() => setIsVideoModalOpen(false)}
          >
            ✕
          </button>
          
          <div className="relative w-full max-w-[400px] max-h-[90vh] mx-auto" onClick={(e) => e.stopPropagation()}>
            <video 
              src={videoContent.videoSrc} 
              controls 
              autoPlay 
              playsInline
              className="w-full h-full max-h-[90vh] object-contain rounded-2xl shadow-[0_0_50px_rgba(212,165,116,0.15)] animate-[fadeIn_0.3s_ease-out]"
            />
          </div>
        </div>
      )}

    </section>
  );
}