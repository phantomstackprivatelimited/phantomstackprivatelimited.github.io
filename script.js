/* Site enhancement. Static HTML remains visible even if this script fails to load. */
(function(){
  'use strict';
  if (typeof SITE === 'undefined') return;
  const $ = (selector)=>document.querySelector(selector);
  const setText = (selector,val)=>{const el=$(selector); if(el && val != null) el.textContent=String(val)};
  const setSafeHTML=(selector,val)=>{const el=$(selector);if(el&&val != null){const temp=document.createElement('template');temp.innerHTML=String(val);temp.content.querySelectorAll('script,iframe,object,embed').forEach(node=>node.remove());el.replaceChildren(temp.content.cloneNode(true));}};
  const validLink=(s)=>{try{const url=new URL(s);return ['https:','http:'].includes(url.protocol)?url.href:'#'}catch{return '#'}};
  document.title=SITE.name+' — Game Studio';
  setSafeHTML('#hero-heading', SITE.heroHeading);
  setText('#hero-description',SITE.heroDescription);
  setText('#hero-tagline',SITE.tagline);
  setSafeHTML('#about-heading',SITE.aboutHeading);
  setText('#about-description',SITE.aboutDescription);
  setSafeHTML('#games-heading',SITE.gamesHeading);
  setText('#games-description',SITE.gamesDescription);
  setSafeHTML('#contact-heading',SITE.contactHeading);
  setText('#contact-description',SITE.contactDescription);
  setText('.footer-brand span',SITE.name);
  setText('#copyright',`© ${new Date().getFullYear()} ${SITE.name}. All rights reserved.`);
  [$('#contact-email'),$('#hero-email'),$('#footer-email'),$('#empty-contact')].filter(Boolean).forEach(el=>{
    el.href='mailto:'+SITE.email;
    if(el.id==='contact-email')el.replaceChildren(document.createTextNode(SITE.email+' ↗'));
  });
  document.querySelectorAll('img.brand-logo').forEach(img=>img.src=SITE.logo || 'assets/logo.svg');
  const socials=$('#social-links');
  if(socials){socials.replaceChildren();(SITE.socials||[]).forEach(s=>{
    if(!s.name||validLink(s.url)==='#')return;
    const a=document.createElement('a');a.href=validLink(s.url);a.rel='noopener noreferrer';a.target='_blank';a.textContent=s.name+' ↗';socials.append(a);
  });}
  const icons={gamepad:'◈',cube:'◇',zap:'↯',refresh:'↻'};
  const services=$('#services-grid');
  if(services && Array.isArray(SITE.services) && SITE.services.length){
    services.replaceChildren();SITE.services.forEach(s=>{
      const item=document.createElement('article');item.className='service-card';
      const n=document.createElement('div');n.className='service-number';n.textContent=s.number||'';
      const ic=document.createElement('div');ic.className='service-icon';ic.textContent=icons[s.icon]||'✦';
      const h=document.createElement('h3');h.textContent=s.title||'';
      const p=document.createElement('p');p.textContent=s.description||'';
      item.append(n,ic,h,p);services.append(item);
    });
  }
  const games=Array.isArray(SITE.games)?SITE.games.filter(g=>g&&g.title&&g.url).sort((a,b)=>Number(!!b.featured)-Number(!!a.featured)):[];
  const grid=$('#games-grid'),empty=$('#empty-games'),toolbar=$('#game-toolbar'),filters=$('#game-filters'),search=$('#game-search');
  const dialog=$('#game-dialog');let category='All';
  function openDetails(game){
    setText('#modal-title',game.title);setText('#modal-description',game.description||'');
    const gallery=$('#modal-gallery');gallery.replaceChildren();
    (game.screenshots?.length?game.screenshots:[game.image||'assets/game-placeholder.svg']).forEach(src=>{
      const im=document.createElement('img');im.src=src;im.alt=game.title+' screenshot';im.loading='lazy';im.onerror=()=>{im.onerror=null;im.src='assets/game-placeholder.svg'};gallery.append(im);
    });
    const l=$('#modal-link');l.href=validLink(game.url);l.textContent='View on '+(game.store||'Store')+' ↗';
    if(typeof dialog.showModal==='function')dialog.showModal();
  }
  function card(game){
    const article=document.createElement('article');article.className='game-card';
    const media=document.createElement('div');media.className='game-image';
    const image=document.createElement('img');image.src=game.image||'assets/game-placeholder.svg';image.alt=game.title+' artwork';image.loading='lazy';image.onerror=()=>{image.onerror=null;image.src='assets/game-placeholder.svg'};
    const badge=document.createElement('span');badge.className='category-chip';badge.textContent=game.category||'Game';media.append(image,badge);
    const info=document.createElement('div');info.className='game-body';
    const h=document.createElement('h3');h.textContent=game.title;
    const p=document.createElement('p');p.textContent=game.description||'';
    const tags=document.createElement('div');tags.className='game-tags';(game.tags||[]).forEach(t=>{const el=document.createElement('span');el.textContent=t;tags.append(el)});
    const buttons=document.createElement('div');buttons.className='game-buttons';
    const a=document.createElement('a');a.href=validLink(game.url);a.target='_blank';a.rel='noopener noreferrer';a.textContent='View on '+(game.store||'Store')+' ↗';
    const details=document.createElement('button');details.type='button';details.textContent='Details +';details.addEventListener('click',()=>openDetails(game));
    buttons.append(details,a);info.append(h,p,tags,buttons);article.append(media,info);return article;
  }
  function renderGames(){
    if(!grid)return;
    const q=(search?.value||'').trim().toLowerCase();
    const shown=games.filter(g=>(category==='All'||(g.category||'Other')===category)&&(!q||[g.title,g.description,g.category,...(g.tags||[])].join(' ').toLowerCase().includes(q)));
    grid.replaceChildren(...shown.map(card));
    empty.hidden=games.length>0&&shown.length>0;
    if(games.length>0 && shown.length===0){
      empty.hidden=false;empty.querySelector('h3').textContent='No matching games found.';empty.querySelector('p').textContent='Try another keyword or category.';
    }
  }
  if(games.length>0){
    toolbar.hidden=false;empty.hidden=true;
    const categories=['All',...new Set(games.map(g=>g.category||'Other'))];
    categories.forEach(c=>{const b=document.createElement('button');b.className='filter'+(c==='All'?' active':'');b.type='button';b.textContent=c;b.addEventListener('click',()=>{category=c;filters.querySelectorAll('button').forEach(btn=>btn.classList.toggle('active',btn===b));renderGames()});filters.append(b)});
    search.addEventListener('input',renderGames);renderGames();
  }
  $('#modal-close')?.addEventListener('click',()=>dialog.close());
  dialog?.addEventListener('click',(event)=>{if(event.target===dialog)dialog.close()});
  const menu=$('.menu-toggle'),nav=$('.header-nav');
  menu?.addEventListener('click',()=>{const open=nav.classList.toggle('is-open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'×':'☰'});
  nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('is-open');menu?.setAttribute('aria-expanded','false');if(menu)menu.textContent='☰'}));
})();
