// Interactive Case Study Modal for Featured Projects
(function () {
  const { useEffect } = window.React;
  const html = window.html;

  function ProjectModal({ project, onClose }) {
    useEffect(() => {
      if (!project) return;
      const onKey = (e) => {
        if (e.key === 'Escape') onClose();
      };
      document.addEventListener('keydown', onKey);
      document.body.style.overflow = 'hidden';
      return () => {
        document.removeEventListener('keydown', onKey);
        document.body.style.overflow = '';
      };
    }, [project, onClose]);

    if (!project) return null;

    return html`
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-wine/75 backdrop-blur-md"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-project-title"
        onClick=${onClose}
      >
        <div
          className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-cream text-wine border border-burgundy/15 shadow-[0_32px_80px_rgba(0,0,0,0.5)] p-6 sm:p-9"
          onClick=${(e) => e.stopPropagation()}
        >
          <!-- Close Button -->
          <button
            type="button"
            onClick=${onClose}
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-blush text-burgundy hover:bg-cherry hover:text-cream flex items-center justify-center transition-colors"
            aria-label="Close project details"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <!-- Header -->
          <div className="pr-12 mb-6">
            <span className="inline-block px-3.5 py-1 rounded-full bg-burgundy text-cream text-xs font-semibold tracking-wider uppercase mb-3">
              ${project.badge}
            </span>
            <h3 id="modal-project-title" className="font-display font-bold text-3xl sm:text-4xl text-wine mb-1.5">
              ${project.title}
            </h3>
            <p className="font-editorial italic text-xl sm:text-2xl text-cherry font-semibold">
              ${project.subtitle}
            </p>
          </div>

          <!-- Full Screenshot (contain) + Architecture Pipeline Visual -->
          ${project.screenshot &&
          html`
            <div className="rounded-2xl bg-burgundy-deep border border-burgundy/20 p-3 mb-6 shadow-inner">
              <div className="aspect-[16/10] w-full rounded-xl overflow-hidden bg-burgundy-deep flex items-center justify-center">
                <img
                  src=${project.screenshot}
                  alt=${`${project.title} full interface screenshot`}
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          `}

          ${project.architectureNodes &&
          html`
            <div className="rounded-2xl bg-burgundy text-cream p-5 sm:p-6 mb-6">
              <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-blush/85 mb-4">
                System Architecture & Flow
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                ${project.architectureNodes.map(
                  (node, idx) => html`
                    <div
                      key=${node}
                      className="relative rounded-xl bg-burgundy-deep/80 border border-cream/15 px-3.5 py-3 text-center"
                    >
                      <span className="block text-xs font-bold text-blush/75 mb-1">
                        0${idx + 1}
                      </span>
                      <span className="text-sm font-semibold text-cream">${node}</span>
                    </div>
                  `
                )}
              </div>
            </div>
          `}

          <!-- Key Highlights -->
          <div className="mb-6">
            <h4 className="text-sm font-bold uppercase tracking-[0.14em] text-burgundy mb-3">
              Engineering & Product Highlights
            </h4>
            <ul className="space-y-3">
              ${project.highlights.map(
                (item, idx) => html`
                  <li key=${idx} className="flex items-start gap-3 body-copy text-wine/85">
                    <span className="mt-2 w-2 h-2 rounded-full bg-cherry shrink-0" />
                    <span>${item}</span>
                  </li>
                `
              )}
            </ul>
          </div>

          <!-- Stack -->
          <div className="mb-7">
            <h4 className="text-sm font-bold uppercase tracking-[0.14em] text-burgundy mb-3">
              Technology Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              ${project.stack.map(
                (tech) => html`
                  <span
                    key=${tech}
                    className="px-3.5 py-1.5 rounded-full bg-blush border border-burgundy/15 text-sm font-medium text-wine"
                  >
                    ${tech}
                  </span>
                `
              )}
            </div>
          </div>

          <!-- Actions -->
          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-burgundy/12">
            ${project.links.map(
              (link) => html`
                <a
                  key=${link.label}
                  href=${link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-burgundy px-6 py-3 rounded-full text-sm font-semibold inline-flex items-center gap-2"
                >
                  <span>${link.label}</span>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              `
            )}
            <button
              type="button"
              onClick=${onClose}
              className="btn-secondary-cream px-6 py-3 rounded-full text-sm font-semibold"
            >
              Close Preview
            </button>
          </div>
        </div>
      </div>
    `;
  }

  window.PortfolioComponents.ProjectModal = ProjectModal;
})();
