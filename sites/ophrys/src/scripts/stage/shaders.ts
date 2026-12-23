/**
 * The light, the wings, the water and the mist of the opening, in GLSL.
 * World: the gown stands at z = 0 on water at y = 0. The living thing hangs behind it. One unit is half a gown.
 */

const camera = /* glsl */ `
uniform vec4 uCam;    // x, height, distance, focal length
uniform vec2 uFrame;  // width over height, vertical shift of the lens
vec4 see(vec3 p) { float w = uCam.z - p.z; return vec4(uCam.w * (p.x - uCam.x) / uFrame.x, uCam.w * (p.y - uCam.y) + uFrame.y * w, 0.0, w); }
`;

const noise = /* glsl */ `
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float veil(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
`;

/** One patch of cloud, painted once and repeated every eight units. The mist and the light on the water are cut from it, which costs a tenth of painting them new in every frame. */
export const CLOUD = 512;
const cloud = /* glsl */ `
uniform sampler2D uCloud;
float drift(vec2 p) { vec2 u = p * ${CLOUD / 8}. - .5, i = floor(u), f = u - i; f = f * f * (3. - 2. * f); return textureLod(uCloud, (i + .5 + f) / ${CLOUD}., 0.).r; }
`;
export const cloudFrag = /* glsl */ `#version 300 es
precision highp float;
in vec2 vN; out vec4 o;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float veil(vec2 p, float every) { vec2 i = floor(p), f = fract(p), a = mod(i, every), b = mod(i + 1., every); f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(hash(a), hash(vec2(b.x, a.y)), f.x), mix(hash(vec2(a.x, b.y)), hash(b), f.x), f.y); }
void main() {
  vec2 p = (vN * .5 + .5) * 8.; float a = .5, s = 0., every = 8.;
  for (int i = 0; i < 5; i++) { s += a * veil(p + float(i) * vec2(3.7, 1.9), every); p *= 2.; every *= 2.; a *= .5; }
  o = vec4(s, 0., 0., 1.);
}`;

/** Where a pixel of water lies, and how the surface leans there. */
const water = /* glsl */ `
uniform vec4 uRing[6];  // x, z, age in seconds, strength
uniform float uTime;
vec2 lake(vec2 ndc) { float d = min(ndc.y - uFrame.y, -.004); float t = -uCam.y * uCam.w / d; return vec2(uCam.x + t * ndc.x * uFrame.x / uCam.w, uCam.z - t); }
vec2 lean(vec2 w) {
  vec2 n = vec2(veil(w * vec2(1.7, 5.) + vec2(uTime * .10, uTime * .21)) - .5, veil(w * vec2(1.4, 6.) - vec2(uTime * .13, uTime * .17)) - .5) * .5;
  for (int i = 0; i < 6; i++) {
    vec4 r = uRing[i]; if (r.w <= 0.) continue;
    vec2 d = w - r.xy; float l = length(d) + 1e-4, x = l - r.z * .62;
    n += d / l * sin(x * 17.) * exp(-x * x * 13.) * exp(-r.z * .62) * r.w;
  }
  return n;
}
`;

/* ------------------------------------------------------------------ the living thing */

