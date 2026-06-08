import { useScrollReveal } from "@/hooks/useScrollReveal";
import { siteConfig, footerContent } from "@/content";
import { trackWhatsAppClick } from "@/utils/tracking";

function SocialIcon({ type }: { type: "tiktok" | "instagram" | "snapchat" | "whatsapp" }) {
  const icons = {
    tiktok: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.88-2.88 2.89 2.89 0 012.88-2.88c.4 0 .78.08 1.13.22v-3.5a6.37 6.37 0 00-1.13-.11A6.34 6.34 0 003.15 15.2a6.34 6.34 0 006.33 6.34 6.34 6.34 0 006.33-6.33V9.91a8.27 8.27 0 004.83 1.54V7.92a4.85 4.85 0 01-1.05-.23z" fill="#25F4EE" transform="translate(-1, -1)" opacity="0.8"/>
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.88-2.88 2.89 2.89 0 012.88-2.88c.4 0 .78.08 1.13.22v-3.5a6.37 6.37 0 00-1.13-.11A6.34 6.34 0 003.15 15.2a6.34 6.34 0 006.33 6.34 6.34 6.34 0 006.33-6.33V9.91a8.27 8.27 0 004.83 1.54V7.92a4.85 4.85 0 01-1.05-.23z" fill="#FE2C55" transform="translate(1, 1)" opacity="0.8"/>
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.88-2.88 2.89 2.89 0 012.88-2.88c.4 0 .78.08 1.13.22v-3.5a6.37 6.37 0 00-1.13-.11A6.34 6.34 0 003.15 15.2a6.34 6.34 0 006.33 6.34 6.34 6.34 0 006.33-6.33V9.91a8.27 8.27 0 004.83 1.54V7.92a4.85 4.85 0 01-1.05-.23z" fill="#FFFFFF"/>
      </svg>
    ),
    instagram: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <defs>
          <linearGradient id="ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f09433" />
            <stop offset="25%" stopColor="#e6683c" />
            <stop offset="50%" stopColor="#dc2743" />
            <stop offset="75%" stopColor="#cc2366" />
            <stop offset="100%" stopColor="#bc1888" />
          </linearGradient>
        </defs>
        <path d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85 0 3.2-.01 3.58-.07 4.85-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.65.07-4.85.07-3.2 0-3.58-.01-4.85-.07-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.65-.07-4.85 0-3.2.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.18 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95C23.73 2.69 21.3.27 16.95.07 15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 100 12.32 6.16 6.16 0 000-12.32zM12 16a4 4 0 110-8 4 4 0 010 8zm7.85-10.4a1.44 1.44 0 11-2.88 0 1.44 1.44 0 012.88 0z" fill="url(#ig-grad)" />
      </svg>
    ),
    snapchat: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12.206 1c.577 0 4.36.116 6.196 3.06.881 1.405 1.015 3.203.395 5.332a.16.16 0 00.058.17c.42.35 1.22 1.04 1.05 1.94-.06.33-.26.66-.62.98a.12.12 0 00-.03.12c.02.07.08.1.14.12.37.12.9.32 1.08.7.12.24.07.54-.14.89a.16.16 0 00.01.2c.1.1.28.2.52.2.17 0 .33-.05.47-.08.17-.04.33-.06.5-.06.48 0 .88.15 1.17.44.5.5.54 1.35.1 2.38a.3.3 0 00.06.32c.44.43.55 1.04.3 1.73-.42 1.16-1.93 1.63-3.51 2.12-1.12.34-1.86.72-2.35 1.2-.52.51-.72 1.05-.88 1.46-.14.36-.26.66-.54.92-.36.33-.9.46-1.54.36-.28-.04-.5-.08-.72-.08-.3 0-.5.08-.75.18-.34.14-.74.3-1.35.3-.35 0-.72-.06-1.09-.3-.28-.18-.44-.32-.58-.44-.18-.16-.34-.3-.66-.44a5.5 5.5 0 00-.74-.26c-.46-.12-1.02-.28-1.52-.6-.8-.52-1.34-1.38-1.94-2.34-.5-.8-1-1.64-1.6-2.18-.34-.3-.7-.54-1.08-.74-.76-.42-1.54-.72-2.18-1.16a3.04 3.04 0 01-1.22-1.92 2.2 2.2 0 01.7-2.1c.26-.22.56-.38.86-.46.22-.06.36-.24.32-.46-.12-.7.04-1.24.28-1.58.36-.5.94-.72 1.58-.64.28.04.52.14.72.26.2.12.36.18.5.18.12 0 .2-.04.24-.12.06-.14-.02-.36-.2-.58-.18-.22-.32-.46-.4-.7-.22-.58-.14-1.16.22-1.64.38-.5 1.02-.76 1.72-.68.3.04.56.14.8.28.14.08.28.14.4.18.14.04.22-.02.24-.1.08-.36.14-.78.16-1.2.06-1.26-.18-2.56-.66-3.6C7.626 2.38 9.546 1 12.206 1z" fill="#FFFC00" />
      </svg>
    ),
    whatsapp: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" fill="#25D366" />
      </svg>
    ),
  };

  return icons[type];
}

