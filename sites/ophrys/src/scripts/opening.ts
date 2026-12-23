/** Connects the opening's stage to its words: the headline, the names on either side of the gown, and the row of beats below. */
import gsap from 'gsap';
import type { Look } from '../data/look';
import { stage } from './stage';

const STAY = 9; // seconds each gown stays before the next beat
let end: (() => void) | null = null, again = 0;

export function closeOpening() { end?.(); end = null; }

export function opening(root: HTMLElement) {
  closeOpening();
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const looks = JSON.parse(root.querySelector('[data-cast]')!.textContent!) as Look[];
  const place = root.querySelector<HTMLElement>('[data-stage]')!, actors = [...root.querySelectorAll<HTMLElement>('[data-actor]')], beats = root.querySelector<HTMLElement>('[data-beats]')!;
  const buttons = [...root.querySelectorAll<HTMLElement>('[data-beat]')], holder = root.querySelector<HTMLElement>('[data-hold]')!;
  const words = (el?: Element) => (el ? [...el.querySelectorAll('.cut > span')] : []);
  let held = calm, run: gsap.core.Tween | null = null, current = -1, gone = 0, inView = true, live: ReturnType<typeof stage> = null;

  /* ---- the names change with the gown ---- */
  const going = () => { actors[0]?.removeAttribute('data-first'); gsap.to(words(actors[current]), { yPercent: -112, duration: .5, ease: 'power2.in', stagger: .03, overwrite: true }); };
  const mark = (i: number) => {
    current = i;
    actors.forEach((a, n) => { const on = n === i; a.toggleAttribute('data-on', on); on ? a.removeAttribute('aria-hidden') : a.setAttribute('aria-hidden', 'true'); a.querySelectorAll('a').forEach((l) => { l.tabIndex = on ? 0 : -1; }); });
    buttons.forEach((b, n) => (n === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')));
  };
  const stands = (i: number, first: boolean) => {
    mark(i); if (calm) return;
    if (!first) gsap.fromTo(words(actors[i]), { yPercent: 112 }, { yPercent: 0, duration: 1.2, ease: 'power3.out', stagger: .07, delay: .6, overwrite: true });
    clock();
  };
  const clock = () => {
    run?.kill(); const line = buttons[current]; if (held || !line || looks.length < 2) return;
    run = gsap.fromTo(line, { '--run': 0 }, { '--run': 1, duration: STAY, ease: 'none', onComplete: () => go((current + 1) % looks.length) }); if (!inView || document.hidden) run.pause();
  };

  /* ---- the stage, or a still picture where there can't be one ---- */
  const still = () => { root.removeAttribute('data-live'); root.setAttribute('data-still', ''); beats.hidden = true; if (current >= 0) { mark(0); gsap.set(words(actors[0]), { yPercent: 0, overwrite: true }); } }; // the still shows the first gown
  const slow = () => { still(); run?.kill(); live?.close(); live = null; };
  const lost = () => { slow(); const c = root.querySelector('canvas')!; c.replaceWith(c.cloneNode()); if (again++ < 2) setTimeout(() => root.isConnected && opening(root), 1200); };
  const seen = () => Number(getComputedStyle(root.querySelector('.opening__still')!).opacity) > .02; // has the still picture shown itself already?

  /* ---- the way out: the headline opens along the fold, the wings close, the picture goes dark ---- */
  const scroll = () => { const p = gsap.utils.clamp(0, 1, (scrollY - root.offsetTop) / Math.max(1, root.offsetHeight - innerHeight)); live?.leave(p * p * (3 - 2 * p)); root.style.setProperty('--gone', p.toFixed(4)); root.toggleAttribute('data-gone', p > .5); gone = p; };
  const back = (e: FocusEvent) => { if (gone > .25 && (e.target as HTMLElement).matches(':focus-visible')) scrollTo({ top: root.offsetTop }); }; // someone who comes back with the keyboard sees where they are
  if (!calm) { addEventListener('scroll', scroll, { passive: true }); root.addEventListener('focusin', back); }
  end = () => { removeEventListener('scroll', scroll); root.removeEventListener('focusin', back); };

  if ((navigator as { connection?: { saveData?: boolean } }).connection?.saveData) { still(); return; } // someone who saves data keeps the still picture
  live = stage(place, looks, calm, { going, stands, lost, slow });
  if (!calm) scroll();
  if (!live) { still(); return; }
  const go = (i: number) => {
    run?.kill(); buttons.forEach((b, n) => b.toggleAttribute('data-coming', n === i)); // its mark breathes until the pictures have arrived
    void live?.show(i).then((ok) => { buttons[i]?.removeAttribute('data-coming'); if (ok) live?.prepare((i + 1) % looks.length); else clock(); });
  };
  void live.show(0, true, seen).then((how) => {
    if (!live) return; if (!how) { slow(); return; }
    root.setAttribute('data-live', how === 'lit' && !calm ? 'softly' : ''); root.removeAttribute('data-still'); beats.hidden = looks.length < 2; holder.hidden = calm; setTimeout(() => { if (inView && looks[1]) live?.prepare(1); }, 1500);
  });

  /* ---- the visitor ---- */
  const click = (e: Event) => {
    const hit = e.target as HTMLElement, b = hit.closest<HTMLElement>('[data-beat]'); if (b) { const i = Number(b.dataset.beat); if (i !== current) go(i); return; }
    if (hit.closest('[data-hold]')) { held = !held; holder.setAttribute('aria-pressed', String(held)); live?.still(held); held ? run?.pause() : clock(); }
  };
  let sx = 0, sy = 0;
  const down = (e: TouchEvent) => { sx = e.touches[0]!.clientX; sy = e.touches[0]!.clientY; };
  const up = (e: TouchEvent) => { const dx = e.changedTouches[0]!.clientX - sx, dy = e.changedTouches[0]!.clientY - sy; if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.8) go((current + (dx < 0 ? 1 : looks.length - 1)) % looks.length); };
  const see = new IntersectionObserver(([e]) => { inView = !!e?.isIntersecting; if (!run) return; inView && !held ? run.resume() : run.pause(); }, { threshold: .35 });
  const tab = () => { if (!run) return; document.hidden || held ? run.pause() : run.resume(); };

  root.addEventListener('click', click); root.addEventListener('touchstart', down, { passive: true }); root.addEventListener('touchend', up, { passive: true });
  document.addEventListener('visibilitychange', tab); if (!calm) see.observe(root);
  if (new URLSearchParams(location.search).has('hold')) Object.assign(window, { __stage: live });

  const leave = end;
  end = () => {
    leave(); run?.kill(); see.disconnect(); document.removeEventListener('visibilitychange', tab);
    root.removeEventListener('click', click); root.removeEventListener('touchstart', down); root.removeEventListener('touchend', up); live?.close(); live = null;
  };
}
