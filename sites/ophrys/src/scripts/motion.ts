/**
 * Scroll and motion. One idea runs through all of it: things open through an oval mirror.
 * Nothing here is needed to read or shop; with reduced motion switched on, none of it runs.
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);
gsap.defaults({ ease: 'power3.out' });
let media: gsap.MatchMedia | null = null;
let lenis: Lenis | null = null;
const all = (s: string, from: ParentNode = document) => [...from.querySelectorAll<HTMLElement>(s)];
const tick = (time: number) => lenis?.raf(time * 1000);
const onMenu = (e: Event) => { (e as CustomEvent).detail ? lenis?.stop() : lenis?.start(); };

export function still() {
  media?.revert(); media = null;
  gsap.ticker.remove(tick); lenis?.destroy(); lenis = null;
  removeEventListener('ophrys:menu', onMenu);
}

export function motion() {
  still();
  media = gsap.matchMedia();
  media.add({ move: '(prefers-reduced-motion: no-preference)', wide: '(min-width: 900px)', mouse: '(hover: hover) and (pointer: fine)' }, (ctx) => {
    const { move, wide, mouse } = ctx.conditions as Record<string, boolean>;
    if (!move) return;

    if (mouse) {
      lenis = new Lenis({ lerp: 0.115, anchors: true });
      lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      addEventListener('ophrys:menu', onMenu);
    }

    /* Pictures that open through the oval as they arrive */
    for (const el of all('[data-mirror]')) {
      gsap.fromTo(el, { clipPath: 'ellipse(12% 14% at 50% 50%)' }, { clipPath: 'ellipse(76% 76% at 50% 50%)', duration: 1.5, ease: 'power3.inOut', clearProps: 'clipPath', scrollTrigger: { trigger: el, start: 'top 82%', once: true } });
      const img = el.querySelector('img'); if (img) gsap.fromTo(img, { scale: 1.22 }, { scale: 1, duration: 1.9, scrollTrigger: { trigger: el, start: 'top 82%', once: true } });
    }

    /* Drift: a picture moves a little slower than the page */
    for (const el of all('[data-drift]')) {
      const by = Number(el.dataset.drift) || 8;
      gsap.fromTo(el.querySelector('img') ?? el, { yPercent: -by, scale: 1 + by / 45 }, { yPercent: by, scale: 1 + by / 45, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
    }

    /* Chapter titles rise line by line */
    for (const el of all('[data-rise]')) {
      SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'ln', autoSplit: true, onSplit: (s) => gsap.from(s.lines, { yPercent: 105, duration: 1.15, stagger: 0.09, scrollTrigger: { trigger: el, start: 'top 86%', once: true } }) });
    }

    /* The creed is read at the speed you scroll */
    for (const el of all('[data-ink]')) {
      const words = SplitText.create(el, { type: 'words', aria: 'none' }).words; // still one readable paragraph
      gsap.fromTo(words, { opacity: 0.16 }, { opacity: 1, stagger: 0.05, ease: 'none', scrollTrigger: { trigger: el, start: 'top 74%', end: 'bottom 48%', scrub: 0.4 } });
    }

    /* The five worlds pass sideways while the page is held still. On touch they are an ordinary swipe. */
    if (wide && mouse) for (const el of all('[data-worlds]')) {
      const track = el.querySelector<HTMLElement>('[data-track]')!;
      const far = () => track.scrollWidth - innerWidth;
      el.dataset.held = '';
      const slide = gsap.to(track, { x: () => -far(), ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: () => `+=${far()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 } });
      for (const p of all('[data-slide]', track)) gsap.fromTo(p.querySelector('img') ?? p, { xPercent: -9, scale: 1.2 }, { xPercent: 9, scale: 1.2, ease: 'none', scrollTrigger: { trigger: p, containerAnimation: slide, start: 'left right', end: 'right left', scrub: true } });
      return () => { delete el.dataset.held; };
    }

    /* The page takes on the colour of the chapter you are reading */
    const base = { paper: document.documentElement.style.getPropertyValue('--paper'), ink: document.documentElement.style.getPropertyValue('--ink'), tone: document.documentElement.style.getPropertyValue('--tone') };
    const wear = (t: { paper: string; ink: string; tone: string }) => { for (const [k, v] of Object.entries(t)) document.documentElement.style.setProperty(`--${k}`, v); };
    for (const el of all('[data-chapter]')) {
      const theme = JSON.parse(el.dataset.chapter!);
      ScrollTrigger.create({ trigger: el, start: 'top 55%', end: 'bottom 55%', onToggle: (s) => { if (s.isActive) wear(theme); }, onLeaveBack: () => { if (el.hasAttribute('data-first')) wear(base); } });
    }
  });

  /* The index of names: the picture follows whichever name you are on */
  for (const el of all('[data-names]')) {
    const show = (a: HTMLElement | null) => { if (!a) return; all('[data-shows]', el).forEach((p) => p.toggleAttribute('data-on', p.dataset.shows === a.dataset.name)); };
    el.addEventListener('pointerover', (e) => show((e.target as HTMLElement).closest('[data-name]')));
    el.addEventListener('focusin', (e) => show((e.target as HTMLElement).closest('[data-name]')));
  }
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}
