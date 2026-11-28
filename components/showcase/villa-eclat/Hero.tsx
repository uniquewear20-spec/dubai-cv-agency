"use client";

// The film. A sticky stage holds one canvas and the scroll position picks the frame, the way Son
// Daven builds theirs, carried on through the whole house without a cut: down from the sky to the
// pool, around the house, across the forecourt and through the colonnade, through the bronze door
// into the hall, under the stair into the salon, through the arch to the dining room and on into
// the kitchen. Every move is a real camera move (a generated clip) drawn frame by frame from sheets
// of stills, two neighbouring frames blended, so it plays forwards and backwards alike. Where two
// moves meet they share a frame: each joining clip was generated from the last frame of the move
// before it and the first frame of the move after it. When the scroll comes to rest the camera
// settles on a whole frame, so nothing is ever left ghosted. Only the sheets near the camera are
// kept in memory; the rest load ahead of it in turn. Sheets are fetched and decoded off the main
// thread and cut into one bitmap per frame, so scrolling never waits on a decode or a texture upload.

import { useEffect, useRef, type CSSProperties } from "react";
import { CLIPS, IMG, OPENING, type ClipKey, type Seq } from "@/lib/showcase/villa-eclat";
import { sized } from "@/lib/showcase/media";
import { CHAPTERS, HERO_LEN, SCENE_AT, TOTAL, UNIT, chapterAt, placeHero, timecode } from "./timeline";

const RAYS = [
  "M72.6 62.6L91.9 57.5", "M71.3 59.5L88.6 49.5", "M69.2 56.8L83.3 42.7", "M66.5 54.7L76.5 37.4", "M63.4 53.4L68.5 34.1", "M60 53L60 33",
  "M56.6 53.4L51.5 34.1", "M53.5 54.7L43.5 37.4", "M50.8 56.8L36.7 42.7", "M48.7 59.5L31.4 49.5", "M47.4 62.6L28.1 57.5",
];

/** The emblem: a sun rising inside a triple arch, in gold hairlines. */
export function Emblem({ className, draw, id = "ve-em" }: { className?: string; draw?: boolean; id?: string }) {
  const paths = [
    "M4 66H116", "M10 66A50 50 0 0 1 110 66", "M16 66A44 44 0 0 1 104 66", "M22 66A38 38 0 0 1 98 66", "M50 66A10 10 0 0 1 70 66", ...RAYS,
  ];
  return (
    <svg className={className} viewBox="0 10 120 60" aria-hidden focusable="false">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6e7c1" />
          <stop offset="0.45" stopColor="#c9a46a" />
          <stop offset="0.7" stopColor="#f1ddb0" />
          <stop offset="1" stopColor="#a47c44" />
        </linearGradient>
      </defs>
      <g fill="none" stroke={`url(#${id})`} strokeWidth="1.2" strokeLinecap="round" className={draw ? "ve-draw" : undefined}>
        {paths.map((d, i) => (
          <path key={i} d={d} pathLength={1} style={{ "--i": i } as CSSProperties} />
        ))}
      </g>
    </svg>
  );
}

/** Emblem and name together, for the header and the footer. */
export function Logo({ className, id }: { className?: string; id: string }) {
  return (
    <span className={`ve-logo ${className ?? ""}`}>
      <Emblem className="ve-logo-em" id={id} />
      <span className="ve-logo-name">Éclat</span>
    </span>
  );
}

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const sstep = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const sceneAt = (h: number) => {
  let i = 0;
  while (i < OPENING.length - 1 && h >= SCENE_AT[i + 1]) i++;
  return i;
};
/** The share of a scene over which it dissolves in from the frame it shares with the scene before. */
const JOIN = 0.05;
/** Where each chapter's title is on screen (film units): it arrives just after the chapter starts. */
const TITLE_IN = 0.06, TITLE_LEN = 1.25;
/** The closing card: in over the last stretch of the kitchen, held to the end. */
const END_AT = HERO_LEN - 0.85;

/** A loaded sheet: one bitmap per frame (`cut`), or the whole sheet as one picture. */
type Pic = ImageBitmap | HTMLImageElement;
type Sheet = { url: string; bytes: number; cells: number; img: Pic[] | null; cut: boolean; busy: boolean; fails: number; t0: number; t1: number };
type Track = { seq: Seq; per: number; warp?: number[]; look?: [number, number][]; skip?: [number, number]; sheets: Sheet[]; px: Sheet | null };

