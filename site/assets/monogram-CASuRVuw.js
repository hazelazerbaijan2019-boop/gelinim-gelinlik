import{$ as e,A as t,B as n,C as r,D as i,E as a,F as o,H as s,I as c,J as l,K as u,L as d,M as f,N as p,O as m,P as h,R as g,S as _,T as v,U as y,V as b,W as x,X as S,Y as ee,Z as C,_ as w,a as T,at as E,b as D,c as O,d as k,et as A,f as j,g as M,h as N,i as P,it as F,j as I,k as L,l as R,m as z,n as te,nt as B,o as V,p as H,q as U,r as W,rt as ne,s as re,t as ie,tt as G,v as ae,w as K,x as oe,y as q,z as se}from"./three.module-B8d2hgO3.js";var ce=x,le=class e extends r{constructor(e){super(e),this.defaultDPI=90,this.defaultUnit=`px`}load(e,t,n,r){let i=this,a=new N(i.manager);a.setPath(i.path),a.setRequestHeader(i.requestHeader),a.setWithCredentials(i.withCredentials),a.load(e,function(n){try{t(i.parse(n))}catch(t){r?r(t):console.error(t),i.manager.itemError(e)}},n,r)}parse(e){let t=this;function n(e,t){if(e.nodeType!==1)return;e.hasAttribute(`filter`)&&console.warn(`THREE.SVGLoader: Filters are not supported.`);let a=S(e),o=!1,l=null;switch(e.nodeName){case`svg`:t=g(e,t);break;case`style`:i(e);break;case`g`:t=g(e,t);break;case`path`:t=g(e,t),e.hasAttribute(`d`)&&(l=r(e));break;case`rect`:t=g(e,t),l=s(e);break;case`polygon`:t=g(e,t),l=c(e);break;case`polyline`:t=g(e,t),l=u(e);break;case`circle`:t=g(e,t),l=d(e);break;case`ellipse`:t=g(e,t),l=f(e);break;case`line`:t=g(e,t),l=m(e);break;case`defs`:o=!0;break;case`use`:t=g(e,t);let a=(e.getAttributeNS(`http://www.w3.org/1999/xlink`,`href`)||``).substring(1),p=e.viewportElement.getElementById(a);p?n(p,t):console.warn(`SVGLoader: 'use node' references non-existent node id: `+a)}if(l){t.fill!==void 0&&t.fill!==`none`&&!t.fill.startsWith(`url`)&&l.color.setStyle(t.fill,ce),w(l,V),j.push(l);let n=Object.assign({},t);n.strokeWidth=t.strokeWidth*k(V),l.userData={node:e,style:n,transform:V.clone(),gradients:N}}let p=e.childNodes;for(let e=0;e<p.length;e++){let r=p[e];o&&r.nodeName!==`style`&&r.nodeName!==`defs`||n(r,t)}a&&(P.pop(),P.length>0?V.copy(P[P.length-1]):V.identity())}function r(e){let t=new l,n=new G,r=new G,i=new G,o=!0,s=!1,c=e.getAttribute(`d`);if(c===``||c===`none`)return null;let u=c.match(/[a-df-z][^a-df-z]*/gi);for(let e=0,c=u.length;e<c;e++){let c=u[e],l=c.charAt(0),d=c.slice(1).trim();o===!0&&(s=!0,o=!1);let f;switch(l){case`M`:f=v(d);for(let e=0,a=f.length;e<a;e+=2)n.x=f[e+0],n.y=f[e+1],r.x=n.x,r.y=n.y,e===0?t.moveTo(n.x,n.y):t.lineTo(n.x,n.y),e===0&&i.copy(n);break;case`H`:f=v(d);for(let e=0,a=f.length;e<a;e++)n.x=f[e],r.x=n.x,r.y=n.y,t.lineTo(n.x,n.y),e===0&&s===!0&&i.copy(n);break;case`V`:f=v(d);for(let e=0,a=f.length;e<a;e++)n.y=f[e],r.x=n.x,r.y=n.y,t.lineTo(n.x,n.y),e===0&&s===!0&&i.copy(n);break;case`L`:f=v(d);for(let e=0,a=f.length;e<a;e+=2)n.x=f[e+0],n.y=f[e+1],r.x=n.x,r.y=n.y,t.lineTo(n.x,n.y),e===0&&s===!0&&i.copy(n);break;case`C`:f=v(d);for(let e=0,a=f.length;e<a;e+=6)t.bezierCurveTo(f[e+0],f[e+1],f[e+2],f[e+3],f[e+4],f[e+5]),r.x=f[e+2],r.y=f[e+3],n.x=f[e+4],n.y=f[e+5],e===0&&s===!0&&i.copy(n);break;case`S`:f=v(d);for(let e=0,a=f.length;e<a;e+=4)t.bezierCurveTo(_(n.x,r.x),_(n.y,r.y),f[e+0],f[e+1],f[e+2],f[e+3]),r.x=f[e+0],r.y=f[e+1],n.x=f[e+2],n.y=f[e+3],e===0&&s===!0&&i.copy(n);break;case`Q`:f=v(d);for(let e=0,a=f.length;e<a;e+=4)t.quadraticCurveTo(f[e+0],f[e+1],f[e+2],f[e+3]),r.x=f[e+0],r.y=f[e+1],n.x=f[e+2],n.y=f[e+3],e===0&&s===!0&&i.copy(n);break;case`T`:f=v(d);for(let e=0,a=f.length;e<a;e+=2){let a=_(n.x,r.x),o=_(n.y,r.y);t.quadraticCurveTo(a,o,f[e+0],f[e+1]),r.x=a,r.y=o,n.x=f[e+0],n.y=f[e+1],e===0&&s===!0&&i.copy(n)}break;case`A`:f=v(d,[3,4],7);for(let e=0,o=f.length;e<o;e+=7){if(f[e+5]==n.x&&f[e+6]==n.y)continue;let o=n.clone();n.x=f[e+5],n.y=f[e+6],r.x=n.x,r.y=n.y,a(t,f[e],f[e+1],f[e+2],f[e+3],f[e+4],o,n),e===0&&s===!0&&i.copy(n)}break;case`m`:f=v(d);for(let e=0,a=f.length;e<a;e+=2)n.x+=f[e+0],n.y+=f[e+1],r.x=n.x,r.y=n.y,e===0?t.moveTo(n.x,n.y):t.lineTo(n.x,n.y),e===0&&i.copy(n);break;case`h`:f=v(d);for(let e=0,a=f.length;e<a;e++)n.x+=f[e],r.x=n.x,r.y=n.y,t.lineTo(n.x,n.y),e===0&&s===!0&&i.copy(n);break;case`v`:f=v(d);for(let e=0,a=f.length;e<a;e++)n.y+=f[e],r.x=n.x,r.y=n.y,t.lineTo(n.x,n.y),e===0&&s===!0&&i.copy(n);break;case`l`:f=v(d);for(let e=0,a=f.length;e<a;e+=2)n.x+=f[e+0],n.y+=f[e+1],r.x=n.x,r.y=n.y,t.lineTo(n.x,n.y),e===0&&s===!0&&i.copy(n);break;case`c`:f=v(d);for(let e=0,a=f.length;e<a;e+=6)t.bezierCurveTo(n.x+f[e+0],n.y+f[e+1],n.x+f[e+2],n.y+f[e+3],n.x+f[e+4],n.y+f[e+5]),r.x=n.x+f[e+2],r.y=n.y+f[e+3],n.x+=f[e+4],n.y+=f[e+5],e===0&&s===!0&&i.copy(n);break;case`s`:f=v(d);for(let e=0,a=f.length;e<a;e+=4)t.bezierCurveTo(_(n.x,r.x),_(n.y,r.y),n.x+f[e+0],n.y+f[e+1],n.x+f[e+2],n.y+f[e+3]),r.x=n.x+f[e+0],r.y=n.y+f[e+1],n.x+=f[e+2],n.y+=f[e+3],e===0&&s===!0&&i.copy(n);break;case`q`:f=v(d);for(let e=0,a=f.length;e<a;e+=4)t.quadraticCurveTo(n.x+f[e+0],n.y+f[e+1],n.x+f[e+2],n.y+f[e+3]),r.x=n.x+f[e+0],r.y=n.y+f[e+1],n.x+=f[e+2],n.y+=f[e+3],e===0&&s===!0&&i.copy(n);break;case`t`:f=v(d);for(let e=0,a=f.length;e<a;e+=2){let a=_(n.x,r.x),o=_(n.y,r.y);t.quadraticCurveTo(a,o,n.x+f[e+0],n.y+f[e+1]),r.x=a,r.y=o,n.x+=f[e+0],n.y+=f[e+1],e===0&&s===!0&&i.copy(n)}break;case`a`:f=v(d,[3,4],7);for(let e=0,o=f.length;e<o;e+=7){if(f[e+5]==0&&f[e+6]==0)continue;let o=n.clone();n.x+=f[e+5],n.y+=f[e+6],r.x=n.x,r.y=n.y,a(t,f[e],f[e+1],f[e+2],f[e+3],f[e+4],o,n),e===0&&s===!0&&i.copy(n)}break;case`Z`:case`z`:t.currentPath.autoClose=!0,t.currentPath.curves.length>0&&(n.copy(i),t.currentPath.currentPoint.copy(n),o=!0);break;default:console.warn(c)}s=!1}return t}function i(e){if(e.sheet&&e.sheet.cssRules&&e.sheet.cssRules.length)for(let t=0;t<e.sheet.cssRules.length;t++){let n=e.sheet.cssRules[t];if(n.type!==1)continue;let r=n.selectorText.split(/,/gm).filter(Boolean).map(e=>e.trim());for(let e=0;e<r.length;e++){let t=Object.fromEntries(Object.entries(n.style).filter(([,e])=>e!==``));M[r[e]]=Object.assign(M[r[e]]||{},t)}}}function a(e,t,n,r,i,a,s,c){if(t==0||n==0){e.lineTo(c.x,c.y);return}r=r*Math.PI/180,t=Math.abs(t),n=Math.abs(n);let l=(s.x-c.x)/2,u=(s.y-c.y)/2,d=Math.cos(r)*l+Math.sin(r)*u,f=-Math.sin(r)*l+Math.cos(r)*u,p=t*t,m=n*n,h=d*d,g=f*f,_=h/p+g/m;if(_>1){let e=Math.sqrt(_);t=e*t,n=e*n,p=t*t,m=n*n}let v=p*g+m*h,y=(p*m-v)/v,b=Math.sqrt(Math.max(0,y));i===a&&(b=-b);let x=b*t*f/n,S=-b*n*d/t,ee=Math.cos(r)*x-Math.sin(r)*S+(s.x+c.x)/2,C=Math.sin(r)*x+Math.cos(r)*S+(s.y+c.y)/2,w=o(1,0,(d-x)/t,(f-S)/n),T=o((d-x)/t,(f-S)/n,(-d-x)/t,(-f-S)/n)%(Math.PI*2);e.currentPath.absellipse(ee,C,t,n,w,w+T,a===0,r)}function o(e,t,n,r){let i=e*n+t*r,a=Math.sqrt(e*e+t*t)*Math.sqrt(n*n+r*r),o=Math.acos(Math.max(-1,Math.min(1,i/a)));return e*r-t*n<0&&(o=-o),o}function s(e){let t=x(e.getAttribute(`x`)||0),n=x(e.getAttribute(`y`)||0),r=x(e.getAttribute(`rx`)||e.getAttribute(`ry`)||0),i=x(e.getAttribute(`ry`)||e.getAttribute(`rx`)||0),a=x(e.getAttribute(`width`)),o=x(e.getAttribute(`height`)),s=.448084975506,c=new l;return c.moveTo(t+r,n),c.lineTo(t+a-r,n),(r!==0||i!==0)&&c.bezierCurveTo(t+a-r*s,n,t+a,n+i*s,t+a,n+i),c.lineTo(t+a,n+o-i),(r!==0||i!==0)&&c.bezierCurveTo(t+a,n+o-i*s,t+a-r*s,n+o,t+a-r,n+o),c.lineTo(t+r,n+o),(r!==0||i!==0)&&c.bezierCurveTo(t+r*s,n+o,t,n+o-i*s,t,n+o-i),c.lineTo(t,n+i),(r!==0||i!==0)&&c.bezierCurveTo(t,n+i*s,t+r*s,n,t+r,n),c}function c(e){function t(e,t,n){let a=x(t),o=x(n);i===0?r.moveTo(a,o):r.lineTo(a,o),i++}let n=/([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g,r=new l,i=0;return e.getAttribute(`points`).replace(n,t),r.currentPath.autoClose=!0,r}function u(e){function t(e,t,n){let a=x(t),o=x(n);i===0?r.moveTo(a,o):r.lineTo(a,o),i++}let n=/([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g,r=new l,i=0;return e.getAttribute(`points`).replace(n,t),r.currentPath.autoClose=!1,r}function d(e){let t=x(e.getAttribute(`cx`)||0),n=x(e.getAttribute(`cy`)||0),r=x(e.getAttribute(`r`)||0),i=new p;i.absarc(t,n,r,0,Math.PI*2);let a=new l;return a.subPaths.push(i),a}function f(e){let t=x(e.getAttribute(`cx`)||0),n=x(e.getAttribute(`cy`)||0),r=x(e.getAttribute(`rx`)||0),i=x(e.getAttribute(`ry`)||0),a=new p;a.absellipse(t,n,r,i,0,Math.PI*2);let o=new l;return o.subPaths.push(a),o}function m(e){let t=x(e.getAttribute(`x1`)||0),n=x(e.getAttribute(`y1`)||0),r=x(e.getAttribute(`x2`)||0),i=x(e.getAttribute(`y2`)||0),a=new l;return a.moveTo(t,n),a.lineTo(r,i),a.currentPath.autoClose=!1,a}function h(e){let t=e.querySelectorAll(`linearGradient, radialGradient`),n=[`x1`,`y1`,`x2`,`y2`,`cx`,`cy`,`r`,`fx`,`fy`,`gradientUnits`,`gradientTransform`,`spreadMethod`],r={};for(let e of t){let t=e.getAttribute(`id`);if(!t)continue;let i={type:e.nodeName===`radialGradient`?`radialGradient`:`linearGradient`,attrs:{},stops:null,href:null},a=e.getAttributeNS(`http://www.w3.org/1999/xlink`,`href`)||e.getAttribute(`href`)||``;a.startsWith(`#`)&&(i.href=a.substring(1));for(let t of n)e.hasAttribute(t)&&(i.attrs[t]=e.getAttribute(t));let o=e.querySelectorAll(`stop`);if(o.length>0){i.stops=[];for(let e of o){let t=e.getAttribute(`stop-color`);!t&&e.style&&(t=e.style[`stop-color`]),t||=`#000`;let n=e.getAttribute(`stop-opacity`);(n===null||n===``)&&e.style&&(n=e.style[`stop-opacity`]),n=n===null||n===``||n===void 0?1:Math.max(0,Math.min(1,parseFloat(n)));let r=Math.max(0,Math.min(1,parseFloat(e.getAttribute(`offset`)||`0`)));i.stops.push({offset:r,color:t,opacity:n})}}r[t]=i}function i(e,t){let n=r[e];if(!n||t.has(e))return n;if(t.add(e),n.href&&r[n.href]){let e=i(n.href,t);if(e){n.stops||=e.stops;for(let t in e.attrs)t in n.attrs||(n.attrs[t]=e.attrs[t])}}return n}for(let e in r)i(e,new Set);for(let e in r){let t=r[e],n=t.attrs,i=n.gradientUnits===`userSpaceOnUse`?`userSpaceOnUse`:`objectBoundingBox`,a={type:t.type,gradientUnits:i,spreadMethod:n.spreadMethod===`reflect`||n.spreadMethod===`repeat`?n.spreadMethod:`pad`,gradientTransform:null,stops:(t.stops||[]).slice().sort((e,t)=>e.offset-t.offset)};n.gradientTransform&&(a.gradientTransform=new K,C(n.gradientTransform,a.gradientTransform));function o(e){return typeof e==`string`?e.endsWith(`%`)?parseFloat(e)/100:x(e):0}if(t.type===`linearGradient`)a.x1=n.x1===void 0?0:o(n.x1),a.y1=n.y1===void 0?0:o(n.y1),a.x2=n.x2===void 0?+(i===`objectBoundingBox`):o(n.x2),a.y2=n.y2===void 0?0:o(n.y2);else{let e=i===`objectBoundingBox`?.5:0,t=i===`objectBoundingBox`?.5:0;a.cx=n.cx===void 0?e:o(n.cx),a.cy=n.cy===void 0?e:o(n.cy),a.r=n.r===void 0?t:o(n.r),a.fx=n.fx===void 0?a.cx:o(n.fx),a.fy=n.fy===void 0?a.cy:o(n.fy)}N[e]=a}}function g(e,t){t=Object.assign({},t);let n={};if(e.hasAttribute(`class`)){let t=e.getAttribute(`class`).split(/\s/).filter(Boolean).map(e=>e.trim());for(let e=0;e<t.length;e++)n=Object.assign(n,M[`.`+t[e]])}e.hasAttribute(`id`)&&(n=Object.assign(n,M[`#`+e.getAttribute(`id`)]));function r(r,i,a){a===void 0&&(a=function(e){return e}),e.hasAttribute(r)&&(t[i]=a(e.getAttribute(r))),n[i]&&(t[i]=a(n[i])),e.style&&e.style[r]!==``&&(t[i]=a(e.style[r]))}function i(e){return Math.max(0,Math.min(1,x(e)))}function a(e){return Math.max(0,x(e))}return r(`fill`,`fill`),r(`fill-opacity`,`fillOpacity`,i),r(`fill-rule`,`fillRule`),r(`opacity`,`opacity`,i),r(`stroke`,`stroke`),r(`stroke-opacity`,`strokeOpacity`,i),r(`stroke-width`,`strokeWidth`,a),r(`stroke-linejoin`,`strokeLineJoin`),r(`stroke-linecap`,`strokeLineCap`),r(`stroke-miterlimit`,`strokeMiterLimit`,a),r(`visibility`,`visibility`),t}function _(e,t){return e-(t-e)}function v(e,t,n){if(typeof e!=`string`)throw TypeError(`Invalid input: `+typeof e);let r={SEPARATOR:/[ \t\r\n\,.\-+]/,WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},i=0,a=!0,o=``,s=``,c=[];function l(e,t,n){let r=SyntaxError(`Unexpected character "`+e+`" at index `+t+`.`);throw r.partial=n,r}function u(){o!==``&&(s===``?c.push(Number(o)):c.push(Number(o)*10**Number(s))),o=``,s=``}let d,f=e.length;for(let p=0;p<f;p++)if(d=e[p],Array.isArray(t)&&t.includes(c.length%n)&&r.FLAGS.test(d))i=1,o=d,u();else{if(i===0){if(r.WHITESPACE.test(d))continue;if(r.DIGIT.test(d)||r.SIGN.test(d)){i=1,o=d;continue}if(r.POINT.test(d)){i=2,o=d;continue}r.COMMA.test(d)&&(a&&l(d,p,c),a=!0)}if(i===1){if(r.DIGIT.test(d)){o+=d;continue}if(r.POINT.test(d)){o+=d,i=2;continue}if(r.EXP.test(d)){i=3;continue}r.SIGN.test(d)&&o.length===1&&r.SIGN.test(o[0])&&l(d,p,c)}if(i===2){if(r.DIGIT.test(d)){o+=d;continue}if(r.EXP.test(d)){i=3;continue}r.POINT.test(d)&&o[o.length-1]===`.`&&l(d,p,c)}if(i===3){if(r.DIGIT.test(d)){s+=d;continue}if(r.SIGN.test(d)){if(s===``){s+=d;continue}s.length===1&&r.SIGN.test(s)&&l(d,p,c)}}r.WHITESPACE.test(d)?(u(),i=0,a=!1):r.COMMA.test(d)?(u(),i=0,a=!0):r.SIGN.test(d)?(u(),i=1,o=d):r.POINT.test(d)?(u(),i=2,o=d):l(d,p,c)}return u(),c}let y=[`mm`,`cm`,`in`,`pt`,`pc`,`px`],b={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:12,pc:1,px:-1},px:{px:1}};function x(e){let n=`px`;if(typeof e==`string`||e instanceof String)for(let t=0,r=y.length;t<r;t++){let r=y[t];if(e.endsWith(r)){n=r,e=e.substring(0,e.length-r.length);break}}let r;return n===`px`&&t.defaultUnit!==`px`?r=b.in[t.defaultUnit]/t.defaultDPI:(r=b[n][t.defaultUnit],r<0&&(r=b[n].in*t.defaultDPI)),r*parseFloat(e)}function S(e){if(!(e.hasAttribute(`transform`)||e.nodeName===`use`&&(e.hasAttribute(`x`)||e.hasAttribute(`y`))))return null;let t=ee(e);return P.length>0&&t.premultiply(P[P.length-1]),V.copy(t),P.push(t),t}function ee(e){let t=new K;if(e.nodeName===`use`&&(e.hasAttribute(`x`)||e.hasAttribute(`y`))){let n=x(e.getAttribute(`x`)||0),r=x(e.getAttribute(`y`)||0);t.makeTranslation(n,r)}return e.hasAttribute(`transform`)&&C(e.getAttribute(`transform`),t),t}function C(e,t){let n=F,r=e.split(`)`);for(let e=r.length-1;e>=0;e--){let i=r[e].trim();if(i===``)continue;let a=i.indexOf(`(`),o=i.length;if(a>0&&a<o){let e=i.slice(0,a),r=v(i.slice(a+1));switch(n.identity(),e){case`translate`:if(r.length>=1){let e=r[0],t=0;r.length>=2&&(t=r[1]),n.makeTranslation(e,t)}break;case`rotate`:if(r.length>=1){let e=0,t=0,i=0;e=r[0]*Math.PI/180,r.length>=3&&(t=r[1],i=r[2]),I.makeTranslation(-t,-i),L.makeRotation(e),R.multiplyMatrices(L,I),I.makeTranslation(t,i),n.multiplyMatrices(I,R)}break;case`scale`:if(r.length>=1){let e=r[0],t=e;r.length>=2&&(t=r[1]),n.makeScale(e,t)}break;case`skewX`:r.length===1&&n.set(1,Math.tan(r[0]*Math.PI/180),0,0,1,0,0,0,1);break;case`skewY`:r.length===1&&n.set(1,0,0,Math.tan(r[0]*Math.PI/180),1,0,0,0,1);break;case`matrix`:r.length===6&&n.set(r[0],r[2],r[4],r[1],r[3],r[5],0,0,1)}t.premultiply(n)}}return t}function w(e,t){function n(e){te.set(e.x,e.y,1).applyMatrix3(t),e.set(te.x,te.y)}function r(e){let n=e.xRadius,r=e.yRadius,i=Math.cos(e.aRotation),a=Math.sin(e.aRotation),o=new B(n*i,n*a,0),s=new B(-r*a,r*i,0),c=o.applyMatrix3(t),l=s.applyMatrix3(t),u=F.set(c.x,l.x,0,c.y,l.y,0,0,0,1),d=I.copy(u).invert(),f=L.copy(d).transpose().multiply(d).elements,p=A(f[0],f[1],f[4]),m=Math.sqrt(p.rt1),h=Math.sqrt(p.rt2);if(e.xRadius=1/m,e.yRadius=1/h,e.aRotation=Math.atan2(p.sn,p.cs),!((e.aEndAngle-e.aStartAngle)%(2*Math.PI)<2**-52)){let n=I.set(m,0,0,0,h,0,0,0,1),r=L.set(p.cs,p.sn,0,-p.sn,p.cs,0,0,0,1),i=n.multiply(r).multiply(u),a=e=>{let{x:t,y:n}=new B(Math.cos(e),Math.sin(e),0).applyMatrix3(i);return Math.atan2(n,t)};e.aStartAngle=a(e.aStartAngle),e.aEndAngle=a(e.aEndAngle),T(t)&&(e.aClockwise=!e.aClockwise)}}function i(e){let n=D(t),r=O(t);e.xRadius*=n,e.yRadius*=r;let i=n>2**-52?Math.atan2(t.elements[1],t.elements[0]):Math.atan2(-t.elements[3],t.elements[4]);e.aRotation+=i,T(t)&&(e.aStartAngle*=-1,e.aEndAngle*=-1,e.aClockwise=!e.aClockwise)}let a=e.subPaths;for(let e=0,o=a.length;e<o;e++){let o=a[e].curves;for(let e=0;e<o.length;e++){let a=o[e];a.isLineCurve?(n(a.v1),n(a.v2)):a.isCubicBezierCurve?(n(a.v0),n(a.v1),n(a.v2),n(a.v3)):a.isQuadraticBezierCurve?(n(a.v0),n(a.v1),n(a.v2)):a.isEllipseCurve&&(z.set(a.aX,a.aY),n(z),a.aX=z.x,a.aY=z.y,E(t)?r(a):i(a))}}}function T(e){let t=e.elements;return t[0]*t[4]-t[1]*t[3]<0}function E(e){let t=e.elements,n=t[0]*t[3]+t[1]*t[4];if(n===0)return!1;let r=D(e),i=O(e);return Math.abs(n/(r*i))>2**-52}function D(e){let t=e.elements;return Math.sqrt(t[0]*t[0]+t[1]*t[1])}function O(e){let t=e.elements;return Math.sqrt(t[3]*t[3]+t[4]*t[4])}function k(e){let t=e.elements,n=t[0]*t[4]-t[1]*t[3];return Math.sqrt(Math.abs(n))}function A(e,t,n){let r,i,a,o,s,c=e+n,l=e-n,u=Math.sqrt(l*l+4*t*t);return c>0?(r=.5*(c+u),s=1/r,i=e*s*n-t*s*t):c<0?i=.5*(c-u):(r=.5*u,i=-.5*u),a=l>0?l+u:l-u,Math.abs(a)>2*Math.abs(t)?(s=-2*t/a,o=1/Math.sqrt(1+s*s),a=s*o):Math.abs(t)===0?(a=1,o=0):(s=-.5*a/t,a=1/Math.sqrt(1+s*s),o=s*a),l>0&&(s=a,a=-o,o=s),{rt1:r,rt2:i,cs:a,sn:o}}let j=[],M={},N={},P=[],F=new K,I=new K,L=new K,R=new K,z=new G,te=new B,V=new K,H=new DOMParser().parseFromString(e,`image/svg+xml`);return h(H),n(H.documentElement,{fill:`#000`,fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:`miter`,strokeLineCap:`butt`,strokeMiterLimit:4}),{paths:j,gradients:N,xml:H.documentElement}}static createFillMaterial(e){let t=e.userData.style;if(t.fill===void 0||t.fill===`none`)return null;let n=e.color,r=null,a=ue.exec(t.fill);a&&(r=de(e.userData.gradients&&e.userData.gradients[a[1]],e));let o=new i({opacity:t.fillOpacity*(t.opacity||1),transparent:!0,side:2,depthWrite:!1});return r===null?o.color=n:o.map=r,o}static createStrokeMaterial(e){let t=e.userData.style;return t.stroke===void 0||t.stroke===`none`?null:(ue.test(t.stroke)&&console.warn(`THREE.SVGLoader: Gradient strokes are not supported.`),new i({color:new O().setStyle(t.stroke,ce),opacity:t.strokeOpacity*(t.opacity||1),transparent:!0,side:2,depthWrite:!1}))}static createShapes(e){return console.warn(`SVGLoader: createShapes() is deprecated. Use shapePath.toShapes() instead.`),e.toShapes()}static getStrokeStyle(e,t,n,r,i){return e=e===void 0?1:e,t=t===void 0?`#000`:t,n=n===void 0?`miter`:n,r=r===void 0?`butt`:r,i=i===void 0?4:i,{strokeColor:t,strokeWidth:e,strokeLineJoin:n,strokeLineCap:r,strokeMiterLimit:i}}static pointsToStroke(t,n,r,i){let a=[],o=[],s=[];if(e.pointsToStrokeWithBuffers(t,n,r,i,a,o,s)===0)return null;let c=new T;return c.setAttribute(`position`,new M(a,3)),c.setAttribute(`normal`,new M(o,3)),c.setAttribute(`uv`,new M(s,2)),c}static pointsToStrokeWithBuffers(e,t,n,r,i,a,o,s){let c=new G,l=new G,u=new G,d=new G,f=new G,p=new G,m=new G,h=new G,g=new G,_=new G,v=new G,y=new G,b=new G,x=new G,S=new G,C=new G,w=new G;n=n===void 0?12:n,r=r===void 0?.001:r,s=s===void 0?0:s,e=ie(e);let T=e.length;if(T<2)return 0;let E=e[0].equals(e[T-1]),D,O=e[0],k,A=t.strokeWidth/2,j=1/(T-1),M=0,N,P,F,I,L=!1,R=0,z=s*3,te=s*2;B(e[0],e[1],c).multiplyScalar(A),h.copy(e[0]).sub(c),g.copy(e[0]).add(c),_.copy(h),v.copy(g);for(let n=1;n<T;n++){D=e[n],k=n===T-1?E?e[1]:void 0:e[n+1];let r=c;if(B(O,D,r),u.copy(r).multiplyScalar(A),y.copy(D).sub(u),b.copy(D).add(u),N=M+j,P=!1,k!==void 0){B(D,k,l),u.copy(l).multiplyScalar(A),x.copy(D).sub(u),S.copy(D).add(u),F=!0,u.subVectors(k,O),r.dot(u)<0&&(F=!1),n===1&&(L=F),u.subVectors(k,D),u.normalize();let e=Math.abs(r.dot(u));if(e>2**-52){let n=A/e;u.multiplyScalar(-n),d.subVectors(D,O),f.copy(d).setLength(n).add(u),C.copy(f).negate();let r=f.length(),i=d.length();d.divideScalar(i),p.subVectors(k,D);let a=p.length();if(p.divideScalar(a),d.dot(C)<i&&p.dot(C)<a&&(P=!0),w.copy(f).add(D),C.add(D),P){let e=F?g:h,t=(w.x-e.x)*(C.y-e.y)-(w.y-e.y)*(C.x-e.x);(F&&t<0||!F&&t>0)&&C.copy(e)}switch(I=!1,P?F?(S.copy(C),b.copy(C)):(x.copy(C),y.copy(C)):U(),t.strokeLineJoin){case`bevel`:W(F,P,N);break;case`round`:ne(F,P),F?H(D,y,x,N,0):H(D,S,b,N,1);break;default:let e=A*t.strokeMiterLimit/r;if(e<1){if(t.strokeLineJoin!==`miter-clip`){W(F,P,N);break}ne(F,P),F?(p.subVectors(w,y).multiplyScalar(e).add(y),m.subVectors(w,x).multiplyScalar(e).add(x),V(y,N,0),V(p,N,0),V(D,N,.5),V(D,N,.5),V(p,N,0),V(m,N,0),V(D,N,.5),V(m,N,0),V(x,N,0)):(p.subVectors(w,b).multiplyScalar(e).add(b),m.subVectors(w,S).multiplyScalar(e).add(S),V(b,N,1),V(p,N,1),V(D,N,.5),V(D,N,.5),V(p,N,1),V(m,N,1),V(D,N,.5),V(m,N,1),V(S,N,1))}else P?(F?(V(g,M,1),V(h,M,0),V(w,N,0),V(g,M,1),V(w,N,0),V(C,N,1)):(V(g,M,1),V(h,M,0),V(w,N,1),V(h,M,0),V(C,N,0),V(w,N,1)),F?x.copy(w):S.copy(w)):F?(V(y,N,0),V(w,N,0),V(D,N,.5),V(D,N,.5),V(w,N,0),V(x,N,0)):(V(b,N,1),V(w,N,1),V(D,N,.5),V(D,N,.5),V(w,N,1),V(S,N,1)),I=!0}}else U()}else U();!E&&n===T-1&&re(e[0],_,v,F,!0,M),M=N,O=D,h.copy(x),g.copy(S)}if(!E)re(D,y,b,F,!1,N);else if(P&&i){let e=w,t=C;L!==F&&(e=C,t=w),F?(I||L)&&(t.toArray(i,0),t.toArray(i,9),I&&e.toArray(i,3)):(I||!L)&&(t.toArray(i,3),t.toArray(i,9),I&&e.toArray(i,0))}if(i){let e=[new G,new G,new G],t=s*3;for(let n=t;n<z;n+=9)e[0].set(i[n],i[n+1]),e[1].set(i[n+3],i[n+4]),e[2].set(i[n+6],i[n+7]),ee.area(e)<0&&(i[n+3]=e[0].x,i[n+4]=e[0].y)}return R;function B(e,t,n){return n.subVectors(t,e),n.set(-n.y,n.x).normalize()}function V(e,t,n){i&&(i[z]=e.x,i[z+1]=e.y,i[z+2]=0,a&&(a[z]=0,a[z+1]=0,a[z+2]=1),z+=3,o&&(o[te]=t,o[te+1]=n,te+=2)),R+=3}function H(e,t,r,i,a){c.copy(t).sub(e).normalize(),l.copy(r).sub(e).normalize();let o=Math.PI,s=c.dot(l);Math.abs(s)<1&&(o=Math.abs(Math.acos(s))),o/=n,u.copy(t);for(let t=0,r=n-1;t<r;t++)d.copy(u).rotateAround(e,o),V(u,i,a),V(d,i,a),V(e,i,.5),u.copy(d);V(u,i,a),V(r,i,a),V(e,i,.5)}function U(){V(g,M,1),V(h,M,0),V(y,N,0),V(g,M,1),V(y,N,0),V(b,N,1)}function W(e,t,n){t?e?(V(g,M,1),V(h,M,0),V(y,N,0),V(g,M,1),V(y,N,0),V(C,N,1),V(y,n,0),V(x,n,0),V(C,n,.5)):(V(g,M,1),V(h,M,0),V(b,N,1),V(h,M,0),V(C,N,0),V(b,N,1),V(b,n,1),V(C,n,0),V(S,n,1)):e?(V(y,n,0),V(x,n,0),V(D,n,.5)):(V(b,n,1),V(S,n,0),V(D,n,.5))}function ne(e,t){t&&(e?(V(g,M,1),V(h,M,0),V(y,N,0),V(g,M,1),V(y,N,0),V(C,N,1),V(y,M,0),V(D,N,.5),V(C,N,1),V(D,N,.5),V(x,M,0),V(C,N,1)):(V(g,M,1),V(h,M,0),V(b,N,1),V(h,M,0),V(C,N,0),V(b,N,1),V(b,M,1),V(C,N,0),V(D,N,.5),V(D,N,.5),V(C,N,0),V(S,M,1)))}function re(e,n,r,a,s,f){switch(t.strokeLineCap){case`round`:s?H(e,r,n,f,.5):H(e,n,r,f,.5);break;case`square`:if(s)c.subVectors(n,e),l.set(c.y,-c.x),u.addVectors(c,l).add(e),d.subVectors(l,c).add(e),a?(u.toArray(i,3),d.toArray(i,0),d.toArray(i,9)):(u.toArray(i,3),o[7]===1?d.toArray(i,9):u.toArray(i,9),d.toArray(i,0));else{c.subVectors(r,e),l.set(c.y,-c.x),u.addVectors(c,l).add(e),d.subVectors(l,c).add(e);let t=i.length;a?(u.toArray(i,t-3),d.toArray(i,t-6),d.toArray(i,t-12)):(d.toArray(i,t-6),u.toArray(i,t-3),d.toArray(i,t-12))}}}function ie(e){let t=!1;for(let n=1,i=e.length-1;n<i;n++)if(e[n].distanceTo(e[n+1])<r){t=!0;break}if(!t)return e;let n=[];n.push(e[0]);for(let t=1,i=e.length-1;t<i;t++)e[t].distanceTo(e[t+1])>=r&&n.push(e[t]);return n.push(e[e.length-1]),n}}},ue=/^\s*url\(\s*(?:["']\s*)?#([^)'"\s]+)(?:\s*["'])?\s*\)\s*$/;function de(e,n,r=256){if(!e||!Array.isArray(e.stops)||e.stops.length===0)return null;let i=n.userData.transform,a=e.gradientUnits===`objectBoundingBox`,o=null;if(a&&(o=fe(n,i),o===null))return null;function c(t,n,r){r.set(t,n,1),e.gradientTransform&&r.applyMatrix3(e.gradientTransform),a&&r.set(o.minX+r.x*o.width,o.minY+r.y*o.height,1),i&&r.applyMatrix3(i)}let l=document.createElement(`canvas`),u;if(e.type===`linearGradient`){l.width=r,l.height=1;let t=l.getContext(`2d`),n=t.createLinearGradient(0,0,r,0);pe(n,e.stops),t.fillStyle=n,t.fillRect(0,0,r,1);let i=new B,a=new B;c(e.x1,e.y1,i),c(e.x2,e.y2,a);let o=a.x-i.x,s=a.y-i.y,d=o*o+s*s||1e-20,f=o/d,p=s/d,m=-(f*i.x+p*i.y);u=new K().set(f,p,m,0,0,.5,0,0,1)}else{let t=e.cx,n=e.cy,s=e.fx,c=e.fy,d=e.r;if(e.gradientTransform){let r=new B;r.set(t,n,1).applyMatrix3(e.gradientTransform),t=r.x,n=r.y,r.set(s,c,1).applyMatrix3(e.gradientTransform),s=r.x,c=r.y}if(a&&(t=o.minX+t*o.width,n=o.minY+n*o.height,s=o.minX+s*o.width,c=o.minY+c*o.height,d*=Math.sqrt((o.width*o.width+o.height*o.height)/2)),d<=0)return null;l.width=r,l.height=r;let f=l.getContext(`2d`),p=t-d,m=n-d,h=2*d,g=r/h;f.setTransform(g,0,0,g,-p*g,-m*g);let _=f.createRadialGradient(s,c,0,t,n,d);pe(_,e.stops),f.fillStyle=_,f.fillRect(p,m,h,h);let v=i?i.clone().invert():new K;u=new K().set(1/h,0,-p/h,0,1/h,-m/h,0,0,1).multiply(v)}let d=new V(l);d.colorSpace=ce,d.flipY=!1,d.matrixAutoUpdate=!1,d.matrix=u;let f=e.spreadMethod===`reflect`?t:e.spreadMethod===`repeat`?s:re;return d.wrapS=f,d.wrapT=f,d}function fe(e,t){let n=t?t.clone().invert():null,r=new G,i=new W;for(let t of e.subPaths)for(let e of t.getPoints())r.copy(e),n&&r.applyMatrix3(n),i.expandByPoint(r);return i.isEmpty()?null:{minX:i.min.x,minY:i.min.y,width:i.max.x-i.min.x,height:i.max.y-i.min.y}}function pe(e,t){let n=new O;for(let r of t){let t=r.color;if(r.opacity<1){n.setStyle(r.color,ce);let e=/rgb\(([^)]+)\)/.exec(n.getStyle(ce));e&&(t=`rgba(${e[1]},${r.opacity})`)}e.addColorStop(Math.max(0,Math.min(1,r.offset)),t)}}var me=class e extends a{constructor(t,n={}){super(t),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let r=this,i=n.color===void 0?new O(8355711):new O(n.color),a=n.textureWidth||512,s=n.textureHeight||512,c=n.clipBias||0,l=n.shader||e.ReflectorShader,u=n.multisample===void 0?4:n.multisample,d=new o,f=new B,p=new B,m=new B,h=new v,g=new B(0,0,-1),_=new ne,y=new B,b=new B,x=new ne,S=new v,ee=new E(a,s,{samples:u,type:q}),C=new U({name:l.name===void 0?`unspecified`:l.name,uniforms:A.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});C.uniforms.tDiffuse.value=ee.texture,C.uniforms.color.value=i,C.uniforms.textureMatrix.value=S,this.material=C,this.onBeforeRender=function(e,t,n){let i=this.getReflectionCamera(n);if(p.setFromMatrixPosition(r.matrixWorld),m.setFromMatrixPosition(n.matrixWorld),h.extractRotation(r.matrixWorld),f.set(0,0,1),f.applyMatrix4(h),y.subVectors(p,m),y.dot(f)>0&&this.forceUpdate===!1)return;y.reflect(f).negate(),y.add(p),h.extractRotation(n.matrixWorld),g.set(0,0,-1),g.applyMatrix4(h),g.add(m),b.subVectors(p,g),b.reflect(f).negate(),b.add(p),i.position.copy(y),i.up.set(0,1,0),i.up.applyMatrix4(h),i.up.reflect(f),i.lookAt(b),i.far=n.far,i.updateMatrixWorld(),i.projectionMatrix.copy(n.projectionMatrix),S.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),S.multiply(i.projectionMatrix),S.multiply(i.matrixWorldInverse),S.multiply(r.matrixWorld),d.setFromNormalAndCoplanarPoint(f,p),d.applyMatrix4(i.matrixWorldInverse),_.set(d.normal.x,d.normal.y,d.normal.z,d.constant);let a=i.projectionMatrix;i.isOrthographicCamera?(x.x=(Math.sign(_.x)+a.elements[8])/a.elements[0],x.y=(Math.sign(_.y)+a.elements[9])/a.elements[5],x.z=-n.far,x.w=1):(x.x=(Math.sign(_.x)+a.elements[8])/a.elements[0],x.y=(Math.sign(_.y)+a.elements[9])/a.elements[5],x.z=-1,x.w=(1+a.elements[10])/a.elements[14]),_.multiplyScalar(2/_.dot(x)),a.elements[2]=_.x,a.elements[6]=_.y,i.isOrthographicCamera?(a.elements[10]=_.z-c,a.elements[14]=_.w-1):(a.elements[10]=_.z+1-c,a.elements[14]=_.w),r.visible=!1;let o=e.getRenderTarget(),s=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(ee),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,i),e.xr.enabled=s,e.shadowMap.autoUpdate=l,e.setRenderTarget(o);let u=n.viewport;u!==void 0&&e.state.viewport(u),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return ee},this.dispose=function(){ee.dispose(),r.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};me.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var he=class extends k{constructor(e){super(e),this.type=q}parse(e){let t=function(e,t){switch(e){case 1:throw Error(`THREE.HDRLoader: Read Error: `+(t||``));case 2:throw Error(`THREE.HDRLoader: Write Error: `+(t||``));case 3:throw Error(`THREE.HDRLoader: Bad File Format: `+(t||``));default:case 4:throw Error(`THREE.HDRLoader: Memory Error: `+(t||``))}},n=function(e,t,n){t||=1024;let r=e.pos,i=-1,a=0,o=``,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));for(;0>(i=s.indexOf(`
`))&&a<t&&r<e.byteLength;)o+=s,a+=s.length,r+=128,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));return-1<i&&(!1!==n&&(e.pos+=a+i+1),o+s.slice(0,i))},r=function(e){let r=/^#\?(\S+)/,i=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,a=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,o=/^\s*FORMAT=(\S+)\s*$/,s=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,c={valid:0,string:``,comments:``,programtype:`RGBE`,format:``,gamma:1,exposure:1,width:0,height:0},l,u;for((e.pos>=e.byteLength||!(l=n(e)))&&t(1,`no header found`),(u=l.match(r))||t(3,`bad initial token`),c.valid|=1,c.programtype=u[1],c.string+=l+`
`;l=n(e),!1!==l;)if(c.string+=l+`
`,l.charAt(0)===`#`)c.comments+=l+`
`;else if((u=l.match(i))&&(c.gamma=parseFloat(u[1])),(u=l.match(a))&&(c.exposure=parseFloat(u[1])),(u=l.match(o))&&(c.valid|=2,c.format=u[1]),(u=l.match(s))&&(c.valid|=4,c.height=parseInt(u[1],10),c.width=parseInt(u[2],10)),c.valid&2&&c.valid&4)break;return c.valid&2||t(3,`missing format specifier`),c.valid&4||t(3,`missing image size specifier`),c},i=function(e,n,r){let i=n;if(i<8||i>32767||e[0]!==2||e[1]!==2||e[2]&128)return new Uint8Array(e);i!==(e[2]<<8|e[3])&&t(3,`wrong scanline width`);let a=new Uint8Array(4*n*r);a.length||t(4,`unable to allocate buffer space`);let o=0,s=0,c=4*i,l=new Uint8Array(4),u=new Uint8Array(c),d=r;for(;d>0&&s<e.byteLength;){s+4>e.byteLength&&t(1),l[0]=e[s++],l[1]=e[s++],l[2]=e[s++],l[3]=e[s++],(l[0]!=2||l[1]!=2||(l[2]<<8|l[3])!=i)&&t(3,`bad rgbe scanline format`);let n=0,r;for(;n<c&&s<e.byteLength;){r=e[s++];let i=r>128;if(i&&(r-=128),(r===0||n+r>c)&&t(3,`bad scanline data`),i){let t=e[s++];for(let e=0;e<r;e++)u[n++]=t}else u.set(e.subarray(s,s+r),n),n+=r,s+=r}let f=i;for(let e=0;e<f;e++){let t=0;a[o]=u[e+t],t+=i,a[o+1]=u[e+t],t+=i,a[o+2]=u[e+t],t+=i,a[o+3]=u[e+t],o+=4}d--}return a},a=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=e[t+0]*i,n[r+1]=e[t+1]*i,n[r+2]=e[t+2]*i,n[r+3]=1},o=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=j.toHalfFloat(Math.min(e[t+0]*i,65504)),n[r+1]=j.toHalfFloat(Math.min(e[t+1]*i,65504)),n[r+2]=j.toHalfFloat(Math.min(e[t+2]*i,65504)),n[r+3]=j.toHalfFloat(1)},s=new Uint8Array(e);s.pos=0;let c=r(s),l=c.width,u=c.height,d=i(s.subarray(s.pos),l,u),f,p,m;switch(this.type){case w:m=d.length/4;let e=new Float32Array(m*4);for(let t=0;t<m;t++)a(d,t*4,e,t*4);f=e,p=w;break;case q:m=d.length/4;let t=new Uint16Array(m*4);for(let e=0;e<m;e++)o(d,e*4,t,e*4);f=t,p=q;break;default:throw Error(`THREE.HDRLoader: Unsupported type: `+this.type)}return{width:l,height:u,data:f,header:c.string,gamma:c.gamma,exposure:c.exposure,type:p,colorSpace:_,minFilter:oe,magFilter:oe,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}},J={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},Y=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},ge=new f(-1,1,1,-1,0,1),_e=new class extends T{constructor(){super(),this.setAttribute(`position`,new M([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new M([0,2,0,0,2,0],2))}},ve=class{constructor(e){this._mesh=new a(_e,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ge)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},ye=class extends Y{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof U?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=A.clone(e.uniforms),this.material=new U({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ve(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},be=class extends Y{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},xe=class extends Y{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Se=class{constructor(t,n){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),n===void 0){let e=t.getSize(new G);this._width=e.width,this._height=e.height,n=new E(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:q}),n.texture.name=`EffectComposer.rt1`}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ye(J),this.copyPass.material.blending=0,this.timer=new e}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,4294967295)}this.swapBuffers()}be!==void 0&&(r instanceof be?n=!0:r instanceof xe&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new G);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},Ce=class extends Y{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new O}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},we={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new O(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},Te=class e extends Y{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new G(256,256):new G(e.x,e.y),this.clearColor=new O(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new E(a,o,{type:q,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new E(a,o,{type:q,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new E(a,o,{type:q,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),a=Math.round(a/2),o=Math.round(o/2)}let s=we;this.highPassUniforms=A.clone(s.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new U({uniforms:this.highPassUniforms,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new G(1/a,1/o),a=Math.round(a/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=A.clone(J.uniforms),this.blendMaterial=new U({uniforms:this.copyUniforms,vertexShader:J.vertexShader,fragmentShader:J.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new O,this._oldClearAlpha=1,this._basic=new i,this._fsQuad=new ve(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new G(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new U({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new G(.5,.5)},direction:{value:new G(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new U({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Te.BlurDirectionX=new G(1,0),Te.BlurDirectionY=new G(0,1);var Ee={name:`BokehShader`,defines:{DEPTH_PACKING:1,PERSPECTIVE_CAMERA:1},uniforms:{tColor:{value:null},tDepth:{value:null},focus:{value:1},aspect:{value:1},aperture:{value:.025},maxblur:{value:.01},nearClip:{value:1},farClip:{value:1e3}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#include <common>

		varying vec2 vUv;

		uniform sampler2D tColor;
		uniform sampler2D tDepth;

		uniform float maxblur; // max blur amount
		uniform float aperture; // aperture - bigger values for shallower depth of field

		uniform float nearClip;
		uniform float farClip;

		uniform float focus;
		uniform float aspect;

		#include <packing>

		float getDepth( const in vec2 screenPosition ) {
			#if DEPTH_PACKING == 1
			return unpackRGBAToDepth( texture2D( tDepth, screenPosition ) );
			#else
			return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		float getViewZ( const in float depth ) {
			#if PERSPECTIVE_CAMERA == 1
			return perspectiveDepthToViewZ( depth, nearClip, farClip );
			#else
			return orthographicDepthToViewZ( depth, nearClip, farClip );
			#endif
		}


		void main() {

			vec2 aspectcorrect = vec2( 1.0, aspect );

			float viewZ = getViewZ( getDepth( vUv ) );

			float factor = ( focus + viewZ ); // viewZ is <= 0, so this is a difference equation

			vec2 dofblur = vec2 ( clamp( factor * aperture, -maxblur, maxblur ) );

			vec2 dofblur9 = dofblur * 0.9;
			vec2 dofblur7 = dofblur * 0.7;
			vec2 dofblur4 = dofblur * 0.4;

			vec4 col = vec4( 0.0 );

			col += texture2D( tColor, vUv.xy );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur9 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur7 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur4 );

			gl_FragColor = col / 41.0;
			gl_FragColor.a = 1.0;

		}`},De=class extends Y{constructor(e,t,r){super(),this.scene=e,this.camera=t;let i=r.focus===void 0?1:r.focus,a=r.aperture===void 0?.025:r.aperture,o=r.maxblur===void 0?1:r.maxblur;this._renderTargetDepth=new E(1,1,{minFilter:I,magFilter:I,type:q}),this._renderTargetDepth.texture.name=`BokehPass.depth`,this._materialDepth=new m,this._materialDepth.depthPacking=n,this._materialDepth.blending=0;let s=A.clone(Ee.uniforms);s.tDepth.value=this._renderTargetDepth.texture,s.focus.value=i,s.aspect.value=t.aspect,s.aperture.value=a,s.maxblur.value=o,s.nearClip.value=t.near,s.farClip.value=t.far,this.materialBokeh=new U({defines:Object.assign({},Ee.defines),uniforms:s,vertexShader:Ee.vertexShader,fragmentShader:Ee.fragmentShader}),this.uniforms=s,this._fsQuad=new ve(this.materialBokeh),this._oldClearColor=new O}render(e,t,n){this.scene.overrideMaterial=this._materialDepth,e.getClearColor(this._oldClearColor);let r=e.getClearAlpha(),i=e.autoClear;e.autoClear=!1,e.setClearColor(16777215),e.setClearAlpha(1),e.setRenderTarget(this._renderTargetDepth),e.clear(),e.render(this.scene,this.camera),this.uniforms.tColor.value=n.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),e.clear(),this._fsQuad.render(e)),this.scene.overrideMaterial=null,e.setClearColor(this._oldClearColor),e.setClearAlpha(r),e.autoClear=i}setSize(e,t){this.materialBokeh.uniforms.aspect.value=e/t,this._renderTargetDepth.setSize(e,t)}dispose(){this._renderTargetDepth.dispose(),this._materialDepth.dispose(),this.materialBokeh.dispose(),this._fsQuad.dispose()}},Oe={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},ke=class extends Y{constructor(){super(),this.isOutputPass=!0,this.uniforms=A.clone(Oe.uniforms),this.material=new b({name:Oe.name,uniforms:this.uniforms,vertexShader:Oe.vertexShader,fragmentShader:Oe.fragmentShader}),this._fsQuad=new ve(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},R.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Ae=[403,257,448,451],je=`M633.1 326.1Q660.7 326.1 677.6 334.3Q694.6 342.6 709.4 353.6Q714.9 357.8 717.9 357.8Q725.9 357.8 728.5 332L738.2 332Q737.4 347.7 737 370.1Q736.5 392.6 736.5 429.5L726.8 429.5Q723.8 411.7 719.6 395.1Q715.3 378.6 705.6 366.7Q693.3 351.1 673.4 342.4Q653.5 333.7 632.3 333.7Q611.1 333.7 593.9 344.1Q576.8 354.5 564.5 373.9Q552.2 393.4 545.6 420.8Q539.1 448.1 539.1 482.4Q539.1 558.7 563.7 594.1Q588.2 629.5 639.9 629.5Q655.2 629.5 666.4 625Q677.6 620.6 684 616.3Q692 610.8 694.2 605.9Q696.3 601.1 696.3 593L696.3 552.3Q696.3 535 692.9 526.5Q689.5 518 680.4 515.1Q671.3 512.1 653.5 511.7L653.5 503.2Q661.1 503.6 671.3 503.8Q681.4 504 692.7 504.2Q703.9 504.5 713.2 504.5Q727.2 504.5 738.4 504Q749.7 503.6 757.3 503.2L757.3 511.7Q748 512.1 743.3 514.6Q738.7 517.2 737.2 524.8Q735.7 532.4 735.7 548.1L735.7 632L727.2 632Q726.8 624.8 724 616.3Q721.3 607.8 715.8 607.8Q713.2 607.8 710.7 609.1Q708.1 610.4 701.8 615.1Q687.8 625.6 672.1 631.8Q656.4 637.9 635.7 637.9Q592 637.9 560.9 619.9Q529.8 601.9 513.2 568Q496.7 534.1 496.7 487.1Q496.7 437.5 514.5 401.5Q532.3 365.5 563 345.8Q593.7 326.1 633.1 326.1`,Me=e=>Math.min(1,Math.max(0,e)),Ne=(e,t,n)=>{let r=Me((n-e)/(t-e));return r*r*(3-2*r)},Pe=e=>1-(1-Me(e))**3;function Fe(e){let t=new u;t.add(new a(new S(30,32,16),new i({color:4866102,side:1})));let n=(e,n,r,o,s,l,u,d,f)=>{let p=new a(new c(e,n),new i({color:new O(d).multiplyScalar(f),side:2}));p.position.set(r,o,s),p.rotation.set(u,l,0),t.add(p)};n(12,1.2,0,6.5,1,0,Math.PI/2,16774374,4.2),n(1.2,9,-8,.5,2,Math.PI/2.3,0,16777215,3),n(.9,7,8,0,-1,-Math.PI/2.1,0,16766630,2.4),n(18,2,0,3,10,0,0,16770751,1.8),n(18,.7,0,-1.2,10,0,0,16764810,1.3),n(2.6,10,-6,0,9,.5,0,16773596,1),n(10,.5,0,-6,4,0,-Math.PI/2.6,16769200,.8);let r=new ie(e),o=r.fromScene(t,.015).texture;return r.dispose(),o}var Ie=`
varying vec2 vUv;
void main() {
  vec2 p = (vUv - vec2(0.5, 0.58)) * vec2(1.6, 1.0);
  float d = length(p);
  vec3 c = mix(vec3(0.36, 0.29, 0.24), vec3(0.075, 0.058, 0.048), smoothstep(0.0, 0.85, d));
  gl_FragColor = vec4(pow(c, vec3(2.2)), 1.0);
  #include <colorspace_fragment>
}`,Le=`
uniform float uTime, uSeed, uFade;
varying vec2 vUv;
void main() {
  float x = abs(vUv.x - 0.5) * 2.0;
  float core = pow(1.0 - clamp(x, 0.0, 1.0), 2.4);
  float fall = smoothstep(0.0, 0.35, vUv.y) * smoothstep(1.0, 0.75, vUv.y);
  float breath = 0.75 + 0.25 * sin(uTime * 0.6 + uSeed * 6.0);
  gl_FragColor = vec4(1.0, 0.94, 0.8, core * fall * breath * 0.22 * uFade);
  #include <colorspace_fragment>
}`,Re=`
uniform float uA;
varying vec2 vUv;
void main() {
  float e = smoothstep(0.0, 0.5, vUv.x) * smoothstep(1.0, 0.5, vUv.x);
  gl_FragColor = vec4(1.0, 0.58, 0.15, e * uA);
  #include <colorspace_fragment>
}`;function X(e,{mobile:t=!1,film:n=``,onLock:r}={}){let o=new te({canvas:e,antialias:!!t,powerPreference:`high-performance`});o.setPixelRatio(Math.min(devicePixelRatio,1.25)),o.setClearColor(1314572,1),o.outputColorSpace=x,o.toneMapping=4,o.toneMappingExposure=1;let s=new u;s.environment=Fe(o),new he().load(`/media/hdr/studio.hdr`,e=>{let t=new ie(o);s.environment=t.fromEquirectangular(e).texture,s.environmentIntensity=.9,e.dispose(),t.dispose()});let l=new h(30,1,.1,100),f=new a(new c(40,22),new U({vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:Ie,depthWrite:!1}));f.position.set(0,3,-9),s.add(f);let p=new me(new c(40,30),{textureWidth:512,textureHeight:512,color:8220254,clipBias:.003});p.rotation.x=-Math.PI/2,p.position.y=-1.18,s.add(p);let m=(()=>{let e=document.createElement(`canvas`);e.width=4,e.height=256;let t=e.getContext(`2d`),n=t.createLinearGradient(0,0,0,256);n.addColorStop(0,`rgba(20,15,12,1)`),n.addColorStop(.55,`rgba(26,20,16,0.85)`),n.addColorStop(.8,`rgba(32,25,20,0.5)`),n.addColorStop(1,`rgba(32,25,20,0.35)`),t.fillStyle=n,t.fillRect(0,0,4,256);let r=new V(e);return r.colorSpace=x,r})(),_=new a(new c(40,16),new i({map:m,transparent:!0,depthWrite:!1}));_.rotation.x=-Math.PI/2,_.position.set(0,-1.178,-3.5),s.add(_);let b=(()=>{let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,`rgba(0,0,0,0.6)`),n.addColorStop(1,`rgba(0,0,0,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),new V(e)})(),S=new a(new c(3.4,1.1),new i({map:b,transparent:!0,depthWrite:!1}));S.rotation.x=-Math.PI/2,S.position.y=-1.176,s.add(S);let[ee,w,E,O]=Ae,k=2.3/O,A=(e,n,r)=>{let i=new le().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="${e}"/></svg>`).paths.flatMap(e=>e.toShapes(!0)),a=new z(i,{depth:n,bevelEnabled:!0,bevelThickness:r,bevelSize:r*.55,bevelSegments:t?5:10,curveSegments:t?8:18});a.translate(-(ee+E/2),-(w+O/2),-n/2),a.scale(k,-k,k),a.index&&(a=a.toNonIndexed());for(let e of Object.values(a.attributes)){let t=e.array,n=e.itemSize;for(let r=0;r<e.count;r+=3)for(let e=0;e<n;e++){let i=t[(r+1)*n+e];t[(r+1)*n+e]=t[(r+2)*n+e],t[(r+2)*n+e]=i}}return a},j=new L({color:14924648,metalness:1,roughness:.1,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.6,emissive:16758858,emissiveIntensity:0}),M=new L({color:12621384,metalness:1,roughness:.3,anisotropy:.6,envMapIntensity:1.4}),N=[`M403 257 H851 V266 H403 Z`,`M403 700 H851 V708 H403 Z`,`M403 266 H414 V700 H403 Z`,`M840 266 H851 V700 H840 Z`],I=je.split(/(?=M)/).filter(Boolean),R=(()=>{let e=11;return()=>((e=e*16807%2147483647)-1)/2147483646})(),W=new ae,ne=[...N.map(e=>[e,34,3,0]),...I.map(e=>[e,64,12,.1])].map(([e,t,n,r],i)=>{let o=A(e,t,n);o.computeBoundingBox();let s=o.boundingBox.getCenter(new B);o.translate(-s.x,-s.y,-s.z);let c=j.clone(),l=new a(o,[c,M]),u=s.clone().setZ(s.z+r);l.position.copy(u),W.add(l);let d=i%2?1:-1;return{mesh:l,mat:c,home:u,from:new B(d*(1.6+R()*2.6),(R()-.35)*2.6,-.6-R()*2.4),spin:new H((R()-.5)*Math.PI*2.2,(R()-.5)*Math.PI*2.6,(R()-.5)*Math.PI*1.6),delay:[.28,.32,.36,.4,.04,0,.12,.2][i]??i*.06}}),re=.02999999999999997;W.position.y=re,s.add(W);let K=new C(16773336,40,18,.5,.7,1.6);K.position.set(-3.5,5,4),K.target=W,s.add(K);let oe=new C(16777215,30,14,.6,.8,1.6);oe.position.set(2.5,3,-4),oe.target=W,s.add(oe);let q=new d(16773846,0,3.4,2);s.add(q);let ce=[[-.9,.18,.2],[.4,-.1,.7],[1.5,-.24,.4]].map(([e,t,n])=>{let r=new a(new c(1.6,9),new U({uniforms:{uTime:{value:0},uSeed:{value:n},uFade:{value:1}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:Le,transparent:!0,depthWrite:!1,blending:2}));return r.position.set(e,2.2,-.8),r.rotation.z=t,s.add(r),r}),ue=t?220:520,de=new Float32Array(ue*3),fe=new Float32Array(ue);for(let e=0;e<ue;e++)de.set([(Math.random()-.5)*8,(Math.random()-.5)*6+.8,(Math.random()-.5)*4],e*3),fe[e]=Math.random();let pe=new T;pe.setAttribute(`position`,new P(de,3)),pe.setAttribute(`seed`,new P(fe,1));let J=new g(pe,new U({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uPx:{value:o.getPixelRatio()},uPull:{value:0},uCenter:{value:new B}},vertexShader:`uniform float uTime, uPx, uPull; uniform vec3 uCenter; attribute float seed; varying float vA;
        void main() { vec3 p = position; p.y = mod(p.y - uTime * (0.03 + seed * 0.05) + 3.0, 6.0) - 2.2; p.x += sin(uTime * 0.3 + seed * 6.28) * 0.18;
          p = mix(p, uCenter + (p - uCenter) * 0.12, uPull * (0.4 + 0.6 * seed));
          vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = (1.4 + seed * 3.4) * uPx * (6.0 / -mv.z);
          vA = 0.25 + 0.75 * pow(abs(sin(uTime * (0.6 + seed) + seed * 20.0)), 3.0); }`,fragmentShader:`varying float vA; void main() { float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4(0.6, 0.32, 0.06, smoothstep(0.5, 0.0, d) * vA * 0.85);
        #include <colorspace_fragment>
      }`}));s.add(J);let Y=new a(new y(.96,1,160,1),new U({uniforms:{uA:{value:0}},vertexShader:`varying vec2 vUv; void main(){ vUv = vec2(length(position.xy) * 25.0 - 24.0, 0.0); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:Re,transparent:!0,depthWrite:!1,blending:2,side:2}));Y.rotation.x=-Math.PI/2,Y.position.y=-1.174,s.add(Y);let ge=-1,_e=t?22:34,ve=new c(1,1.25,6,6);{let e=ve.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),r=e.getY(t);e.setZ(t,n*n*.55-r*.18),e.setX(t,n*(.75+.25*Math.cos(r*2.2)))}ve.computeVertexNormals()}let ye=new D(ve,new L({color:15655638,roughness:.75,sheen:.6,sheenColor:16773862,sheenRoughness:.6,side:2,envMapIntensity:.45}),_e),be=Array.from({length:_e},()=>({x:(R()-.5)*8,y:R()*6-1,z:R()*5-2.5,s:.06+R()*.05,v:.12+R()*.18,r:new H(R()*6,R()*6,R()*6),w:R()*6})),xe=new v,we=new se,Ee=new B,Oe=new B;s.add(ye);let X=document.createElement(`video`);Object.assign(X,{muted:!0,loop:!0,playsInline:!0,crossOrigin:`anonymous`,preload:`none`}),X.setAttribute(`playsinline`,``);let ze=new F(X);ze.colorSpace=x;let Be=[426*k,434*k],Ve=720/1280/(Be[0]/Be[1]);ze.repeat.set(1,Ve),ze.offset.set(0,(1-Ve)/2);let He=new a(new c(Be[0],Be[1]),new i({map:ze,transparent:!0,opacity:0,toneMapped:!1}));He.position.z=-.12,W.add(He);let Z=null,Ue=null;t||(Z=new Se(o),Z.addPass(new Ce(s,l)),Z.addPass(new Te(new G(512,512),.35,.4,.92)),Z.addPass(new ke));let Q={pos:new B(0,.35,8),target:new B(0,-.02000000000000003,0),z:8},We=new B(1.1,1.9,5.2),Ge=new B,$=new B,Ke=new B,qe=new B(0,1,0),Je=0,Ye=new G,Xe=new G,Ze=!0,Qe=0,$e=performance.now(),et=0;function tt(){let t=e.getBoundingClientRect(),n=Math.max(1,t.width),r=Math.max(1,t.height);o.setSize(n,r,!1),Z?.setSize(n,r),l.aspect=n/r,Q.z=l.aspect<.8?8+(.8-l.aspect)*20:8*Math.max(1,l.aspect/1.7),l.position.set(0,Q.pos.y,Q.z),l.updateProjectionMatrix()}function nt(){Qe=Ze?requestAnimationFrame(nt):0;let e=(performance.now()-$e)/1e3,t=Math.min(.1,e-et||.016);et=e;let i=Ne(0,.4,Je),a=Ne(.42,.6,Je),c=Ne(.6,.74,Je),u=Ne(.58,.72,Je),d=Ne(.74,.88,Je);Ye.lerp(Xe,1-Math.exp(-t*4)),J.material.uniforms.uTime.value=e,ce.forEach(t=>(t.material.uniforms.uTime.value=e,t.material.uniforms.uFade.value=.7+a*.5));let f=l.aspect<.8?.42:1;ne.forEach((t,n)=>{let a=Me((i-t.delay)/.55),o=a<.5?4*a*a*a:1-(-2*a+2)**3/2,s=(1-o)*.08;t.mesh.position.set(t.home.x+t.from.x*f*(1-o)+Math.sin(e*.7+n)*s,t.home.y+t.from.y*(1-o)+Math.cos(e*.6+n*2)*s,t.home.z+t.from.z*(1-o)),t.mesh.rotation.set(t.spin.x*(1-o)+Math.sin(e*.4+n)*.2*(1-o),t.spin.y*(1-o),t.spin.z*(1-o));let c=i-(t.delay+.55);if(c>=0&&t.lockedAt==null?(t.lockedAt=e,r?.(n,!1)):c<-.05&&(t.lockedAt=null),t.mat.emissiveIntensity=t.lockedAt==null?0:Math.max(0,1-(e-t.lockedAt)/.6)*.8,n>=4&&d>0){let e=Math.sign(t.home.x)||(n%2?1:-1);t.mesh.position.x+=e*d*2.4,t.mesh.position.z+=d*1.6,t.mesh.rotation.y+=e*d*1.3}}),i>=.995&&ge<0?(ge=e,r?.(-1,!0)):i<.9&&(ge=-1);let p=ge<0?99:e-ge,m=.4+Pe(p/1.8)*6;Y.scale.set(m,m,1),Y.material.uniforms.uA.value=p<1.8?(1-p/1.8)*1.4:0,J.material.uniforms.uPull.value=p<1.4?Math.sin(Math.PI*Me(p/1.4))*.85:0,J.material.uniforms.uCenter.value.set(0,re,0),K.intensity=40+(p<.6?(1-p/.6)*30:0),be.forEach((n,r)=>{n.y-=n.v*t,n.y<-1.13&&(n.y=4.5),n.r.x+=t*.6,n.r.y+=t*.4,Ee.set(n.x+Math.sin(e*.5+n.w)*.35,n.y,n.z+Math.cos(e*.4+n.w)*.2),xe.compose(Ee,we.setFromEuler(n.r),Oe.setScalar(n.s)),ye.setMatrixAt(r,xe)}),ye.instanceMatrix.needsUpdate=!0,He.material.opacity=X.readyState>=2?u:0,u>0&&X.paused?(X.src||=n,X.play().catch(()=>{})):u===0&&!X.paused&&X.pause(),S.material.opacity=.25+i*.75;let h=Pe(e/3.2),g=Ne(.74,.97,Je),_=a*(1-c);$.lerpVectors(We,Ke.set(0,Q.pos.y,Q.z),h),$.sub(Q.target),$.applyAxisAngle(qe,_*.72),$.multiplyScalar(1-_*.18),$.y-=_*.32+c*.2;let v=$.length();$.setLength(v+(.75-v)*g*g),$.add(Q.target);let y=1-Math.max(c,g);$.x+=(Math.sin(e*.17)*.2+Ye.x*.3)*y,$.y+=(Math.sin(e*.13)*.06-Ye.y*.12)*y,l.position.copy($),Ge.copy(Q.target),l.lookAt(Ge),W.rotation.y=Math.sin(e*.3)*.06*i*y,Ue&&(Ue.uniforms.focus.value=l.position.distanceTo(Q.target),Ue.uniforms.maxblur.value=.005*(1-g));let b=e%5/5;q.position.set(-2.4+b*4.8,.9299999999999999-b*.6,1),q.intensity=Math.sin(Math.PI*Me(b*1.4))*7*i,Z?Z.render():o.render(s,l)}let rt=t=>{let n=e.getBoundingClientRect(),r=(t.clientX-n.left)/n.width,i=(t.clientY-n.top)/n.height;Xe.set(r*2-1,i*2-1)};return e.addEventListener(`pointermove`,rt),e.addEventListener(`pointerdown`,rt),t&&typeof DeviceOrientationEvent<`u`&&typeof DeviceOrientationEvent.requestPermission!=`function`&&addEventListener(`deviceorientation`,e=>{e.gamma!=null&&Xe.set(Me((e.gamma+30)/60)*2-1,Me((e.beta-20)/60)*2-1)}),addEventListener(`resize`,tt),tt(),nt(),{setProgress:e=>Je=e,filmTime:()=>X.currentTime||0,pause(){Ze=!1,cancelAnimationFrame(Qe),Qe=0,X.pause()},play(){Ze||(Ze=!0,nt())}}}export{X as createMonogram};