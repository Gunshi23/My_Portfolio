// Subtle custom cursor ring & dot for desktop pointer-fine devices
(function () {
  const { useEffect, useRef, useState } = window.React;
  const html = window.html;

  function CustomCursor() {
    const ringRef = useRef(null);
    const dotRef = useRef(null);
    const [visible, setVisible] = useState(false);
    const [hovering, setHovering] = useState(false);

    useEffect(() => {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
      if (reducedMotion || coarsePointer) return;

      let mouseX = -100;
      let mouseY = -100;
      let ringX = -100;
      let ringY = -100;
      let rafId = null;

      const onMove = (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (!visible) setVisible(true);
        if (dotRef.current) {
          dotRef.current.style.transform = `translate3d(${mouseX - 3.5}px, ${mouseY - 3.5}px, 0)`;
        }
        const interactive = e.target.closest('a, button, [role="button"], input, textarea');
        setHovering(Boolean(interactive));
      };

      const onLeave = () => setVisible(false);

      const tick = () => {
        ringX += (mouseX - ringX) * 0.18;
        ringY += (mouseY - ringY) * 0.18;
        if (ringRef.current) {
          const offset = hovering ? 25 : 17;
          ringRef.current.style.transform = `translate3d(${ringX - offset}px, ${ringY - offset}px, 0)`;
        }
        rafId = requestAnimationFrame(tick);
      };

      window.addEventListener('mousemove', onMove, { passive: true });
      document.addEventListener('mouseleave', onLeave);
      rafId = requestAnimationFrame(tick);

      return () => {
        window.removeEventListener('mousemove', onMove);
        document.removeEventListener('mouseleave', onLeave);
        if (rafId) cancelAnimationFrame(rafId);
      };
    }, [visible, hovering]);

    return html`
      <div aria-hidden="true">
        <div
          ref=${ringRef}
          className=${`custom-cursor-ring ${hovering ? 'is-hovering' : ''} ${visible ? 'opacity-100' : 'opacity-0'}`}
        />
        <div
          ref=${dotRef}
          className=${`custom-cursor-dot ${visible ? 'opacity-100' : 'opacity-0'}`}
        />
      </div>
    `;
  }

  window.PortfolioComponents.CustomCursor = CustomCursor;
})();
