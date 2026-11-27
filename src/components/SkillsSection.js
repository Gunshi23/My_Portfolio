// Toolkit / Technical Skills Section (4 categories with exact resume sub-groupings)
(function () {
  const html = window.html;

  function SkillsSection() {
    const { skillCategories } = window.PORTFOLIO_DATA;

    return html`
      <section id="skills" className="relative bg-burgundy text-cream pt-14 pb-28 md:pt-20 md:pb-36 overflow-hidden">
        <div className="editorial-container relative z-10">
          <!-- Section Heading -->
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-14 reveal-on-scroll">
            <span className="label-copy font-bold uppercase tracking-[0.18em] text-blush/80 block mb-2">
              Technical Skills
            </span>
            <h2 className="section-title font-display font-bold text-cream mb-4">
              TOOLKIT
            </h2>
            <p className="body-copy text-blush/85">
              Full-stack web engineering paired with agentic AI orchestration, API architecture, and computer science fundamentals.
            </p>
          </div>

          <!-- 4 Category Editorial Grid -->
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 xl:gap-7">
            ${skillCategories.map(
              (cat, idx) => html`
                <article
                  key=${cat.title}
                  className="reveal-on-scroll rounded-3xl bg-burgundy-deep/85 border border-cream/15 p-6 sm:p-7 flex flex-col hover:border-cream/35 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-bold tracking-[0.18em] text-blush/70">
                        0${idx + 1}
                      </span>
                      <span className="w-8 h-[1.5px] bg-cream/30" />
                    </div>

                    <h3 className="font-display font-bold text-2xl sm:text-[1.65rem] text-cream mb-2">
                      ${cat.title}
                    </h3>
                    <p className="text-[15px] text-blush/85 leading-relaxed mb-6">
                      ${cat.description}
                    </p>
                  </div>

                  <div className="space-y-4">
                    ${cat.groups.map(
                      (grp) => html`
                        <div key=${grp.label}>
                          <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-blush/80 mb-2.5">
                            ${grp.label}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            ${grp.items.map(
                              (skill) => html`
                                <span
                                  key=${skill}
                                  className="px-3.5 py-1.5 rounded-xl bg-cream/[0.09] border border-cream/15 text-sm font-medium text-cream hover:bg-cream hover:text-burgundy transition-colors"
                                >
                                  ${skill}
                                </span>
                              `
                            )}
                          </div>
                        </div>
                      `
                    )}
                  </div>
                </article>
              `
            )}
          </div>
        </div>

        <!-- Wave Transition to Achievements & Certifications -->
        <div className="absolute bottom-0 left-0 right-0 leading-none pointer-events-none" aria-hidden="true">
          <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="w-full h-12 sm:h-16 md:h-20 block">
            <path
              d="M0,48 C300,88 640,12 980,50 C1200,74 1340,54 1440,32 L1440,90 L0,90 Z"
              fill="#FCECEF"
            />
          </svg>
        </div>
      </section>
    `;
  }

  window.PortfolioComponents.SkillsSection = SkillsSection;
})();
