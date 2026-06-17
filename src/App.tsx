import { useEffect } from "react";
import { useLenis } from "@/hooks/useLenis";
import { Navigation } from "@/sections/Navigation";
import { Hero } from "@/sections/Hero";
import { Services } from "@/sections/Services";
import { BeforeAfter } from "@/sections/BeforeAfter";
import { VideoShowcase } from "@/sections/VideoShowcase";
import { TrustCelebrities } from "@/sections/TrustCelebrities";
import { Testimonials } from "@/sections/Testimonials";
import { Warranty } from "@/sections/Warranty";
import { Branches } from "@/sections/Branches";
import { ClosingCTA } from "@/sections/ClosingCTA";
import { Footer } from "@/sections/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { BackgroundMusic } from "@/components/BackgroundMusic"; 

export default function App() {
  useLenis();

  // الحل السحري لتصفير السكرول مع كل ريفريش للصفحة
  useEffect(() => {
    // 1. بنقول للمتصفح: "متفتكرش مكان السكرول القديم"
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    
    // 2. بنجبر الصفحة تطلع لأعلى نقطة (0, 0)
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative w-full max-w-[100vw] overflow-x-hidden">
      
      {/* شيلنا شاشة التحميل (Preloader) من هنا عشان الموقع يفتح فوراً */}
      
      <Navigation />
      <main>
        <Hero />
        <Services />
        <BeforeAfter />
        <VideoShowcase />
        <TrustCelebrities />
        <Warranty />
        <Testimonials />
        <Branches />
        <ClosingCTA />
      </main>
      <Footer />
      <WhatsAppButton />
      <BackgroundMusic /> 
      
    </div>
  );
}