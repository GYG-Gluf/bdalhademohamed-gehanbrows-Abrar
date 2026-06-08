import { useState, useEffect } from "react";
import { siteConfig, navLinks } from "@/content";
import { trackWhatsAppClick } from "@/utils/tracking";

function NavSocialIcon({ type }: { type: "tiktok" | "instagram" | "snapchat" }) {
  const icons = {
    tiktok: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.88-2.88 2.89 2.89 0 012.88-2.88c.4 0 .78.08 1.13.22v-3.5a6.37 6.37 0 00-1.13-.11A6.34 6.34 0 003.15 15.2a6.34 6.34 0 006.33 6.34 6.34 6.34 0 006.33-6.33V9.91a8.27 8.27 0 004.83 1.54V7.92a4.85 4.85 0 01-1.05-.23z" />
      </svg>
    ),
    instagram: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85 0 3.2-.01 3.58-.07 4.85-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.65.07-4.85.07-3.2 0-3.58-.01-4.85-.07-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.65-.07-4.85 0-3.2.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.18 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95C23.73 2.69 21.3.27 16.95.07 15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 100 12.32 6.16 6.16 0 000-12.32zM12 16a4 4 0 110-8 4 4 0 010 8zm7.85-10.4a1.44 1.44 0 11-2.88 0 1.44 1.44 0 012.88 0z" />
      </svg>
    ),
    snapchat: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.206 1c.577 0 4.36.116 6.196 3.06.881 1.405 1.015 3.203.395 5.332a.16.16 0 00.058.17c.42.35 1.22 1.04 1.05 1.94-.06.33-.26.66-.62.98a.12.12 0 00-.03.12c.02.07.08.1.14.12.37.12.9.32 1.08.7.12.24.07.54-.14.89a.16.16 0 00.01.2c.1.1.28.2.52.2.17 0 .33-.05.47-.08.17-.04.33-.06.5-.06.48 0 .88.15 1.17.44.5.5.54 1.35.1 2.38a.3.3 0 00.06.32c.44.43.55 1.04.3 1.73-.42 1.16-1.93 1.63-3.51 2.12-1.12.34-1.86.72-2.35 1.2-.52.51-.72 1.05-.88 1.46-.14.36-.26.66-.54.92-.36.33-.9.46-1.54.36-.28-.04-.5-.08-.72-.08-.3 0-.5.08-.75.18-.34.14-.74.3-1.35.3-.35 0-.72-.06-1.09-.3-.28-.18-.44-.32-.58-.44-.18-.16-.34-.3-.66-.44a5.5 5.5 0 00-.74-.26c-.46-.12-1.02-.28-1.52-.6-.8-.52-1.34-1.38-1.94-2.34-.5-.8-1-1.64-1.6-2.18-.34-.3-.7-.54-1.08-.74-.76-.42-1.54-.72-2.18-1.16a3.04 3.04 0 01-1.22-1.92 2.2 2.2 0 01.7-2.1c.26-.22.56-.38.86-.46.22-.06.36-.24.32-.46-.12-.7.04-1.24.28-1.58.36-.5.94-.72 1.58-.64.28.04.52.14.72.26.2.12.36.18.5.18.12 0 .2-.04.24-.12.06-.14-.02-.36-.2-.58-.18-.22-.32-.46-.4-.7-.22-.58-.14-1.16.22-1.64.38-.5 1.02-.76 1.72-.68.3.04.56.14.8.28.14.08.28.14.4.18.14.04.22-.02.24-.1.08-.36.14-.78.16-1.2.06-1.26-.18-2.56-.66-3.6C7.626 2.38 9.546 1 12.206 1z" />
      </svg>
    ),
  };
  return icons[type];
}

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <style>{`
        @keyframes popAndFloat {
          0% { transform: scale(0.5); opacity: 0; }
          15% { transform: scale(1.1); opacity: 1; }
          25% { transform: scale(1); opacity: 1; }
          50% { transform: translateY(-3px) scale(1.02); opacity: 1; }
          100% { transform: translateY(0) scale(1); opacity: 1; }
        }
        @keyframes breatheGlow {
          0%, 100% { box-shadow: 0 0 15px rgba(197, 168, 128, 0.4); }
          50% { box-shadow: 0 0 25px rgba(197, 168, 128, 0.85); }
        }
        .animated-logo-container {
          animation: breatheGlow 4s infinite ease-in-out;
        }
        .animated-logo-img {
          animation: popAndFloat 4s infinite ease-in-out;
        }
        
        /* أكواد الخلفية للشريط العلوي (بقى غامق في الموبايل واللاب توب) */
        .responsive-nav {
          background: var(--midnight); 
        }
        .responsive-nav.is-scrolled {
          background: rgba(17, 17, 17, 0.98); /* لون أسمر قوي لما تنزل بالسكرول */
        }

        /* --- تأثير النور (Shimmer Effect) --- */
        @keyframes shineEffect {
          to { background-position: 200% center; }
        }
        .shimmer-text {
          background: linear-gradient(
            to right, 
            var(--gold) 20%, 
            #ffffff 50%, 
            var(--gold) 80%
          );
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shineEffect 3s linear infinite;
          display: inline-block;
        }
      `}</style>

      <nav
        className={`fixed top-0 right-0 left-0 z-50 h-20 transition-all duration-300 responsive-nav ${scrolled ? 'is-scrolled' : ''}`}
        style={{
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          borderBottom: "1px solid rgba(212, 165, 116, 0.2)",
          boxShadow: scrolled ? "0 4px 20px rgba(0,0,0,0.08)" : "none",
        }}
      >
        <div className="content-max h-full flex items-center justify-between px-4 md:px-0">
          
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#hero");
            }}
            className="flex items-center gap-4 md:gap-5 transition-transform duration-300 hover:scale-105"
          >
            <div className="animated-logo-container relative flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#111] border border-[#c5a880]/30">
              <img 
                src="/images/golden-logo.png" 
                alt="GehanBrows Logo" 
                className="animated-logo-img w-12 h-12 md:w-14 md:h-14 object-contain"
              />
            </div>
            
            <span
              className="disney-font text-2xl md:text-3xl font-normal shimmer-text"
            >
              GEHANBROWS
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="font-cairo text-sm font-medium transition-colors duration-300 hover:text-[var(--gold)]"
                style={{ color: "white" }} /* التعديل هنا: خلينا لينكات اللاب توب لونها أبيض عشان تبان على الخلفية السمرة */
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4 md:gap-6">
            
            <div className="flex items-center gap-3" style={{ color: "var(--gold)" }}>
              <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="transition-transform duration-300 hover:scale-110" aria-label="Instagram">
                <NavSocialIcon type="instagram" />
              </a>
              <a href={siteConfig.social.snapchat} target="_blank" rel="noopener noreferrer" className="transition-transform duration-300 hover:scale-110" aria-label="Snapchat">
                <NavSocialIcon type="snapchat" />
              </a>
              <a href={siteConfig.social.tiktok} target="_blank" rel="noopener noreferrer" className="transition-transform duration-300 hover:scale-110" aria-label="TikTok">
                <NavSocialIcon type="tiktok" />
              </a>
            </div>

            <a
              href={siteConfig.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('Navigation_Button')}
              className="hidden md:inline-flex pill-btn pill-btn-primary text-sm py-2.5 px-7"
            >
              احجزي موعدك
            </a>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden flex flex-col gap-1.5 p-2"
              aria-label="Toggle menu"
            >
              <span
                className="w-6 h-0.5 bg-[var(--gold)] transition-all duration-300"
                style={{
                  transform: mobileOpen ? "rotate(45deg) translate(4px, 4px)" : "none",
                }}
              />
              <span
                className="w-6 h-0.5 bg-[var(--gold)] transition-all duration-300"
                style={{ opacity: mobileOpen ? 0 : 1 }}
              />
              <span
                className="w-6 h-0.5 bg-[var(--gold)] transition-all duration-300"
                style={{
                  transform: mobileOpen ? "rotate(-45deg) translate(4px, -4px)" : "none",
                }}
              />
            </button>
          </div>
        </div>
      </nav>

      <div
        className={`mobile-menu-overlay ${mobileOpen ? "open" : ""}`}
        onClick={() => setMobileOpen(false)}
      />

      <div
        className={`fixed top-0 right-0 bottom-0 z-[70] w-72 transition-transform duration-300 ease-out md:hidden ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
        style={{ background: "var(--midnight)" }}
      >
        <div className="p-6 pt-12 flex flex-col h-full overflow-y-auto">
          
          <div className="flex flex-col items-center justify-center mb-8 pb-8 border-b border-[#c5a880]/20">
            <div className="animated-logo-container relative flex items-center justify-center w-20 h-20 rounded-full bg-[#111] border border-[#c5a880]/30 mb-4">
              <img 
                src="/images/golden-logo.png" 
                alt="GehanBrows Logo" 
                className="animated-logo-img w-16 h-16 object-contain"
              />
            </div>
            <span className="disney-font text-2xl font-normal shimmer-text">
              GEHANBROWS
            </span>
          </div>

          <div className="flex flex-col gap-6">
            {navLinks.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="font-cairo text-lg font-medium transition-colors duration-300 hover:text-[var(--gold)] text-center"
                style={{
                  color: "white",
                  animationDelay: `${i * 0.05}s`,
                }}
              >
                {link.label}
              </a>
            ))}
          </div>

          <a
            href={siteConfig.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('Navigation_Button')}
            className="pill-btn pill-btn-primary mt-8 text-center"
          >
            احجزي موعدك
          </a>
        </div>
      </div>
    </>
  );
}