/**
 * The opening of the house. A gown stands on black water; behind it, many times its size, the living thing it was drawn from.
 * Patterns are cut on the fold, and so is almost everything alive: each change of gown is one beat along that fold.
 * Drawn in WebGL2 without a library. Where that isn't possible, the page keeps its still picture.
 */
import gsap from 'gsap';
import { LARGE, type Look } from '../../data/look';
import { airFrag, airVert, CLOUD, cloudFrag, gownFrag, gownVert, wingFrag, wingVert } from './shaders';

type Gl = WebGL2RenderingContext;
type Program = { use: () => void; at: (name: string) => WebGLUniformLocation | null };
type Cast = { look: Look; wing: WebGLTexture; gown: WebGLTexture; depth: WebGLTexture; foot: WebGLTexture };

const KIND = { wings: 0, bell: 1, bloom: 2, disc: 3 } as const;
const NIGHT = [10 / 255, 6 / 255, 8 / 255]; // the dark behind the gown
const WAY = 7; // how far the camera stands from the gown
const unfold = (t: number) => 1 - (1 - t * t * (3 - 2 * t)) ** 2.2; // how a wing opens: it hesitates, then goes, then takes its time

function program(gl: Gl, vert: string, frag: string): Program {
  const p = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, vert], [gl.FRAGMENT_SHADER, frag]] as const) {
    const s = gl.createShader(type)!; gl.shaderSource(s, source); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(s) ?? 'shader');
    gl.attachShader(p, s);
  }
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(gl.getProgramInfoLog(p) ?? 'program');
  const seen = new Map<string, WebGLUniformLocation | null>();
  return { use: () => gl.useProgram(p), at: (n) => { if (!seen.has(n)) seen.set(n, gl.getUniformLocation(p, n)); return seen.get(n)!; } };
}

async function picture(src: string, tries = 3): Promise<TexImageSource> {
  try {
    const answer = await fetch(src); if (!answer.ok) throw new Error(`${answer.status} ${src}`);
    return await createImageBitmap(await answer.blob(), { premultiplyAlpha: 'premultiply', colorSpaceConversion: 'none' });
  } catch (e) { // a line that drops, or a browser that loses hold of a picture it was still loading ahead of time
    if (tries < 2) throw e;
    await new Promise((go) => setTimeout(go, 500)); return picture(src, tries - 1);
  }
}

/** What the page wants to hear: a gown is about to leave, the next one stands there, the graphics card gave up, or it can't keep up. */
interface Told { going: () => void; stands: (index: number, first: boolean) => void; lost: () => void; slow: () => void }

