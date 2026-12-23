// Cloth under a lamp the visitor holds. The photograph already carries the official mark, stitched, printed, pressed or
// woven in; here its own fixed light is evened out and a low, warm lamp is moved across it, so thread and grain catch it.

const VERT = `#version 300 es
in vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;
const FRAG = `#version 300 es
precision highp float;
uniform sampler2D tA,tB;uniform vec2 uRes,uL;uniform vec4 uFit;uniform float uMix,uOn;uniform vec2 uG;out vec4 o;
float lum(vec3 c){return dot(c,vec3(.3,.59,.11));}
vec3 lit(sampler2D t,vec2 uv,vec2 s,float gloss){
  vec2 px=1./vec2(textureSize(t,0));
  vec3 c=texture(t,uv).rgb;c*=c;
  vec3 b=textureLod(t,uv,6.2).rgb;float lo=max(lum(b*b),.0015);
  vec3 g0=textureLod(t,vec2(.5),20.).rgb;float av=max(lum(g0*g0),.004);
  vec3 flatc=c*pow(av/lo,.62);
  float e=1.6;
  float x=lum(textureLod(t,uv+vec2(e,0.)*px,.6).rgb)-lum(textureLod(t,uv-vec2(e,0.)*px,.6).rgb);
  float y=lum(textureLod(t,uv+vec2(0.,e)*px,.6).rgb)-lum(textureLod(t,uv-vec2(0.,e)*px,.6).rgb);
  vec3 N=normalize(vec3(-x,-y,.16+.5*sqrt(lo)));
  vec2 d=(uL-s)/uRes.y;float r=length(d);
  vec3 L=normalize(vec3(d,.24));
  float dif=max(dot(N,L),0.);
  float pool=1./(1.+pow(r/.52,2.4));
  float sp=pow(max(dot(normalize(L+vec3(0.,0.,1.)),N),0.),46.)*gloss;
  vec3 lamp=vec3(1.,.86,.66);
  vec3 col=flatc*(vec3(.115,.13,.16)+lamp*dif*pool*3.6)+lamp*sp*pool*(.25+2.2*sqrt(lum(flatc)));
  return mix(c,col,uOn);
}
void main(){
  vec2 s=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y);
  vec2 uv=(s-uFit.xy)/uFit.zw;
  float r=length(s-uL)/length(uRes);
  float m=uMix<=0.?0.:uMix>=1.?1.:1.-smoothstep(uMix*1.35-.22,uMix*1.35,r);
  vec3 c=vec3(0.);
  if(m<1.)c+=lit(tA,uv,s,uG.x)*(1.-m);
  if(m>0.)c+=lit(tB,uv,s,uG.y)*m;
  if(m>0.&&m<1.)c+=vec3(1.,.8,.5)*m*(1.-m)*.5;
  c=sqrt(max(c,0.));c/=1.+max(max(c.r,max(c.g,c.b))-1.,0.)*.8;
  c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/200.;
  o=vec4(c,1.);
}`;

export type Lamp = { set: (img: HTMLImageElement, gloss: number) => void; draw: (w: number, h: number, dpr: number, lx: number, ly: number, dt: number) => boolean; free: () => void };

export function createLamp(canvas: HTMLCanvasElement): Lamp | null {
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, powerPreference: "high-performance" });
  if (!gl) return null;
  const sh = (t: number, src: string) => {
    const s = gl.createShader(t)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      console.warn("NOMAD lamp:", gl.getShaderInfoLog(s));
      return null;
    }
    return s;
  };
  const v = sh(gl.VERTEX_SHADER, VERT);
  const f = sh(gl.FRAGMENT_SHADER, FRAG);
  if (!v || !f) return null;
  const prog = gl.createProgram()!;
  gl.attachShader(prog, v);
  gl.attachShader(prog, f);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(prog, "p");
  gl.enableVertexAttribArray(a);
  gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  const U = (n: string) => gl.getUniformLocation(prog, n);
  const u = { res: U("uRes"), l: U("uL"), fit: U("uFit"), mix: U("uMix"), on: U("uOn"), g: U("uG") };
  gl.uniform1i(U("tA"), 0);
  gl.uniform1i(U("tB"), 1);
  let cur: { t: WebGLTexture; g: number; r: number } | null = null;
  let next: { t: WebGLTexture; g: number; r: number } | null = null;
  let m = 0;
  let on = 0;
  const upload = (img: HTMLImageElement) => {
    const t = gl.createTexture()!;
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return t;
  };
  return {
    set(img, gloss) {
      const it = { t: upload(img), g: gloss, r: img.naturalWidth / img.naturalHeight };
      if (!cur) cur = it;
      else {
        if (next) {
          gl.deleteTexture(cur.t);
          cur = next;
        }
        next = it;
        m = 0;
      }
    },
    draw(w, h, dpr, lx, ly, dt) {
      if (!cur) return false;
      const W = Math.round(w * dpr);
      const H = Math.round(h * dpr);
      if (canvas.width !== W || canvas.height !== H) {
        canvas.width = W;
        canvas.height = H;
      }
      on = Math.min(1, on + dt / 1.1);
      if (next) {
        m += dt / 1.05;
        if (m >= 1) {
          gl.deleteTexture(cur.t);
          cur = next;
          next = null;
          m = 0;
        }
      }
      gl.viewport(0, 0, W, H);
      const ih = Math.max(H, W / cur.r);
      const iw = ih * cur.r;
      gl.uniform2f(u.res, W, H);
      gl.uniform2f(u.l, lx * dpr, ly * dpr);
      gl.uniform4f(u.fit, (W - iw) / 2, (H - ih) / 2, iw, ih);
      gl.uniform1f(u.mix, m * m * (3 - 2 * m));
      gl.uniform1f(u.on, on * on * (3 - 2 * on));
      gl.uniform2f(u.g, cur.g, next?.g ?? 0);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, cur.t);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, (next ?? cur).t);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      return true;
    },
    free() {
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
