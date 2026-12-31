/* Shared premium botanical monograph layout.
   Reorganises existing plant-specific content without rewriting it. */
(function(){
  function build(){
    const doc=document.querySelector('.doc');
    if(!doc || doc.dataset.premiumLayout==='1') return;
    const hero=doc.querySelector(':scope > .hero');
    const title=doc.querySelector(':scope > .title');
    if(!hero||!title) return;
    const sections=[...doc.querySelectorAll(':scope > .section')];
    const gallery=sections.find(s=>(s.querySelector('.st')?.textContent||'').toLowerCase().includes('gallery'));
    const refs=doc.querySelector(':scope > .refs');
    const oldFooter=doc.querySelector(':scope > .footer');
    const header=document.createElement('header');header.className='garden-header';
    header.innerHTML='<div class="garden-brand"><div class="garden-mark">❧</div><div><strong>Dravyaguna Digital<br>Botanical Garden</strong><small>SRAM College & Hospital</small><em>Explore · Learn · Conserve</em></div></div><div class="garden-motto">Ancient Wisdom<br>for a Healthier Tomorrow</div><div class="garden-planet"><span class="garden-qr">✥</span><span>Plants<br>People<br>Planet</span></div>';
    const image=hero.querySelector('img');
    const heroWrap=document.createElement('div');heroWrap.className='premium-hero';
    const photo=document.createElement('div');photo.className='premium-hero-photo';
    if(image){const clone=image.cloneNode(true);clone.loading='eager';photo.appendChild(clone)}
    const quote=document.createElement('div');quote.className='premium-photo-quote';quote.textContent='“Knowledge from nature, for a healthier humanity”';
    photo.appendChild(quote);
    const info=document.createElement('div');info.className='premium-hero-info';info.appendChild(title);
    const code=title.querySelector('.ey b');if(code){code.classList.add('premium-code')}
    const med=document.createElement('div');med.className='premium-medical';med.innerHTML='✿<br>Medicinal<br>Plant';info.appendChild(med);
    heroWrap.append(photo,info);
    const galleryWrap=document.createElement('div');galleryWrap.className='premium-gallery';
    const galleryHeading=document.createElement('div');galleryHeading.className='premium-gallery-heading';galleryHeading.innerHTML='<strong>✿ &nbsp; Plant Gallery</strong><em>Different parts, a single healing legacy</em>';
    galleryWrap.appendChild(galleryHeading);
    if(gallery){gallery.classList.add('premium-gallery-content');galleryWrap.appendChild(gallery)}
    else {const g=document.createElement('div');g.className='premium-gallery-content';[...hero.querySelectorAll('img')].forEach((im,i)=>{const f=document.createElement('figure');f.className='photo';f.append(im.cloneNode(true));const c=document.createElement('figcaption');c.textContent=im.alt||'Plant detail';f.append(c);g.append(f)});galleryWrap.append(g)}
    const main=document.createElement('div');main.className='premium-main';
    const side=document.createElement('nav');side.className='premium-sidebar';side.setAttribute('aria-label','Monograph sections');
    const content=document.createElement('div');content.className='premium-content';
    sections.filter(s=>s!==gallery).forEach((section,i)=>{
      const heading=section.querySelector('.st');
      const label=(heading?.textContent||'Plant information').trim();
      const id='section-'+(i+1);section.id=id;section.classList.add('premium-section');
      const button=document.createElement('a');button.href='#'+id;button.textContent=label;button.className='premium-nav-link';
      side.appendChild(button);content.appendChild(section);
    });
    if(refs)content.appendChild(refs);
    main.append(side,content);
    const footer=document.createElement('footer');footer.className='garden-footer';
    footer.innerHTML='<div><strong>❧ &nbsp; Dravyaguna Digital Botanical Garden</strong><br>SRAM College & Hospital · Karnataka, India</div><div class="garden-footer-motto">Knowledge from Nature<br>for a Healthier Humanity</div><div class="garden-footer-preserve">“Let us preserve the plants<br>that preserve us.”</div>';
    doc.replaceChildren(header,heroWrap,galleryWrap,main,footer);
    hero.remove();doc.dataset.premiumLayout='1';
    side.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{side.querySelectorAll('a').forEach(x=>x.classList.remove('active'));a.classList.add('active')}));
    if(side.firstElementChild)side.firstElementChild.classList.add('active');
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();