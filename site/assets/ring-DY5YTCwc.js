import{D as e,E as t,I as n,K as r,P as i,Q as a,U as o,W as s,n as c,q as l,v as u}from"./three.module-B8d2hgO3.js";var d=`
uniform float uR;
varying vec2 vUv;
varying float vSide;
void main() {
  vUv = uv;
  vec3 p = position;
  // wrap the flat card onto the cylinder wall
  float a = p.x / uR;
  p = vec3(sin(a) * uR, p.y, -cos(a) * uR);
  vec4 w = modelMatrix * vec4(p, 1.0);
  vSide = clamp(abs(w.x) / (uR * 0.9), 0.0, 1.0);
  gl_Position = projectionMatrix * viewMatrix * w;
}`,f=`
uniform sampler2D uTex;
uniform float uFocus, uSpeed, uAspect, uImgAspect, uLoaded;
varying vec2 vUv;
varying float vSide;
vec3 tex(vec2 uv) {
  // cover-fit the photo into the card, anchored near the top
  vec2 s = uAspect > uImgAspect ? vec2(1.0, uImgAspect / uAspect) : vec2(uAspect / uImgAspect, 1.0);
  vec2 q = (uv - vec2(0.5, 0.62)) * s + vec2(0.5, 0.62);
  return texture2D(uTex, q).rgb;
}
void main() {
  float k = uSpeed * 0.012;
  vec3 c = vec3(tex(vUv + vec2(k, 0.0)).r, tex(vUv).g, tex(vUv - vec2(k, 0.0)).b);
  float g = dot(c, vec3(0.299, 0.587, 0.114));
  c = mix(vec3(g) * vec3(1.0, 0.98, 0.95), c, uFocus);
  // frames away from the front fade into the ivory room
  vec3 ivory = vec3(0.969, 0.953, 0.933);
  c = mix(ivory, c, mix(0.38, 1.0, uFocus) * (1.0 - vSide * 0.3));
  c = mix(vec3(0.9, 0.87, 0.83), c, uLoaded);
  gl_FragColor = vec4(c, 1.0);
}`;function p(p,m,{mobile:h=!1,onFocus:g}={}){let _=new c({canvas:p,antialias:!0,powerPreference:`high-performance`});_.setPixelRatio(Math.min(devicePixelRatio,1.25)),_.setClearColor(16249838,1),_.outputColorSpace=s;let v=new r,y=new i(h?62:46,1,.1,100);y.position.set(0,0,0);let b=h?2.35:2.2,x=b*4/3,S=Math.PI*2/m.length,C=m.length*(b+.28)/(Math.PI*2),w=new u;v.add(w);let T=new a,E=m.map((e,r)=>{let i={uTex:{value:null},uFocus:{value:0},uSpeed:{value:0},uR:{value:C},uAspect:{value:b/x},uImgAspect:{value:.8},uLoaded:{value:0}},a=new t(new n(b,x,24,1),new l({uniforms:i,vertexShader:d,fragmentShader:f,side:2}));return a.rotation.y=-r*S,w.add(a),T.load(e.src,e=>{e.colorSpace=s,e.anisotropy=8,i.uTex.value=e,i.uImgAspect.value=e.image.width/e.image.height,i.uLoaded.value=1}),{m:a,u:i}}),D=new t(new o(C-.02,C+.02,128),new e({color:13616309,side:2}));D.rotation.x=-Math.PI/2,D.position.y=-x/2-.25,v.add(D);let O=0,k=0,A=0,j=-1,M=!0,N=0,P=m.length;function F(){let e=p.getBoundingClientRect();_.setSize(Math.max(1,e.width),Math.max(1,e.height),!1),y.aspect=e.width/Math.max(1,e.height),y.updateProjectionMatrix()}let I=performance.now();function L(){N=M?requestAnimationFrame(L):0;let e=performance.now(),t=Math.min(.1,(e-I)/1e3);I=e;let n=1-Math.exp(-t*5.5),r=O;O+=(k-O)*n,A=O-r,w.rotation.y=O*S;let i=(Math.round(O)%P+P)%P;E.forEach(({u:e},t)=>{let r=((t-O)%P+P)%P;r>P/2&&(r-=P),e.uFocus.value+=(Math.max(0,1-Math.abs(r)*1.1)-e.uFocus.value)*Math.min(1,n*1.6),e.uSpeed.value=Math.max(-3,Math.min(3,A*8))}),i!==j&&(j=i,g?.(i)),y.rotation.y=Math.sin(performance.now()/4e3)*.01,_.render(v,y)}let R=null;return p.addEventListener(`pointerdown`,e=>{R={x:e.clientX,y:e.clientY,a:k,moved:!1,t:performance.now(),lx:e.clientX,v:0}}),addEventListener(`pointermove`,e=>{if(!R)return;let t=e.clientX-R.x;if(!R.moved&&Math.abs(t)<6)return;R.moved=!0;let n=performance.now();R.v=(e.clientX-R.lx)/Math.max(1,n-R.t),R.lx=e.clientX,R.t=n,k=R.a-t/(p.clientWidth*(h?.7:.35))}),addEventListener(`pointerup`,()=>{R&&=(R.moved&&(k=Math.round(k-R.v*4)),null)}),addEventListener(`resize`,F),F(),L(),{go:e=>k=Math.round(k)+e,set:e=>k=e,isDrag:()=>!!R?.moved,pause(){M=!1,cancelAnimationFrame(N),N=0},play(){M||(M=!0,I=performance.now(),L())}}}export{p as createRing};