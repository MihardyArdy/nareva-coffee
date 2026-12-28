import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const desktopPointer = '(min-width: 768px) and (hover: hover) and (pointer: fine)';
const desktopParallax = '(min-width: 1024px) and (hover: hover) and (pointer: fine)';
const normalMotion = '(prefers-reduced-motion: no-preference)';

export function initMotion() {
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia();
  let heroPlayed = false;
  const playedSections = new WeakSet<Element>();

  media.add({
    normal: normalMotion,
    parallax: desktopParallax,
  }, ({ conditions }) => {
    if (!conditions?.normal) return;

    const now = performance.now();
    const firstPaint = performance.getEntriesByName('first-contentful-paint')[0];
    if (!heroPlayed && (!location.hash || location.hash === '#beranda') &&
        window.scrollY < 24 && now < 1400 && (!firstPaint || now - firstPaint.startTime < 340)) {
      heroPlayed = true;
      const opening = gsap.timeline({ defaults: { immediateRender: false, clearProps: 'transform' } });
      opening
        .fromTo('.hero-photo img', { scaleX: 1.1, scaleY: 1.1 }, {
          scaleX: 1, scaleY: 1, duration: 3.1, ease: 'power2.out',
        }, 0)
        .fromTo('[data-hero-line]', { yPercent: 78 }, {
          yPercent: 0, duration: 1.2, stagger: .12, ease: 'power4.out',
        }, .035)
        .fromTo('[data-hero-lead]', { y: 12 }, {
          y: 0, duration: .78, ease: 'power3.out',
        }, .29)
        .fromTo('.hero-actions .cta', { y: 8, opacity: .8 }, {
          y: 0, opacity: 1, duration: .65, stagger: .12, ease: 'power3.out', clearProps: 'transform,opacity',
        }, .48);
    }

    for (const section of document.querySelectorAll('main > section:not(#beranda)')) {
      const heading = section.querySelector('h2');
      if (!heading || playedSections.has(section)) continue;
      gsap.fromTo(heading, { y: 18, opacity: .72 }, {
        y: 0, opacity: 1, duration: .68, ease: 'power3.out', immediateRender: false,
        clearProps: 'transform,opacity',
        onStart: () => { playedSections.add(section); },
        scrollTrigger: { trigger: heading, start: 'top 88%', once: true },
      });
    }

    for (const picture of document.querySelectorAll('.roast-photo > picture, .experience-life > picture')) {
      if (playedSections.has(picture)) continue;
      gsap.fromTo(picture, { scale: 1.055 }, {
        scale: 1, duration: .9, ease: 'power2.out', immediateRender: false, clearProps: 'transform',
        onStart: () => { playedSections.add(picture); },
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