export const wingVert = /* glsl */ `#version 300 es
precision highp float;
layout(location = 0) in vec2 aPos;      // -1..1 across, 0..1 down
uniform vec4 uBody;                     // half span, full height, height of the hinge above the water, depth
uniform vec4 uFold;                     // angle of the left wing, of the right wing, curl of the left, of the right
uniform vec3 uPose;                     // hinge down the picture, tilt, turn
uniform float uKind, uLife, uMirror;
${camera}
out vec2 vUv; out vec3 vNormal; out vec3 vWorld;
vec3 shape(vec2 p) {
  bool right = p.x > 0.; float s = abs(p.x) * uBody.x, a = right ? uFold.y : uFold.x, k = right ? uFold.w : uFold.z;
  k = abs(k) < .002 ? .002 : k;
  float e = a + k * abs(p.x);
  vec3 q = vec3(uBody.x / k * (sin(e) - sin(a)) * sign(p.x), (uPose.x - p.y) * uBody.y, -uBody.x / k * (cos(e) - cos(a)));
  if (uKind == 1.) {                    // a bell that beats, and arms that follow
    float beat = sin(uLife * 1.15), low = smoothstep(.32, 1., p.y);
    q.x *= 1. - .055 * beat * smoothstep(.55, .1, p.y); q.y += .035 * beat * uBody.y * (.6 - p.y);
    q.x += sin(p.y * 7.5 - uLife * 1.15 + p.x * 2.) * .045 * low * uBody.x;
  } else if (uKind == 2.) {             // petals that breathe
    float r = length(vec2(p.x, (p.y - .5) * 1.4)), t = atan(p.y - .5, p.x);
    q.z += (sin(t * 3. + uLife * .55) * .11 + sin(t * 5. - uLife * .8 + r * 5.) * .05) * r * r * uBody.x;
  } else if (uKind == 0.) {             // wing tips that trail a little
    q.y += sin(uLife * .9 - abs(p.x) * 1.5) * .012 * p.x * p.x * uBody.y;
  }
  float c = cos(uPose.y), d = sin(uPose.y); q.yz = vec2(c * q.y - d * q.z, d * q.y + c * q.z);
  c = cos(uPose.z); d = sin(uPose.z); q.xz = vec2(c * q.x + d * q.z, -d * q.x + c * q.z);
  return q + vec3(0., uBody.z, uBody.w);
}
void main() {
  vec3 p = shape(aPos); float e = .012;
  vec3 n = normalize(cross(shape(aPos + vec2(e, 0.)) - shape(aPos - vec2(e, 0.)), shape(aPos - vec2(0., e)) - shape(aPos + vec2(0., e))));
  vUv = vec2(aPos.x * .5 + .5, aPos.y); vNormal = n; vWorld = p;
  gl_Position = see(vec3(p.x, p.y * uMirror, p.z));
}`;

export const wingFrag = /* glsl */ `#version 300 es
precision highp float;
in vec2 vUv; in vec3 vNormal; in vec3 vWorld; out vec4 o;
uniform sampler2D uTex, uGown;
uniform vec4 uGownBox;                  // where the gown is on the screen, for the shade it throws: centre x, bottom y, width, height
uniform vec4 uLight;                    // pointer x, y, how much of it, how bright the stage is
uniform vec2 uView; uniform vec3 uTint; uniform float uGain, uMirror, uTurn, uGlow, uKind, uLife;
${camera}${noise}${water}
void main() {
  vec2 ndc = gl_FragCoord.xy / uView * 2. - 1., uv = vUv; float lod = 0., k = 1.;
  if (uKind == 3.) { vec2 q = uv - .5; float c = cos(uTurn), s = sin(uTurn); uv = mat2(c, -s, s, c) * q + .5; }
  if (uMirror < 0.) {
    vec2 n = lean(lake(ndc)); uv += n * vec2(.030, .045); float deep = vWorld.y;
    lod = 1.6 + deep * 1.1; k = .42 * exp(-deep * .62);
  }
  if (uGlow > 0.) lod = 6.2;
  vec3 c = textureLod(uTex, uv, lod).rgb;
  if (uMirror > 0. && uGlow == 0.) c = texture(uTex, uv, -.6).rgb;
  c = mix(c, c * c * (3. - 2. * c), .55) * uTint;
  if (uGlow > 0.) c *= smoothstep(0., .16, uv.x) * smoothstep(1., .84, uv.x) * smoothstep(0., .14, uv.y) * smoothstep(1., .86, uv.y);
  vec3 l = normalize(vec3(uLight.x * uFrame.x * .8, uLight.y * .8 + .45, 1.15));
  float lit = .52 + .62 * max(dot(normalize(vNormal), l), 0.);
  vec2 at = vec2((ndc.x - uLight.x) * uFrame.x, ndc.y - uLight.y);
  lit *= 1. + .42 * uLight.z * exp(-dot(at, at) * 1.5);
  lit *= mix(1.02, .30, smoothstep(.10, 1.42, length(vec2(ndc.x * uFrame.x * .78, (ndc.y - .32) * .95))));
  if (uKind == 3.) { vec2 q = vUv - .5; float sheen = pow(abs(sin(atan(q.y, q.x) - uLife * .16 - uLight.x * .7)), 7.); lit *= .84 + .5 * sheen; }
  if (uMirror > 0. && uGlow == 0.) {    // the gown keeps some light from the wings behind it
    vec2 g = vec2((ndc.x - uGownBox.x) / uGownBox.z + .5, 1. - (ndc.y - uGownBox.y) / uGownBox.w);
    float shade = textureLod(uGown, g + vec2(0., -.012), 5.).a * .55 + textureLod(uGown, g, 3.2).a * .4;
    if (g.x > -.2 && g.x < 1.2 && g.y > -.2 && g.y < 1.2) lit *= 1. - .82 * clamp(shade, 0., 1.);
  }
  c *= lit * uGain * k * uLight.w;
  if (uGlow > 0.) c *= uGlow;
  o = vec4(c, 0.);
}`;

