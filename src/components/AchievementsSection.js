// Achievements & Certifications Editorial Section
(function () {
  const html = window.html;

  function AchievementsSection() {
    const { achievements, certifications } = window.PORTFOLIO_DATA;

    return html`
      <section id="achievements" className="relative bg-blush text-wine pt-14 pb-28 md:pt-20 md:pb-36 overflow-hidden">
        <div className="editorial-container relative z-10">
          <!-- Section Heading -->
          <div className="max-w-3xl mb-12 reveal-on-scroll">
            <span className="label-copy font-bold uppercase tracking-[0.18em] text-cherry block mb-2">
              Recognition & Learning
            </span>
            <h2 className="section-title font-display font-bold text-wine">
              Achievements & <span className="italic font-editorial text-burgundy">Certifications</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <!-- LEFT: 4 Hackathons & Open-Source Achievements -->
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 reveal-on-scroll">
              ${achievements.map(
                (item) => html`
                  <article
                    key=${item.title}
                    className="rounded-3xl bg-cream border border-burgundy/12 p-6 shadow-[0_14px_34px_-16px_rgba(57,0,15,0.12)] hover:-translate-y-1 transition-transform"
                  >
                    <span className="inline-block px-3 py-1 rounded-full bg-burgundy text-cream text-xs font-bold tracking-wider uppercase mb-4">
                      ${item.badge}
                    </span>
                    <h3 className="card-title font-display font-bold text-wine mb-2">
                      ${item.title}
                    </h3>
                    <p className="text-[15px] text-wine/80 leading-relaxed">
                      ${item.detail}
                    </p>
                  </article>
                `
              )}
            </div>

            <!-- RIGHT: 5 Verified Certifications -->
            <div className="lg:col-span-5 rounded-3xl bg-cream border border-burgundy/12 p-6 sm:p-8 shadow-[0_18px_42px_-16px_rgba(57,0,15,0.1)] reveal-on-scroll">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-burgundy/12">
                <h3 className="card-title font-display font-bold text-wine">
                  Certifications
                </h3>
                <span className="text-xs font-bold uppercase tracking-wider text-cherry">
                  ${certifications.length} Completed
                </span>
              </div>

              <ul className="divide-y divide-burgundy/10">
                ${certifications.map(
                  (cert) => html`
                    <li key=${cert.title} className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4">
                      <span className="text-[15px] sm:text-base font-semibold text-wine">
                        ${cert.title}
                      </span>
                      <span className="text-xs sm:text-sm font-medium text-cherry bg-blush px-3 py-1 rounded-full shrink-0">
                        ${cert.issuer}
                      </span>
                    </li>
                  `
                )}
              </ul>
            </div>
          </div>
        </div>

        <!-- Wave Transition to Contact Section -->
        <div className="absolute bottom-0 left-0 right-0 leading-none pointer-events-none" aria-hidden="true">
          <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="w-full h-12 sm:h-16 md:h-20 block">
            <path
              d="M0,36 C360,82 720,10 1080,48 C1260,68 1360,54 1440,38 L1440,90 L0,90 Z"
              fill="#590018"
            />
          </svg>
        </div>
      </section>
    `;
  }

  window.PortfolioComponents.AchievementsSection = AchievementsSection;
})();
