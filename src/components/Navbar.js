// Sticky editorial navigation bar with mobile drawer and active section highlight
(function () {
  const { useState, useEffect } = window.React;
  const html = window.html;

  const NAV_ITEMS = [
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'contact', label: 'Contact' },
  ];

  function Navbar({ activeSection }) {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
      const onScroll = () => setScrolled(window.scrollY > 24);
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return html`
      <header
        className=${`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-cream/92 backdrop-blur-md shadow-[0_8px_30px_rgba(57,0,15,0.08)] border-b border-burgundy/10'
            : 'bg-cream/75 backdrop-blur-sm border-b border-burgundy/5'
        }`}
      >
        <div className="editorial-container flex items-center justify-between h-16 md:h-20">
          <!-- Brand Wordmark -->
          <a
            href="#hero"
            className="flex items-center gap-2.5 group focus:outline-none shrink-0 whitespace-nowrap"
            aria-label="Gunshika Agarwal — Home"
          >
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-burgundy text-cream font-display font-bold text-base tracking-tight group-hover:bg-cherry transition-colors">
              GA
            </span>
            <span className="font-display font-bold text-lg md:text-xl text-wine tracking-tight">
              Gunshika<span className="text-cherry">.</span>
            </span>
          </a>

          <!-- Desktop Nav Links -->
          <nav className="hidden lg:flex items-center gap-7 xl:gap-9" aria-label="Primary navigation">
            ${NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return html`
                <a
                  key=${item.id}
                  href=${`#${item.id}`}
                  className=${`relative text-sm xl:text-[15px] font-medium tracking-wide whitespace-nowrap transition-colors py-1 ${
                    isActive ? 'text-cherry font-semibold' : 'text-wine/85 hover:text-cherry'
                  }`}
                >
                  ${item.label}
                  <span
                    className=${`absolute left-0 -bottom-0.5 h-[2px] bg-cherry rounded-full transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0'
                    }`}
                  />
                </a>
              `;
            })}
          </nav>

          <!-- Desktop CTA -->
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              className="btn-primary-burgundy px-5 py-2.5 rounded-full text-sm font-semibold tracking-wide whitespace-nowrap inline-flex items-center gap-2"
            >
              <span>Let's Connect</span>
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>

          <!-- Mobile / Tablet Toggle -->
          <button
            type="button"
            onClick=${() => setMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-burgundy/20 bg-cream text-burgundy hover:bg-blush transition-colors shrink-0"
            aria-label=${menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded=${menuOpen}
          >
            ${menuOpen
              ? html`<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>`
              : html`<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" /></svg>`}
          </button>
        </div>

        <!-- Mobile / Tablet Drawer -->
        ${menuOpen &&
        html`
          <div className="lg:hidden bg-cream border-t border-burgundy/10 px-5 py-5 shadow-xl">
            <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
              ${NAV_ITEMS.map(
                (item) => html`
                  <a
                    key=${item.id}
                    href=${`#${item.id}`}
                    onClick=${() => setMenuOpen(false)}
                    className=${`py-2 px-3 rounded-xl text-base font-medium transition-colors ${
                      activeSection === item.id
                        ? 'bg-blush text-cherry font-semibold'
                        : 'text-wine hover:bg-blush/60'
                    }`}
                  >
                    ${item.label}
                  </a>
                `
              )}
              <a
                href="#contact"
                onClick=${() => setMenuOpen(false)}
                className="btn-primary-burgundy mt-2 py-3 px-5 rounded-full text-center text-sm font-semibold"
              >
                Let's Connect
              </a>
            </nav>
          </div>
        `}
      </header>
    `;
  }

  window.PortfolioComponents.Navbar = Navbar;
})();