/* ------------------------------------------------------------------ the gown, and the gown in the water */

export const gownVert = /* glsl */ `#version 300 es
precision highp float;
layout(location = 0) in vec2 aPos;
uniform vec4 uGownAt;                   // half width, height, how far the picture's foot sinks, extra room below for the reflection
${camera}
out vec2 vUv;
void main() {
  float y = mix(uGownAt.y - uGownAt.z, -uGownAt.z - uGownAt.w, aPos.y);
  vUv = vec2(aPos.x * .5 + .5, (uGownAt.y - uGownAt.z - y) / uGownAt.y);
  gl_Position = see(vec3(aPos.x * uGownAt.x, y, 0.));
}`;

export const gownFrag = /* glsl */ `#version 300 es
precision highp float;
in vec2 vUv; out vec4 o;
uniform sampler2D uGown, uDepth, uFoot;
uniform vec4 uLight; uniform vec2 uView, uTexel; uniform float uMirror, uGain, uRise;
uniform vec3 uTone;
${camera}${noise}${water}
void main() {
  vec2 ndc = gl_FragCoord.xy / uView * 2. - 1., uv = vUv; float lod = 0., k = 1.;
  if (uMirror < 0.) {
    float foot = texture(uFoot, vec2(uv.x, .5)).r, below = uv.y - foot;
    if (below < 0.) discard;
    vec2 n = lean(lake(ndc)); uv = vec2(uv.x + n.x * (.012 + below * .16), foot - below * 1.04 + n.y * (.008 + below * .22));
    lod = 1. + below * 9.; k = .5 * exp(-below * 5.4) * smoothstep(0., .012, below + .004);
  } else {
    if (uv.y > 1.) discard;
    uv -= uCam.x * vec2(.055, 0.) * (texture(uDepth, uv).r - .45);
  }
  vec4 c = uMirror < 0. ? textureLod(uGown, uv, lod) : texture(uGown, uv, -.7);
  if (c.a < .003) discard;
  if (uMirror > 0.) {                   // the cloth turns towards the light you move
    vec2 e = uTexel * 5.; float h = 1.6;
    vec3 n = normalize(vec3((texture(uDepth, uv - vec2(e.x, 0.)).r - texture(uDepth, uv + vec2(e.x, 0.)).r) * h / (2. * e.x) * .09, (texture(uDepth, uv + vec2(0., e.y)).r - texture(uDepth, uv - vec2(0., e.y)).r) * h / (2. * e.y) * .06, 1.));
    vec2 at = vec2((uLight.x - ndc.x) * uFrame.x, uLight.y - ndc.y);
    float near = exp(-dot(at, at) * .9), turn = dot(n, normalize(vec3(at * 1.2, .85)));
    c.rgb *= 1. + uLight.z * (near * (.26 + .85 * (turn - .55)));
  }
  { vec3 u = c.rgb / max(c.a, .01); c.rgb = mix(u, u * u * (3. - 2. * u), .30) * c.a; }
  float rise = smoothstep(uRise - .34, uRise, uv.y);  // light climbs from the hem
  c.rgb *= uGain * uLight.w * rise;
  o = vec4(c.rgb * k, uMirror < 0. ? c.a * k : c.a);
}`;

