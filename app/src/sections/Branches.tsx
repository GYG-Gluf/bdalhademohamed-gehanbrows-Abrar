import { useScrollReveal } from "@/hooks/useScrollReveal";
import { branchesContent, siteConfig } from "@/content";

export function Branches() {
  const headerRef = useScrollReveal<HTMLDivElement>();
  const cardsRef = useScrollReveal<HTMLDivElement>({
    y: 40,
    stagger: 0.1,
    start: "top 80%",
    childSelector: ".branch-card",
  });

  return (
    <section
      id="branches"
      className="section-padding"
      style={{ background: "var(--midnight)" }}
    >
      <div className="content-max">
        {/* Header */}
        <div ref={headerRef} className="text-center">
          <span className="section-label">{branchesContent.label}</span>
          <h2 className="h1-text mt-3" style={{ color: "white" }}>
            {branchesContent.headline}
          </h2>
          <p
            className="body-text mt-4"
            style={{ color: "rgba(255,255,255,0.6)" }}
          >
            {branchesContent.subtext}
          </p>
        </div>

        {/* Branch Cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-16 mx-auto"
          style={{ maxWidth: 800 }}
        >
          {siteConfig.branches.map((branch, i) => (
            <div
              key={i}
              className="branch-card text-center py-10 px-8"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(212, 165, 116, 0.2)",
                borderRadius: 20,
              }}
            >
              <h3 className="h2-text" style={{ color: "var(--gold)" }}>
                {branch.city}
              </h3>
              <p
                className="body-text mt-3"
                style={{ color: "rgba(255,255,255,0.7)" }}
              >
                {branch.phone}
              </p>
              <a
                href={`https://wa.me/966${branch.phone}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex mt-5 px-7 py-2.5 rounded-full text-sm font-medium transition-all duration-300 hover:bg-[var(--gold)] hover:text-[var(--midnight)]"
                style={{
                  border: "1px solid var(--gold)",
                  color: "var(--gold)",
                  fontFamily: "Cairo, sans-serif",
                }}
              >
                واتساب
              </a>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="flex flex-col items-center mt-16 text-center">
          <p className="h2-text" style={{ color: "var(--gold)" }}>
            {branchesContent.ctaLabel}
          </p>
          <a
            href={siteConfig.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="pill-btn pill-btn-primary mt-5"
            style={{ padding: "16px 48px" }}
          >
            {branchesContent.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
