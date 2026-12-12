// DUNE's hero compositor: one full-screen WebGL2 pass over 4K stills. It frames each scene like a camera
// (cover fit, push-in toward a focus point), sets the DUNE wordmark *behind* the landscape and the model by
// keying it against the bright sky of the photograph itself, and grades the frame (filmic curve, warm
// split, vignette, fine grain). Scene changes are lens moves, not fades: a sun flare that blooms out of the
// gold arm of the E, and a radial push into the chest embroidery.

export type Layer = {
  tex: WebGLTexture | null;
  /** sky mask: white above the skyline (where the wordmark may show), traced from the photo itself */
  mask: WebGLTexture | null;
  /** screen uv -> cover uv: scale x, scale y, offset x, offset y */
  cov: [number, number, number, number];
  /** focus x, focus y, image zoom, wordmark zoom (smaller = farther away) */
  cam: [number, number, number, number];
  /** wordmark rect in image uv: centre x, centre y, width, height */
  word: [number, number, number, number];
  /** unused, unused, wordmark visibility */
  key: [number, number, number];
  /** heat haze, drifting sand, horizon v */
  fx: [number, number, number];
  /** the master logo embroidered onto the photograph: centre x, centre y, width (fraction of image width), rotation (rad); width 0 = none */
  patch: [number, number, number, number];
  /** which patch texture: 0 = lockup (camel over wordmark), 1 = camel alone */
  patchKind: number;
  /** image aspect, for the patch geometry */
  aspect: number;
};

export type Frame = {
  a: Layer;
  b: Layer | null;
  mix: number;
  flare: number;
  flarePos: [number, number];
  push: number;
  dark: number;
  aperture: number;
  apertureY: number;
  exposure: number;
  grain: number;
  time: number;
};

const VERT = `#version 300 es
in vec2 aPos;
out vec2 vS;
void main() {
  vS = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const FRAG = `#version 300 es
precision highp float;
in vec2 vS;
out vec4 outColor;
uniform vec2 uRes;
uniform float uTime;
uniform sampler2D uTexA, uTexB, uWord, uMaskA, uMaskB, uPatch0, uPatch1;
uniform vec4 uPatchA, uPatchB;
uniform vec2 uPatchKA, uPatchKB;
uniform vec2 uPatchAsp;
uniform vec4 uCovA, uCovB, uCamA, uCamB, uWordA, uWordB;
uniform vec3 uKeyA, uKeyB, uFxA, uFxB;
uniform float uMix, uFlare, uPush, uDark, uAperture, uApertureY, uExposure, uGrain;
uniform vec2 uFlarePos;

float lum(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; } return v; }

vec2 toImage(vec2 s, vec4 cov, vec2 foc, float zoom) {
  vec2 c = s * cov.xy + cov.zw;
  return foc + (c - foc) / zoom;
}

