import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const scrollKeys = new Set(['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', 'Tab', ' ']);
const anchorEase = (progress: number) => 1 - (1 - progress) ** 4;

export function installSmoothScroll() {
  const lenis = new Lenis({
    lerp: 0.08, smoothWheel: true, syncTouch: false, smoothKeyboard: false,
    anchors: false, autoRaf: false,
  });
  const events = new AbortController();
  const { signal } = events;
  let ticking = false;

  function detachTicker() {
    if (!ticking) return;
    gsap.ticker.remove(tick);
    ticking = false;
  }

  function tick(seconds: number) {
    lenis.raf(seconds * 1000);
    if (lenis.isScrolling !== 'smooth') detachTicker();
  }

  function wakeTicker() {
    if (signal.aborted || ticking || lenis.isScrolling !== 'smooth') return;
    ticking = true;
    lenis.time = 0;
    gsap.ticker.add(tick, false, true);
  }

  function yieldToBrowser() {
    if (lenis.isScrolling !== 'smooth') return;
    lenis.reset();
    detachTicker();
  }

  gsap.ticker.lagSmoothing(0);
  const unsubscribeScroll = lenis.on('scroll', ScrollTrigger.update);
  const unsubscribeInput = lenis.on('virtual-scroll', ({ event, deltaY }) => {
    if (!ticking && event.type === 'wheel' && !event.ctrlKey && deltaY) queueMicrotask(wakeTicker);
  });

  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
        event.shiftKey || event.altKey || !(event.target instanceof Element)) return;
    const anchor = event.target.closest<HTMLAnchorElement>('a[href]');
    if (!anchor?.hash || (anchor.target && anchor.target !== '_self') || anchor.hasAttribute('download') ||
        anchor.origin !== location.origin || anchor.pathname !== location.pathname || anchor.search !== location.search) return;
    if (anchor.classList.contains('skip-link')) {
      yieldToBrowser();
      return;
    }
    let id: string;
    try {
      id = decodeURIComponent(anchor.hash.slice(1));
    } catch {
      return;
    }
    const target = document.getElementById(id);
    if (!target) return;

    event.preventDefault();
    if (location.hash !== anchor.hash) history.pushState(null, '', anchor.hash);
    target.focus({ preventScroll: true });
    // A native focus change or history restoration may have just moved the viewport.
    lenis.reset();
    // Lenis reads the root's scroll-padding-top, which tracks the sticky header.
    lenis.scrollTo(target, { duration: 1.1, easing: anchorEase });
    wakeTicker();
  }, { signal });

  window.addEventListener('keydown', (event) => {
    if (scrollKeys.has(event.key)) yieldToBrowser();
  }, { capture: true, signal });
  window.addEventListener('pointerdown', yieldToBrowser, { passive: true, signal });
  window.addEventListener('popstate', yieldToBrowser, { signal });
  window.addEventListener('hashchange', yieldToBrowser, { signal });
  window.addEventListener('pagehide', yieldToBrowser, { signal });

  return () => {
    events.abort();
    detachTicker();
    unsubscribeInput();
    unsubscribeScroll();
    lenis.destroy();
    gsap.ticker.lagSmoothing(500, 33);
  };
}
