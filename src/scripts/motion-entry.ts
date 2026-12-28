const preference = matchMedia('(prefers-reduced-motion: reduce)');
const network = (navigator as Navigator & {
  connection?: { saveData?: boolean; effectiveType?: string };
}).connection;
let started = false;

if (!preference.matches && typeof PerformanceObserver !== 'undefined' &&
    PerformanceObserver.supportedEntryTypes?.includes('paint')) {
  const paintObserver = new PerformanceObserver((entries, observer) => {
    const firstPaint = entries.getEntriesByName('first-contentful-paint')[0];
    if (!firstPaint) return;
    observer.disconnect();

    const hero = document.getElementById('beranda');
    const line = hero?.querySelector('[data-hero-line]');
    const intro = line?.getAnimations()[0];
    const startedAt = intro?.startTime;
    if (typeof startedAt === 'number' && firstPaint.startTime - startedAt > 230) {
      hero?.setAttribute('data-skip-text-intro', '');
    }
  });
  paintObserver.observe({ type: 'paint', buffered: true });
}

function loadMotion() {
  if (started || preference.matches || network?.saveData || network?.effectiveType?.includes('2g')) return;

  started = true;
  void import('./motion').then(({ initMotion }) => initMotion()).catch(() => {
    // Static layout and navigation do not depend on the enhancement.
  });
}

function scheduleMotion() {
  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(loadMotion, { timeout: 700 });
  } else {
    setTimeout(loadMotion, 0);
  }
}

if (document.readyState === 'complete') scheduleMotion();
else window.addEventListener('load', scheduleMotion, { once: true });
preference.addEventListener('change', loadMotion);
