// Root App component: orchestrates scroll reveal, active nav tracking, and modal state
(function () {
  const { useState, useEffect } = window.React;
  const html = window.html;

  function App() {
    const {
      CustomCursor,
      Navbar,
      HeroSection,
      DidYouKnowSection,
      ProjectsSection,
      ProjectModal,
      ExperienceEducationSection,
      SkillsSection,
      AchievementsSection,
      ContactSection,
    } = window.PortfolioComponents;

    const [activeSection, setActiveSection] = useState('hero');
    const [selectedProject, setSelectedProject] = useState(null);

    useEffect(() => {
      // Scroll-reveal observer
      const revealEls = document.querySelectorAll('.reveal-on-scroll');
      const revealObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.01, rootMargin: '0px 0px 120px 0px' }
      );
      revealEls.forEach((el) => revealObs.observe(el));

      // Active navigation section observer
      const sectionIds = ['hero', 'about', 'projects', 'experience', 'skills', 'achievements', 'contact'];
      const secObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(entry.target.id);
            }
          });
        },
        { rootMargin: '-35% 0px -50% 0px', threshold: 0.01 }
      );

      sectionIds.forEach((id) => {
        const el = document.getElementById(id);
        if (el) secObs.observe(el);
      });

      return () => {
        revealObs.disconnect();
        secObs.disconnect();
      };
    }, []);

    return html`
      <div className="min-h-screen flex flex-col bg-blush text-wine">
        <${CustomCursor} />
        <${Navbar} activeSection=${activeSection} />

        <main className="flex-1">
          <${HeroSection} />
          <${DidYouKnowSection} />
          <${ProjectsSection} onSelectProject=${(proj) => setSelectedProject(proj)} />
          <${ExperienceEducationSection} />
          <${SkillsSection} />
          <${AchievementsSection} />
        </main>

        <${ContactSection} />
        <${ProjectModal}
          project=${selectedProject}
          onClose=${() => setSelectedProject(null)}
        />
      </div>
    `;
  }

  const rootEl = document.getElementById('root');
  if (rootEl && window.ReactDOM) {
    const root = window.ReactDOM.createRoot(rootEl);
    root.render(html`<${App} />`);
  }
})();
