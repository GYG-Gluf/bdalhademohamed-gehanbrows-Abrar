import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { videoContent, siteConfig } from "@/content";

gsap.registerPlugin(ScrollTrigger);

export function VideoShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoColRef = useRef<HTMLDivElement>(null);
  const textColRef = useRef<HTMLDivElement>(null);
  
  // State عشان نعرف إمتى نفتح الشاشة المكبرة بتاعت الفيديو
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  useEffect(() => {
    if (!sectionRef.current || !videoColRef.current || !textColRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(videoColRef.current, { x: -60, opacity: 0 }, { x: 0, opacity: 1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 75%", toggleActions: "play none none none" } });
      gsap.fromTo(textColRef.current, { x: 60, opacity: 0 }, { x: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.15, scrollTrigger: { trigger: sectionRef.current, start: "top 75%", toggleActions: "play none none none" } });
      gsap.fromTo(".video-feature", { x: 20, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.1, duration: 0.6, delay: 0.4, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 75%", toggleActions: "play none none none" } });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding" style={{ background: "var(--midnight)" }}>
      <div className="content-max flex flex-col lg:flex-row items-center gap-16">
        
        {/* Video Column */}
        <div ref={videoColRef} className="w-full lg:w-[55%] flex-shrink-0">
          <div
            className="relative w-full overflow-hidden mx-auto cursor-pointer group"
            style={{
              aspectRatio: "9/16",
              maxHeight: 520,
              borderRadius: 20,
              border: "1px solid rgba(212, 165, 116, 0.2)",
            }}
            // لما نضغط على الفيديو اللي في الصفحة، يفتح المودال
            onClick={() => setIsVideoModalOpen(true)}
          >
            {/* زرار التشغيل اللي بيظهر فوق الفيديو عشان يعرف العميلة إنه بيتداس عليه */}
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300 z-10 flex items-center justify-center">
               <div className="w-16 h-16 rounded-full bg-black/50 border-2 border-[var(--gold)] flex items-center justify-center backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                 <svg width="24" height="24" viewBox="0 0 24 24" fill="var(--gold)" className="ml-1">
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
              // onEnded بيضمن إن الفيديو لو وقف يعيد نفسه وميجيبش شاشة سودة
              onEnded={(e) => e.currentTarget.play()} 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Text Column */}
        <div ref={textColRef} className="w-full lg:w-[45%]">
          <span className="section-label">{videoContent.label}</span>
          <h2 className="h1-text mt-3" style={{ color: "white" }}>{videoContent.headline}</h2>
          <p className="body-large mt-5" style={{ color: "rgba(255,255,255,0.7)" }}>{videoContent.body}</p>

          <div className="flex flex-col gap-5 mt-8">
            {videoContent.features.map((feature, i) => (
              <div key={i} className="video-feature flex items-center gap-3">
                <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "var(--gold)" }}>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="var(--midnight)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 7L6 10L11 4" />
                  </svg>
                </div>
                <span className="body-text" style={{ color: "rgba(255,255,255,0.8)" }}>{feature}</span>
              </div>
            ))}
          </div>

          <a href={siteConfig.whatsappLink} target="_blank" rel="noopener noreferrer" className="pill-btn pill-btn-primary mt-10 inline-flex">
            {videoContent.cta}
          </a>
        </div>
      </div>

      {/* الشاشة المكبرة للفيديو (Video Modal) */}
      {isVideoModalOpen && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-md p-4 md:p-10"
          onClick={() => setIsVideoModalOpen(false)}
        >
          {/* زرار الإغلاق (X) */}
          <button 
            className="absolute top-6 right-6 md:top-10 md:right-10 text-white bg-white/10 hover:bg-white/20 border border-white/20 w-12 h-12 rounded-full flex items-center justify-center text-xl transition-all duration-300 z-[110]"
            onClick={() => setIsVideoModalOpen(false)}
          >
            ✕
          </button>
          
          {/* الفيديو المكبر (بصوت وبزراير تحكم) */}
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