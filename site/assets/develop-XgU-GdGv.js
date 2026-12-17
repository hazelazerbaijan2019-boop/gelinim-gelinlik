import{E as e,I as t,K as n,M as r,Q as i,W as a,n as o,q as s,tt as c,u as l,x as u}from"./three.module-B8d2hgO3.js";var d=`
precision highp float;
uniform sampler2D t0, t1, t2;
uniform float uP, uTime, uAspect, uImg;
uniform vec2 uMouse;
varying vec2 vUv;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
  return v;
}
// cover-fit the portrait photo into the screen, with a slow push-in and a hint of mouse parallax
vec2 cover(vec2 uv, float zoom) {
  vec2 s = uAspect > uImg ? vec2(1.0, uImg / uAspect) : vec2(uAspect / uImg, 1.0);
  vec2 c = vec2(0.5, 0.55) + uMouse * 0.012;
  return (uv - 0.5) * s / zoom + c;
}
vec3 pick(int i, vec2 uv) {
  if (i == 0) return texture2D(t0, uv).rgb;
  if (i == 1) return texture2D(t1, uv).rgb;
  return texture2D(t2, uv).rgb;
}
vec3 grade(vec3 c) { return pow(c, vec3(1.05)) * vec3(1.03, 1.0, 0.95); }

void main() {
  float t = uTime;
  // gate weave
  vec2 uv = vUv + vec2(sin(t * 7.0) * 0.0007 + (hash(vec2(floor(t * 12.0), 1.0)) - 0.5) * 0.0008, cos(t * 5.3) * 0.0011);
  float seg = clamp(uP, 0.0, 0.9999) * 3.0;
  int i = int(floor(seg));
  float f = fract(seg);
  float zoom = 1.06 + f * 0.06;

  // developing: colour spreads out from the middle along a noisy front
  float dev = smoothstep(0.04, 0.6, f);
  float front = distance(vUv, vec2(0.5, 0.55)) * 1.1 + fbm(vUv * 3.0 + float(i) * 7.0) * 0.45;
  float m = smoothstep(front - 0.06, front + 0.06, dev * 1.55);
  float edge = smoothstep(front - 0.07, front, dev * 1.55) - smoothstep(front, front + 0.07, dev * 1.55);

  vec2 q = cover(uv, zoom);
  vec3 c = grade(pick(i, q));
  float g = dot(c, vec3(0.299, 0.587, 0.114));
  vec3 bw = vec3(g) * vec3(1.02, 1.0, 0.97);
  vec3 col = mix(bw * 0.92, c, m);
  col += vec3(1.0, 0.62, 0.3) * edge * 0.35;

  // burning through to the next frame
  if (i < 2) {
    float tr = smoothstep(0.72, 1.0, f);
    float nb = fbm(vUv * 2.2 + 3.0) * 0.8 + (1.0 - vUv.y) * 0.25;
    float b = smoothstep(nb, nb + 0.04, tr * 1.25);
    float band = smoothstep(nb - 0.12, nb, tr * 1.25) - b;
    vec2 q2 = cover(uv, 1.06);
    vec3 n = grade(pick(i + 1, q2));
    vec3 nbw = vec3(dot(n, vec3(0.299, 0.587, 0.114))) * 0.92;
    // the burning edge: hot white core, orange halo, colour split
    vec3 split = vec3(pick(i, q + vec2(0.006, 0.0) * band).r, c.g, pick(i, q - vec2(0.006, 0.0) * band).b);
    col = mix(mix(col, grade(split), band), nbw, b);
    col += vec3(1.0, 0.55, 0.2) * band * 2.2 + vec3(1.0, 0.9, 0.7) * pow(band, 3.0) * 2.0;
  }

  // light leak drifting in from the left
  float leak = smoothstep(0.9, 0.0, vUv.x + sin(t * 0.3) * 0.08) * (0.08 + 0.06 * sin(t * 0.7));
  col += vec3(1.0, 0.45, 0.2) * leak;
  // flicker, grain, scratches, vignette
  col *= 0.97 + 0.03 * noise(vec2(t * 18.0, 0.0));
  col += (hash(vUv * 900.0 + t) - 0.5) * 0.07;
  float sx = hash(vec2(floor(t * 8.0), 3.0));
  col += smoothstep(0.0015, 0.0, abs(vUv.x - sx)) * 0.12 * step(0.6, hash(vec2(floor(t * 8.0), 5.0)));
  vec2 v = vUv - 0.5;
  col *= 1.0 - dot(v, v) * 0.9;
  gl_FragColor = vec4(col, 1.0);
}`;function f(f,p,{mobile:m=!1}={}){let h=new o({canvas:f,antialias:!1,powerPreference:`high-performance`});h.setPixelRatio(Math.min(devicePixelRatio,1.25)),h.outputColorSpace=a;let g=new n,_=new r(-1,1,1,-1,0,1),v=new i,y=new l(new Uint8Array([20,18,16,255]),1,1);y.needsUpdate=!0;let b={t0:{value:y},t1:{value:y},t2:{value:y},uP:{value:0},uTime:{value:0},uAspect:{value:1},uImg:{value:.75},uMouse:{value:new c}};p.forEach((e,t)=>v.load(e,e=>{e.colorSpace=a,e.minFilter=u,e.generateMipmaps=!1,b[`t${t}`].value=e,t===0&&(b.uImg.value=e.image.width/e.image.height)})),g.add(new e(new t(2,2),new s({uniforms:b,vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:d})));let x=!0,S=0,C=0,w=0,T=new c,E=performance.now(),D=E;function O(){let e=f.getBoundingClientRect();h.setSize(Math.max(1,e.width),Math.max(1,e.height),!1),b.uAspect.value=e.width/Math.max(1,e.height)}function k(){S=x?requestAnimationFrame(k):0;let e=performance.now(),t=Math.min(.1,(e-D)/1e3);D=e,C+=(w-C)*(1-Math.exp(-t*6)),b.uP.value=C,b.uTime.value=(e-E)/1e3,b.uMouse.value.lerp(T,1-Math.exp(-t*3)),h.render(g,_)}return addEventListener(`pointermove`,e=>T.set(e.clientX/innerWidth-.5,.5-e.clientY/innerHeight)),addEventListener(`resize`,O),O(),k(),{setProgress:e=>w=e,pause(){x=!1,cancelAnimationFrame(S),S=0},play(){x||(x=!0,D=performance.now(),k())}}}export{f as createDevelop};