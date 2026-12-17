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
    if (!document.fonts) return;
    event.stopImmediatePropagation();
    const timeout = new Promise(resolve => setTimeout(resolve, 1500));
    const imagesReady = document.readyState==='complete' ? Promise.resolve() :
      new Promise(resolve=>window.addEventListener('load',resolve,{once:true}));
    Promise.race([Promise.all([document.fonts.ready, imagesReady]), timeout]).then(() => {
      requestAnimationFrame(() => {
        measure();
        const title=document.getElementById('ttl');
        const cancel=new AbortController();
        const opts={passive:true,signal:cancel.signal};
        for(const name of ['pointerdown','touchstart','wheel','keydown','pagehide'])
          window.addEventListener(name,()=>cancel.abort(),opts);
        const align=()=>{
          if(cancel.signal.aborted)return;
          cancel.abort();
          if(!title||document.activeElement!==title||location.hash||window.scrollY<1)return;
          const gap=title.getBoundingClientRect().top-bar.getBoundingClientRect().bottom;
          if(gap<0&&gap>-bar.offsetHeight-40)
            window.scrollBy({top:Math.floor(gap)-18,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
        };
        document.addEventListener('scrollend',align,opts);
        setTimeout(align,1200);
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
/* Only shorten the visible counter. Keep the full label for assistive technology. */
(() => {
  function label(el) {
    const match=/^В корзине:\s*(\d+)$/.exec(el.textContent.trim());
    if(!match)return;
    const group=el.parentElement;
    group.setAttribute('role','group');
    group.setAttribute('aria-label',el.textContent);
    el.dataset.count=match[1];
    el.textContent=match[1];
  }
  const selector='.buy .qty > span:not([data-count])';
  const refresh=()=>document.querySelectorAll(selector).forEach(label);
  refresh();
  const observer=new MutationObserver(refresh);
  for(const root of document.querySelectorAll('#grid,#dbody'))observer.observe(root,{subtree:true,childList:true});
})();
