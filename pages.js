"use strict";
// the search pages: loops play only while you can see them, plays and clicks are counted without cookies, and a brief remembers the page it started on
{ const $$=(q,e=document)=>[...e.querySelectorAll(q)], still=matchMedia('(prefers-reduced-motion:reduce)').matches||(navigator.connection&&navigator.connection.saveData);
  const count=(path,title)=>{ try{ const g=window.goatcounter; if(g&&g.count) g.count({path,title,event:true}) }catch(_){} };
  // the reels come from films.js, so new ones show up here by themselves
  for(const box of $$('[data-reels]')){ const seen=new Set(); for(const r of window.REELS||[]){ if(seen.size>=4||seen.has(r.src)) continue; seen.add(r.src); const v=document.createElement('video'); v.className='loops'; v.src='/'+r.src; v.poster='/'+r.poster; v.preload='none'; v.setAttribute('aria-label','A monthly motion reel, playing without sound'); box.append(v) } }
  const loops=$$('video.loops'); for(const v of loops){ v.muted=v.loop=v.playsInline=true; v.setAttribute('muted',''); v.setAttribute('playsinline','') }
  if(!still&&'IntersectionObserver' in window){ const io=new IntersectionObserver(l=>{ for(const e of l) e.isIntersecting?e.target.play().catch(()=>{}):e.target.pause() },{threshold:.35}); loops.forEach(v=>io.observe(v)) }
  for(const v of $$('video[data-film]')){ v.addEventListener('play',()=>count('play-'+v.dataset.film,'Played '+v.dataset.title),{once:true}); const big=v.dataset.big; if(big&&innerWidth*Math.min(2,devicePixelRatio||1)>1500&&!(navigator.connection&&navigator.connection.saveData)) v.src=big }
  // the toy sits on top of the film until it plays; a time in the list starts the film there
  const film=$$('video[data-film]')[0]; if(film){ const on=v=>document.body.classList.toggle('playing',v); film.addEventListener('play',()=>on(true)); film.addEventListener('ended',()=>on(false)); for(const b of $$('.jump')) b.addEventListener('click',()=>{ const at=+b.dataset.at,go=()=>{ film.currentTime=at; film.play().catch(()=>{}) }; film.scrollIntoView({behavior:still?'auto':'smooth',block:'center'}); if(film.readyState>0) go(); else { film.addEventListener('loadedmetadata',go,{once:true}); film.preload='metadata'; film.load() } }) }
  // where they came from travels with them in the link, not in a cookie: site.js reads it and puts it on the brief
  const q=new URLSearchParams(location.search), out=u=>{ try{ const h=new URL(u).host; return h===location.host?'':h.replace(/^www\./,'') }catch(_){ return '' } }, src=[q.get('ref')||q.get('utm_source')||out(document.referrer),q.get('utm_campaign')].filter(Boolean).join(' / ').slice(0,80), via=q.get('via')||location.pathname;
  document.addEventListener('click',e=>{ const a=e.target.closest&&e.target.closest('a[href]'); if(!a) return; const h=a.getAttribute('href');
    if(/calendar\.app\.google/.test(h)) count('book-a-call','Clicked Book a call'); else if(/^mailto:/.test(h)) count('email-us','Clicked the email address');
    else if(/^\/(#|$)/.test(h)){ const p=new URLSearchParams(); if(src) p.set('ref',src); p.set('via',via); a.setAttribute('href','/?'+p+h.slice(1)); if(/#start/.test(h)) count('start-from'+via.replace(/\/$/,''),'Went to the brief from '+via) }
    else if(/^\/[a-z]/.test(h)&&!/\?/.test(h)&&src){ const p=new URLSearchParams({ref:src,via}); a.setAttribute('href',h+'?'+p) } },true);
}
