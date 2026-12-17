// Каталог FRANMER. Не мешаем восстановлению позиции и адресным ссылкам.
(() => {
  const catalog = document.getElementById('catalog');
  const tiles = document.getElementById('tiles');
  if (!catalog || !tiles) return;
  const home = document.body.classList.contains('storefront-home');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  function show() {
    const title = document.getElementById('ttl');
    if (title) {
      title.tabIndex = -1;
      title.focus({preventScroll:true});
    }
    catalog.scrollIntoView({block:'start', behavior:reduced.matches?'instant':'smooth'});
  }
  function linkAll() {
    const all = tiles.querySelector('a.tile.all');
    if (all) all.setAttribute('href','./#catalog');
  }
  linkAll();
  new MutationObserver(linkAll).observe(tiles,{childList:true});
  tiles.addEventListener('click', e => {
    if (e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const link = e.target.closest('a.tile');
    if (link && (link.pathname===location.pathname || (home && link.classList.contains('all')))) {
      e.preventDefault();
      show();
    }
  });
  const nav = performance.getEntriesByType('navigation')[0];
  if (home || location.hash || (nav && nav.type!=='navigate')) return;
  let cancelled = false, done = false;
  const cancel = () => {cancelled=true};
  const events = ['wheel','touchstart','pointerdown','keydown','pagehide'];
  events.forEach(name=>window.addEventListener(name,cancel,{passive:true}));
  const observer = new MutationObserver(ready);
  function ready() {
    if (done) return;
    done=true;
    observer.disconnect();
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      events.forEach(name=>window.removeEventListener(name,cancel));
      if (!cancelled && !location.hash && scrollY<2) show();
    }));
  }
  if (tiles.querySelector('.cnt')) ready();
  else {
    observer.observe(tiles,{childList:true});
    setTimeout(ready,750);
  }
})();
