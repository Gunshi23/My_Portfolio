// Magazine-Style Two-Column About & Impact Section ("DID YOU KNOW that...")
(function () {
  const { useState } = window.React;
  const html = window.html;

  function DidYouKnowSection() {
    const { identity, didYouKnow, education } = window.PORTFOLIO_DATA;
    const [imgSrc, setImgSrc] = useState(identity.portraitHero);

    return html`
      <section id="about" className="relative bg-burgundy text-cream pt-14 pb-28 md:pt-20 md:pb-36 overflow-hidden">
        <!-- Subtle Background Shapes & Cherry Watermark -->
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute -left-24 top-10 w-80 h-80 rounded-full bg-cherry/20 blur-3xl" />
          <div className="absolute right-0 bottom-12 w-96 h-96 rounded-full bg-burgundy-deep/70 blur-3xl" />
          <svg
            className="absolute -right-10 top-1/2 -translate-y-1/2 w-[320px] md:w-[440px] opacity-[0.07]"
            viewBox="0 0 220 220"
            fill="currentColor"
          >
            <path d="M74 120 C84 72, 108 42, 134 22 C126 56, 144 92, 162 132" stroke="currentColor" strokeWidth="7" strokeLinecap="round" fill="none" />
            <circle cx="70" cy="148" r="42" />
            <circle cx="154" cy="158" r="45" />
          </svg>
        </div>

        <div className="editorial-container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <!-- LEFT: Large Magazine Portrait Composition (object-contain, full head visible) -->
            <div className="lg:col-span-5 flex justify-center reveal-on-scroll">
              <div className="relative w-[290px] sm:w-[350px] md:w-[385px] lg:w-[410px] aspect-[4/4.65]">
                <!-- Decorative Cream Dashed Halo -->
                <div
                  className="absolute -inset-4 rounded-[200px_44px_200px_44px] border border-cream/20 border-dashed pointer-events-none"
                  aria-hidden="true"
                />

                <!-- Decorative Editorial Frame -->
                <div className="about-editorial-frame arch-inner-glow w-full h-full pt-5 px-2 flex items-end justify-center overflow-hidden">
                  <img
                    src=${imgSrc}
                    alt="Gunshika Agarwal — Full-Stack Developer & AI Engineer"
                    onError=${() => {
                      if (imgSrc !== identity.portraitBanner) setImgSrc(identity.portraitBanner);
                    }}
                    className="w-full h-full object-contain object-bottom drop-shadow-[0_14px_28px_rgba(0,0,0,0.35)]"
                    loading="lazy"
                  />
                </div>

                <div className="absolute -bottom-3 right-2 bg-cream text-burgundy px-4 py-1.5 rounded-full text-[13px] font-bold tracking-wider uppercase shadow-xl z-20">
                  ABES · Class of '27
                </div>
              </div>
            </div>

            <!-- RIGHT: Script Heading, DID YOU KNOW THAT..., Bio, Education & Verified Stats -->
            <div className="lg:col-span-7 text-left reveal-on-scroll max-w-2xl lg:max-w-none">
              <span className="font-script text-4xl sm:text-5xl text-blush block leading-none mb-2">
                ${didYouKnow.scriptIntro}
              </span>

              <h2 className="section-title font-display font-bold text-cream mb-5">
                <span className="block">${didYouKnow.headlinePrefix}</span>
                <span>
                  ${didYouKnow.headlineEmphasis}
                  <span className="font-script font-normal text-blush text-[1.15em] ml-3">
                    ${didYouKnow.headlineScript}
                  </span>
                </span>
              </h2>

              <div className="w-24 h-[2px] bg-cream/40 mb-6" />

              <p className="font-editorial text-2xl sm:text-3xl lg:text-[2.1rem] font-semibold text-cream leading-snug mb-5">
                ${didYouKnow.statLead}
              </p>

              <div className="space-y-4 mb-7">
                <p className="body-copy text-blush/90 leading-relaxed">
                  ${didYouKnow.context}
                </p>
                <p className="body-copy text-blush/85 leading-relaxed">
                  Currently pursuing <strong className="text-cream font-semibold">${education.degree}</strong> at <strong className="text-cream font-semibold">${education.institution}</strong> (${education.duration}, CGPA ${education.cgpa}), with hands-on industry experience across full-stack engineering internships at LearnNex and Appsmediaz.
                </p>
              </div>

              <!-- Verified Engineering Highlights -->
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4">
                ${didYouKnow.stats.map(
                  (stat) => html`
                    <div
                      key=${stat.label}
                      className="rounded-2xl bg-burgundy-deep/85 border border-cream/15 p-4 shadow-md"
                    >
                      <div className="font-display font-bold text-3xl text-cream leading-none mb-1.5">
                        ${stat.value}
                      </div>
                      <div className="text-sm font-semibold text-blush leading-snug">
                        ${stat.label}
                      </div>
                      <div className="text-[13px] text-blush/75 mt-1 leading-snug">
                        ${stat.detail}
                      </div>
                    </div>
                  `
                )}
              </div>
            </div>
          </div>
        </div>

        <!-- Smooth Wave Transition into Deep Burgundy Projects Section -->
        <div className="absolute bottom-0 left-0 right-0 leading-none pointer-events-none" aria-hidden="true">
          <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="w-full h-12 sm:h-16 md:h-20 block">
            <path
              d="M0,44 C320,92 640,6 960,46 C1180,74 1340,54 1440,28 L1440,90 L0,90 Z"
              fill="#410011"
            />
          </svg>
        </div>
      </section>
    `;
  }

  window.PortfolioComponents.DidYouKnowSection = DidYouKnowSection;
})();
