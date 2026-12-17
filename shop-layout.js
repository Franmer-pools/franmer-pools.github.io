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