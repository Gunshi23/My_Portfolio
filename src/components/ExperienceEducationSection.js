// Editorial Experience Timeline & Education Section
(function () {
  const html = window.html;

  function ExperienceEducationSection() {
    const { experience, education, identity } = window.PORTFOLIO_DATA;

    return html`
      <section id="experience" className="relative bg-cream text-wine pt-14 pb-28 md:pt-20 md:pb-36 overflow-hidden">
        <div className="editorial-container relative z-10">
          <!-- Section Heading -->
          <div className="max-w-3xl mb-12 reveal-on-scroll">
            <span className="label-copy font-bold uppercase tracking-[0.18em] text-cherry block mb-2">
              Background & Credentials
            </span>
            <h2 className="section-title font-display font-bold text-wine">
              Experience & <span className="italic font-editorial text-burgundy">Education</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <!-- LEFT: Editorial Experience Timeline -->
            <div className="lg:col-span-7 relative pl-0 sm:pl-7 space-y-6 reveal-on-scroll">
              <!-- Timeline vertical accent rule (sm+) -->
              <div className="hidden sm:block absolute left-2 top-6 bottom-6 w-[2px] bg-burgundy/20 rounded-full" aria-hidden="true" />
              ${experience.map(
                (exp) => html`
                  <article
                    key=${exp.company}
                    className="relative rounded-3xl bg-blush/55 border border-burgundy/12 p-7 sm:p-9 shadow-[0_18px_42px_-16px_rgba(57,0,15,0.12)]"
                  >
                    <!-- Timeline Node -->
                    <span
                      className="hidden sm:block absolute -left-[25px] top-9 w-3.5 h-3.5 rounded-full bg-cherry ring-4 ring-cream"
                      aria-hidden="true"
                    />

                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                      <span className="px-3.5 py-1 rounded-full bg-burgundy text-cream text-xs font-bold uppercase tracking-wider">
                        ${exp.badge || 'Internship'}
                      </span>
                      <span className="text-sm font-semibold text-cherry">
                        ${exp.duration} · ${exp.location}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-wine mb-1">
                      ${exp.role}
                    </h3>
                    ${exp.companyUrl
                      ? html`
                          <a
                            href=${exp.companyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-editorial italic text-xl sm:text-2xl text-burgundy hover:text-cherry font-semibold mb-6 transition-colors"
                          >
                            <span>${exp.company}</span>
                            <span className="text-sm not-italic" aria-hidden="true">↗</span>
                          </a>
                        `
                      : html`
                          <p className="font-editorial italic text-xl sm:text-2xl text-burgundy font-semibold mb-6">
                            ${exp.company}
                          </p>
                        `}

                    <ul className="space-y-3.5">
                      ${exp.bullets.map(
                        (bullet, i) => html`
                          <li key=${i} className="flex items-start gap-3.5 body-copy text-wine/85">
                            <span className="mt-2.5 w-2 h-2 rounded-full bg-cherry shrink-0" />
                            <span>${bullet}</span>
                          </li>
                        `
                      )}
                    </ul>
                  </article>
                `
              )}
            </div>

            <!-- RIGHT: Education + Code & Portfolio Links -->
            <div className="lg:col-span-5 space-y-6 reveal-on-scroll">
              <!-- Education Card -->
              <article className="rounded-3xl bg-white border border-burgundy/12 p-7 sm:p-8 shadow-[0_18px_42px_-16px_rgba(57,0,15,0.1)]">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-3.5 py-1 rounded-full bg-blush text-burgundy text-xs font-bold uppercase tracking-wider">
                    Education
                  </span>
                  <span className="text-sm font-semibold text-wine/75">
                    ${education.duration}
                  </span>
                </div>

                <h3 className="font-display font-bold text-2xl sm:text-[1.75rem] text-wine leading-tight mb-1.5">
                  ${education.degree}
                </h3>
                <p className="font-editorial text-xl font-semibold text-cherry mb-5">
                  ${education.institution}
                </p>

                <div className="flex items-center justify-between rounded-2xl bg-blush/65 border border-burgundy/10 px-5 py-4 mb-5">
                  <span className="text-sm font-semibold uppercase tracking-wider text-wine/75">
                    Current CGPA
                  </span>
                  <span className="font-display font-bold text-3xl text-burgundy">
                    ${education.cgpa} <span className="text-base font-sans font-medium text-wine/60">/ 10</span>
                  </span>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-wine/65 mb-2.5">
                    Core Computer Science Coursework
                  </p>
                  <div className="flex flex-wrap gap-2">
                    ${education.coursework.map(
                      (course) => html`
                        <span
                          key=${course}
                          className="px-3 py-1 rounded-full bg-cream border border-burgundy/15 text-sm font-medium text-wine"
                        >
                          ${course}
                        </span>
                      `
                    )}
                  </div>
                </div>
              </article>

              <!-- Code & Portfolio Links -->
              <article className="rounded-3xl bg-blush/55 border border-burgundy/12 p-6 sm:p-7">
                <h3 className="card-title font-display font-bold text-wine mb-4">
                  Code & Portfolio Links
                </h3>
                <div className="space-y-3">
                  <a
                    href=${identity.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl bg-cream px-4 py-3 border border-burgundy/10 hover:border-cherry transition-colors group"
                  >
                    <span className="text-sm font-semibold text-wine">GitHub Profile</span>
                    <span className="text-sm font-medium text-cherry group-hover:translate-x-0.5 transition-transform">
                      github.com/Gunshi23 →
                    </span>
                  </a>
                  <a
                    href=${identity.links.portfolioRepo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl bg-cream px-4 py-3 border border-burgundy/10 hover:border-cherry transition-colors group"
                  >
                    <span className="text-sm font-semibold text-wine">Portfolio Repository</span>
                    <span className="text-sm font-medium text-cherry group-hover:translate-x-0.5 transition-transform">
                      My_Portfolio →
                    </span>
                  </a>
                  <a
                    href=${identity.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl bg-cream px-4 py-3 border border-burgundy/10 hover:border-cherry transition-colors group"
                  >
                    <span className="text-sm font-semibold text-wine">LinkedIn</span>
                    <span className="text-sm font-medium text-cherry group-hover:translate-x-0.5 transition-transform">
                      gunshika-agarwal →
                    </span>
                  </a>
                  <a
                    href=${identity.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl bg-cream px-4 py-3 border border-burgundy/10 hover:border-cherry transition-colors group"
                  >
                    <span className="text-sm font-semibold text-wine">Résumé (PDF)</span>
                    <span className="text-sm font-medium text-cherry group-hover:translate-x-0.5 transition-transform">
                      Gunshika Agarwal.pdf →
                    </span>
                  </a>
                </div>
              </article>
            </div>
          </div>
        </div>

        <!-- Wave Transition to Toolkit / Skills Section -->
        <div className="absolute bottom-0 left-0 right-0 leading-none pointer-events-none" aria-hidden="true">
          <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="w-full h-12 sm:h-16 md:h-20 block">
            <path
              d="M0,34 C340,84 680,10 1060,54 C1240,74 1360,48 1440,34 L1440,90 L0,90 Z"
              fill="#590018"
            />
          </svg>
        </div>
      </section>
    `;
  }

  window.PortfolioComponents.ExperienceEducationSection = ExperienceEducationSection;
})();