export function Hero() {
  const sec = useRef<HTMLElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const veil = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const end = useRef<HTMLDivElement>(null);
  const hud = useRef<{ n: HTMLSpanElement | null; ch: HTMLSpanElement | null; tc: HTMLSpanElement | null; bar: HTMLSpanElement | null }>({ n: null, ch: null, tc: null, bar: null });

  useEffect(() => {
    const el = sec.current, canvas = cv.current;
    if (!el || !canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const phone = matchMedia("(max-width: 760px)").matches;
    const head = document.querySelector<HTMLElement>(".ve-top");
    // Safari (and every browser on iPhone) decodes createImageBitmap on the main thread, a quarter
    // of a second per sheet, which froze the film; it decodes an <img> off the main thread instead.
    // Chrome and Firefox are the other way round. Each gets the path that keeps its thread free.
    const ua = navigator.userAgent;
    const webkit = /iP(hone|ad|od)/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) || (/Safari\//.test(ua) && !/Chrome|Chromium|Edg\/|OPR\/|Firefox/.test(ua));
    // Decoded frames are kept up to this many bytes; the farthest from the camera go first. Safari
    // is kept under its own cache of decoded pictures, so it never has to decode one again mid-scroll.
    const budget = (phone ? (webkit ? 110 : 190) : webkit ? 240 : 460) * 1048576;
    let gone = false, dirty = true, live = false, raf = 0, last = performance.now();
    let top = 0, span = 1, p = -1, ps = 0, shown = false;

    // ── The tracks: every move of the film, as sheets of frames.
    const sheet = (url: string, bytes: number, cells = 0): Sheet => ({ url, bytes, cells, img: null, cut: false, busy: false, fails: 0, t0: Infinity, t1: -Infinity });
    const track = (seq: Seq, warp?: number[], look?: [number, number][], skip?: [number, number]): Track => {
      const per = seq.cols * seq.rows;
      // A move kept at fewer frames on phones takes every k-th position of its pace.
      const k = warp && warp.length !== seq.n ? (warp.length - 1) / (seq.n - 1) : 1;
      return {
        seq, per,
        warp: warp && (k === 1 ? warp : Array.from({ length: seq.n }, (_v, i) => warp[Math.round(i * k)])),
        look: phone ? undefined : look, // phone frames are already cropped along the turn
        skip: skip && (k === 1 ? skip : [Math.floor(skip[0] / k), Math.ceil(skip[1] / k)]),
        sheets: seq.sheets.map((url, j) => sheet(url, Math.min(per, seq.n - j * per) * seq.fw * seq.fh * 4, Math.min(per, seq.n - j * per))),
        px: seq.proxy ? sheet(seq.proxy.url, 0) : null,
      };
    };
    const T = {} as Record<ClipKey, Track>;
    for (const key of Object.keys(CLIPS) as ClipKey[]) {
      const c: { desk: Seq; phone: Seq; warp?: number[]; track?: [number, number][]; skip?: [number, number] } = CLIPS[key];
      T[key] = track(phone ? c.phone : c.desk, c.warp, c.track, c.skip);
    }
    /** Where frame i falls along its scene (0 to 1). */
    const posOf = (tk: Track, i: number) => (tk.warp ? tk.warp[i] : i / (tk.seq.n - 1));
    /** The frame (fractional) at share u of a scene. */
    const frameAt = (tk: Track, u: number) => {
      const n = tk.seq.n, w = tk.warp;
      if (!w) return u * (n - 1);
      let lo = 0, hi = n - 1;
      while (hi - lo > 1) {
        const m = (lo + hi) >> 1;
        if (w[m] <= u) lo = m;
        else hi = m;
      }
      return lo + (w[hi] > w[lo] ? clamp((u - w[lo]) / (w[hi] - w[lo])) : 0);
    };
    // When each sheet is on screen, so the loader can fetch them in the order the camera needs them.
    const use = (tk: Track, j: number, a: number, b: number) => {
      const s = tk.sheets[j];
      s.t0 = Math.min(s.t0, a);
      s.t1 = Math.max(s.t1, b);
    };
    OPENING.forEach((sc, i) => {
      const s0 = SCENE_AT[i], L = sc.len, tk = T[sc.clip], n = tk.seq.n;
      tk.sheets.forEach((_s, j) => {
        const f0 = j * tk.per, f1 = Math.min(n - 1, f0 + tk.per);
        use(tk, j, s0 + posOf(tk, f0) * L, s0 + posOf(tk, f1) * L);
      });
      const prev = OPENING[i - 1];
      if (prev) use(T[prev.clip], T[prev.clip].sheets.length - 1, s0, s0 + JOIN * L);
    });
    const sheets = Object.values(T).flatMap((t) => t.sheets).filter((s) => s.t1 >= s.t0);
    const proxies = Object.values(T).flatMap((t) => (t.px ? [t.px] : []));

    // ── Loading: the sheets nearest the camera first (those ahead of it in the direction of travel
    // count as nearer), two at a time, within the memory budget. Each sheet is fetched and decoded
    // off the main thread (createImageBitmap) and cut into a bitmap per frame: drawing a frame then
    // touches one frame's pixels, never the whole sheet, and nothing is decoded during a scroll.
    let inflight = 0, dir = 1, planned = -9, replan = true;
    const first = T[OPENING[0].clip].sheets[0];
    const bitmaps = typeof createImageBitmap === "function" && !webkit;
    const release = (img: Pic[]) => {
      for (const im of img) {
        if ("close" in im) im.close();
        else { im.onload = im.onerror = null; im.src = ""; }
      }
    };
    const drop = (s: Sheet) => {
      if (!s.img) return;
      release(s.img);
      s.img = null;
    };
    /** Decoded off the main thread and cut per frame; an <img> if this browser can't. */
    const decode = async (s: Sheet, q: Seq | null): Promise<{ img: Pic[]; cut: boolean }> => {
      if (bitmaps) {
        try {
          const r = await fetch(s.url, { mode: "cors", credentials: "omit" });
          if (!r.ok) throw new Error(String(r.status));
          const whole = await createImageBitmap(await r.blob());
          if (!q || !s.cells) return { img: [whole], cut: false };
          const out: ImageBitmap[] = [];
          for (let c = 0; c < s.cells; c++) out.push(await createImageBitmap(whole, (c % q.cols) * q.fw, Math.floor(c / q.cols) * q.fh, q.fw, q.fh));
          whole.close();
          return { img: out, cut: true };
        } catch {
          /* fall through to an <img> */
        }
      }
      const im = new Image();
      im.decoding = "async";
      await new Promise<void>((ok, no) => { im.onload = () => ok(); im.onerror = () => no(new Error("load")); im.src = s.url; });
      if (im.decode) await im.decode().catch(() => {});
      return { img: [im], cut: false };
    };
    const seqOf = new Map<Sheet, Seq>();
    for (const t of Object.values(T)) for (const s of t.sheets) seqOf.set(s, t.seq);
    const fetchSheet = (s: Sheet) => {
      s.busy = true;
      inflight++;
      decode(s, seqOf.get(s) ?? null).then(
        (r) => {
          s.busy = false;
          inflight--;
          replan = true;
          if (gone) return release(r.img);
          s.img = r.img;
          s.cut = r.cut;
          dirty = true;
          if (s === first) ready();
        },
        () => {
          s.busy = false;
          inflight--;
          replan = true;
          s.fails++;
        },
      );
    };
    const plan = (h: number) => {
      const away = (s: Sheet) =>
        h < s.t0 ? (s.t0 - h) * (dir < 0 ? 2.5 : 1) : h > s.t1 ? (h - s.t1) * (dir > 0 ? 2.5 : 1) : 0;
      const order = [...sheets].sort((a, b) => away(a) - away(b));
      const want = new Set<Sheet>();
      let room = budget;
      for (const s of order) {
        if (s.bytes > room && want.size) break;
        want.add(s);
        room -= s.bytes;
      }
      for (const s of sheets) if (s.img && !want.has(s)) drop(s);
      // What is on screen now, then the small previews of every move, then the rest in order.
      const queue = [...order.filter((s) => !away(s)), ...proxies, ...order.filter((s) => away(s) && want.has(s))];
      for (const s of queue) {
        if (inflight >= 2) break;
        if (!s.img && !s.busy && s.fails < 3) fetchSheet(s);
      }
    };

    // The veil lifts once the first frames are on hand (never sooner than the emblem needs to draw
    // itself, never later than five seconds), and the crest makes its entrance.
    const t0 = performance.now();
    let lifted = false;
    const lift = () => {
      if (lifted || gone) return;
      lifted = true;
      veil.current?.classList.add("is-done");
      el.classList.add("is-in");
    };
    function ready() {
      setTimeout(lift, Math.max(0, 900 - (performance.now() - t0)));
    }
    const fallback = setTimeout(lift, 5000);

    // ── Drawing.
    const FW = phone ? 608 : 1600, FH = phone ? 1080 : 900;
    const size = () => {
      const r = canvas.getBoundingClientRect();
      const cw = Math.max(1, r.width), ch = Math.max(1, r.height), ca = cw / ch;
      // Exactly the pixels of the part of a frame that fills this screen: each frame is then drawn
      // as a straight copy, never resampled (resampling a full frame is what costs Safari most),
      // and the compositor scales the canvas to the screen on the GPU. Never more than the screen.
      let w = FW, h = Math.round(FW / ca);
      if (h > FH) { h = FH; w = Math.round(FH * ca); }
      const lim = Math.min(devicePixelRatio || 1, 2) * cw;
      if (w > lim) { h = Math.round((h * lim) / w); w = Math.round(lim); }
      w = Math.max(1, w); h = Math.max(1, h);
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; dirty = true; }
    };
    /** Covers the canvas with a region of a picture, centred on a point given in its uv. */
    const cover = (im: CanvasImageSource, sx: number, sy: number, sw: number, sh: number, fx: number, fy: number) => {
      const cw = canvas.width, ch = canvas.height, ca = cw / ch;
      let vw = sw, vh = sh;
      if (sw / sh > ca) vw = sh * ca; else vh = sw / ca;
      // A frame the canvas's own size is copied pixel for pixel, on whole pixels.
      if (Math.abs(vw - cw) < 1.5 && Math.abs(vh - ch) < 1.5) { vw = cw; vh = ch; }
      const x = Math.round(Math.min(sx + sw - vw, Math.max(sx, sx + fx * sw - vw / 2)));
      const y = Math.round(Math.min(sy + sh - vh, Math.max(sy, sy + fy * sh - vh / 2)));
      ctx.drawImage(im, x, y, vw, vh, 0, 0, cw, ch);
    };
    const has = (tk: Track, i: number) => !!tk.sheets[Math.floor(i / tk.per)]?.img;
    let sharp = false; // whether this render drew a full frame (the canvas replaces the poster only then)
    const frame = (tk: Track, i: number, fx: number) => {
      const q = tk.seq, c = i % tk.per, s = tk.sheets[Math.floor(i / tk.per)];
      if (s.cut) cover(s.img![c], 0, 0, q.fw, q.fh, fx, 0.5);
      else cover(s.img![0], (c % q.cols) * q.fw, Math.floor(c / q.cols) * q.fh, q.fw, q.fh, fx, 0.5);
      sharp = true;
    };
    /** The small soft preview of frame i (every second frame is in it); false if not loaded yet. */
    const soft = (tk: Track, i: number, fx: number) => {
      const g = tk.seq.proxy, im = tk.px?.img?.[0];
      if (!g || !im) return false;
      const k = Math.min(Math.ceil(tk.seq.n / 2) - 1, Math.max(0, Math.round(i / 2)));
      cover(im, (k % g.cols) * g.fw, Math.floor(k / g.cols) * g.fh, g.fw, g.fh, fx, 0.5);
      return true;
    };
    const nearest = (tk: Track, i: number) => {
      for (let d = 0; d < tk.seq.n; d++) for (const j of [i - d, i + d]) if (j >= 0 && j < tk.seq.n && has(tk, j)) return j;
      return -1;
    };
    const lookAt = (tk: Track, f: number) => {
      const l = tk.look;
      if (!l) return 0.5;
      for (let k = 1; k < l.length; k++) if (f <= l[k][0]) return lerp(l[k - 1][1], l[k][1], (f - l[k - 1][0]) / (l[k][0] - l[k - 1][0]));
      return l[l.length - 1][1];
    };
    /** Frame i, else its soft preview, else the nearest loaded frame; false if nothing at all. */
    const pic = (tk: Track, i: number) => {
      const fx = lookAt(tk, i);
      if (has(tk, i)) { frame(tk, i, fx); return true; }
      if (soft(tk, i, fx)) return true;
      const j = nearest(tk, i);
      if (j < 0) return false;
      frame(tk, j, fx);
      return true;
    };
    /** Frame position f of a track, blending the two frames either side. A frame not yet loaded is
     *  stood in for by its soft preview, so a fast jump shows the right room at once, then sharpens. */
    const shot = (tk: Track, f: number, alpha = 1) => {
      const n = tk.seq.n;
      f = clamp(f, 0, n - 1);
      const k = Math.floor(f), a = f - k, x = lookAt(tk, f);
      ctx.globalAlpha = alpha;
      if (!has(tk, k)) {
        const i = nearest(tk, k);
        let ok = true;
        if (i >= 0 && Math.abs(i - k) <= 1) frame(tk, i, x);
        else if (!soft(tk, k + Math.round(a), x)) {
          if (i >= 0) frame(tk, i, x);
          else ok = false;
        }
        ctx.globalAlpha = 1;
        return ok;
      }
      frame(tk, k, x);
      if (a > 0.004 && k + 1 < n && has(tk, k + 1)) {
        ctx.globalAlpha = alpha * a;
        frame(tk, k + 1, x);
      }
      ctx.globalAlpha = 1;
      return true;
    };
    /** With reduced motion each move is two stills, crossfaded halfway. */
    const still = (tk: Track, u: number) => {
      if (!pic(tk, 0)) return false;
      const m = sstep(0.4, 0.6, u);
      if (m > 0) {
        ctx.globalAlpha = m;
        pic(tk, tk.seq.n - 1);
        ctx.globalAlpha = 1;
      }
      return true;
    };

    const render = (h: number) => {
      sharp = false;
      ctx.imageSmoothingQuality = "low"; // frames are copied 1:1; only previews are stretched
      const i = sceneAt(h), sc = OPENING[i], u = clamp((h - SCENE_AT[i]) / sc.len), tk = T[sc.clip];
      if (calm) return still(tk, u);
      const f = frameAt(tk, u), prev = OPENING[i - 1];
      // Where two moves meet they share a frame; a short dissolve hides the last pixels of difference.
      if (prev && u < JOIN) {
        const P = T[prev.clip];
        if (pic(P, P.seq.n - 1)) {
          shot(tk, f, sstep(0, JOIN, u));
          return true;
        }
      }
      return shot(tk, f);
    };

    // ── The words over the picture: the crest leaves, each chapter's title comes and goes with its
    // room, and the closing card arrives in the kitchen. All of it runs on the scroll clock, so it
    // plays the same forwards and backwards.
    const cardKey = CHAPTERS.map(() => "");
    let lastN = "", lastCh = "", lastTc = "", lastBar = "", lastEnd = "";
    // Each custom property is written only when its value changes: an unchanged write still costs
    // a style pass over everything under the hero on some engines.
    const vars = new Map<string, string>();
    const put = (node: HTMLElement | null, name: string, v: string) => {
      const key = name + (node === el ? "" : "@head");
      if (!node || vars.get(key) === v) return;
      vars.set(key, v);
      node.style.setProperty(name, v);
    };
    const overlay = (h: number) => {
      const x = sstep(0.3, 1.05, h);
      put(el, "--x", x.toFixed(4));
      put(el, "--y", sstep(0.2, 0.75, h).toFixed(4));
      put(el, "--foot", h > 0.76 ? "hidden" : "visible"); // its ring is a link: none unseen
      put(el, "--top", x > 0.999 ? "hidden" : "visible"); // the crest, once it has gone
      put(el, "--s", sstep(0.5, 1.2, h).toFixed(4));
      put(el, "--w", sstep(0.85, 1.3, h).toFixed(3));
      // The name in the header appears as the crest leaves.
      put(head, "--name", sstep(0.35, 0.95, h).toFixed(3));
      CHAPTERS.forEach((c, k) => {
        const node = cards.current[k];
        if (!node) return;
        const a = c.at + TITLE_IN, b = Math.min(c.end - 0.05, a + TITLE_LEN);
        const o = sstep(a, a + 0.22, h) * (1 - sstep(b - 0.3, b, h)), q = clamp((h - a) / (b - a));
        const key = `${o.toFixed(3)}|${q.toFixed(3)}`;
        if (cardKey[k] === key) return;
        cardKey[k] = key;
        node.style.setProperty("--o", o.toFixed(3));
        node.style.setProperty("--p", q.toFixed(3));
        node.style.visibility = o > 0.002 ? "visible" : "hidden";
      });
      const e = sstep(END_AT, END_AT + 0.35, h), ek = e.toFixed(3);
      if (end.current && ek !== lastEnd) {
        lastEnd = ek;
        end.current.style.setProperty("--o", ek);
        end.current.style.visibility = e > 0.002 ? "visible" : "hidden";
      }
      const u = hud.current, c = CHAPTERS[chapterAt(h)], tc = timecode(h), bar = (clamp(h / TOTAL)).toFixed(4);
      if (u.n && c.n !== lastN) u.n.textContent = lastN = c.n;
      if (u.ch && c.name !== lastCh) u.ch.textContent = lastCh = c.name;
      if (u.tc && tc !== lastTc) u.tc.textContent = lastTc = tc;
      if (u.bar && bar !== lastBar) u.bar.style.transform = `scaleX(${(lastBar = bar)})`;
    };

    // ── The clock. Scroll is smoothed; when it comes to rest, the camera settles on a whole frame.
    let off = 0, idle = 0, aimed = -1;
    const restOf = (h: number) => {
      const i = sceneAt(h), sc = OPENING[i], tk = T[sc.clip], u = clamp((h - SCENE_AT[i]) / sc.len);
      if (i > 0 && u < JOIN) return h;
      const f = frameAt(tk, u), k = tk.skip;
      // Never come to rest inside a stretch the clip dissolves through: settle on its nearer end.
      const r = k && f > k[0] && f < k[1] ? (f - k[0] < k[1] - f ? k[0] : k[1]) : Math.round(f);
      return SCENE_AT[i] + posOf(tk, r) * sc.len;
    };
    const stage = canvas.parentElement as HTMLElement;
    const measure = () => {
      top = el.getBoundingClientRect().top + scrollY;
      // The stage is pinned for exactly this far; measured on the stage (100svh), not the window,
      // so the iPhone toolbar coming and going never shifts the film under the finger.
      span = Math.max(1, el.offsetHeight - stage.offsetHeight);
      placeHero(top, span);
      size();
    };
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const target = clamp((scrollY - top) / span);
      if (target !== aimed) {
        if (aimed >= 0) dir = target > aimed ? 1 : -1;
        aimed = target;
        idle = 0;
        // Moving again: carry on from the frame on screen, so the camera never pulls back to undo
        // its settling before it follows the scroll.
        if (off) { ps = clamp(ps + off / HERO_LEN); off = 0; }
      } else idle += dt;
      // A jump (the chapters menu) lands at once instead of flying through every room in between.
      if (calm || Math.abs(target - ps) * HERO_LEN > 1.5) ps = target;
      else ps += (target - ps) * (1 - Math.exp(-dt * 14));
      if (Math.abs(target - ps) < 2e-5) ps = target;
      const h = ps * HERO_LEN;
      // At rest the camera eases onto the nearest whole frame; moving again, it eases back on course.
      const goal = !calm && idle > 0.14 && ps === target ? restOf(h) - h : 0, before = off;
      off += (goal - off) * (1 - Math.exp(-dt * 9));
      if (Math.abs(goal - off) < 1e-5) off = goal;
      const shownH = h + off;
      if (replan || Math.abs(h - planned) > 0.05) {
        replan = false;
        planned = h;
        plan(h);
      }
      if (!dirty && Math.abs(shownH - p) < 1e-6 && off === before) return;
      p = shownH;
      dirty = false;
      overlay(p);
      if (render(p) && sharp && !shown) {
        shown = true;
        canvas.classList.add("is-live");
        // The poster under it is no longer seen: one full-screen layer less to composite.
        setTimeout(() => { if (!gone) el.classList.add("is-film"); }, 700);
      }
    };
    const start = () => { if (!live) { live = true; last = performance.now(); dirty = true; raf = requestAnimationFrame(tick); } };
    const stop = () => {
      if (!live) return;
      live = false;
      cancelAnimationFrame(raf);
      // Out of sight, the film's frames give their memory back; the last room stays so that
      // scrolling back up finds it at once.
      for (const s of sheets) if (s.t1 < HERO_LEN - 1.3) drop(s);
    };
    measure();
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) return start();
      stop();
      head?.style.setProperty("--name", "1");
    });
    io.observe(el);
    const ro = new ResizeObserver(() => { measure(); dirty = true; });
    ro.observe(el);
    addEventListener("resize", measure);
    return () => {
      gone = true;
      stop();
      for (const s of [...sheets, ...proxies]) drop(s);
      io.disconnect();
      ro.disconnect();
      removeEventListener("resize", measure);
      clearTimeout(fallback);
    };
  }, []);

  return (
    <section ref={sec} className="ve-hero" id="top" style={{ height: `calc(${(HERO_LEN * UNIT * 100).toFixed(1)}svh + 100svh)` }}>
      <div className="ve-hero-stage">
        {/* The film's first frame, sharp, until the canvas has it. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="ve-hero-poster"
          src={sized(IMG.reveal, 1600)}
          srcSet={[960, 1280, 1600].map((w) => `${sized(IMG.reveal, w)} ${w}w`).join(", ")}
          sizes="100vw"
          alt=""
          fetchPriority="high"
          decoding="async"
        />
        <canvas ref={cv} className="ve-hero-canvas" aria-hidden />
        <div className="ve-hero-shade" aria-hidden />
        <div className="ve-film-scrim ve-walk-fade" aria-hidden />
        <div className="ve-hero-top">
          <div className="ve-hero-title">
            <Emblem className="ve-hero-em" draw id="ve-em-hero" />
            <h1 className="ve-hero-h1">
              <span className="ve-hero-villa">Villa</span>
              <span className="ve-hero-name">Éclat</span>
            </h1>
            <p className="ve-hero-label">A private residence on the Dubai coast</p>
          </div>
          <dl className="ve-hero-stats">
            <div>
              <dd>80<small>m</small></dd>
              <dt>of private beach</dt>
            </div>
            <div>
              <dd>6</dd>
              <dt>suites, each with a terrace</dt>
            </div>
          </dl>
        </div>
        <div className="ve-hero-foot">
          <p className="ve-hero-big">A beachfront villa, drawn in curves</p>
          <dl className="ve-hero-info">
            <div><dt>Built area</dt><dd>2,150 m²</dd></div>
            <div><dt>Plot</dt><dd>3,400 m²</dd></div>
            <div><dt>Viewings</dt><dd>By appointment</dd></div>
          </dl>
          <a className="ve-ring" href="#viewing"><span>Book a private viewing</span></a>
        </div>
        {/* One title per chapter, set into the picture where the room leaves space for it. The first
            chapter's title is the crest itself. */}
        <div className="ve-chs">
          {CHAPTERS.map((c, k) =>
            k === 0 ? null : (
              <div key={c.name} ref={(n) => { cards.current[k] = n; }} className="ve-ch" data-place={c.place} style={{ visibility: "hidden" }}>
                <span className="ve-ch-n">{c.n}</span>
                <h2 className="ve-ch-t">
                  <small>{c.name.split(" ")[0]}</small>
                  {c.name.split(" ").slice(1).join(" ")}
                </h2>
                <p className="ve-ch-l">{c.line}</p>
              </div>
            ),
          )}
        </div>
        <div className="ve-end" ref={end} style={{ visibility: "hidden" }}>
          <Emblem className="ve-end-em" id="ve-em-end" />
          <p className="ve-end-t">Shown by private appointment</p>
          <a className="ve-ring" href="#viewing"><span>Book a private viewing</span></a>
        </div>
        <div className="ve-hud ve-walk-fade" aria-hidden>
          <span className="ve-hud-ch">
            <b ref={(n) => { hud.current.n = n; }}>{CHAPTERS[0].n}</b>
            <span ref={(n) => { hud.current.ch = n; }}>{CHAPTERS[0].name}</span>
          </span>
          <span className="ve-hud-line">
            <span className="ve-hud-bar" ref={(n) => { hud.current.bar = n; }} />
            {CHAPTERS.map((c) => (
              <i key={c.name} style={{ left: `${(c.at / TOTAL) * 100}%` }} />
            ))}
          </span>
          <span className="ve-hud-tc" ref={(n) => { hud.current.tc = n; }}>00:00:00:00</span>
        </div>
        <div className="ve-hero-veil-in" ref={veil} aria-hidden>
          <Emblem className="ve-hero-veil-em" draw id="ve-em-veil" />
          <i />
        </div>
      </div>
    </section>
  );
}
