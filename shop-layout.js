// Keep catalog anchors clear of the sticky header and filters.
(() => {
  const head = document.querySelector('header.mast');
  const bar = document.getElementById('bar');
  if (!head || !bar) return;
  const measure = () => {
    const root = document.documentElement.style;
    root.setProperty('--shop-head', head.offsetHeight + 'px');
    root.setProperty('--shop-filters', bar.offsetHeight + 'px');
  };
  // The initial anchor depends on wrapping of all category names.
  // Wait for font metrics only on first load, never for ordinary clicks.
  window.addEventListener('franmer:ready', event => {
    measure();
    if (!document.fonts || document.fonts.status !== 'loading') return;
    event.stopImmediatePropagation();
    const timeout = new Promise(resolve => setTimeout(resolve, 1500));
    Promise.race([document.fonts.ready, timeout]).then(() => {
      requestAnimationFrame(() => {
        measure();
        window.dispatchEvent(new Event('franmer:ready'));
      });
    });
  }, {capture:true,once:true});
  measure();
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(measure);
    observer.observe(head);
    observer.observe(bar);
  } else window.addEventListener('resize',measure);
  document.addEventListener('DOMContentLoaded',measure);
  document.addEventListener('focusin',measure);
  document.getElementById('tiles')?.addEventListener('click',measure);
})();