// Contact ("Let's build TOGETHER") + Copy-to-Clipboard + Message Composer + Footer
(function () {
  const { useState } = window.React;
  const html = window.html;

  function ContactSection() {
    const { identity } = window.PORTFOLIO_DATA;
    const [copiedField, setCopiedField] = useState('');
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [statusMsg, setStatusMsg] = useState('');

    const handleCopy = async (label, value) => {
      try {
        await navigator.clipboard.writeText(value);
        setCopiedField(label);
        setTimeout(() => setCopiedField(''), 2200);
      } catch (err) {
        setCopiedField(label);
        setTimeout(() => setCopiedField(''), 2200);
      }
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
        setStatusMsg('Please fill out your name, email, and message.');
        return;
      }
      const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name.trim()}`);
      const body = encodeURIComponent(
        `Hi Gunshika,\n\n${formData.message.trim()}\n\nBest regards,\n${formData.name.trim()} (${formData.email.trim()})`
      );
      window.location.href = `mailto:${identity.email}?subject=${subject}&body=${body}`;
      setStatusMsg('Opening your email client with your message pre-filled!');
      setFormData({ name: '', email: '', message: '' });
    };

    return html`
      <footer id="contact" className="relative bg-burgundy text-cream pt-14 pb-10 md:pt-20 md:pb-12 overflow-hidden">
        <div className="editorial-container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start pb-14 border-b border-cream/15">
            <!-- LEFT: Headline & Direct Contact Details -->
            <div className="lg:col-span-6">
              <span className="font-script text-4xl sm:text-5xl text-blush block leading-none mb-1">
                Let's build
              </span>
              <h2 className="section-title font-display font-bold text-cream mb-5">
                TOGETHER
              </h2>
              <p className="body-copy text-blush/90 max-w-lg mb-8">
                ${identity.availability}. Reach out for engineering roles, AI agent builds, or collaborative projects.
              </p>

              <div className="space-y-4">
                <!-- Email -->
                <div className="rounded-2xl bg-burgundy-deep/75 border border-cream/15 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-[0.16em] text-blush/70 mb-1">
                      Email
                    </span>
                    <a
                      href=${identity.links.email}
                      className="text-base sm:text-lg font-medium text-cream hover:text-blush transition-colors break-all"
                    >
                      ${identity.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick=${() => handleCopy('email', identity.email)}
                    className="px-3.5 py-1.5 rounded-full bg-cream/12 hover:bg-cream hover:text-burgundy text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer"
                  >
                    ${copiedField === 'email' ? 'Copied!' : 'Copy'}
                  </button>
                </div>

                <!-- Phone -->
                <div className="rounded-2xl bg-burgundy-deep/75 border border-cream/15 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-[0.16em] text-blush/70 mb-1">
                      Phone
                    </span>
                    <a
                      href=${`tel:${identity.phone}`}
                      className="text-base sm:text-lg font-medium text-cream hover:text-blush transition-colors"
                    >
                      ${identity.phone}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick=${() => handleCopy('phone', identity.phone)}
                    className="px-3.5 py-1.5 rounded-full bg-cream/12 hover:bg-cream hover:text-burgundy text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer"
                  >
                    ${copiedField === 'phone' ? 'Copied!' : 'Copy'}
                  </button>
                </div>

                <!-- Location -->
                <div className="rounded-2xl bg-burgundy-deep/75 border border-cream/15 p-4 sm:p-5">
                  <span className="block text-xs font-bold uppercase tracking-[0.16em] text-blush/70 mb-1">
                    Location
                  </span>
                  <span className="text-base sm:text-lg font-medium text-cream">
                    ${identity.location}
                  </span>
                </div>
              </div>
            </div>

            <!-- RIGHT: Editorial Message Composer Card -->
            <div className="lg:col-span-6">
              <div className="rounded-3xl bg-burgundy-deep/90 border border-cream/20 p-6 sm:p-8 shadow-2xl">
                <div className="flex items-center justify-between pb-4 mb-6 border-b border-cream/12">
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-cherry" />
                    <span className="w-3 h-3 rounded-full bg-blush/60" />
                    <span className="w-3 h-3 rounded-full bg-cream/35" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-blush/80">
                    Send a Message
                  </span>
                </div>

                <form onSubmit=${handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-bold uppercase tracking-[0.14em] text-blush/85 mb-2">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value=${formData.name}
                      onInput=${(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Jane Doe"
                      className="w-full rounded-xl bg-cream text-wine placeholder:text-wine/45 px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-blush"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-[0.14em] text-blush/85 mb-2">
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value=${formData.email}
                      onInput=${(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="jane@company.com"
                      className="w-full rounded-xl bg-cream text-wine placeholder:text-wine/45 px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-blush"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-[0.14em] text-blush/85 mb-2">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows="4"
                      value=${formData.message}
                      onInput=${(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Let's collaborate on an AI or Full-Stack project..."
                      className="w-full rounded-xl bg-cream text-wine placeholder:text-wine/45 px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-blush resize-y"
                      required
                    />
                  </div>

                  ${statusMsg &&
                  html`
                    <p className="text-sm font-medium text-blush bg-cream/10 border border-cream/20 rounded-xl px-4 py-2.5">
                      ${statusMsg}
                    </p>
                  `}

                  <button
                    type="submit"
                    className="w-full rounded-full bg-cream text-burgundy hover:bg-blush font-semibold py-3.5 px-6 text-base transition-colors inline-flex items-center justify-center gap-2 shadow-lg cursor-pointer"
                  >
                    <span>Compose Email</span>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </button>
                </form>
              </div>
            </div>
          </div>

          <!-- Footer Bottom Bar -->
          <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-blush/80">
            <p>
              © ${new Date().getFullYear()} ${identity.fullName} · Crafted in Cream & Burgundy
            </p>
            <div className="flex items-center gap-6">
              <a
                href=${identity.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cream transition-colors"
              >
                GitHub
              </a>
              <a
                href=${identity.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cream transition-colors"
              >
                LinkedIn
              </a>
              <a href="#hero" className="hover:text-cream transition-colors font-semibold">
                Back to Top ↑
              </a>
            </div>
          </div>
        </div>
      </footer>
    `;
  }

  window.PortfolioComponents.ContactSection = ContactSection;
})();
