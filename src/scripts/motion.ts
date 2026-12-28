import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const desktopPointer = '(min-width: 768px) and (hover: hover) and (pointer: fine)';
const desktopParallax = '(min-width: 1024px) and (hover: hover) and (pointer: fine)';
const normalMotion = '(prefers-reduced-motion: no-preference)';

export function initMotion() {
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia();
  const played = new WeakSet<Element>();

  media.add({
    normal: normalMotion,
    parallax: desktopParallax,
  }, ({ conditions }) => {
    if (!conditions?.normal) return;

    for (const heading of document.querySelectorAll('.section-title-mask')) {
      const text = heading.firstElementChild;
      if (!text || played.has(heading) || ScrollTrigger.isInViewport(heading, .25)) continue;
      gsap.fromTo(text, { yPercent: 68, opacity: .82 }, {
        yPercent: 0, opacity: 1, duration: .88, ease: 'power3.out', immediateRender: false,
        clearProps: 'transform,opacity',
        onStart: () => { played.add(heading); },
        scrollTrigger: { trigger: heading, start: 'top 78%', once: true },
      });
    }

    for (const picture of document.querySelectorAll('.roast-photo > picture, .experience-life > picture')) {
      if (played.has(picture)) continue;
      gsap.fromTo(picture, { scale: 1.055 }, {
        scale: 1, duration: .9, ease: 'power2.out', immediateRender: false, clearProps: 'transform',
        onStart: () => { played.add(picture); },
        scrollTrigger: { trigger: picture, start: 'top 85%', once: true },
      });
    }

    if (conditions.parallax) {
      gsap.fromTo('.hero-photo > picture', { yPercent: 0 }, {
        yPercent: 3.2,
        ease: 'none',
        scrollTrigger: { trigger: '#beranda', start: 'top top', end: 'bottom top', scrub: true },
      });
    }
  });

  const pointer = matchMedia(`${desktopPointer} and ${normalMotion}`);
  const events = new AbortController();
  let disposeScroll: (() => void) | undefined;
  let loadingScroll = false;

  function syncPointer() {
    if (!pointer.matches) {
      disposeScroll?.();
      disposeScroll = undefined;
    } else if (!disposeScroll && !loadingScroll) {
      loadingScroll = true;
      void import('./smooth-scroll').then(({ installSmoothScroll }) => {
        if (pointer.matches && !events.signal.aborted) disposeScroll = installSmoothScroll();
      }).catch(() => {
        // Keep browser scrolling if the optional desktop module is unavailable.
      }).finally(() => { loadingScroll = false; });
    }
  }

  syncPointer();
  pointer.addEventListener('change', syncPointer, { signal: events.signal });
  if (document.fonts.status !== 'loaded') {
    void document.fonts.ready.then(() => {
      if (!events.signal.aborted) ScrollTrigger.refresh();
    });
  }
  window.addEventListener('pagehide', (event) => {
    if (event.persisted) return;
    events.abort();
    disposeScroll?.();
    media.revert();
  }, { signal: events.signal });
}
