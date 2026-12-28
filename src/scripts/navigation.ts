function setupMenu() {
  const header = document.querySelector<HTMLElement>('[data-menu-header]');
  const trigger = header?.querySelector<HTMLButtonElement>('[data-menu-open]');
  const dialog = header?.querySelector<HTMLDialogElement>('[data-menu-dialog]');
  const close = dialog?.querySelector<HTMLButtonElement>('[data-menu-close]');
  if (!header || !trigger || !dialog || !close || typeof dialog.showModal !== 'function') return;

  const desktop = matchMedia('(min-width: 1024px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let closeTimer: number | undefined;

  const finishClose = () => {
    window.clearTimeout(closeTimer);
    dialog.removeAttribute('data-leaving');
    dialog.close();
    trigger.setAttribute('aria-expanded', 'false');
  };

  const dismiss = () => {
    if (reduced.matches) {
      finishClose();
    } else if (!dialog.hasAttribute('data-leaving')) {
      dialog.setAttribute('data-leaving', '');
      closeTimer = window.setTimeout(finishClose, 180);
    }
  };

  trigger.addEventListener('click', () => {
    dialog.showModal();
    trigger.setAttribute('aria-expanded', 'true');
    close.focus({ preventScroll: true });
  });

  close.addEventListener('click', dismiss);
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    dismiss();
  });

  dialog.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest<HTMLAnchorElement>('a[href]');
    if (link) {
      finishClose();
      if (link.hash && link.origin === location.origin) {
        document.getElementById(link.hash.slice(1))?.focus({ preventScroll: true });
      }
      return;
    }
    const bounds = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientY < bounds.top || event.clientY > bounds.bottom)) dismiss();
  });

  dialog.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab') return;
    const items = dialog.querySelectorAll<HTMLElement>('a[href], button');
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  desktop.addEventListener('change', ({ matches }) => {
    if (!matches || !dialog.open) return;
    finishClose();
    header.querySelector<HTMLAnchorElement>('.desktop-nav a')?.focus({ preventScroll: true });
  });

  header.dataset.menuReady = '';
}

function setupContact() {
  const finalLink = document.querySelector<HTMLAnchorElement>('[data-whatsapp-default][data-whatsapp-beans]');
  if (!finalLink) return;

  for (const link of document.querySelectorAll<HTMLAnchorElement>('a[data-contact-context]')) {
    link.addEventListener('click', () => {
      const context = link.dataset.contactContext;
      const target = context === 'beans' ? finalLink.dataset.whatsappBeans :
        context === 'general' ? finalLink.dataset.whatsappDefault : undefined;
      if (target) finalLink.href = target;
    });
  }
}

function setupHeaderSurface() {
  const header = document.querySelector('[data-menu-header]');
  const threshold = document.querySelector('[data-hero-threshold]');
  if (!header || !threshold || !('IntersectionObserver' in window)) return;

  header.toggleAttribute('data-hero-top', window.scrollY < threshold.clientHeight);
  const observer = new IntersectionObserver(([entry]) => {
    header.toggleAttribute('data-hero-top', entry.isIntersecting && entry.intersectionRatio > 0);
  });
  observer.observe(threshold);
}

setupMenu();
setupContact();
setupHeaderSurface();
