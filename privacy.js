/* Loads editable privacy-content.js; static policy remains visible if JS is unavailable. */
(function(){
  if (typeof PRIVACY === 'undefined') return;
  const date=document.getElementById('privacy-date');
  if(date)date.textContent='LAST UPDATED: '+PRIVACY.lastUpdated.toUpperCase();
  const body=document.getElementById('policy-content');
  if(body && PRIVACY.html){body.innerHTML=PRIVACY.html;}
  const toc=document.getElementById('policy-toc');
  const headings=body?.querySelectorAll('h2')||[];
  if(toc){toc.replaceChildren();headings.forEach((h,i)=>{
    const match=h.textContent.trim().match(/^(\d+)\./);
    const id=match?'policy-'+match[1]:'policy-other-'+i;
    h.id=id;
    if(!match)return;
    const a=document.createElement('a');a.href='#'+id;a.textContent=h.textContent.replace(/^\d+\.\s*/, '');toc.append(a);
  });}
  const menu=document.querySelector('.menu-toggle');const nav=document.querySelector('.header-nav');
  menu?.addEventListener('click',()=>{const open=nav.classList.toggle('is-open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'×':'☰'});
})();
