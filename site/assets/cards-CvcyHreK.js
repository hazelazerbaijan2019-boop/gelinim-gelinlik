import{D as e,E as t,H as n,M as r,O as i,c as a,l as o,o as s,p as c,s as l,u,z as d}from"./app-BpYE1W3l.js";var f=e=>`/kolleksiya/${e.slug}/`,p=t=>`${d(r[t.sil])} · ${d(e[t.fabric[0]])}`,m=e=>`${e.id}-1`,h=`<svg class="mark" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M9 5 C38 1 78 2 96 7 C99 38 98 74 94 95 C62 99 26 98 5 95 C1 62 2 31 8 3 L22 2"/></svg>`;function g(e,{sizes:r=`(min-width: 1100px) 26vw, (min-width: 700px) 40vw, 82vw`,cls:i=``,n:l=!0,ratio:d=`4 / 5`,eager:g=!1}={}){let _=t.indexOf(e)+1;return`<article class="card ${i}" data-cursor="${n(`pano.open`)}">
    <div class="card-frame">
      ${a(m(e),{ratio:d,cls:`card-ph`,sizes:r,alt:`${e.name}, ${p(e)}`,eager:g}).replace(`<img class=""`,`<img class="card-img"`)}
      ${u.img[`${e.id}-2`]?`<img class="card-img2" src="${o(`${e.id}-2`,900)}" alt="" loading="lazy" aria-hidden="true">`:``}
      <span class="card-fr">${n(`frame`)} ${String(_).padStart(2,`0`)}</span>
      ${h}${c(e.slug,`float`)}
    </div>
    <div class="card-meta"><h3 class="card-name"><a href="${f(e)}">${s(e.name)}</a></h3>${l?`<span class="card-n">${String(_).padStart(2,`0`)}/${t.length}</span>`:``}</div>
    <p class="card-tags">${p(e)}</p>
  </article>`}var _=()=>i.map(e=>`<details><summary>${s(d(e.q))}</summary><p>${s(d(e.a))}</p></details>`).join(``);function v(e,t){return e.startsWith(`story`)||e===`showroom`?`<button class="br-tile br-film" type="button" data-story="${t}" aria-label="${n(`brides.watch`)}">
      <div class="ph" style="aspect-ratio:9/16;background-image:url(${u.vid[e].blur})">${l(e)}</div>
      <span class="br-play" aria-hidden="true"></span></button>`:`<button class="br-tile" type="button" data-story="${t}" aria-label="${n(`brides.photos`)}">${a(e,{ratio:`4 / 5`,sizes:`(min-width: 900px) 24vw, 46vw`,alt:``})}</button>`}export{p as a,_ as i,g as n,v as o,f as r,m as t};