import{t as e}from"./gsap.BC-tJYOx.js";var t=`(min-width: 700px) and (min-height: 700px)`,n=`
uniform vec4 uCam;    // x, height, distance, focal length
uniform vec2 uFrame;  // width over height, vertical shift of the lens
vec4 see(vec3 p) { float w = uCam.z - p.z; return vec4(uCam.w * (p.x - uCam.x) / uFrame.x, uCam.w * (p.y - uCam.y) + uFrame.y * w, 0.0, w); }
`,r=`
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float veil(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
`,i=`#version 300 es
precision highp float;
in vec2 vN; out vec4 o;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float veil(vec2 p, float every) { vec2 i = floor(p), f = fract(p), a = mod(i, every), b = mod(i + 1., every); f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(hash(a), hash(vec2(b.x, a.y)), f.x), mix(hash(vec2(a.x, b.y)), hash(b), f.x), f.y); }
void main() {
  vec2 p = (vN * .5 + .5) * 8.; float a = .5, s = 0., every = 8.;
  for (int i = 0; i < 5; i++) { s += a * veil(p + float(i) * vec2(3.7, 1.9), every); p *= 2.; every *= 2.; a *= .5; }
  o = vec4(s, 0., 0., 1.);
}`,a=`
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
`,o=`#version 300 es
precision highp float;
layout(location = 0) in vec2 aPos;      // -1..1 across, 0..1 down
uniform vec4 uBody;                     // half span, full height, height of the hinge above the water, depth
uniform vec4 uFold;                     // angle of the left wing, of the right wing, curl of the left, of the right
uniform vec3 uPose;                     // hinge down the picture, tilt, turn
uniform float uKind, uLife, uMirror;
${n}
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
}`,s=`#version 300 es
precision highp float;
in vec2 vUv; in vec3 vNormal; in vec3 vWorld; out vec4 o;
uniform sampler2D uTex, uGown;
uniform vec4 uGownBox;                  // where the gown is on the screen, for the shade it throws: centre x, bottom y, width, height
uniform vec4 uLight;                    // pointer x, y, how much of it, how bright the stage is
uniform vec2 uView; uniform vec3 uTint; uniform float uGain, uMirror, uTurn, uGlow, uKind, uLife;
${n}${r}${a}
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
}`,c=`#version 300 es
precision highp float;
layout(location = 0) in vec2 aPos;
uniform vec4 uGownAt;                   // half width, height, how far the picture's foot sinks, extra room below for the reflection
${n}
out vec2 vUv;
void main() {
  float y = mix(uGownAt.y - uGownAt.z, -uGownAt.z - uGownAt.w, aPos.y);
  vUv = vec2(aPos.x * .5 + .5, (uGownAt.y - uGownAt.z - y) / uGownAt.y);
  gl_Position = see(vec3(aPos.x * uGownAt.x, y, 0.));
}`,l=`#version 300 es
precision highp float;
in vec2 vUv; out vec4 o;
uniform sampler2D uGown, uDepth, uFoot;
uniform vec4 uLight; uniform vec2 uView, uTexel; uniform float uMirror, uGain, uRise;
uniform vec3 uTone;
${n}${r}${a}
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
}`,u=`#version 300 es
precision highp float; layout(location = 0) in vec2 aPos; out vec2 vN; void main() { vN = vec2(aPos.x, aPos.y * 2. - 1.); gl_Position = vec4(vN, 0., 1.); }`,d=`#version 300 es
precision highp float;
in vec2 vN; out vec4 o;
uniform float uLayer; uniform vec3 uTone, uPaper; uniform vec4 uLight; uniform vec2 uView; uniform float uLeave;
${n}${r}
uniform sampler2D uCloud;
float drift(vec2 p) { vec2 u = p * 64. - .5, i = floor(u), f = u - i; f = f * f * (3. - 2. * f); return textureLod(uCloud, (i + .5 + f) / 512., 0.).r; }
${a}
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
}`,f={wings:0,bell:1,bloom:2,disc:3},p=[10/255,6/255,8/255],m=7,h=e=>1-(1-e*e*(3-2*e))**2.2;function g(e,t,n){let r=e.createProgram();for(let[i,a]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let t=e.createShader(i);if(e.shaderSource(t,a),e.compileShader(t),!e.getShaderParameter(t,e.COMPILE_STATUS)&&!e.isContextLost())throw Error(e.getShaderInfoLog(t)??`shader`);e.attachShader(r,t)}if(e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS)&&!e.isContextLost())throw Error(e.getProgramInfoLog(r)??`program`);let i=new Map;return{use:()=>e.useProgram(r),at:t=>(i.has(t)||i.set(t,e.getUniformLocation(r,t)),i.get(t))}}async function _(e,t=3){try{let t=await fetch(e);if(!t.ok)throw Error(`${t.status} ${e}`);return await createImageBitmap(await t.blob(),{premultiplyAlpha:`premultiply`,colorSpaceConversion:`none`})}catch(n){if(t<2)throw n;return await new Promise(e=>setTimeout(e,500)),_(e,t-1)}}function v(n,r,a,v){let y=n.querySelector(`canvas`),b=new URLSearchParams(location.search).has(`hold`),x=y.getContext(`webgl2`,{alpha:!1,antialias:!1,powerPreference:`high-performance`,failIfMajorPerformanceCaveat:!b});if(!x)return null;let S=!matchMedia(t).matches,C,w,T,E;try{C=g(x,o,s),w=g(x,c,l),T=g(x,u,d),E=g(x,u,i)}catch{return null}let D=(e,t)=>{let n=[],r=[];for(let r=0;r<=t;r++)for(let i=0;i<=e;i++)n.push(i/e*2-1,r/t);for(let n=0;n<t;n++)for(let t=0;t<e;t++){let i=n*(e+1)+t,a=i+e+1;r.push(i,a,i+1,i+1,a,a+1)}let i=x.createVertexArray();return x.bindVertexArray(i),x.bindBuffer(x.ARRAY_BUFFER,x.createBuffer()),x.bufferData(x.ARRAY_BUFFER,new Float32Array(n),x.STATIC_DRAW),x.enableVertexAttribArray(0),x.vertexAttribPointer(0,2,x.FLOAT,!1,0,0),x.bindBuffer(x.ELEMENT_ARRAY_BUFFER,x.createBuffer()),x.bufferData(x.ELEMENT_ARRAY_BUFFER,new Uint16Array(r),x.STATIC_DRAW),{draw:()=>{x.bindVertexArray(i),x.drawElements(x.TRIANGLES,r.length,x.UNSIGNED_SHORT,0)}}},ee=D(96,40),O=D(2,1),k=x.getExtension(`EXT_texture_filter_anisotropic`);x.pixelStorei(x.UNPACK_COLORSPACE_CONVERSION_WEBGL,x.NONE);let A=(e,t)=>{let n=x.createTexture();x.bindTexture(x.TEXTURE_2D,n);for(let e of[x.TEXTURE_WRAP_S,x.TEXTURE_WRAP_T])x.texParameteri(x.TEXTURE_2D,e,x.CLAMP_TO_EDGE);return x.texParameteri(x.TEXTURE_2D,x.TEXTURE_MAG_FILTER,x.LINEAR),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_MIN_FILTER,t?x.LINEAR_MIPMAP_LINEAR:x.LINEAR),e&&x.texImage2D(x.TEXTURE_2D,0,x.RGBA8,x.RGBA,x.UNSIGNED_BYTE,e),e&&t&&(x.generateMipmap(x.TEXTURE_2D),k&&x.texParameterf(x.TEXTURE_2D,k.TEXTURE_MAX_ANISOTROPY_EXT,8)),n},j=e=>{let t=A(null,!1);return x.texImage2D(x.TEXTURE_2D,0,x.R16F,e.length,1,0,x.RED,x.FLOAT,new Float32Array(e)),t};{let e=x.createTexture(),t=x.createFramebuffer();x.activeTexture(x.TEXTURE3),x.bindTexture(x.TEXTURE_2D,e),x.texImage2D(x.TEXTURE_2D,0,x.RGBA8,512,512,0,x.RGBA,x.UNSIGNED_BYTE,null),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_MIN_FILTER,x.LINEAR),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_MAG_FILTER,x.LINEAR),x.bindFramebuffer(x.FRAMEBUFFER,t),x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,e,0),x.viewport(0,0,512,512),E.use(),O.draw(),x.bindFramebuffer(x.FRAMEBUFFER,null),x.deleteFramebuffer(t),T.use(),x.uniform1i(T.at(`uCloud`),3),x.activeTexture(x.TEXTURE0)}let M=new Map,N=e=>{if(!M.has(e)){let t=r[e],n=+!S,i=Promise.all([_(t.wing.src[n]),_(t.gown.src[n]),_(t.gown.depth)]);M.set(e,i.then(([e,n,r])=>({look:t,wing:A(e,!0),gown:A(n,!0),depth:A(r,!1),foot:j(t.gown.foot)}))),M.get(e).catch(()=>M.delete(e))}return M.get(e)},P=e=>{for(let[t,n]of M)e.includes(t)||(M.delete(t),n.then(e=>[e.wing,e.gown,e.depth,e.foot].forEach(e=>x.deleteTexture(e))))},F={open:0,light:0,rise:1.34,leave:0,flow:1},I={x:0,y:0,tx:0,ty:0,near:0,tnear:0},L=Array.from({length:6},()=>({x:0,z:0,born:-99,power:0})),R=0,z=null,B=0,V=0,H=0,U=-1.5,W=0,G=0,te=!0,K=!1,q=1,J=-.5,Y=0,X=null,ne=(e,t,n)=>{F.flow<.5||(L[R]={x:e,z:t,born:V,power:n},R=(R+1)%L.length)},re=(getComputedStyle(document.body).backgroundColor.match(/[\d.]+/g)??[]).slice(0,3).map(e=>Number(e)/255),ie=e=>(re.length===3?re:p).map(e),ae=n.querySelector(`h1`),oe=-.19,Z=()=>{ae&&(oe=e.utils.clamp(-.3,.1,1.035-2*(ae.offsetTop/y.clientHeight)));let t=Math.min(devicePixelRatio||1,S?2:1.75)*q,n=Math.round(y.clientWidth*t),r=Math.round(y.clientHeight*t);(y.width!==n||y.height!==r)&&(y.width=n,y.height=r)};function Q(){if(!z||x.isContextLost())return;let e=x,{look:t}=z,n=y.width,r=y.height,i=n/r,o=i<.86,s=!o&&i<1.35,c=o?oe:-.665,l=(o?(.82-c)/2:s?.66:.745)*(t.scale??1),u=1.02,d=m-F.leave*1.5,h=l*m,g=c+h/m*u,_=[I.x*(o?.05:.2),u+I.y*.07+F.leave*.12,d,h],v=[I.x*.9,I.y*.9,I.near,F.light],b=t.tone,S=t=>{t.use(),e.uniform4f(t.at(`uCam`),..._),e.uniform2f(t.at(`uFrame`),i,g),e.uniform2f(t.at(`uView`),n,r),e.uniform1f(t.at(`uTime`),V),e.uniform4f(t.at(`uLight`),...v),e.uniform3f(t.at(`uTone`),...b),e.uniform4fv(t.at(`uRing`),L.flatMap(e=>[e.x,e.z,V-e.born,V-e.born<5?e.power:0]))},E=(t,n)=>{e.activeTexture(e.TEXTURE0+t),e.bindTexture(e.TEXTURE_2D,n)},D=t=>{e.uniform1f(T.at(`uLayer`),t),O.draw()};e.viewport(0,0,n,r),e.disable(e.DEPTH_TEST),e.disable(e.BLEND),S(T),e.uniform3f(T.at(`uPaper`),...ie((e,t)=>p[t]+(e-p[t])*F.leave)),e.uniform1f(T.at(`uLeave`),F.leave),D(0),e.enable(e.BLEND);let k=t.span*(o?t.tall??1:1),A=k*t.wing.h/t.wing.w,j=I.x*.1,M=U,N=[M+I.x*.1,M-I.x*.1,W+t.curl,W+t.curl];S(C),E(0,z.wing),E(1,z.gown),e.uniform1i(C.at(`uTex`),0),e.uniform1i(C.at(`uGown`),1),e.uniform4f(C.at(`uBody`),k/2,A,t.lift,t.deep),e.uniform4f(C.at(`uFold`),...N),e.uniform3f(C.at(`uPose`),t.hinge,-I.y*.06,j),e.uniform1f(C.at(`uKind`),f[t.kind]),e.uniform1f(C.at(`uLife`),a?0:V),e.uniform1f(C.at(`uTurn`),a?0:V*.012),e.uniform1f(C.at(`uGain`),t.gain),e.uniform3f(C.at(`uTint`),...t.tint??[1,1,1]);let P=h/d,R=t.gown.w/t.gown.h,B=2/(t.gown.top?1-t.gown.top:1);e.uniform4f(C.at(`uGownBox`),-_[0]*P/i,(-t.gown.sink*B-_[1])*P+g,B*R*P/i,B*P);let H=(t,n)=>{e.uniform1f(C.at(`uMirror`),t),e.uniform1f(C.at(`uGlow`),n),ee.draw()};e.blendFunc(e.ONE,e.ONE),H(1,.2),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_COLOR),H(-1,0),H(1,0),S(T),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.enable(e.SCISSOR_TEST),e.scissor(0,0,n,Math.round(r*.74)),D(2);let G=n=>{S(w),E(0,z.gown),E(1,z.depth),E(2,z.foot),e.uniform1i(w.at(`uGown`),0),e.uniform1i(w.at(`uDepth`),1),e.uniform1i(w.at(`uFoot`),2),e.uniform4f(w.at(`uGownAt`),B*R/2,B,t.gown.sink*B,.9),e.uniform2f(w.at(`uTexel`),1/512,1/(512/R)),e.uniform1f(w.at(`uMirror`),n),e.uniform1f(w.at(`uGain`),t.gown.gain??1),e.uniform1f(w.at(`uRise`),F.rise),O.draw()};e.disable(e.SCISSOR_TEST),G(-1),S(T),e.blendFunc(e.ONE,e.ONE),D(1),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),G(1),S(T),e.enable(e.SCISSOR_TEST),e.scissor(0,0,n,Math.round(r*.4)),D(3),e.disable(e.SCISSOR_TEST),S(T),D(4)}let se=()=>{let e=z.look,t=a?0:Math.sin(V*e.beat[1])*e.beat[0];return-1.5+(e.rest+t+1.5)*F.open*(1-.9*F.leave)},$=null,ce=!1,le=()=>{let e=J/Y;if(J=Y=0,!(e<(ce?.05:.026))){if(q<=.55&&e>.08)b||v.slow();else{if($&&e<.05&&e>$.each*.88)q=$.quality,ce=!0;else if(q>.55)$={each:e,quality:q},q=e>.07?.52:Math.max(.52,q*.8);else return;Z(),Q(),J=-.3}}};function ue(t){if(K)return;G=requestAnimationFrame(ue);let n=(t-(H||t))/1e3,r=Math.min(.05,n);if(H=t,!z)return;V+=r*F.flow;let i=1-Math.exp(-r*3.2);I.x+=(I.tx-I.x)*i,I.y+=(I.ty-I.y)*i,I.near+=(I.tnear-I.near)*i;let a=se(),o=r?(a-U)/r:0;U=a,W+=(e.utils.clamp(-.9,.9,-o*.34)-W)*(1-Math.exp(-r*9)),Math.random()<r*.16*F.flow&&ne((Math.random()-.5)*2.6,Math.random()*1.3+.25,.32),Q(),(J+=Math.min(.5,n))>0&&Y++,J>1.2&&le()}let de=()=>{G||K||!te||document.hidden||(H=0,J=-.5,Y=0,a?Q():G=requestAnimationFrame(ue))},et=()=>{cancelAnimationFrame(G),G=0},tt=e=>{if(e.pointerType===`touch`)return;let t=y.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*2-1,r=1-(e.clientY-t.top)/t.height*2;if(r<-.5&&Math.hypot(e.movementX,e.movementY)>14&&V-L[(R+5)%6].born>.28){let e=t.width/t.height;ne(n*e*1.5,(-.5-r)*3,.5)}I.tx=n,I.ty=r,I.tnear=1},nt=()=>{I.tx=I.ty=I.tnear=0},rt=t=>{t.gamma!=null&&t.beta!=null&&(I.tx=e.utils.clamp(-1,1,t.gamma/28),I.ty=e.utils.clamp(-1,1,(t.beta-48)/40),I.tnear=.5)},it=()=>document.hidden?et():de(),at=new IntersectionObserver(([e])=>{(te=!!e?.isIntersecting)?de():et()}),ot=new ResizeObserver(()=>{Z(),Q()});return y.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),K||v.lost()}),at.observe(n),ot.observe(y),document.addEventListener(`visibilitychange`,it),a||(n.addEventListener(`pointermove`,tt,{passive:!0}),n.addEventListener(`pointerleave`,nt),S&&addEventListener(`deviceorientation`,rt)),Z(),{show:async function(t,n=!1,i){let o=await N(t).catch(()=>null);if(!o||K)return!1;let s=()=>{z=o,B=t,W=0,P([t,(t+1)%r.length]),Object.assign(F,{rise:1.34})};return X?.kill(),a||i?.()?(s(),V=3,Object.assign(F,{open:1,light:1,rise:-.1}),U=se(),v.stands(t,n),Z(),Q(),`lit`):(X=e.timeline(),n||(v.going(),X.to(F,{open:0,duration:1,ease:`sine.inOut`},0).to(F,{light:0,duration:.58,ease:`power1.in`},.46)),X.call(()=>{s(),U=-1.5,v.stands(t,n)},void 0,n?0:`>`).to(F,{light:1,duration:.5,ease:`none`},`>`).to(F,{rise:-.1,duration:2.1,ease:`power2.out`},`<.05`).to(F,{open:1,duration:3.1,ease:h},`<.1`).call(()=>ne(0,.55,.7),void 0,`<.3`),`dark`)},index:()=>B,look:()=>z?.look,prepare:e=>void N(e).catch(()=>{}),leave:e=>{F.leave=e,a&&Q()},still:t=>{e.to(F,{flow:+!t,duration:.9,ease:`power2.out`})},hold:(e,t={},n={})=>{et(),V=e,Object.assign(F,{open:1,light:1,rise:-.1,leave:0},t),Object.assign(I,{x:0,y:0,near:0},n),W=0,U=se(),Z(),Q()},close:()=>{K=!0,et(),X?.kill(),at.disconnect(),ot.disconnect(),document.removeEventListener(`visibilitychange`,it),removeEventListener(`deviceorientation`,rt),n.removeEventListener(`pointermove`,tt),n.removeEventListener(`pointerleave`,nt),x.getExtension(`WEBGL_lose_context`)?.loseContext()}}}var y=9,b=null,x=0;function S(){b?.(),b=null}function C(t){S();let n=matchMedia(`(prefers-reduced-motion: reduce)`).matches,r=JSON.parse(t.querySelector(`[data-cast]`).textContent),i=t.querySelector(`[data-stage]`),a=[...t.querySelectorAll(`[data-actor]`)],o=t.querySelector(`[data-beats]`),s=[...t.querySelectorAll(`[data-beat]`)],c=t.querySelector(`[data-hold]`),l=e=>e?[...e.querySelectorAll(`.cut > span`)]:[],u=n,d=null,f=-1,p=0,m=!0,h=null,g=()=>{a[0]?.removeAttribute(`data-first`),e.to(l(a[f]),{yPercent:-112,duration:.5,ease:`power2.in`,stagger:.03,overwrite:!0})},_=e=>{f=e,a.forEach((t,n)=>{let r=n===e;t.toggleAttribute(`data-on`,r),r?t.removeAttribute(`aria-hidden`):t.setAttribute(`aria-hidden`,`true`),t.querySelectorAll(`a`).forEach(e=>{e.tabIndex=r?0:-1})}),s.forEach((t,n)=>n===e?t.setAttribute(`aria-current`,`true`):t.removeAttribute(`aria-current`))},w=(t,r)=>{_(t),n||(r||e.fromTo(l(a[t]),{yPercent:112},{yPercent:0,duration:1.2,ease:`power3.out`,stagger:.07,delay:.6,overwrite:!0}),T())},T=()=>{d?.kill();let t=s[f];u||!t||r.length<2||(d=e.fromTo(t,{"--run":0},{"--run":1,duration:y,ease:`none`,onComplete:()=>j((f+1)%r.length)}),(!m||document.hidden)&&d.pause())},E=()=>{t.removeAttribute(`data-live`),t.setAttribute(`data-still`,``),o.hidden=!0,f>=0&&(_(0),e.set(l(a[0]),{yPercent:0,overwrite:!0}))},D=()=>{E(),d?.kill(),h?.close(),h=null},ee=()=>{D();let e=t.querySelector(`canvas`);e.replaceWith(e.cloneNode()),x++<2&&setTimeout(()=>t.isConnected&&C(t),1200)},O=()=>Number(getComputedStyle(t.querySelector(`.opening__still`)).opacity)>.02,k=()=>{let n=e.utils.clamp(0,1,(scrollY-t.offsetTop)/Math.max(1,t.offsetHeight-innerHeight));h?.leave(n*n*(3-2*n)),t.style.setProperty(`--gone`,n.toFixed(4)),t.toggleAttribute(`data-gone`,n>.5),p=n},A=e=>{p>.25&&e.target.matches(`:focus-visible`)&&scrollTo({top:t.offsetTop})};if(n||(addEventListener(`scroll`,k,{passive:!0}),t.addEventListener(`focusin`,A)),b=()=>{removeEventListener(`scroll`,k),t.removeEventListener(`focusin`,A)},navigator.connection?.saveData||(h=v(i,r,n,{going:g,stands:w,lost:ee,slow:D}),n||k(),!h)){E();return}let j=e=>{d?.kill(),s.forEach((t,n)=>t.toggleAttribute(`data-coming`,n===e)),h?.show(e).then(t=>{s[e]?.removeAttribute(`data-coming`),t?h?.prepare((e+1)%r.length):T()})};h.show(0,!0,O).then(e=>{h&&(e?(t.setAttribute(`data-live`,e===`lit`&&!n?`softly`:``),t.removeAttribute(`data-still`),o.hidden=r.length<2,c.hidden=n,setTimeout(()=>{m&&r[1]&&h?.prepare(1)},1500)):D())});let M=e=>{let t=e.target,n=t.closest(`[data-beat]`);if(n){let e=Number(n.dataset.beat);e!==f&&j(e)}else t.closest(`[data-hold]`)&&(u=!u,c.setAttribute(`aria-pressed`,String(u)),h?.still(u),u?d?.pause():T())},N=0,P=0,F=e=>{N=e.touches[0].clientX,P=e.touches[0].clientY},I=e=>{let t=e.changedTouches[0].clientX-N,n=e.changedTouches[0].clientY-P;Math.abs(t)>54&&Math.abs(t)>Math.abs(n)*1.8&&j((f+(t<0?1:r.length-1))%r.length)},L=new IntersectionObserver(([e])=>{m=!!e?.isIntersecting,d&&(m&&!u?d.resume():d.pause())},{threshold:.35}),R=()=>{d&&(document.hidden||u?d.pause():d.resume())};t.addEventListener(`click`,M),t.addEventListener(`touchstart`,F,{passive:!0}),t.addEventListener(`touchend`,I,{passive:!0}),document.addEventListener(`visibilitychange`,R),n||L.observe(t),new URLSearchParams(location.search).has(`hold`)&&Object.assign(window,{__stage:h});let z=b;b=()=>{z(),d?.kill(),L.disconnect(),document.removeEventListener(`visibilitychange`,R),t.removeEventListener(`click`,M),t.removeEventListener(`touchstart`,F),t.removeEventListener(`touchend`,I),h?.close(),h=null}}export{S as closeOpening,C as opening};