/* ------------------------------------------------------------------ air and the surface of the water */

export const airVert = /* glsl */ `#version 300 es
precision highp float; layout(location = 0) in vec2 aPos; out vec2 vN; void main() { vN = vec2(aPos.x, aPos.y * 2. - 1.); gl_Position = vec4(vN, 0., 1.); }`;

export const airFrag = /* glsl */ `#version 300 es
precision highp float;
in vec2 vN; out vec4 o;
uniform float uLayer; uniform vec3 uTone, uPaper; uniform vec4 uLight; uniform vec2 uView; uniform float uLeave;
${camera}${noise}${cloud}${water}
void main() {
  vec2 p = vec2(vN.x * uFrame.x, vN.y); float grain = (hash(gl_FragCoord.xy + fract(uTime) * 61.) - .5) / 190.;
  if (uLayer == 0.) {                   // the dark behind everything, never quite black
    float halo = exp(-dot(p - vec2(0., .22), p - vec2(0., .22)) * .75);
    vec3 c = uPaper * .55 + uTone * halo * .085 * uLight.w;
    o = vec4(c + grain, 1.); return;
  }
  if (uLayer == 1.) {                   // light lying on the water
    float d = uFrame.y - vN.y; if (d < .02) discard;
    vec2 w = lake(vN), n = lean(w); float far = length(w - vec2(0., .1));
    float bed = exp(-w.x * w.x * .55 - w.y * w.y * .5) * (.30 + .9 * drift(w * vec2(1.1, 2.6) + uTime * .05));
    float glint = pow(max(0., .5 + n.y * 1.1 + n.x * .5), 14.) * exp(-far * far * .22);
    o = vec4(uTone * (bed * .085 + glint * .95) * uLight.w * smoothstep(.02, .22, d), 0.); return;
  }
  if (uLayer == 4.) {                   // the edges of the frame, and the way out
    float v = smoothstep(.75, 1.95, length(vec2(p.x * .78, vN.y))), low = smoothstep(-.42, -1.05, vN.y) * .5;
    float a = clamp(v * .72 + low, 0., 1.), out_ = smoothstep(.28, 1., uLeave); a = mix(a, 1., out_);
    o = vec4(uPaper * a * mix(.5, 1., out_) + grain * a * (1. - out_), a); return;
  }
  // mist: a low bank between the wings and the gown (2), a thinner one in front (3)
  bool front = uLayer == 3.; float t = uTime * (front ? .035 : .022), z = front ? 1.15 : .8;
  vec2 q = vec2(p.x * z + uCam.x * (front ? .5 : .12) + t, p.y * z * 2.1 - t * .4);
  float a = drift(q + drift(q * 1.7 + t) * 1.15);
  float band = front ? smoothstep(-.28, -.78, vN.y) * smoothstep(-1.25, -.7, vN.y) : exp(-pow((vN.y + .34) * 2.5, 2.));
  a = smoothstep(.36, .95, a) * band * (front ? .34 : .5);
  o = vec4(mix(uTone, vec3(.92, .93, .95), .35) * a * .5 * uLight.w, a * .35);
}`;
