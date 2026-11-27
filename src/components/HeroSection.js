// Editorial Hero Section with mouse-responsive parallax, 3D cherries, arch portrait, and oversized typography
(function () {
  const { useState, useRef, useEffect } = window.React;
  const html = window.html;

  function HeroSection() {
    const { identity, floatingTechBadges } = window.PORTFOLIO_DATA;
    const { CherryScene3D } = window.PortfolioComponents;
    const sectionRef = useRef(null);
    const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
    const [imgSrc, setImgSrc] = useState(identity.portraitHero);

    useEffect(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;

      let raf = null;
      let target = { x: 0, y: 0 };

      const handleMove = (e) => {
        if (!sectionRef.current) return;
        const rect = sectionRef.current.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        target = {
          x: Math.max(-1, Math.min(1, nx)),
          y: Math.max(-1, Math.min(1, ny)),
        };
        if (!raf) {
          raf = requestAnimationFrame(() => {
            setMouseOffset(target);
            raf = null;
          });
        }
      };

      const node = sectionRef.current;
      if (node) {
        node.addEventListener('mousemove', handleMove, { passive: true });
      }
      return () => {
        if (node) node.removeEventListener('mousemove', handleMove);
        if (raf) cancelAnimationFrame(raf);
      };
    }, []);

    return html`
      <section
        id="hero"
        ref=${sectionRef}
        className="relative hero-mesh min-h-[calc(100vh-4rem)] lg:min-h-[calc(100vh-5rem)] flex items-center overflow-hidden pt-8 pb-24 lg:py-12"
      >
        <!-- Subtle Animated Background Shapes -->
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div
            className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-cream/85 blur-3xl transition-transform duration-500 ease-out"
            style=${{ transform: `translate3d(${mouseOffset.x * -14}px, ${mouseOffset.y * -14}px, 0)` }}
          />
          <div
            className="absolute top-1/4 right-0 w-[520px] h-[520px] rounded-full bg-blush-deep/65 blur-3xl transition-transform duration-500 ease-out"
            style=${{ transform: `translate3d(${mouseOffset.x * 18}px, ${mouseOffset.y * 16}px, 0)` }}
          />
          <div className="absolute bottom-10 left-1/3 w-72 h-72 rounded-full bg-cherry/[0.04] blur-2xl" />
        </div>

        <div className="editorial-container relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 xl:gap-14 items-center">
            <!-- LEFT COLUMN (50%): Editorial Typography, Bio, CTAs & Socials -->
            <div className="lg:col-span-6 flex flex-col items-start text-left max-w-2xl">
              <!-- Eyebrow -->
              <div className="animate-hero-1 inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-cream/90 border border-burgundy/15 shadow-sm mb-5">
                <span className="w-2 h-2 rounded-full bg-cherry animate-pulse" />
                <span className="label-copy font-semibold tracking-[0.14em] uppercase text-burgundy">
                  ${identity.eyebrow}
                </span>
              </div>

              <!-- Oversized Editorial Serif Name -->
              <h1 className="animate-hero-2 hero-title font-display font-bold text-wine mb-4 select-none">
                <span className="block">${identity.firstName}</span>
                <span className="block text-burgundy relative">
                  ${identity.lastName}
                  <span className="hidden sm:inline-block font-script font-normal text-[0.42em] text-cherry ml-3 align-middle tracking-normal">
                    Portfolio
                  </span>
                </span>
              </h1>

              <!-- Role Subtitle -->
              <p className="animate-hero-3 subhead-title font-editorial italic font-semibold text-cherry mb-4">
                ${identity.heroSubtitle}
              </p>

              <!-- Intro Paragraph -->
              <p className="animate-hero-4 body-copy text-wine/85 max-w-xl mb-8 font-normal">
                ${identity.heroBio}
              </p>

              <!-- Two Prominent CTA Buttons -->
              <div className="animate-hero-5 flex flex-wrap items-center gap-4 mb-8 w-full sm:w-auto">
                <a
                  href="#projects"
                  className="btn-primary-burgundy px-7 py-3.5 sm:px-8 sm:py-4 rounded-full text-sm sm:text-base font-semibold tracking-wide inline-flex items-center justify-center gap-2.5 flex-1 sm:flex-initial min-w-[190px]"
                >
                  <span>Explore My Work</span>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
                <a
                  href="#contact"
                  className="btn-secondary-cream px-7 py-3.5 sm:px-8 sm:py-4 rounded-full text-sm sm:text-base font-semibold tracking-wide inline-flex items-center justify-center gap-2 flex-1 sm:flex-initial min-w-[170px]"
                >
                  <span>Let's Connect</span>
                </a>
              </div>

              <!-- Social Links -->
              <div className="animate-hero-5 flex flex-wrap items-center gap-5 pt-2 border-t border-burgundy/12 w-full max-w-lg">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-wine/60">
                  Connect
                </span>
                <a
                  href=${identity.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-wine hover:text-cherry transition-colors"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                  </svg>
                  <span>GitHub</span>
                </a>
                <a
                  href=${identity.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-wine hover:text-cherry transition-colors"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                  <span>LinkedIn</span>
                </a>
                <a
                  href=${identity.links.email}
                  className="inline-flex items-center gap-2 text-sm font-medium text-wine hover:text-cherry transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>Email</span>
                </a>
                <a
                  href=${identity.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy hover:text-cherry underline underline-offset-4 decoration-burgundy/30 transition-colors"
                >
                  <span>Résumé PDF</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            <!-- RIGHT COLUMN (50%): Layered Editorial Portrait + Burgundy Backdrop + 3D Cherries + Floating Tech Badges -->
            <div className="lg:col-span-6 flex flex-col items-center lg:items-end">
              <div className="animate-hero-portrait relative w-[310px] sm:w-[390px] md:w-[440px] lg:w-[470px] xl:w-[515px] aspect-[4/5.1] flex items-center justify-center">
                <!-- Deep Burgundy Circular Backdrop with Parallax -->
                <div
                  className="burgundy-backdrop-pulse backdrop-burgundy-circle absolute w-[92%] aspect-square rounded-full shadow-[0_30px_70px_-15px_rgba(89,0,24,0.48)] transition-transform duration-500 ease-out"
                  style=${{
                    transform: `translate3d(${mouseOffset.x * -16}px, ${mouseOffset.y * -14}px, 0)`,
                  }}
                  aria-hidden="true"
                />

                <!-- Decorative Cream Accent Ring -->
                <div
                  className="absolute w-[98%] aspect-square rounded-full border border-burgundy/18 border-dashed transition-transform duration-700 ease-out"
                  style=${{
                    transform: `translate3d(${mouseOffset.x * 10}px, ${mouseOffset.y * 10}px, 0) rotate(${mouseOffset.x * 4}deg)`,
                  }}
                  aria-hidden="true"
                />

                <!-- Editorial Star Sparkles -->
                <svg
                  className="absolute -top-2 left-6 w-8 h-8 text-cherry/80 drop-shadow-sm z-20"
                  viewBox="0 0 32 32"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M16 0L19.6 12.4L32 16L19.6 19.6L16 32L12.4 19.6L0 16L12.4 12.4L16 0Z" />
                </svg>
                <svg
                  className="absolute bottom-14 -left-7 w-6 h-6 text-burgundy/70 z-20"
                  viewBox="0 0 32 32"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M16 0L19.6 12.4L32 16L19.6 19.6L16 32L12.4 19.6L0 16L12.4 12.4L16 0Z" />
                </svg>

                <!-- Oversized Editorial Arch Portrait Container (object-contain, generous headroom, no head clipping) -->
                <div
                  className="hero-arch-frame arch-inner-glow relative z-10 w-[85%] h-[92%] flex items-end justify-center transition-transform duration-300 ease-out"
                  style=${{
                    transform: `translate3d(${mouseOffset.x * 8}px, ${mouseOffset.y * 8}px, 0)`,
                  }}
                >
                  <!-- Inner rounded arch backdrop (clipped cleanly to arch, while portrait is unclipped) -->
                  <div
                    className="absolute inset-0 rounded-[999px_999px_36px_36px] overflow-hidden pointer-events-none"
                    aria-hidden="true"
                  >
                    <div className="arch-inner-glow w-full h-full opacity-95" />
                  </div>

                  <div className="relative z-10 w-full h-full pt-5 sm:pt-7 px-2 flex items-end justify-center rounded-b-[36px] overflow-hidden">
                    <img
                      src=${imgSrc}
                      alt="Gunshika Agarwal — Full-Stack Developer and AI Engineer"
                      onError=${() => {
                        if (imgSrc !== identity.portraitBanner) setImgSrc(identity.portraitBanner);
                      }}
                      className="w-full h-full object-contain object-bottom select-none drop-shadow-[0_12px_24px_rgba(0,0,0,0.28)]"
                      loading="eager"
                    />
                  </div>

                  <!-- Subtle bottom glass credential strip inside arch -->
                  <div className="absolute bottom-3 inset-x-3 z-20 rounded-2xl bg-burgundy-deep/90 backdrop-blur-md border border-cream/20 px-4 py-2 flex items-center justify-between text-cream shadow-lg">
                    <span className="text-xs font-semibold tracking-wider uppercase text-cream">
                      B.Tech CS '27
                    </span>
                    <span className="text-xs text-blush/90 font-medium">
                      ${identity.location}
                    </span>
                  </div>
                </div>

                <!-- 3D Floating Cherries & Sparkles (Three.js) -->
                <${CherryScene3D} mouseOffset=${mouseOffset} />

                <!-- Floating Glassmorphism Tech Badges (Tablet/Desktop) -->
                ${floatingTechBadges.map(
                  (badge) => html`
                    <div
                      key=${badge.label}
                      className=${`hidden sm:flex absolute ${badge.pos} z-40`}
                      style=${{
                        transform: `translate3d(${mouseOffset.x * 16 * badge.depth}px, ${mouseOffset.y * 14 * badge.depth}px, 0)`,
                        transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
                      }}
                    >
                      <div
                        className=${`glass-tech-pill ${badge.anim} px-3.5 py-1.5 rounded-full flex items-center gap-2 text-xs font-semibold text-wine`}
                      >
                        <span
                          className="w-2 h-2 rounded-full"
                          style=${{ backgroundColor: badge.accent }}
                        />
                        <span>${badge.label}</span>
                      </div>
                    </div>
                  `
                )}
              </div>

              <!-- Mobile Floating Tech Badges Row (below portrait on <640px) -->
              <div className="flex sm:hidden flex-wrap justify-center gap-2 mt-6 z-20">
                ${floatingTechBadges.map(
                  (badge) => html`
                    <div
                      key=${badge.label}
                      className="glass-tech-pill px-3 py-1.5 rounded-full flex items-center gap-1.5 text-xs font-semibold text-wine"
                    >
                      <span
                        className="w-2 h-2 rounded-full"
                        style=${{ backgroundColor: badge.accent }}
                      />
                      <span>${badge.label}</span>
                    </div>
                  `
                )}
              </div>
            </div>
          </div>
        </div>

        <!-- Organic Cream/Burgundy Wave Transition to Section 2 -->
        <div className="absolute bottom-0 left-0 right-0 leading-none pointer-events-none" aria-hidden="true">
          <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="w-full h-12 sm:h-16 md:h-20 block">
            <path
              d="M0,38 C240,86 480,84 720,44 C960,4 1200,8 1440,48 L1440,90 L0,90 Z"
              fill="#590018"
            />
          </svg>
        </div>
      </section>
    `;
  }

  window.PortfolioComponents.HeroSection = HeroSection;
})();
