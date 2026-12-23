import{t as e}from"./gsap.BC-tJYOx.js";var t=`(min-width: 700px) and (min-height: 700px)`,n=`
uniform vec4 uCam;    // x, height, distance, focal length
uniform vec2 uFrame;  // width over height, vertical shift of the lens
vec4 see(vec3 p) { float w = uCam.z - p.z; return vec4(uCam.w * (p.x - uCam.x) / uFrame.x, uCam.w * (p.y - uCam.y) + uFrame.y * w, 0.0, w); }
`,r=`
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float veil(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float drift(vec2 p) { float a = .5, s = 0.; for (int i = 0; i < 5; i++) { s += a * veil(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 7.3; a *= .5; } return s; }
`,i=`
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
`,a=`#version 300 es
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
}`,o=`#version 300 es
precision highp float;
in vec2 vUv; in vec3 vNormal; in vec3 vWorld; out vec4 o;
uniform sampler2D uTex, uGown;
uniform vec4 uGownBox;                  // where the gown is on the screen, for the shade it throws: centre x, bottom y, width, height
uniform vec4 uLight;                    // pointer x, y, how much of it, how bright the stage is
uniform vec2 uView; uniform vec3 uTint; uniform float uGain, uMirror, uTurn, uGlow, uKind, uLife;
${n}${r}${i}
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
}`,s=`#version 300 es
precision highp float;
layout(location = 0) in vec2 aPos;
uniform vec4 uGownAt;                   // half width, height, how far the picture's foot sinks, extra room below for the reflection
${n}
out vec2 vUv;
void main() {
  float y = mix(uGownAt.y - uGownAt.z, -uGownAt.z - uGownAt.w, aPos.y);
  vUv = vec2(aPos.x * .5 + .5, (uGownAt.y - uGownAt.z - y) / uGownAt.y);
  gl_Position = see(vec3(aPos.x * uGownAt.x, y, 0.));
}`,c=`#version 300 es
precision highp float;
in vec2 vUv; out vec4 o;
uniform sampler2D uGown, uDepth, uFoot;
uniform vec4 uLight; uniform vec2 uView, uTexel; uniform float uMirror, uGain, uRise;
uniform vec3 uTone;
${n}${r}${i}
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
}`,l=`#version 300 es
precision highp float; layout(location = 0) in vec2 aPos; out vec2 vN; void main() { vN = vec2(aPos.x, aPos.y * 2. - 1.); gl_Position = vec4(vN, 0., 1.); }`,u=`#version 300 es
precision highp float;
in vec2 vN; out vec4 o;
uniform float uLayer; uniform vec3 uTone, uPaper; uniform vec4 uLight; uniform vec2 uView; uniform float uLeave;
${n}${r}${i}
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
}`,d={wings:0,bell:1,bloom:2,disc:3},f=[10/255,6/255,8/255],p=7,m=e=>1-(1-e*e*(3-2*e))**2.2;function h(e,t,n){let r=e.createProgram();for(let[i,a]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let t=e.createShader(i);if(e.shaderSource(t,a),e.compileShader(t),!e.getShaderParameter(t,e.COMPILE_STATUS)&&!e.isContextLost())throw Error(e.getShaderInfoLog(t)??`shader`);e.attachShader(r,t)}if(e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS)&&!e.isContextLost())throw Error(e.getProgramInfoLog(r)??`program`);let i=new Map;return{use:()=>e.useProgram(r),at:t=>(i.has(t)||i.set(t,e.getUniformLocation(r,t)),i.get(t))}}async function g(e){let t=await fetch(e);if(!t.ok)throw Error(`${t.status} ${e}`);return createImageBitmap(await t.blob(),{premultiplyAlpha:`premultiply`,colorSpaceConversion:`none`})}function _(n,r,i,_){let v=n.querySelector(`canvas`),y=new URLSearchParams(location.search).has(`hold`),b=v.getContext(`webgl2`,{alpha:!1,antialias:!0,powerPreference:`high-performance`,failIfMajorPerformanceCaveat:!y});if(!b)return null;let x=!matchMedia(t).matches,S,C,w;try{S=h(b,a,o),C=h(b,s,c),w=h(b,l,u)}catch{return null}let T=(e,t)=>{let n=[],r=[];for(let r=0;r<=t;r++)for(let i=0;i<=e;i++)n.push(i/e*2-1,r/t);for(let n=0;n<t;n++)for(let t=0;t<e;t++){let i=n*(e+1)+t,a=i+e+1;r.push(i,a,i+1,i+1,a,a+1)}let i=b.createVertexArray();return b.bindVertexArray(i),b.bindBuffer(b.ARRAY_BUFFER,b.createBuffer()),b.bufferData(b.ARRAY_BUFFER,new Float32Array(n),b.STATIC_DRAW),b.enableVertexAttribArray(0),b.vertexAttribPointer(0,2,b.FLOAT,!1,0,0),b.bindBuffer(b.ELEMENT_ARRAY_BUFFER,b.createBuffer()),b.bufferData(b.ELEMENT_ARRAY_BUFFER,new Uint16Array(r),b.STATIC_DRAW),{draw:()=>{b.bindVertexArray(i),b.drawElements(b.TRIANGLES,r.length,b.UNSIGNED_SHORT,0)}}},E=T(96,40),D=T(2,1),O=b.getExtension(`EXT_texture_filter_anisotropic`);b.pixelStorei(b.UNPACK_COLORSPACE_CONVERSION_WEBGL,b.NONE);let k=(e,t)=>{let n=b.createTexture();b.bindTexture(b.TEXTURE_2D,n);for(let e of[b.TEXTURE_WRAP_S,b.TEXTURE_WRAP_T])b.texParameteri(b.TEXTURE_2D,e,b.CLAMP_TO_EDGE);return b.texParameteri(b.TEXTURE_2D,b.TEXTURE_MAG_FILTER,b.LINEAR),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_MIN_FILTER,t?b.LINEAR_MIPMAP_LINEAR:b.LINEAR),e&&b.texImage2D(b.TEXTURE_2D,0,b.RGBA8,b.RGBA,b.UNSIGNED_BYTE,e),e&&t&&(b.generateMipmap(b.TEXTURE_2D),O&&b.texParameterf(b.TEXTURE_2D,O.TEXTURE_MAX_ANISOTROPY_EXT,8)),n},A=e=>{let t=k(null,!1);return b.texImage2D(b.TEXTURE_2D,0,b.R16F,e.length,1,0,b.RED,b.FLOAT,new Float32Array(e)),t},j=new Map,M=e=>{if(!j.has(e)){let t=r[e],n=+!x,i=Promise.all([g(t.wing.src[n]),g(t.gown.src[n]),g(t.gown.depth)]);j.set(e,i.then(([e,n,r])=>({look:t,wing:k(e,!0),gown:k(n,!0),depth:k(r,!1),foot:A(t.gown.foot)}))),j.get(e).catch(()=>j.delete(e))}return j.get(e)},N=e=>{for(let[t,n]of j)e.includes(t)||(j.delete(t),n.then(e=>[e.wing,e.gown,e.depth,e.foot].forEach(e=>b.deleteTexture(e))))},P={open:0,light:0,rise:1.34,leave:0,flow:1},F={x:0,y:0,tx:0,ty:0,near:0,tnear:0},I=Array.from({length:6},()=>({x:0,z:0,born:-99,power:0})),L=0,R=null,z=0,B=0,V=0,H=-1.5,U=0,W=0,G=!0,K=!1,q=1,J=-.5,Y=0,X=null,ee=(e,t,n)=>{P.flow<.5||(I[L]={x:e,z:t,born:B,power:n},L=(L+1)%I.length)},te=(getComputedStyle(document.body).backgroundColor.match(/[\d.]+/g)??[]).slice(0,3).map(e=>Number(e)/255),ne=e=>(te.length===3?te:f).map(e),re=n.querySelector(`h1`),ie=-.19,Z=()=>{re&&(ie=e.utils.clamp(-.3,.1,1.035-2*(re.offsetTop/v.clientHeight)));let t=Math.min(devicePixelRatio||1,x?2:1.75)*q,n=Math.round(v.clientWidth*t),r=Math.round(v.clientHeight*t);(v.width!==n||v.height!==r)&&(v.width=n,v.height=r)};function Q(){if(!R||b.isContextLost())return;let e=b,{look:t}=R,n=v.width,r=v.height,a=n/r,o=a<.86,s=!o&&a<1.35,c=o?ie:-.665,l=(o?(.82-c)/2:s?.66:.745)*(t.scale??1),u=1.02,m=p-P.leave*1.5,h=l*p,g=c+h/p*u,_=[F.x*(o?.05:.2),u+F.y*.07+P.leave*.12,m,h],y=[F.x*.9,F.y*.9,F.near,P.light],x=t.tone,T=t=>{t.use(),e.uniform4f(t.at(`uCam`),..._),e.uniform2f(t.at(`uFrame`),a,g),e.uniform2f(t.at(`uView`),n,r),e.uniform1f(t.at(`uTime`),B),e.uniform4f(t.at(`uLight`),...y),e.uniform3f(t.at(`uTone`),...x),e.uniform4fv(t.at(`uRing`),I.flatMap(e=>[e.x,e.z,B-e.born,B-e.born<5?e.power:0]))},O=(t,n)=>{e.activeTexture(e.TEXTURE0+t),e.bindTexture(e.TEXTURE_2D,n)},k=t=>{e.uniform1f(w.at(`uLayer`),t),D.draw()};e.viewport(0,0,n,r),e.disable(e.DEPTH_TEST),e.disable(e.BLEND),T(w),e.uniform3f(w.at(`uPaper`),...ne((e,t)=>f[t]+(e-f[t])*P.leave)),e.uniform1f(w.at(`uLeave`),P.leave),k(0),e.enable(e.BLEND);let A=t.span*(o?t.tall??1:1),j=A*t.wing.h/t.wing.w,M=F.x*.1,N=H,L=[N+F.x*.1,N-F.x*.1,U+t.curl,U+t.curl];T(S),O(0,R.wing),O(1,R.gown),e.uniform1i(S.at(`uTex`),0),e.uniform1i(S.at(`uGown`),1),e.uniform4f(S.at(`uBody`),A/2,j,t.lift,t.deep),e.uniform4f(S.at(`uFold`),...L),e.uniform3f(S.at(`uPose`),t.hinge,-F.y*.06,M),e.uniform1f(S.at(`uKind`),d[t.kind]),e.uniform1f(S.at(`uLife`),i?0:B),e.uniform1f(S.at(`uTurn`),i?0:B*.012),e.uniform1f(S.at(`uGain`),t.gain),e.uniform3f(S.at(`uTint`),...t.tint??[1,1,1]);let z=h/m,V=t.gown.w/t.gown.h,W=2/(t.gown.top?1-t.gown.top:1);e.uniform4f(S.at(`uGownBox`),-_[0]*z/a,(-t.gown.sink*W-_[1])*z+g,W*V*z/a,W*z);let G=(t,n)=>{e.uniform1f(S.at(`uMirror`),t),e.uniform1f(S.at(`uGlow`),n),E.draw()};e.blendFunc(e.ONE,e.ONE),G(1,.2),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_COLOR),G(-1,0),G(1,0),T(w),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.enable(e.SCISSOR_TEST),e.scissor(0,0,n,Math.round(r*.74)),k(2);let K=n=>{T(C),O(0,R.gown),O(1,R.depth),O(2,R.foot),e.uniform1i(C.at(`uGown`),0),e.uniform1i(C.at(`uDepth`),1),e.uniform1i(C.at(`uFoot`),2),e.uniform4f(C.at(`uGownAt`),W*V/2,W,t.gown.sink*W,.9),e.uniform2f(C.at(`uTexel`),1/512,1/(512/V)),e.uniform1f(C.at(`uMirror`),n),e.uniform1f(C.at(`uGain`),t.gown.gain??1),e.uniform1f(C.at(`uRise`),P.rise),D.draw()};e.disable(e.SCISSOR_TEST),K(-1),T(w),e.blendFunc(e.ONE,e.ONE),k(1),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),K(1),T(w),e.enable(e.SCISSOR_TEST),e.scissor(0,0,n,Math.round(r*.4)),k(3),e.disable(e.SCISSOR_TEST),T(w),k(4)}let ae=()=>{let e=R.look,t=i?0:Math.sin(B*e.beat[1])*e.beat[0];return-1.5+(e.rest+t+1.5)*P.open*(1-.9*P.leave)},oe=()=>{let e=J/Y;J=Y=0,e<.026||(q>.55?(q=e>.07?.52:Math.max(.52,q*.8),Z(),Q(),J=-.3):e>.08&&!y&&_.slow())};function se(t){if(K)return;W=requestAnimationFrame(se);let n=(t-(V||t))/1e3,r=Math.min(.05,n);if(V=t,!R)return;B+=r*P.flow;let i=1-Math.exp(-r*3.2);F.x+=(F.tx-F.x)*i,F.y+=(F.ty-F.y)*i,F.near+=(F.tnear-F.near)*i;let a=ae(),o=r?(a-H)/r:0;H=a,U+=(e.utils.clamp(-.9,.9,-o*.34)-U)*(1-Math.exp(-r*9)),Math.random()<r*.16*P.flow&&ee((Math.random()-.5)*2.6,Math.random()*1.3+.25,.32),Q(),(J+=Math.min(.5,n))>0&&Y++,J>1.2&&oe()}let ce=()=>{W||K||!G||document.hidden||(V=0,J=-.5,Y=0,i?Q():W=requestAnimationFrame(se))},$=()=>{cancelAnimationFrame(W),W=0},le=e=>{if(e.pointerType===`touch`)return;let t=v.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*2-1,r=1-(e.clientY-t.top)/t.height*2;if(r<-.5&&Math.hypot(e.movementX,e.movementY)>14&&B-I[(L+5)%6].born>.28){let e=t.width/t.height;ee(n*e*1.5,(-.5-r)*3,.5)}F.tx=n,F.ty=r,F.tnear=1},ue=()=>{F.tx=F.ty=F.tnear=0},de=t=>{t.gamma!=null&&t.beta!=null&&(F.tx=e.utils.clamp(-1,1,t.gamma/28),F.ty=e.utils.clamp(-1,1,(t.beta-48)/40),F.tnear=.5)},et=()=>document.hidden?$():ce(),tt=new IntersectionObserver(([e])=>{(G=!!e?.isIntersecting)?ce():$()}),nt=new ResizeObserver(()=>{Z(),Q()});return v.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),K||_.lost()}),tt.observe(n),nt.observe(v),document.addEventListener(`visibilitychange`,et),i||(n.addEventListener(`pointermove`,le,{passive:!0}),n.addEventListener(`pointerleave`,ue),x&&addEventListener(`deviceorientation`,de)),Z(),{show:async function(t,n=!1){let a=await M(t).catch(()=>null);if(!a||K)return!1;let o=()=>{R=a,z=t,U=0,N([t,(t+1)%r.length]),Object.assign(P,{rise:1.34})};return X?.kill(),i?(o(),Object.assign(P,{open:1,light:1,rise:-.1}),H=ae(),_.stands(t,n),Z(),Q(),!0):(X=e.timeline(),n||(_.going(),X.to(P,{open:0,duration:1,ease:`sine.inOut`},0).to(P,{light:0,duration:.58,ease:`power1.in`},.46)),X.call(()=>{o(),H=-1.5,_.stands(t,n)},void 0,n?0:`>`).to(P,{light:1,duration:.5,ease:`none`},`>`).to(P,{rise:-.1,duration:2.1,ease:`power2.out`},`<.05`).to(P,{open:1,duration:3.1,ease:m},`<.1`).call(()=>ee(0,.55,.7),void 0,`<.3`),!0)},index:()=>z,look:()=>R?.look,prepare:e=>void M(e).catch(()=>{}),leave:e=>{P.leave=e,i&&Q()},still:t=>{e.to(P,{flow:+!t,duration:.9,ease:`power2.out`})},hold:(e,t={},n={})=>{$(),B=e,Object.assign(P,{open:1,light:1,rise:-.1,leave:0},t),Object.assign(F,{x:0,y:0,near:0},n),U=0,H=ae(),Z(),Q()},close:()=>{K=!0,$(),X?.kill(),tt.disconnect(),nt.disconnect(),document.removeEventListener(`visibilitychange`,et),removeEventListener(`deviceorientation`,de),n.removeEventListener(`pointermove`,le),n.removeEventListener(`pointerleave`,ue),b.getExtension(`WEBGL_lose_context`)?.loseContext()}}}var v=9,y=null,b=0;function x(){y?.(),y=null}function S(t){x();let n=matchMedia(`(prefers-reduced-motion: reduce)`).matches,r=JSON.parse(t.querySelector(`[data-cast]`).textContent),i=t.querySelector(`[data-stage]`),a=[...t.querySelectorAll(`[data-actor]`)],o=t.querySelector(`[data-beats]`),s=[...t.querySelectorAll(`[data-beat]`)],c=t.querySelector(`[data-hold]`),l=e=>e?[...e.querySelectorAll(`.cut > span`)]:[],u=n,d=null,f=-1,p=()=>{e.to(l(a[f]),{yPercent:-112,duration:.5,ease:`power2.in`,stagger:.03,overwrite:!0})},m=e=>{f=e,a.forEach((t,n)=>{let r=n===e;t.toggleAttribute(`data-on`,r),r?t.removeAttribute(`aria-hidden`):t.setAttribute(`aria-hidden`,`true`),t.querySelectorAll(`a`).forEach(e=>{e.tabIndex=r?0:-1})}),s.forEach((t,n)=>n===e?t.setAttribute(`aria-current`,`true`):t.removeAttribute(`aria-current`))},h=(t,r)=>{m(t),n||(e.fromTo(l(a[t]),{yPercent:112},{yPercent:0,duration:1.2,ease:`power3.out`,stagger:.07,delay:r?.9:.6,overwrite:!0}),g())},g=()=>{d?.kill();let t=s[f];u||!t||r.length<2||(d=e.fromTo(t,{"--run":0},{"--run":1,duration:v,ease:`none`,onComplete:()=>D((f+1)%r.length)}))},C=()=>{t.removeAttribute(`data-live`),t.setAttribute(`data-still`,``),o.hidden=!0,f>0&&(m(0),e.set(l(a[0]),{yPercent:0,overwrite:!0}))},w=()=>{C(),x();let e=t.querySelector(`canvas`);e.replaceWith(e.cloneNode()),b++<2&&setTimeout(()=>t.isConnected&&S(t),1200)},T=()=>{C(),x()};!n&&!b&&e.fromTo(l(t.querySelector(`h1`)),{yPercent:112},{yPercent:0,duration:1.5,ease:`power3.out`,stagger:.12,delay:.15});let E=_(i,r,n,{going:p,stands:h,lost:w,slow:T});if(!E){C(),n||e.fromTo(l(a[0]),{yPercent:112},{yPercent:0,duration:1.2,ease:`power3.out`,stagger:.07,delay:.6});return}let D=e=>{d?.kill(),E.show(e).then(t=>{t?E.prepare((e+1)%r.length):g()})};E.show(0,!0).then(e=>{e?(t.removeAttribute(`data-still`),t.setAttribute(`data-live`,``),o.hidden=r.length<2,c.hidden=n,setTimeout(()=>r[1]&&E.prepare(1),1500)):C()});let O=e=>{let t=e.target,n=t.closest(`[data-beat]`);if(n){let e=Number(n.dataset.beat);e!==f&&D(e)}else t.closest(`[data-hold]`)&&(u=!u,c.setAttribute(`aria-pressed`,String(u)),E.still(u),u?d?.pause():g())},k=0,A=0,j=0,M=e=>{k=e.touches[0].clientX,A=e.touches[0].clientY},N=e=>{let t=e.changedTouches[0].clientX-k,n=e.changedTouches[0].clientY-A;Math.abs(t)>54&&Math.abs(t)>Math.abs(n)*1.8&&D((f+(t<0?1:r.length-1))%r.length)},P=()=>{let n=e.utils.clamp(0,1,(scrollY-t.offsetTop)/Math.max(1,t.offsetHeight-innerHeight));E.leave(n*n*(3-2*n)),t.style.setProperty(`--gone`,n.toFixed(4)),t.toggleAttribute(`data-gone`,n>.5),j=n},F=e=>{j>.25&&e.target.matches(`:focus-visible`)&&scrollTo({top:t.offsetTop})},I=new IntersectionObserver(([e])=>{d&&(e?.isIntersecting&&!u?d.resume():d.pause())},{threshold:.35}),L=()=>{d&&(document.hidden||u?d.pause():d.resume())};t.addEventListener(`click`,O),t.addEventListener(`focusin`,F),t.addEventListener(`touchstart`,M,{passive:!0}),t.addEventListener(`touchend`,N,{passive:!0}),document.addEventListener(`visibilitychange`,L),n||(addEventListener(`scroll`,P,{passive:!0}),I.observe(t),P()),new URLSearchParams(location.search).has(`hold`)&&Object.assign(window,{__stage:E}),y=()=>{d?.kill(),I.disconnect(),removeEventListener(`scroll`,P),document.removeEventListener(`visibilitychange`,L),t.removeEventListener(`click`,O),t.removeEventListener(`focusin`,F),t.removeEventListener(`touchstart`,M),t.removeEventListener(`touchend`,N),E.close()}}export{x as closeOpening,S as opening};