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

/* Catalog navigation: keep the header in flow, preserve the current results. */
document.addEventListener('DOMContentLoaded', () => {
  const mast = document.querySelector('.storefront-home .mast');
  if (!mast) return;
  const css = document.createElement('style');
  css.textContent = `
    .storefront-home .mast {position:sticky;top:0;z-index:20;box-shadow:0 3px 14px #15243c0d}
    html:has(body.storefront-home #catalog) {scroll-padding-top:0}
    .storefront-home :is(#catalog,#cats,#contacts,#top) {scroll-margin-top:var(--store-offset,122px)}
    .storefront-home .store-menu > nav {z-index:2;max-height:calc(100dvh - var(--store-offset,122px));overflow:auto;overscroll-behavior:contain}
    .storefront-home .store-menu > summary:active {background:#dce6f2}
    html:has(.storefront-home :is(#dlg,#shop-help)[open]) {overflow:hidden}
    .storefront-home :is(#dlg,#shop-help) {overscroll-behavior:contain}
    #shop-help {max-width:620px;max-height:90dvh;color:#15243c;overflow:auto;background:white}
    #shop-help .help-top {display:flex;align-items:center;justify-content:space-between;gap:8px;position:sticky;top:0;background:white;padding:10px 18px;border-bottom:1px solid #dce6f2}
    #shop-help h2 {margin:0;font:600 21px/1.3 Manrope,sans-serif}
    #shop-help button {min-height:44px;min-width:44px;padding:0 12px;color:#2949aa;background:#f0f6fd;border:0;border-radius:12px;font:600 16px Manrope,sans-serif}
    #shop-help button:active {background:#dce6f2}
    #shop-help .icols {display:block;padding:0 20px calc(22px + env(safe-area-inset-bottom,0px));overflow-wrap:anywhere}
    #shop-help .icols>div {padding:18px 0 0;border-radius:0;box-shadow:none}
    #shop-help .icols p {font-size:16px;line-height:1.5}
    #shop-help a {color:#2147a6;display:inline-flex;min-height:44px;align-items:center;max-width:100%}
    @media(prefers-reduced-motion:no-preference) {
      @keyframes shopEnter {from {opacity:0;transform:translateY(16px)} to {opacity:1;transform:translateY(0)}}
      @keyframes shopShade {from {opacity:0} to {opacity:1}}
      .storefront-home :is(#dlg,#shop-help)[open] {animation:shopEnter 240ms cubic-bezier(.2,.7,.25,1)}
      .storefront-home :is(#dlg,#shop-help)[open]::backdrop {animation:shopShade 200ms ease-out}
    }
    @media(prefers-reduced-motion:reduce) {html:has(body.storefront-home){scroll-behavior:auto!important}}
  `;
  document.head.append(css);
  const measure = () => document.documentElement.style.setProperty('--store-offset', (mast.offsetHeight+8)+'px');
  measure();
  if (window.ResizeObserver) new ResizeObserver(measure).observe(mast);
  else window.addEventListener('resize',measure);
  const link = mast.querySelector('a[href="#contacts"]');
  const source = document.querySelector('#contacts .icols');
  if (!link || !source || !window.HTMLDialogElement) return;
  const help = document.createElement('dialog');
  help.id = 'shop-help';
  help.setAttribute('aria-labelledby','shop-help-title');
  help.innerHTML = '<div class="help-top"><h2 id="shop-help-title">Как купить</h2><button type="button" autofocus>Закрыть</button></div>';
  help.append(source.cloneNode(true));
  document.body.append(help);
  link.setAttribute('aria-haspopup','dialog');
  link.addEventListener('click', event => {
    if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    mast.querySelector('summary').focus({preventScroll:true});
    help.showModal();
    help.scrollTop = 0;
  });
  help.querySelector('button').onclick = () => help.close();
  help.addEventListener('click', e => {
    if (e.target !== help) return;
    const r = help.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) help.close();
  });
});
