const preference = matchMedia('(prefers-reduced-motion: reduce)');
const network = (navigator as Navigator & {
  connection?: { saveData?: boolean; effectiveType?: string };
}).connection;
let started = false;

function loadMotion() {
  if (started || preference.matches || network?.saveData || network?.effectiveType?.includes('2g') ||
      (navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 2)) return;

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
