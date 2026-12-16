/* Enhance the homepage only; leave catalog, order and account handlers untouched. */
document.addEventListener('DOMContentLoaded', () => {
  const head = document.querySelector('.storefront-home .store-head');
  if (!head) return;
  const menu = head.querySelector('.store-menu');
  const summary = menu && menu.querySelector('summary');
  const slot = head.querySelector('.store-search-wrap');
  const field = document.getElementById('q');
  const search = field && field.closest('.search');
  if (menu) {
    head.append(menu);
    menu.addEventListener('click', event => {
      if (event.target.closest('a')) menu.open = false;
    });
    document.addEventListener('pointerdown', event => {
      if (menu.open && !menu.contains(event.target)) {
        if (menu.contains(document.activeElement)) summary.focus();
        menu.open = false;
      }
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menu.open) {
        menu.open = false;
        if (menu.contains(event.target) && summary) summary.focus();
      }
    });
  }
  if (!slot || !search) return;
  field.placeholder = 'Название, модель или артикул';
  field.setAttribute('enterkeyhint', 'search');
  slot.append(search);
  slot.hidden = false;
  const mobile = window.matchMedia('(max-width: 700px)');
  const orderSearch = () => {
    if (mobile.matches) head.append(slot);
    else {
      const firstAction = head.querySelector('.cartb') || menu;
      if (firstAction) head.insertBefore(slot, firstAction);
    }
  };
  orderSearch();
  if (mobile.addEventListener) mobile.addEventListener('change', orderSearch);
  else if (mobile.addListener) mobile.addListener(orderSearch);
  field.addEventListener('keydown', event => {
    if (event.key !== 'Enter' || event.isComposing) return;
    event.preventDefault();
    const catalog = document.getElementById('catalog');
    const title = document.getElementById('ttl');
    if (title) {
      title.setAttribute('tabindex', '-1');
      title.focus({preventScroll: true});
    } else field.blur();
    if (catalog) catalog.scrollIntoView({block: 'start', behavior: 'auto'});
  });
});