// The master logo as raised cream satin stitch: shaded from the blurred alpha, a thread grain along the
// stitch direction, and a soft shadow on the cloth.
vec4 patchSample(float kind, vec2 q) {
  return kind < 0.5 ? texture(uPatch0, q) : texture(uPatch1, q);
}
float patchLod(float kind, vec2 q, float lod) {
  return kind < 0.5 ? textureLod(uPatch0, q, lod).r : textureLod(uPatch1, q, lod).r;
}
vec3 embroider(vec3 col, vec2 uv, vec4 P, vec2 K) {
  if (P.z <= 0.0) return col;
  float asp = K.y;
  float texAsp = K.x < 0.5 ? uPatchAsp.x : uPatchAsp.y;
  vec2 d = (uv - P.xy) * vec2(asp, 1.0);
  float cr = cos(-P.w), sr = sin(-P.w);
  d = vec2(cr * d.x - sr * d.y, sr * d.x + cr * d.y);
  float pw = P.z * asp, ph = pw / texAsp;
  vec2 q = d / vec2(pw, ph) + 0.5;
  if (q.x < -0.05 || q.x > 1.05 || q.y < -0.05 || q.y > 1.2) return col;
  float a = patchSample(K.x, q).r;
  vec2 e = vec2(1.0 / 512.0, 0.0);
  float b0 = patchLod(K.x, q, 2.0);
  float bx = patchLod(K.x, q + e.xy, 2.0) - patchLod(K.x, q - e.xy, 2.0);
  float by = patchLod(K.x, q + e.yx, 2.0) - patchLod(K.x, q - e.yx, 2.0);
  vec3 n = normalize(vec3(-bx * 6.0, -by * 6.0, 1.0));
  vec3 L = normalize(vec3(-0.55, -0.6, 0.6));
  float lam = clamp(dot(n, L), 0.0, 1.0);
  float spec = pow(clamp(dot(reflect(-L, n), vec3(0.0, 0.0, 1.0)), 0.0, 1.0), 14.0);
  float grain = 0.92 + 0.08 * sin((q.x * 0.6 + q.y) * 900.0);
  vec3 thread = vec3(0.93, 0.89, 0.82) * (0.62 + 0.42 * lam) * grain + spec * 0.28;
  float sh = patchLod(K.x, q + vec2(0.0, -0.012), 3.0);
  col *= 1.0 - sh * 0.35 * (1.0 - a);
  return mix(col, thread, a * (0.55 + 0.45 * b0));
}

vec3 scene(sampler2D tex, sampler2D msk, vec2 s, vec4 cov, vec4 cam, vec4 word, vec3 key, vec3 fx, float push, vec4 P, vec2 K) {
  vec2 uv = toImage(s, cov, cam.xy, cam.z);
  // heat shimmer in a thin band over the horizon
  float band = exp(-pow((uv.y - fx.z) / 0.045, 2.0)) * fx.x;
  uv += band * vec2(0.0011 * sin(uv.y * 940.0 + uTime * 2.4), 0.0005 * sin(uv.x * 610.0 - uTime * 1.9));
  vec3 col;
  if (push > 0.002) {
    vec3 acc = vec3(0.0);
    for (int i = 0; i < 12; i++) {
      float k = float(i) / 11.0;
      acc += texture(tex, cam.xy + (uv - cam.xy) * (1.0 - push * 0.16 * k)).rgb;
    }
    col = acc / 12.0;
  } else {
    col = texture(tex, uv).rgb;
  }
  col = embroider(col, uv, P, K);
  float sky = texture(msk, uv).r;
  // wind-blown sand: thin bright veils drifting across the shadowed ground
  if (fx.y > 0.001) {
    float n = fbm(uv * vec2(2.6, 46.0) + vec2(-uTime * 0.11, uTime * 0.004));
    float veil = smoothstep(0.56, 0.86, n) * (1.0 - sky) * smoothstep(fx.z - 0.02, fx.z + 0.18, uv.y);
    col += vec3(1.0, 0.82, 0.62) * veil * fx.y * 0.07;
  }
  // the wordmark, behind everything darker than the sky
  if (key.z > 0.002) {
    vec2 tu = toImage(s, cov, cam.xy, cam.w);
    vec2 wuv = (tu - (word.xy - word.zw * 0.5)) / word.zw;
    vec4 w = texture(uWord, wuv);
    vec4 g = textureLod(uWord, wuv, 4.0);
    float a = clamp(w.r + w.g, 0.0, 1.0) * sky * key.z;
    vec3 ink = mix(vec3(0.97, 0.92, 0.85), vec3(1.0, 0.76, 0.42), clamp(w.g * 1.6, 0.0, 1.0));
    col = mix(col, ink, a * 0.93);
    col += vec3(1.0, 0.72, 0.38) * (g.r * 0.9 + g.g * 2.2) * sky * key.z * 0.30;
  }
  return col;
}

