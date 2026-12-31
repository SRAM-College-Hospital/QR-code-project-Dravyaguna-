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
    const main=document.createElement('section');main.className='premium-topic-grid';main.setAttribute('aria-label','Plant monograph topics');
    const topics=[
      {key:'overview',icon:'◒',label:'Overview',sub:'Identity, habitat and classical profile',match:/identity|taxonomy|names|morphology|identification|variet|distribution|habitat/i},
      {key:'phyto',icon:'♧',label:'Phytoconstituents',sub:'Recorded constituents and plant chemistry',match:/phytoconstituent|chemical|constituent|phytochemical/i},
      {key:'uses',icon:'♟',label:'Therapeutic Uses',sub:'Traditional therapeutic applications',match:/dravyaguna propert|karma|therapeutic use|action/i},
      {key:'dose',icon:'♙',label:'Dose & Administration',sub:'Historical dosage units from the source',match:/part used|dose|administration/i},
      {key:'formulations',icon:'♧',label:'Formulations',sub:'Classical preparations listed in the monograph',match:/preparation|formulation|yoga/i},
      {key:'references',icon:'▣',label:'Classical References',sub:'Ayurvedic textual references',match:/classical reference|references/i}
    ];
    const assigned=new Set();
    function sectionMarkup(list){return list.map(section=>{assigned.add(section);return '<section class="premium-popup-section">'+section.innerHTML+'</section>'}).join('')}
    const popupContent={};
    topics.forEach(topic=>{
      const matched=sections.filter(section=>topic.match.test((section.querySelector('.st')?.textContent||'').trim()));
      popupContent[topic.key]=sectionMarkup(matched);
    });
    const remaining=sections.filter(section=>!assigned.has(section));
    if(remaining.length)popupContent.overview+=sectionMarkup(remaining);
    topics.forEach(topic=>{
      const button=document.createElement('button');button.type='button';button.className='premium-topic-card';button.dataset.topic=topic.key;button.setAttribute('aria-haspopup','dialog');
      button.innerHTML='<span>'+topic.icon+'</span><strong>'+topic.label+'</strong><small>'+topic.sub+'</small>';
      button.addEventListener('click',()=>openTopic(topic,button));
      main.appendChild(button);
    });
    if(refs){refs.classList.add('premium-references');main.appendChild(refs)}
    const footer=document.createElement('footer');footer.className='garden-footer';
    footer.innerHTML='<div><strong>❧ &nbsp; Dravyaguna Digital Botanical Garden</strong><br>SRAM College & Hospital · Karnataka, India</div><div class="garden-footer-motto">Knowledge from Nature<br>for a Healthier Humanity</div><div class="garden-footer-preserve">“Let us preserve the plants<br>that preserve us.”</div>';
    doc.replaceChildren(header,heroWrap,galleryWrap,main,footer);
    hero.remove();doc.dataset.premiumLayout='1';
    const modal=document.createElement('div');modal.className='premium-detail-modal';modal.hidden=true;modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');
    modal.innerHTML='<div class="premium-detail-card"><button class="premium-detail-close" type="button" aria-label="Close details">×</button><div class="premium-detail-body"></div></div>';
    document.body.appendChild(modal);
    const modalBody=modal.querySelector('.premium-detail-body'),close=modal.querySelector('.premium-detail-close');
    let lastTrigger=null;
    function closeModal(){modal.hidden=true;document.body.style.overflow='';if(lastTrigger)lastTrigger.focus()}
    function openTopic(topic,trigger){lastTrigger=trigger;modalBody.innerHTML='<h2>'+topic.label+'</h2>'+(popupContent[topic.key]||'<p>No additional details are available in this monograph section.</p>');modal.hidden=false;document.body.style.overflow='hidden';modalBody.scrollTop=0;close.focus()}
    close.addEventListener('click',closeModal);
    modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.hidden)closeModal()});
    if(side.firstElementChild)side.firstElementChild.classList.add('active');
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();