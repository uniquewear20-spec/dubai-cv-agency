// The opening scene, drawn by the graphics card: a desert crest at first light with the official NOMAD letters standing in
// its sky and the sun inside the O. Scrolling moves the day on: the disc in the O grows to a full eclipse, the light falls,
// stars come out, the caravan walks, and the camera goes through the O into the night.

export type Layers = { land: TexImageSource; walk: TexImageSource; word: TexImageSource; inside: TexImageSource };
/** where the parts of the photograph lie, in fractions of it */
export type PlateGeo = { ratio: number; land: [number, number, number, number]; walk: [number, number, number, number]; crest: number; slope: number; legs: number; inside: { ratio: number; focus: [number, number] } };
export type Frame = {
  w: number;
  h: number;
  dpr: number;
  t: number;
  /** left edge, top edge and size (px per unit of the letter sheet) of the wordmark */
  word: [number, number, number];
  day: number;
  ecl: number;
  zoom: number;
  /** where the O is on screen now */
  c: [number, number];
  inside: number;
  glow: number;
  walk: number;
  ptr: [number, number];
};

const VERT = `#version 300 es
in vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

const FRAG = `#version 300 es
precision highp float;
uniform vec2 uRes;uniform float uDpr,uT,uZ,uDay,uEcl,uIn,uGlow,uWalk,uCrest,uSlope,uLegs;
uniform vec4 uPlate,uLandBox,uWalkBox,uInR;uniform vec3 uWord;uniform vec2 uC,uO,uPtr;
uniform sampler2D tLand,tWalk,tWord,tIn;
out vec4 o;
const vec2 OC=vec2(568.4,120.1);
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
vec3 lin(vec3 c){return c*c;}
float ell(vec2 p,vec2 r){float k=length(p/r),g=length(p/(r*r));return k*(k-1.)/max(g,1e-5);}
float letters(vec2 q){vec2 uv=vec2((q.x+92.)/2150.,(q.y+72.)/396.);float d=(texture(tWord,clamp(uv,0.,1.)).r-.5)*48.;if(uv.x<0.||uv.x>1.||uv.y<0.||uv.y>1.)d=-24.;
  vec2 e=q-OC;return max(d,min(-ell(e,vec2(131.5,114.1)),ell(e,vec2(101.6,84.6))));}
