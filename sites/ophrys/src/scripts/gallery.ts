/** Looking closely at a gown: an oval lens under the mouse, and a full-screen viewer you can pinch, drag and zoom. */
export function gallery() {
  const viewer = document.querySelector<HTMLDialogElement>('[data-viewer]');
  const shots = [...document.querySelectorAll<HTMLElement>('[data-gallery] [data-shot]')];
  if (!viewer || !shots.length || viewer.dataset.ready) return; viewer.dataset.ready = '1';
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* the lens */
  if (fine) for (const shot of shots.filter((s) => s.hasAttribute('data-lens'))) {
    const lens = Object.assign(document.createElement('span'), { className: 'lens' }); lens.ariaHidden = 'true';
    const big = new Image(); let asked = false;
    shot.append(lens);
    shot.addEventListener('pointerenter', () => { if (!asked) { asked = true; big.onload = () => { lens.style.backgroundImage = `url("${big.src}")`; shot.dataset.sharp = ''; }; big.src = shot.dataset.full!; } });
    shot.addEventListener('pointermove', (e) => {
      const r = shot.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height, zoom = 2.6;
      const w = lens.offsetWidth, h = lens.offsetHeight;
      lens.style.transform = `translate(${x * r.width - w / 2}px, ${y * r.height - h / 2}px)`;
      lens.style.backgroundSize = `${r.width * zoom}px ${r.height * zoom}px`;
      lens.style.backgroundPosition = `${-(x * r.width * zoom - w / 2)}px ${-(y * r.height * zoom - h / 2)}px`;
    });
  }

  /* the viewer */
  const img = viewer.querySelector('img')!, words = viewer.querySelector<HTMLElement>('[data-viewer-words]')!;
  let at = 0, k = 1, x = 0, y = 0; const fingers = new Map<number, { x: number; y: number }>(); let gap = 0, moved = 0;
  const clamp = (v: number, m: number) => Math.max(-m, Math.min(m, v));
  const place = () => { const mx = Math.max(0, (img.offsetWidth * k - viewer.clientWidth) / 2), my = Math.max(0, (img.offsetHeight * k - viewer.clientHeight) / 2); x = clamp(x, mx); y = clamp(y, my); img.style.transform = `translate(${x}px, ${y}px) scale(${k})`; viewer.toggleAttribute('data-near', k > 1.02); };
  const zoomTo = (next: number, cx = viewer.clientWidth / 2, cy = viewer.clientHeight / 2) => { next = Math.max(1, Math.min(5, next)); const ox = cx - viewer.clientWidth / 2 - x, oy = cy - viewer.clientHeight / 2 - y; x -= ox * (next / k - 1); y -= oy * (next / k - 1); k = next; if (k === 1) x = y = 0; place(); };
  const show = (n: number) => { at = (n + shots.length) % shots.length; const s = shots[at]; k = 1; x = y = 0; img.src = s.dataset.full!; img.alt = s.dataset.alt ?? ''; words.textContent = s.dataset.alt ?? ''; place(); };
  shots.forEach((s, i) => s.addEventListener('click', () => { show(i); viewer.showModal(); }));
  viewer.addEventListener('click', (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-viewer-do]')?.dataset.viewerDo; if (b === 'close') viewer.close(); if (b === 'next') show(at + 1); if (b === 'back') show(at - 1); if (b === 'in') zoomTo(k * 1.6); if (b === 'out') zoomTo(k / 1.6); });
  viewer.addEventListener('keydown', (e) => { const d: Record<string, () => void> = { ArrowRight: () => show(at + 1), ArrowLeft: () => show(at - 1), '+': () => zoomTo(k * 1.4), '=': () => zoomTo(k * 1.4), '-': () => zoomTo(k / 1.4) }; if (d[e.key]) { e.preventDefault(); d[e.key](); } });
  viewer.addEventListener('wheel', (e) => { e.preventDefault(); zoomTo(k * Math.exp(-e.deltaY * 0.0022), e.clientX, e.clientY); }, { passive: false });
  img.addEventListener('dblclick', (e) => zoomTo(k > 1.02 ? 1 : 2.6, e.clientX, e.clientY));
  img.addEventListener('pointerdown', (e) => { img.setPointerCapture(e.pointerId); fingers.set(e.pointerId, { x: e.clientX, y: e.clientY }); moved = 0; gap = 0; });
  img.addEventListener('pointermove', (e) => {
    const was = fingers.get(e.pointerId); if (!was) return;
    const now = { x: e.clientX, y: e.clientY }; fingers.set(e.pointerId, now);
    if (fingers.size === 2) { const [a, b] = [...fingers.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y); if (gap) zoomTo(k * (d / gap), (a.x + b.x) / 2, (a.y + b.y) / 2); gap = d; }
    else { moved += now.x - was.x; if (k > 1.02) { x += now.x - was.x; y += now.y - was.y; place(); } }
  });
  const lift = (e: PointerEvent) => { if (!fingers.delete(e.pointerId)) return; gap = 0; if (!fingers.size && k <= 1.02 && Math.abs(moved) > 60) show(at + (moved < 0 ? 1 : -1)); };
  img.addEventListener('pointerup', lift); img.addEventListener('pointercancel', lift);
}