export function Footer() {
  const colsRef = useScrollReveal<HTMLDivElement>({
    y: 30,
    stagger: 0.08,
    start: "top 85%",
    childSelector: ".footer-col",
  });

  return (
    <footer className="bg-[#241f1a] md:bg-[var(--midnight)] py-12 md:py-20">
      <div className="content-max px-4">
        {/* Tier 1 */}
        <div
          ref={colsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12"
        >
          {/* Column 1 - Brand */}
          <div className="footer-col flex flex-col items-start text-right">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#hero")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="font-cairo text-[2rem] md:text-3xl font-bold mb-2"
              style={{ color: "var(--gold)" }}
            >
              جيهان الفارس
            </a>
            <p
              className="body-text mt-2 md:mt-3"
              style={{ color: "rgba(255,255,255,0.85)" }}
            >
              {siteConfig.tagline}
            </p>
          </div>

          {/* Column 2 - Quick Links */}
          <div className="footer-col flex flex-col items-start text-right">
            <h4
              className="font-cairo font-semibold text-xl mb-5"
              style={{ color: "white" }}
            >
              روابط سريعة
            </h4>
            <ul className="flex flex-col gap-4 items-start">
              {footerContent.quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="body-text transition-colors duration-300 hover:text-[var(--gold)] text-[1.1rem]"
                    style={{ color: "rgba(255,255,255,0.7)" }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Contact & Socials */}
          <div className="footer-col flex flex-col items-start text-right">
            <h4
              className="font-cairo font-semibold text-xl mb-5"
              style={{ color: "white" }}
            >
              تواصل معنا
            </h4>
            <p
              className="body-text text-[1.1rem]"
              style={{ color: "rgba(255,255,255,0.7)" }}
              dir="ltr"
            >
              0543934454
            </p>
            {/* Social Icons */}
            <div className="flex gap-5 mt-6 items-center justify-start">
              <a
                href={siteConfig.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('Footer_Button')}
                className="transition-transform duration-300 hover:scale-110"
                aria-label="WhatsApp"
              >
                <SocialIcon type="whatsapp" />
              </a>
              <a
                href={siteConfig.social.snapchat}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-transform duration-300 hover:scale-110"
                aria-label="Snapchat"
              >
                <SocialIcon type="snapchat" />
              </a>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-transform duration-300 hover:scale-110"
                aria-label="Instagram"
              >
                <SocialIcon type="instagram" />
              </a>
              <a
                href={siteConfig.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-transform duration-300 hover:scale-110"
                aria-label="TikTok"
              >
                <SocialIcon type="tiktok" />
              </a>
            </div>
          </div>
        </div>

        {/* Tier 2 - Copyright (في النص فقط) */}
        <div
          className="text-center mt-12 pt-6"
          style={{
            borderTop: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <p
            className="text-sm md:text-[0.95rem]"
            style={{ color: "rgba(255,255,255,0.5)" }}
          >
            &copy;.جميع الحقوق محفوظة لمراكز جيهان الفارس.  2012 
          </p>
        </div>
      </div>
    </footer>
  );
}