void main() {
  vec2 s = vS;
  vec3 col = scene(uTexA, uMaskA, s, uCovA, uCamA, uWordA, uKeyA, uFxA, uPush, uPatchA, uPatchKA);
  if (uMix > 0.002) col = mix(col, scene(uTexB, uMaskB, s, uCovB, uCamB, uWordB, uKeyB, uFxB, 0.0, uPatchB, uPatchKB), uMix);
  if (uFlare > 0.002) {
    vec2 d = (s - uFlarePos) * vec2(uRes.x / uRes.y, 1.0);
    float streak = exp(-abs(d.y) * mix(140.0, 26.0, uFlare)) * exp(-abs(d.x) * mix(3.2, 0.9, uFlare));
    float core = exp(-dot(d, d) * mix(60.0, 5.0, uFlare));
    col += vec3(1.0, 0.78, 0.50) * (streak * 1.5 + core * 1.2) * uFlare;
    col = mix(col, vec3(1.0, 0.92, 0.80), smoothstep(0.62, 1.0, uFlare) * 0.9);
  }
  col *= uExposure;
  col = col * (1.0 + col * 0.06) / (1.0 + col * 0.24) * 1.16;
  float l = lum(col);
  col = mix(col * vec3(0.96, 0.99, 1.04), col * vec3(1.06, 0.99, 0.90), smoothstep(0.15, 0.7, l));
  col = mix(vec3(l), col, 1.06);
  vec2 q = s - 0.5; q.x *= uRes.x / uRes.y;
  col *= 1.0 - smoothstep(0.5, 1.3, length(q)) * 0.5;
  col = mix(col, vec3(0.082, 0.059, 0.051), uDark);
  float half_ = uAperture * (max(uApertureY, 1.0 - uApertureY) + 0.01);
  float px = 1.5 / uRes.y;
  col *= smoothstep(half_ + px, half_ - px, abs(s.y - uApertureY)) * step(0.0005, uAperture);
  col += (hash(s * uRes + fract(uTime * 24.0) * 91.7) - 0.5) * uGrain;
  outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`;

export class HeroGL {
  readonly gl: WebGL2RenderingContext;
  private prog: WebGLProgram;
  private u: Record<string, WebGLUniformLocation | null> = {};
  private word: WebGLTexture | null = null;
  private patches: (WebGLTexture | null)[] = [null, null];
  private patchAsp: [number, number] = [1, 1];
  private black: WebGLTexture | null;

  static supported() {
    try {
      return !!document.createElement("canvas").getContext("webgl2");
    } catch {
      return false;
    }
  }

  constructor(private canvas: HTMLCanvasElement) {
    const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, premultipliedAlpha: false, powerPreference: "high-performance" });
    if (!gl) throw new Error("webgl2");
    this.gl = gl;
    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || "shader");
      return s;
    };
    const p = gl.createProgram()!;
    gl.attachShader(p, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || "link");
    this.prog = p;
    gl.useProgram(p);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(p, "aPos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    for (const n of ["uRes", "uTime", "uTexA", "uTexB", "uWord", "uMaskA", "uMaskB", "uPatch0", "uPatch1", "uPatchA", "uPatchB", "uPatchKA", "uPatchKB", "uPatchAsp", "uCovA", "uCovB", "uCamA", "uCamB", "uWordA", "uWordB", "uKeyA", "uKeyB", "uFxA", "uFxB", "uMix", "uFlare", "uPush", "uDark", "uAperture", "uApertureY", "uExposure", "uGrain", "uFlarePos"])
      this.u[n] = gl.getUniformLocation(p, n);
    gl.uniform1i(this.u.uTexA, 0);
    gl.uniform1i(this.u.uTexB, 1);
    gl.uniform1i(this.u.uWord, 2);
    gl.uniform1i(this.u.uMaskA, 3);
    gl.uniform1i(this.u.uMaskB, 4);
    gl.uniform1i(this.u.uPatch0, 5);
    gl.uniform1i(this.u.uPatch1, 6);
    this.black = this.upload(Object.assign(document.createElement("canvas"), { width: 2, height: 2 }), false);
  }

  private upload(src: TexImageSource, mips = true) {
    const gl = this.gl;
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
    if (mips) gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mips ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const ext = gl.getExtension("EXT_texture_filter_anisotropic");
    if (ext && mips) gl.texParameterf(gl.TEXTURE_2D, ext.TEXTURE_MAX_ANISOTROPY_EXT, 4);
    return t;
  }

  /**
   * Loads a photograph as a mipmapped texture, no wider than `maxW`, and traces its skyline into a mask.
   * Resolves with the aspect ratio and the horizon (image v, measured across the middle of the frame).
   */
  load(url: string, maxW = 3200): Promise<{ tex: WebGLTexture | null; mask: WebGLTexture | null; aspect: number; horizon: number }> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.decoding = "async";
      img.onload = () => {
        try {
          const nw = img.naturalWidth, nh = img.naturalHeight;
          let src: TexImageSource = img;
          if (nw > maxW) {
            const c = document.createElement("canvas");
            c.width = maxW;
            c.height = Math.round((maxW * nh) / nw);
            const g = c.getContext("2d")!;
            g.imageSmoothingQuality = "high";
            g.drawImage(img, 0, 0, c.width, c.height);
            src = c;
          }
          const sky = skyline(img);
          resolve({ tex: this.upload(src), mask: this.upload(sky.mask, false), aspect: nw / nh, horizon: sky.horizon });
        } catch (e) {
          reject(e);
        }
      };
      img.onerror = () => reject(new Error("image " + url));
      img.src = url;
    });
  }

  /** The wordmark, drawn by the page: red channel for the letters, green for the gold arm. */
  setWord(canvas: HTMLCanvasElement) {
    this.word = this.upload(canvas);
  }

  /** The master logo for embroidering: 0 = lockup, 1 = camel alone. White on transparent. */
  setPatch(i: 0 | 1, canvas: HTMLCanvasElement) {
    this.patches[i] = this.upload(canvas);
    this.patchAsp[i] = canvas.width / canvas.height;
  }

  resize(w: number, h: number, dpr: number) {
    const c = this.canvas;
    const W = Math.round(w * dpr), H = Math.round(h * dpr);
    if (c.width !== W || c.height !== H) {
      c.width = W;
      c.height = H;
    }
    this.gl.viewport(0, 0, W, H);
  }

  render(f: Frame) {
    const gl = this.gl, u = this.u;
    gl.useProgram(this.prog);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, f.a.tex ?? this.black);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, f.b?.tex ?? this.black);
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, this.word ?? this.black);
    gl.activeTexture(gl.TEXTURE3);
    gl.bindTexture(gl.TEXTURE_2D, f.a.mask ?? this.black);
    gl.activeTexture(gl.TEXTURE4);
    gl.bindTexture(gl.TEXTURE_2D, f.b?.mask ?? this.black);
    gl.activeTexture(gl.TEXTURE5);
    gl.bindTexture(gl.TEXTURE_2D, this.patches[0] ?? this.black);
    gl.activeTexture(gl.TEXTURE6);
    gl.bindTexture(gl.TEXTURE_2D, this.patches[1] ?? this.black);
    gl.uniform2f(u.uPatchAsp, this.patchAsp[0], this.patchAsp[1]);
    gl.uniform2f(u.uRes, this.canvas.width, this.canvas.height);
    gl.uniform1f(u.uTime, f.time);
    const layer = (l: Layer, k: "A" | "B") => {
      gl.uniform4fv(u["uCov" + k], l.cov);
      gl.uniform4fv(u["uCam" + k], l.cam);
      gl.uniform4fv(u["uWord" + k], l.word);
      gl.uniform3fv(u["uKey" + k], l.key);
      gl.uniform3fv(u["uFx" + k], l.fx);
      gl.uniform4fv(u["uPatch" + k], l.patch);
      gl.uniform2f(u["uPatchK" + k], l.patchKind, l.aspect);
    };
    layer(f.a, "A");
    layer(f.b ?? f.a, "B");
    gl.uniform1f(u.uMix, f.b ? f.mix : 0);
    gl.uniform1f(u.uFlare, f.flare);
    gl.uniform2f(u.uFlarePos, f.flarePos[0], f.flarePos[1]);
    gl.uniform1f(u.uPush, f.push);
    gl.uniform1f(u.uDark, f.dark);
    gl.uniform1f(u.uAperture, f.aperture);
    gl.uniform1f(u.uApertureY, f.apertureY);
    gl.uniform1f(u.uExposure, f.exposure);
    gl.uniform1f(u.uGrain, f.grain);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  dispose() {
    this.gl.getExtension("WEBGL_lose_context")?.loseContext();
  }
}

/** Cover-fit affine from screen uv to image uv. */
export function cover(screenAspect: number, imageAspect: number): [number, number, number, number] {
  if (screenAspect > imageAspect) {
    const k = imageAspect / screenAspect;
    return [1, k, 0, (1 - k) / 2];
  }
  const k = screenAspect / imageAspect;
  return [k, 1, (1 - k) / 2, 0];
}

/** Where an image point lands on screen (uv), given the cover fit and a camera. */
export function imageToScreen(cov: [number, number, number, number], fx: number, fy: number, zoom: number, px: number, py: number): [number, number] {
  const cx = fx + (px - fx) * zoom, cy = fy + (py - fy) * zoom;
  return [(cx - cov[2]) / cov[0], (cy - cov[3]) / cov[1]];
}

/**
 * Traces where the sky ends in a photograph: down each column until the light drops sharply (a ridge, a
 * dune, a shoulder against the sky). Columns where the drop is weak (haze) are held near the horizon found
 * across the middle of the frame. Returns a feathered white-over-black mask and that horizon.
 */
export function skyline(img: HTMLImageElement): { mask: HTMLCanvasElement; horizon: number } {
  const W = 480, H = Math.max(2, Math.round((W * img.naturalHeight) / img.naturalWidth));
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d", { willReadFrequently: true })!;
  g.drawImage(img, 0, 0, W, H);
  const px = g.getImageData(0, 0, W, H).data;
  const L = new Float32Array(W * H);
  for (let i = 0; i < W * H; i++) L[i] = (0.2126 * px[i * 4] + 0.7152 * px[i * 4 + 1] + 0.0722 * px[i * 4 + 2]) / 255;
  const ys = new Float32Array(W);
  const top = Math.max(3, Math.round(H * 0.03));
  for (let x = 0; x < W; x++) {
    let found = H - 1;
    for (let y = top + 3; y < H - 2; y++) {
      const a = (L[(y - 3) * W + x] + L[(y - 2) * W + x]) / 2, b = (L[(y + 1) * W + x] + L[(y + 2) * W + x]) / 2;
      if (a - b > 0.07) {
        found = y - 1;
        break;
      }
    }
    ys[x] = found;
  }
  // the horizon: median skyline over the middle 40% of the frame
  const mid = Array.from(ys.slice(Math.round(W * 0.3), Math.round(W * 0.7))).sort((p, q) => p - q);
  const hz = mid[Math.floor(mid.length / 2)];
  const cap = hz + H * 0.07;
  const med = new Float32Array(W);
  for (let x = 0; x < W; x++) {
    const win: number[] = [];
    for (let k = -4; k <= 4; k++) win.push(Math.min(cap, ys[Math.min(W - 1, Math.max(0, x + k))]));
    win.sort((p, q) => p - q);
    med[x] = win[4];
  }
  const out = document.createElement("canvas");
  out.width = 1024;
  out.height = Math.round((1024 * H) / W);
  const o = out.getContext("2d")!;
  o.fillStyle = "#000";
  o.fillRect(0, 0, out.width, out.height);
  o.filter = "blur(1.5px)";
  o.fillStyle = "#fff";
  o.beginPath();
  o.moveTo(0, 0);
  const k = out.width / W;
  for (let x = 0; x < W; x++) o.lineTo((x + 0.5) * k, med[x] * k);
  o.lineTo(out.width, 0);
  o.closePath();
  o.fill();
  return { mask: out, horizon: hz / H };
}