export function stage(root: HTMLElement, looks: Look[], calm: boolean, told: Told) {
  const canvas = root.querySelector('canvas')!, testing = new URLSearchParams(location.search).has('hold');
  // Without a real graphics card this would stutter, and a still picture is better than a stutter.
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: !testing });
  if (!gl) return null;
  const small = !matchMedia(LARGE).matches;

  let wingP: Program, gownP: Program, airP: Program, cloudP: Program;
  try { wingP = program(gl, wingVert, wingFrag); gownP = program(gl, gownVert, gownFrag); airP = program(gl, airVert, airFrag); cloudP = program(gl, airVert, cloudFrag); } catch { return null; }

  /* ---- shapes ---- */
  const sheet = (cols: number, rows: number) => { // a net of triangles: -1..1 across, 0..1 down, with a seam on the fold
    const at: number[] = [], tri: number[] = [];
    for (let r = 0; r <= rows; r++) for (let c = 0; c <= cols; c++) at.push((c / cols) * 2 - 1, r / rows);
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const a = r * (cols + 1) + c, b = a + cols + 1; tri.push(a, b, a + 1, a + 1, b, b + 1); }
    const vao = gl.createVertexArray()!; gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(at), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(tri), gl.STATIC_DRAW);
    return { draw: () => { gl.bindVertexArray(vao); gl.drawElements(gl.TRIANGLES, tri.length, gl.UNSIGNED_SHORT, 0); } };
  };
  const wings = sheet(96, 40), flat = sheet(2, 1);

  /* ---- pictures ---- */
  const sharp = gl.getExtension('EXT_texture_filter_anisotropic');
  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
  const texture = (image: TexImageSource | null, mips: boolean) => {
    const t = gl.createTexture()!; gl.bindTexture(gl.TEXTURE_2D, t);
    for (const s of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, s, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mips ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
    if (image) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, image);
    if (image && mips) { gl.generateMipmap(gl.TEXTURE_2D); if (sharp) gl.texParameterf(gl.TEXTURE_2D, sharp.TEXTURE_MAX_ANISOTROPY_EXT, 8); }
    return t;
  };
  const line = (foot: number[]) => { const t = texture(null, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R16F, foot.length, 1, 0, gl.RED, gl.FLOAT, new Float32Array(foot)); return t; };
  { // the cloud that the mist is cut from
    const t = gl.createTexture()!, f = gl.createFramebuffer(); gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, CLOUD, CLOUD, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); gl.viewport(0, 0, CLOUD, CLOUD);
    cloudP.use(); flat.draw(); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteFramebuffer(f); airP.use(); gl.uniform1i(airP.at('uCloud'), 3); gl.activeTexture(gl.TEXTURE0);
  }
  const ready = new Map<number, Promise<Cast>>();
  const fetchLook = (i: number) => {
    if (!ready.has(i)) {
      const look = looks[i]!, size = small ? 0 : 1;
      const all = Promise.all([picture(look.wing.src[size]!), picture(look.gown.src[size]!), picture(look.gown.depth)]);
      ready.set(i, all.then(([w, g, d]) => ({ look, wing: texture(w, true), gown: texture(g, true), depth: texture(d, false), foot: line(look.gown.foot) })));
      ready.get(i)!.catch(() => ready.delete(i));
    }
    return ready.get(i)!;
  };
  const drop = (keep: number[]) => { for (const [i, cast] of ready) if (!keep.includes(i)) { ready.delete(i); cast.then((c) => [c.wing, c.gown, c.depth, c.foot].forEach((t) => gl.deleteTexture(t))); } };

  /* ---- what is happening ---- */
  const now = { open: 0, light: 0, rise: 1.34, leave: 0, flow: 1 };
  const eye = { x: 0, y: 0, tx: 0, ty: 0, near: 0, tnear: 0 };
  const rings = Array.from({ length: 6 }, () => ({ x: 0, z: 0, born: -99, power: 0 })); let ring = 0;
  let cast: Cast | null = null, index = 0, time = 0, last = 0, angle = -1.5, curl = 0, frame = 0, seen = true, dead = false, quality = 1, spent = -.5, count = 0, act: gsap.core.Timeline | null = null;
  const drip = (x: number, z: number, power: number) => { if (now.flow < .5) return; rings[ring] = { x, z, born: time, power }; ring = (ring + 1) % rings.length; };

  const page = (getComputedStyle(document.body).backgroundColor.match(/[\d.]+/g) ?? []).slice(0, 3).map((v) => Number(v) / 255); // the stage goes dark in the colour of the page below it
  const paper = (f: (v: number, i: number) => number) => (page.length === 3 ? page : NIGHT).map(f) as [number, number, number];
  const say = root.querySelector('h1'); let floor = -.19; // on a phone the gown stands right above the headline
  const size = () => {
    if (say) floor = gsap.utils.clamp(-.3, .1, 1.035 - 2 * (say.offsetTop / canvas.clientHeight));
    const dpr = Math.min(devicePixelRatio || 1, small ? 2 : 1.75) * quality, w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
  };

  function draw() {
    if (!cast || gl!.isContextLost()) return;
    const g = gl!, { look } = cast, W = canvas.width, H = canvas.height, ratio = W / H;
    const tall = ratio < .86, mid = !tall && ratio < 1.35;
    const base = tall ? floor : -.665, fill = (tall ? (.82 - base) / 2 : mid ? .66 : .745) * (look.scale ?? 1), high = 1.02;
    const way = WAY - now.leave * 1.5, focal = fill * WAY, shift = base + (focal / WAY) * high;
    const cam = [eye.x * (tall ? .05 : .2), high + eye.y * .07 + now.leave * .12, way, focal] as const;
    const light = [eye.x * .9, eye.y * .9, eye.near, now.light] as const, tone = look.tone;
    const seeAll = (p: Program) => {
      p.use(); g.uniform4f(p.at('uCam'), ...cam); g.uniform2f(p.at('uFrame'), ratio, shift); g.uniform2f(p.at('uView'), W, H); g.uniform1f(p.at('uTime'), time);
      g.uniform4f(p.at('uLight'), ...light); g.uniform3f(p.at('uTone'), ...tone);
      g.uniform4fv(p.at('uRing'), rings.flatMap((r) => [r.x, r.z, time - r.born, time - r.born < 5 ? r.power : 0]));
    };
    const tex = (unit: number, t: WebGLTexture) => { g.activeTexture(g.TEXTURE0 + unit); g.bindTexture(g.TEXTURE_2D, t); };
    const air = (layer: number) => { g.uniform1f(airP.at('uLayer'), layer); flat.draw(); };

    g.viewport(0, 0, W, H); g.disable(g.DEPTH_TEST); g.disable(g.BLEND);
    seeAll(airP); g.uniform3f(airP.at('uPaper'), ...paper((v, i) => NIGHT[i]! + (v - NIGHT[i]!) * now.leave)); g.uniform1f(airP.at('uLeave'), now.leave); air(0);
    g.enable(g.BLEND);

    // the wings: their glow, their image in the water, then themselves
    const span = look.span * (tall ? look.tall ?? 1 : 1), high2 = (span * look.wing.h) / look.wing.w, turn = eye.x * .1;
    const a = angle, spread = [a + eye.x * .1, a - eye.x * .1, curl + look.curl, curl + look.curl] as const;
    seeAll(wingP); tex(0, cast.wing); tex(1, cast.gown); g.uniform1i(wingP.at('uTex'), 0); g.uniform1i(wingP.at('uGown'), 1);
    g.uniform4f(wingP.at('uBody'), span / 2, high2, look.lift, look.deep); g.uniform4f(wingP.at('uFold'), ...spread); g.uniform3f(wingP.at('uPose'), look.hinge, -eye.y * .06, turn);
    g.uniform1f(wingP.at('uKind'), KIND[look.kind]); g.uniform1f(wingP.at('uLife'), calm ? 0 : time); g.uniform1f(wingP.at('uTurn'), calm ? 0 : time * .012); g.uniform1f(wingP.at('uGain'), look.gain); g.uniform3f(wingP.at('uTint'), ...(look.tint ?? [1, 1, 1]));
    const s = focal / way, gw = look.gown.w / look.gown.h, gh = 2 / (look.gown.top ? 1 - look.gown.top : 1);
    g.uniform4f(wingP.at('uGownBox'), (-cam[0] * s) / ratio, (-look.gown.sink * gh - cam[1]) * s + shift, (gh * gw * s) / ratio, gh * s);
    const wing = (mirror: number, glow: number) => { g.uniform1f(wingP.at('uMirror'), mirror); g.uniform1f(wingP.at('uGlow'), glow); wings.draw(); };
    g.blendFunc(g.ONE, g.ONE); wing(1, .2);
    g.blendFunc(g.ONE, g.ONE_MINUS_SRC_COLOR); wing(-1, 0); wing(1, 0);

    seeAll(airP); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); g.enable(g.SCISSOR_TEST);
    g.scissor(0, 0, W, Math.round(H * .74)); air(2);

    // the gown in the water, light on the water, the gown
    const dress = (mirror: number) => {
      seeAll(gownP); tex(0, cast!.gown); tex(1, cast!.depth); tex(2, cast!.foot);
      g.uniform1i(gownP.at('uGown'), 0); g.uniform1i(gownP.at('uDepth'), 1); g.uniform1i(gownP.at('uFoot'), 2);
      g.uniform4f(gownP.at('uGownAt'), (gh * gw) / 2, gh, look.gown.sink * gh, .9); g.uniform2f(gownP.at('uTexel'), 1 / 512, 1 / (512 / gw));
      g.uniform1f(gownP.at('uMirror'), mirror); g.uniform1f(gownP.at('uGain'), look.gown.gain ?? 1); g.uniform1f(gownP.at('uRise'), now.rise); flat.draw();
    };
    g.disable(g.SCISSOR_TEST); dress(-1);
    seeAll(airP); g.blendFunc(g.ONE, g.ONE); air(1); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
    dress(1);
    seeAll(airP); g.enable(g.SCISSOR_TEST); g.scissor(0, 0, W, Math.round(H * .4)); air(3); g.disable(g.SCISSOR_TEST);

    seeAll(airP); air(4);
  }

  /* ---- time ---- */
  const rest = () => { const l = cast!.look, b = calm ? 0 : Math.sin(time * l.beat[1]) * l.beat[0]; return -1.5 + (l.rest + b + 1.5) * now.open * (1 - .9 * now.leave); }; // leaving the page closes the wings too
  /** Every second or so: too slow means fewer pixels, and if even the fewest are too many, the still picture takes over. */
  let tried: { each: number; quality: number } | null = null, capped = false;
  const judge = () => {
    const each = spent / count; spent = count = 0; if (each < (capped ? .05 : .026)) return;
    if (quality <= .55 && each > .08) { if (!testing) told.slow(); return; }
    if (tried && each < .05 && each > tried.each * .88) { quality = tried.quality; capped = true; } // fewer pixels didn't help: the screen itself runs slowly, as on a phone that saves power, so it gets them back
    else if (quality > .55) { tried = { each, quality }; quality = each > .07 ? .52 : Math.max(.52, quality * .8); }
    else return;
    size(); draw(); spent = -.3;
  };
  function step(t: number) {
    if (dead) return; frame = requestAnimationFrame(step);
    const took = (t - (last || t)) / 1000, dt = Math.min(.05, took); last = t; if (!cast) return; time += dt * now.flow;
    const k = 1 - Math.exp(-dt * 3.2); eye.x += (eye.tx - eye.x) * k; eye.y += (eye.ty - eye.y) * k; eye.near += (eye.tnear - eye.near) * k;
    const next = rest(), speed = dt ? (next - angle) / dt : 0; angle = next; curl += (gsap.utils.clamp(-.9, .9, -speed * .34) - curl) * (1 - Math.exp(-dt * 9));
    if (Math.random() < dt * .16 * now.flow) drip((Math.random() - .5) * 2.6, Math.random() * 1.3 + .25, .32);
    draw();
    spent += Math.min(.5, took); if (spent > 0) count++; if (spent > 1.2) judge();
  }
  const play = () => { if (frame || dead || !seen || document.hidden) return; last = 0; spent = -.5; count = 0; if (calm) { draw(); return; } frame = requestAnimationFrame(step); };
  const pause = () => { cancelAnimationFrame(frame); frame = 0; };

  /** One beat: the wings fold back along the seam and the light goes with them; when they open again, the next gown stands there. */
  /** The first gown rises from the dark, unless the visitor has been looking at the still picture (`lit`): then the stage has to look just like it. */
  async function show(i: number, first = false, lit?: () => boolean): Promise<false | 'dark' | 'lit'> {
    const coming = await fetchLook(i).catch(() => null); if (!coming || dead) return false;
    const change = () => { cast = coming; index = i; curl = 0; drop([i, (i + 1) % looks.length]); Object.assign(now, { rise: 1.34 }); };
    act?.kill();
    if (calm || lit?.()) { change(); time = 3; Object.assign(now, { open: 1, light: 1, rise: -.1 }); angle = rest(); told.stands(i, first); size(); draw(); return 'lit'; }
    act = gsap.timeline(); if (!first) { told.going(); act.to(now, { open: 0, duration: 1, ease: 'sine.inOut' }, 0).to(now, { light: 0, duration: .58, ease: 'power1.in' }, .46); }
    act.call(() => { change(); angle = -1.5; told.stands(i, first); }, undefined, first ? 0 : '>')
      .to(now, { light: 1, duration: .5, ease: 'none' }, '>')
      .to(now, { rise: -.1, duration: 2.1, ease: 'power2.out' }, '<.05')
      .to(now, { open: 1, duration: 3.1, ease: unfold }, '<.1')
      .call(() => drip(0, .55, .7), undefined, '<.3');
    return 'dark';
  }

  /* ---- the visitor ---- */
  const move = (e: PointerEvent) => {
    if (e.pointerType === 'touch') return; const r = canvas.getBoundingClientRect(), x = ((e.clientX - r.left) / r.width) * 2 - 1, y = 1 - ((e.clientY - r.top) / r.height) * 2;
    if (y < -.5 && Math.hypot(e.movementX, e.movementY) > 14 && time - rings[(ring + 5) % 6]!.born > .28) { const ratio = r.width / r.height; drip(x * ratio * 1.5, (-.5 - y) * 3, .5); }
    eye.tx = x; eye.ty = y; eye.tnear = 1;
  };
  const away = () => { eye.tx = eye.ty = eye.tnear = 0; };
  const sway = (e: DeviceOrientationEvent) => { if (e.gamma == null || e.beta == null) return; eye.tx = gsap.utils.clamp(-1, 1, e.gamma / 28); eye.ty = gsap.utils.clamp(-1, 1, (e.beta - 48) / 40); eye.tnear = .5; };
  const hidden = () => (document.hidden ? pause() : play());
  const watch = new IntersectionObserver(([e]) => { seen = !!e?.isIntersecting; seen ? play() : pause(); });
  const fit = new ResizeObserver(() => { size(); draw(); }); // a canvas that changes size goes blank, so it is painted again at once
  const lost = (e: Event) => { e.preventDefault(); if (!dead) told.lost(); };
  canvas.addEventListener('webglcontextlost', lost); watch.observe(root); fit.observe(canvas); document.addEventListener('visibilitychange', hidden);
  if (!calm) { root.addEventListener('pointermove', move, { passive: true }); root.addEventListener('pointerleave', away); if (small) addEventListener('deviceorientation', sway); }
  size();

  return {
    show, index: () => index, look: () => cast?.look, prepare: (i: number) => void fetchLook(i).catch(() => {}),
    leave: (v: number) => { now.leave = v; if (calm) draw(); },
    /** Everything comes to rest, except for the light that follows the pointer. */
    still: (on: boolean) => { gsap.to(now, { flow: on ? 0 : 1, duration: .9, ease: 'power2.out' }); },
    /** For tests and for taking the still picture: hold the stage at one moment. */
    hold: (t: number, state: Partial<typeof now> = {}, look: Partial<typeof eye> = {}) => { pause(); time = t; Object.assign(now, { open: 1, light: 1, rise: -.1, leave: 0 }, state); Object.assign(eye, { x: 0, y: 0, near: 0 }, look); curl = 0; angle = rest(); size(); draw(); },
    close: () => { dead = true; pause(); act?.kill(); watch.disconnect(); fit.disconnect(); document.removeEventListener('visibilitychange', hidden); removeEventListener('deviceorientation', sway); root.removeEventListener('pointermove', move); root.removeEventListener('pointerleave', away); gl.getExtension('WEBGL_lose_context')?.loseContext(); },
  };
}
