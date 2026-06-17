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
import { Preloader } from "@/sections/Preloader";
import { BackgroundMusic } from "@/components/BackgroundMusic"; // تم إضافة استيراد مكون الموسيقى هنا

export default function App() {
  useLenis();

  return (
    // التعديل الجذري هنا: غلفنا الموقع كله في الصندوق ده عشان نمنع أي عومان يمين وشمال نهائياً
    <div className="relative w-full max-w-[100vw] overflow-x-hidden">
      
      {/* شاشة التحميل هتشتغل أول حاجة وتغطي الموقع لمدة 3 ثواني */}
      <Preloader />
      
      <Navigation />
      <main>
        <Hero />
        <Services />
        <BeforeAfter />
        <VideoShowcase />
        <TrustCelebrities />
        {/* التعديل هنا: طلعنا قسم الضمان فوق قسم آراء العملاء */}
        <Warranty />
        <Testimonials />
        <Branches />
        <ClosingCTA />
      </main>
      <Footer />
      <WhatsAppButton />
      <BackgroundMusic /> {/* تم إضافة زر الموسيقى العائم هنا ليكون ثابتاً في الموقع بالكامل */}
      
    </div>
  );
}