void main(){
  vec2 s=vec2(gl_FragCoord.x,uRes.y*uDpr-gl_FragCoord.y)/uDpr;
  vec2 w=uO+(s-uC)/uZ;                       // sky, sun and letters
  float k=uWord.z;                           // px per letter unit
  vec2 R=vec2(101.6,84.6)*k;
  float far=pow(uZ,1.3);
  vec2 wl=uO+(s-uC)/far-uPtr*vec2(10.,5.);   // the land is nearer: it leaves the frame first
  // ------ sky
  float hor=uPlate.y+uCrest*uPlate.w;
  float h=clamp((hor-w.y)/uRes.y,0.,1.2);
  vec3 H=mix(mix(lin(vec3(.975,.875,.745)),lin(vec3(.98,.91,.81)),uDay),lin(vec3(.86,.45,.20)),uEcl);
  vec3 M=mix(mix(lin(vec3(.835,.70,.595)),lin(vec3(.83,.80,.76)),uDay),lin(vec3(.165,.20,.32)),uEcl);
  vec3 Z=mix(mix(lin(vec3(.345,.40,.49)),lin(vec3(.45,.56,.68)),uDay),lin(vec3(.03,.05,.105)),uEcl);
  float a1=mix(.36,.2,uEcl);
  vec3 col=mix(H,M,smoothstep(0.,a1,h));col=mix(col,Z,smoothstep(a1*.55,mix(.95,.55,uEcl),h));
  // ------ stars
  float night=smoothstep(.55,1.,uEcl);
  if(night>0.){vec2 g=w/uRes.y*70.;vec2 id=floor(g);float r=hash(id);vec2 q=fract(g)-.5-(vec2(hash(id+3.1),hash(id+7.7))-.5)*.7;float st=smoothstep(.09,.0,length(q))*step(.86,r)*(.35+.65*hash(id+1.7));st*=.75+.25*sin(uT*(1.+r*3.)+r*40.);col+=vec3(.85,.9,1.)*st*night*smoothstep(.02,.3,h)*.9;}
  // ------ the sun in the O
  vec2 e=w-uO;float d=length(e);
  float A=uGlow*mix(1.,1.35,uDay)*mix(1.,.30,uEcl);
  vec3 warm=mix(lin(vec3(1.,.80,.50)),lin(vec3(1.,.90,.72)),uDay);
  float rr=R.y;
  float hot=A*(3.4*exp(-pow(d/(rr*.30),1.2))+.80*exp(-d/(rr*1.15))+.17/(1.+pow(d/(rr*3.6),2.)));
  vec3 sun=mix(warm,vec3(1.,.935,.80),smoothstep(.6,2.6,hot))*hot;
  col+=sun;
  vec2 dr=mix(vec2(18.*k),R*1.012,smoothstep(0.,1.,uEcl));
  float de=ell(e,dr);float px=.75/(uZ*uDpr);
  float disc=1.-smoothstep(-px,px,de);
  col=mix(col,vec3(.0012,.0012,.002),disc*smoothstep(0.,.5,uGlow));
  // ------ letters, dark against the bright sky, lit once the sky is dark
  vec2 q=(w-uWord.xy)/k;float ld=letters(q);
  float aa=.8/(k*uZ*uDpr);float la=smoothstep(-aa,aa,ld);
  float near=1./(1.+pow(d/(rr*5.),2.));
  if(la>0.){
    float s1=1.6;vec2 g=vec2(letters(q+vec2(s1,0.))-letters(q-vec2(s1,0.)),letters(q+vec2(0.,s1))-letters(q-vec2(0.,s1)));g/=max(length(g),1e-4);
    vec2 L=normalize(-e+1e-4);float bev=1.-smoothstep(0.,9.,ld);
    float rim=bev*max(dot(-g,L),0.),top=bev*max(dot(-g,vec2(0.,-1.)),0.),low=bev*max(dot(g,vec2(0.,-1.)),0.);
    vec3 dk=lin(vec3(.205,.135,.095))*(1.+.5*top)+warm*rim*near*1.1*uGlow+lin(vec3(.36,.24,.17))*(1.-smoothstep(0.,.5,abs(q.y/242.-.2)))*.35;
    vec3 iv=lin(vec3(.93,.86,.75));
    vec3 lt=iv*(.30+.85*near)*(1.-.30*low)+iv*top*.25+lin(vec3(1.,.82,.56))*rim*near*1.2;
    vec3 lc=mix(dk,lt,smoothstep(.25,.8,uEcl));
    col=mix(col,lc,la);
  }
  // ------ corona and the long streak lie over the letters, as light does
  float full=smoothstep(.55,1.,uEcl);
  float ang=atan(e.y,e.x);
  float ray=.55+.45*noise(vec2(ang*3.2+7.,uT*.12))+.35*noise(vec2(ang*9.,3.-uT*.2));
  float dc=max(ell(e,R*1.02),0.);
  vec3 cor=lin(vec3(1.,.87,.66))*full*uGlow*(1.5*exp(-dc/(rr*.10))+.55*ray*exp(-dc/(rr*.62))+.16*ray*exp(-dc/(rr*2.)));
  col+=cor*(1.-disc)*mix(1.,.45,smoothstep(3.,9.,uZ));
  vec2 es=s-uC;float shim=.94+.06*sin(uT*1.7)+.03*sin(uT*4.3);
  float zf=1.-smoothstep(1.6,5.,uZ);
  float long1=1.25*exp(-abs(es.y)/1.05)*exp(-abs(es.x)/(uRes.x*.24))+.42*exp(-abs(es.y)/3.2)*exp(-abs(es.x)/(uRes.x*.12));
  float lens=exp(-abs(es.y)/(rr*.10))*exp(-abs(es.x)/(rr*.85));
  col+=mix(warm,lin(vec3(1.,.88,.7)),.4)*uGlow*shim*zf*(long1*mix(1.1,1.25,uEcl)+lens*mix(1.3,.0,smoothstep(.2,.7,uEcl)))*(1.-disc);
  // ------ the caravan, walking along the crest
  vec2 pl=(wl-uPlate.xy)/uPlate.zw;
  {vec2 f=pl+vec2(uWalk,uWalk*uSlope);float line=uWalkBox.y;
   float hc=(uCrest+uSlope*(f.x-.5))-f.y;float leg=clamp(1.-hc/uLegs,0.,1.);float ph=uWalk*330.;
   f.x+=.0032*leg*leg*sin(ph+f.x*300.);f.y+=.0007*sin(ph*2.+f.x*24.);
   vec2 v=(f-uWalkBox.xy)/uWalkBox.zw;      // read outside the ifs: at the edge of an if the card picks a wrong, blurred size
   vec4 c=texture(tWalk,clamp(v,.001,.999));
   if(v.x>0.&&v.x<1.&&v.y>0.&&v.y<1.){vec3 b=lin(c.rgb/max(c.a,.01))*mix(1.,.16,uEcl);col=mix(col,b,c.a);}}
  // ------ the land
  {vec2 v=(pl-uLandBox.xy)/uLandBox.zw;vec2 vv=clamp(v,.001,.999);
   vec4 c=texture(tLand,vv);float up=1.-texture(tLand,vv-vec2(0.,.010)).a;
   if(v.y>0.){vec3 b=lin(c.rgb/max(c.a,.01));
     float gust=noise(vec2(pl.x*26.+uT*.55,pl.y*90.))*noise(vec2(pl.x*7.+uT*.32,2.));
     vec3 day=b*mix(1.,1.22,uDay)*(.86+.14*uGlow);
     vec3 nt=b*vec3(.10,.125,.20)+lin(vec3(.10,.12,.19))*.10+lin(vec3(.9,.5,.24))*up*.30;
     col=mix(col,mix(day,nt,uEcl),c.a);
     col+=lin(vec3(.95,.74,.5))*up*c.a*gust*.55*(1.-uEcl);
   }}
  // ------ through the O
  if(uIn>0.){float mi=1.-smoothstep(-px,px,ell(e,R*1.005));vec2 a=uRes*.5+(s-uC)/mix(.66,1.,uIn);vec2 v=(a-uInR.xy)/uInR.zw;vec3 b=lin(texture(tIn,clamp(v,.002,.998)).rgb);
    float edge=exp(-max(-ell(e,R),0.)*uZ/90.)*(1.-smoothstep(.7,1.,uIn));
    b=b*smoothstep(0.,.75,uIn)+lin(vec3(1.,.8,.52))*edge*.35*uIn;col=mix(col,b,mi);}
  vec2 vg=s/uRes-.5;col*=1.-dot(vg,vg)*.28*(1.-smoothstep(.8,1.,uIn));
  col=sqrt(max(col,0.));col=col/(1.+max(max(col.r,max(col.g,col.b))-1.,0.)*.85);
  col+=(hash(gl_FragCoord.xy+fract(uT)*61.)-.5)/160.;
  o=vec4(col,1.);
}`;

export type Opening = { draw: (f: Frame) => void; free: () => void };

export function createOpening(canvas: HTMLCanvasElement, im: Layers, geo: PlateGeo): Opening | null {
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, powerPreference: "high-performance", preserveDrawingBuffer: false });
  if (!gl) return null;
  const sh = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      console.warn("NOMAD opening:", gl.getShaderInfoLog(s));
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
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = (n: string) => gl.getUniformLocation(prog, n);
  const u = Object.fromEntries(["uRes", "uDpr", "uT", "uZ", "uDay", "uEcl", "uIn", "uGlow", "uWalk", "uCrest", "uSlope", "uLegs", "uPlate", "uLandBox", "uWalkBox", "uInR", "uWord", "uC", "uO", "uPtr"].map((n) => [n, U(n)]));
  const max = gl.getParameter(gl.MAX_TEXTURE_SIZE) as number;
  const aniso = gl.getExtension("EXT_texture_filter_anisotropic");
  const tex = (unit: number, name: string, img: TexImageSource, mip: boolean) => {
    const t = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
    let src = img;
    const w = "naturalWidth" in img ? img.naturalWidth : (img as ImageBitmap).width;
    if (w > max) {
      const c = document.createElement("canvas");
      const h = "naturalHeight" in img ? img.naturalHeight : (img as ImageBitmap).height;
      c.width = max;
      c.height = Math.round((h * max) / w);
      c.getContext("2d")!.drawImage(img as CanvasImageSource, 0, 0, c.width, c.height);
      src = c;
    }
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    if (mip) {
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 4);
    } else gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.uniform1i(U(name), unit);
    return t;
  };
  const T = [tex(0, "tLand", im.land, true), tex(1, "tWalk", im.walk, true), tex(2, "tWord", im.word, false), tex(3, "tIn", im.inside, true)];
  gl.uniform4fv(u.uLandBox, geo.land);
  gl.uniform4fv(u.uWalkBox, geo.walk);
  gl.uniform1f(u.uCrest, geo.crest);
  gl.uniform1f(u.uSlope, geo.slope);
  gl.uniform1f(u.uLegs, geo.legs);

  let lost = false;
  const onLost = (e: Event) => {
    e.preventDefault();
    lost = true;
    canvas.dataset.lost = "1";
  };
  canvas.addEventListener("webglcontextlost", onLost);

  return {
    draw(fr) {
      if (lost) return;
      const W = Math.round(fr.w * fr.dpr);
      const H = Math.round(fr.h * fr.dpr);
      if (canvas.width !== W || canvas.height !== H) {
        canvas.width = W;
        canvas.height = H;
      }
      gl.viewport(0, 0, W, H);
      // the photograph covers the screen; its crest keeps its place
      const s = Math.max(fr.w / geo.ratio, fr.h) * 1.012;
      const pw = s * geo.ratio;
      gl.uniform4f(u.uPlate, (fr.w - pw) / 2, fr.h - s + s * 0.004, pw, s);
      const ih = Math.max(fr.w / geo.inside.ratio, fr.h);
      const iw = ih * geo.inside.ratio;
      const [fx, fy] = geo.inside.focus;
      const ix = Math.min(0, Math.max(fr.w - iw, fr.w / 2 - fx * iw));
      const iy = Math.min(0, Math.max(fr.h - ih, fr.h / 2 - fy * ih));
      gl.uniform4f(u.uInR, ix, iy, iw, ih);
      gl.uniform2f(u.uRes, fr.w, fr.h);
      gl.uniform1f(u.uDpr, fr.dpr);
      gl.uniform1f(u.uT, fr.t);
      gl.uniform1f(u.uZ, fr.zoom);
      gl.uniform1f(u.uDay, fr.day);
      gl.uniform1f(u.uEcl, fr.ecl);
      gl.uniform1f(u.uIn, fr.inside);
      gl.uniform1f(u.uGlow, fr.glow);
      gl.uniform1f(u.uWalk, fr.walk);
      gl.uniform3f(u.uWord, fr.word[0], fr.word[1], fr.word[2]);
      gl.uniform2f(u.uO, fr.word[0] + 568.4 * fr.word[2], fr.word[1] + 120.1 * fr.word[2]);
      gl.uniform2f(u.uC, fr.c[0], fr.c[1]);
      gl.uniform2f(u.uPtr, fr.ptr[0], fr.ptr[1]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    free() {
      canvas.removeEventListener("webglcontextlost", onLost);
      T.forEach((t) => gl.deleteTexture(t));
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
