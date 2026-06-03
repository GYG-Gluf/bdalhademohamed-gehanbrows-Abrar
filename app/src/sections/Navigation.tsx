import { useState, useEffect } from "react";
import { siteConfig, navLinks } from "@/content";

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
      `}</style>

      <nav
        className="fixed top-0 right-0 left-0 z-50 h-20 transition-all duration-300"
        style={{
          background: scrolled
            ? "rgba(255, 248, 240, 0.95)"
            : "rgba(255, 248, 240, 0.92)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          borderBottom: "1px solid rgba(212, 165, 116, 0.2)",
          boxShadow: scrolled ? "0 4px 20px rgba(0,0,0,0.08)" : "none",
        }}
      >
        <div className="content-max h-full flex items-center justify-between">
          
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
              className="disney-font text-2xl md:text-3xl font-normal"
              style={{ color: "var(--gold)" }}
            >
              {siteConfig.brand}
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
                style={{ color: "var(--text-primary)" }}
              >
                {link.label}
              </a>
            ))}
          </div>

          <a
            href={siteConfig.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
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
              className="w-6 h-0.5 bg-[var(--midnight)] transition-all duration-300"
              style={{
                transform: mobileOpen ? "rotate(45deg) translate(4px, 4px)" : "none",
              }}
            />
            <span
              className="w-6 h-0.5 bg-[var(--midnight)] transition-all duration-300"
              style={{ opacity: mobileOpen ? 0 : 1 }}
            />
            <span
              className="w-6 h-0.5 bg-[var(--midnight)] transition-all duration-300"
              style={{
                transform: mobileOpen ? "rotate(-45deg) translate(4px, -4px)" : "none",
              }}
            />
          </button>
        </div>
      </nav>

      <div
        className={`mobile-menu-overlay ${mobileOpen ? "open" : ""}`}
        onClick={() => setMobileOpen(false)}
      />

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 right-0 bottom-0 z-[70] w-72 bg-[var(--cream)] transition-transform duration-300 ease-out md:hidden ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-6 pt-12 flex flex-col h-full overflow-y-auto">
          
          {/* التعديل الجديد: اللوجو جوه قايمة الموبايل */}
          <div className="flex flex-col items-center justify-center mb-8 pb-8 border-b border-[#c5a880]/20">
            <div className="animated-logo-container relative flex items-center justify-center w-20 h-20 rounded-full bg-[#111] border border-[#c5a880]/30 mb-4">
              <img 
                src="/images/golden-logo.png" 
                alt="GehanBrows Logo" 
                className="animated-logo-img w-16 h-16 object-contain"
              />
            </div>
            <span className="disney-font text-2xl font-normal" style={{ color: "var(--gold)" }}>
              {siteConfig.brand}
            </span>
          </div>

          {/* الروابط */}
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
                  color: "var(--text-primary)",
                  animationDelay: `${i * 0.05}s`,
                }}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* زرار الواتساب في الموبايل */}
          <a
            href={siteConfig.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="pill-btn pill-btn-primary mt-8 text-center"
          >
            احجزي موعدك
          </a>
        </div>
      </div>
    </>
  );
}