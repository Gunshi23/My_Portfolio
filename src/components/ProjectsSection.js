// Visual-First Featured Projects Showcase with Browser-Framed Live Screenshots
(function () {
  const { useState } = window.React;
  const html = window.html;

  const CATEGORIES = [
    { key: 'All', label: 'All (5)' },
    { key: 'AI & Agents', label: 'AI & Agents (2)' },
    { key: 'Full Stack', label: 'Full Stack (2)' },
    { key: 'UI / UX', label: 'UI / UX (1)' },
  ];

  function BrowserScreenshotFrame({ project, isFeatured }) {
    return html`
      <div className="rounded-2xl overflow-hidden border border-cream/20 bg-burgundy-deep shadow-[0_20px_44px_-14px_rgba(0,0,0,0.6)]">
        <!-- Subtle Browser Window Top Bar -->
        <div className="flex items-center justify-between px-4 py-2.5 bg-burgundy-deep border-b border-cream/12">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-cherry" />
            <span className="w-2.5 h-2.5 rounded-full bg-blush/60" />
            <span className="w-2.5 h-2.5 rounded-full bg-cream/30" />
          </div>
          <span className="text-[13px] font-medium text-blush/85 truncate max-w-[70%]">
            ${project.tag}
          </span>
        </div>

        <!-- 16:10 Real Project Screenshot -->
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-burgundy-deep">
          ${project.screenshot
            ? html`
                <img
                  src=${project.screenshot}
                  alt=${`${project.title} live application interface preview`}
                  className="project-preview-inner w-full h-full object-cover object-top"
                  loading=${isFeatured ? 'eager' : 'lazy'}
                />
              `
            : html`
                <div className=${`project-preview-inner w-full h-full bg-gradient-to-br ${project.accentGradient} flex items-center justify-center p-6`}>
                  <span className="font-display font-bold text-3xl text-cream">${project.title}</span>
                </div>
              `}
        </div>
      </div>
    `;
  }

  function ProjectCardContent({ project, onSelectProject }) {
    return html`
      <div className="flex flex-col flex-1 justify-between">
        <div>
          <!-- Category & Featured Badge -->
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-cream/10 border border-cream/20 text-[13px] font-semibold tracking-wide text-blush">
              ${project.badge}
            </span>
            <span className="text-[13px] font-semibold uppercase tracking-[0.14em] text-blush/75">
              ${project.category}
            </span>
          </div>

          <!-- Project Title (26-34px) & Tagline -->
          <h3 className="card-title font-display font-bold text-cream mb-1">
            ${project.title}
          </h3>
          <p className="font-editorial italic text-xl text-blush font-medium mb-3">
            ${project.subtitle}
          </p>

          <!-- Clean 2-3 Sentence Description -->
          <p className="body-copy text-blush/85 mb-5 leading-relaxed">
            ${project.summary}
          </p>
        </div>

        <div>
          <!-- Technology Stack -->
          <div className="flex flex-wrap gap-2 mb-6">
            ${project.stack.map(
              (tech) => html`
                <span
                  key=${tech}
                  className="px-3.5 py-1 rounded-full bg-cream/[0.08] border border-cream/15 text-[13px] sm:text-sm font-medium text-cream/90"
                >
                  ${tech}
                </span>
              `
            )}
          </div>

          <!-- Actions: View Case Study + Live Demo + GitHub -->
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-cream/12">
            <button
              type="button"
              onClick=${() => onSelectProject(project)}
              className="px-5 py-2.5 rounded-full bg-cream text-burgundy text-sm font-semibold hover:bg-blush transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <span>View Case Study</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>

            <div className="flex flex-wrap items-center gap-4">
              ${project.links.map(
                (link) => html`
                  <a
                    key=${link.label}
                    href=${link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-blush hover:text-cream underline underline-offset-4 decoration-cream/35 transition-colors"
                  >
                    ${link.label} ↗
                  </a>
                `
              )}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function ProjectsSection({ onSelectProject }) {
    const { projects, interfaceStudies } = window.PORTFOLIO_DATA;
    const [activeFilter, setActiveFilter] = useState('All');
    const [showStudies, setShowStudies] = useState(false);

    const visibleProjects =
      activeFilter === 'All'
        ? projects
        : projects.filter((p) => p.category === activeFilter);

    const isOddGrid = visibleProjects.length % 2 === 1;

    return html`
      <section id="projects" className="relative bg-burgundy-deep text-cream pt-14 pb-28 md:pt-20 md:pb-36 overflow-hidden">
        <div className="editorial-container relative z-10">
          <!-- Section Heading -->
          <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12 reveal-on-scroll">
            <span className="font-script text-4xl sm:text-5xl text-blush block leading-none mb-1">
              My Featured
            </span>
            <h2 className="section-title font-display font-bold text-cream mb-4">
              PROJECTS
            </h2>
            <p className="body-copy text-blush/85">
              Production full-stack platforms, multi-agent AI systems, and hackathon-finalist product design. Click any preview to inspect the case study or open the live deployment.
            </p>
          </div>

          <!-- Filter Tabs -->
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12 reveal-on-scroll" role="tablist" aria-label="Filter projects by category">
            ${CATEGORIES.map((cat) => {
              const active = activeFilter === cat.key;
              return html`
                <button
                  key=${cat.key}
                  type="button"
                  role="tab"
                  aria-selected=${active}
                  onClick=${() => setActiveFilter(cat.key)}
                  className=${`px-5 py-2.5 rounded-full text-sm font-semibold tracking-wide transition-all cursor-pointer ${
                    active
                      ? 'bg-cream text-burgundy shadow-lg'
                      : 'bg-burgundy text-blush/90 border border-cream/20 hover:border-cream/50 hover:text-cream'
                  }`}
                >
                  ${cat.label}
                </button>
              `;
            })}
          </div>

          <!-- Balanced 2-Column Editorial Grid (Featured Top Row + Secondary Row; Odd Final Card Spans Full Width Intentionally) -->
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 xl:gap-9">
            ${visibleProjects.map((project, idx) => {
              const isFinalOddCard = isOddGrid && idx === visibleProjects.length - 1;
              const isFeatured = project.featured && activeFilter === 'All';

              if (isFinalOddCard && visibleProjects.length > 1) {
                return html`
                  <article
                    key=${project.id}
                    className="project-card lg:col-span-2 rounded-3xl bg-burgundy border border-cream/15 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-7 xl:gap-9 items-center"
                  >
                    <button
                      type="button"
                      onClick=${() => onSelectProject(project)}
                      className="lg:col-span-7 w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cream rounded-2xl block cursor-pointer"
                      aria-label=${`View ${project.title} case study`}
                    >
                      <${BrowserScreenshotFrame} project=${project} isFeatured=${false} />
                    </button>
                    <div className="lg:col-span-5 flex flex-col h-full">
                      <${ProjectCardContent} project=${project} onSelectProject=${onSelectProject} />
                    </div>
                  </article>
                `;
              }

              return html`
                <article
                  key=${project.id}
                  className=${`project-card rounded-3xl bg-burgundy border ${
                    isFeatured ? 'border-cream/25 p-6 sm:p-8' : 'border-cream/15 p-6 sm:p-7'
                  } flex flex-col justify-between`}
                >
                  <button
                    type="button"
                    onClick=${() => onSelectProject(project)}
                    className="w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cream rounded-2xl mb-6 block cursor-pointer"
                    aria-label=${`View ${project.title} case study`}
                  >
                    <${BrowserScreenshotFrame} project=${project} isFeatured=${isFeatured} />
                  </button>
                  <${ProjectCardContent} project=${project} onSelectProject=${onSelectProject} />
                </article>
              `;
            })}
          </div>

          <!-- Collapsible Earlier Frontend Interface Studies Gallery -->
          ${interfaceStudies &&
          interfaceStudies.length > 0 &&
          html`
            <div className="mt-16 pt-10 border-t border-cream/15 reveal-on-scroll">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[13px] font-bold uppercase tracking-[0.16em] text-blush/75 block mb-1">
                    Additional Visual Archive
                  </span>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-cream">
                    Interface Studies & Frontend Builds (${interfaceStudies.length})
                  </h3>
                </div>
                <button
                  type="button"
                  onClick=${() => setShowStudies((prev) => !prev)}
                  aria-expanded=${showStudies}
                  className="px-5 py-2.5 rounded-full bg-burgundy border border-cream/25 text-sm font-semibold text-cream hover:bg-cream hover:text-burgundy transition-colors self-start sm:self-auto cursor-pointer"
                >
                  ${showStudies ? 'Hide Interface Studies ↑' : `Explore Interface Studies (${interfaceStudies.length}) ↓`}
                </button>
              </div>

              ${showStudies &&
              html`
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
                  ${interfaceStudies.map(
                    (study) => html`
                      <article
                        key=${study.id}
                        className="project-card rounded-2xl bg-burgundy border border-cream/15 p-5 flex flex-col justify-between"
                      >
                        <div>
                          <button
                            type="button"
                            onClick=${() => onSelectProject(study)}
                            className="w-full aspect-[16/10] rounded-xl overflow-hidden border border-cream/15 bg-burgundy-deep mb-4 block cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cream"
                            aria-label=${`Inspect ${study.title} screenshot`}
                          >
                            <img
                              src=${study.screenshot}
                              alt=${`${study.title} interface screenshot`}
                              className="project-preview-inner w-full h-full object-cover object-top"
                              loading="lazy"
                            />
                          </button>
                          <h4 className="font-display font-bold text-xl sm:text-2xl text-cream mb-1.5">
                            ${study.title}
                          </h4>
                          <p className="text-sm sm:text-base text-blush/85 leading-relaxed mb-4">
                            ${study.summary}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick=${() => onSelectProject(study)}
                          className="text-left text-[13px] font-semibold uppercase tracking-[0.14em] text-blush hover:text-cream transition-colors cursor-pointer"
                        >
                          View Full Screenshot →
                        </button>
                      </article>
                    `
                  )}
                </div>
              `}
            </div>
          `}
        </div>

        <!-- Wave Transition to Experience & Education -->
        <div className="absolute bottom-0 left-0 right-0 leading-none pointer-events-none" aria-hidden="true">
          <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="w-full h-12 sm:h-16 md:h-20 block">
            <path
              d="M0,46 C280,6 560,86 900,40 C1140,10 1320,38 1440,56 L1440,90 L0,90 Z"
              fill="#FFF9F2"
            />
          </svg>
        </div>
      </section>
    `;
  }

  window.PortfolioComponents.ProjectsSection = ProjectsSection;
})();
