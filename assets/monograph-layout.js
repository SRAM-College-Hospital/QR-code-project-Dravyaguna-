/* DG001 master-template renderer for DG002–DG007.
   Keeps each plant's existing text and image sources, but renders the same page structure. */
(function(){
 function run(){
  const doc=document.querySelector('.doc');
  if(!doc||doc.dataset.masterRendered==='1')return;
  const heroOld=doc.querySelector('.hero'),titleOld=doc.querySelector('.title');
  if(!heroOld||!titleOld)return;
  const sections=[...doc.querySelectorAll(':scope > .section')];
  const textOf=el=>(el?.textContent||'').replace(/\\s+/g,' ').trim();
  const rowValue=(section,term)=>{
   if(!section||!section.querySelectorAll)return '';const rows=[...section.querySelectorAll('.row')];
   const row=rows.find(x=>textOf(x.querySelector('.k')).toLowerCase().includes(term.toLowerCase()));
   return row?textOf(row.lastElementChild):'';
  };
  const findSection=terms=>sections.find(s=>terms.some(t=>textOf(s.querySelector('.st')).toLowerCase().includes(t)));
  const plantName=(titleOld.querySelector('.names .name strong')?.textContent||titleOld.querySelector('h1')?.textContent||'Medicinal Plant').trim();
  const botanical=(titleOld.querySelector('h1')?.innerHTML||'').trim();
  const authority=textOf(titleOld.querySelector('.authority'));
  const family=(authority.match(/Family:\\s*([^·]+)/i)||[])[1]?.trim()||rowValue(findSection(['plant identity'])||{},'Family')||'';
  const id=(titleOld.querySelector('.ey b')?.textContent||'').trim();
  const useful=titleOld.querySelector('.names .name:last-child strong')?.innerHTML||'Panchanga';
  const heroImgs=[...heroOld.querySelectorAll('img')];
  const gallerySection=sections.find(s=>s.querySelector('.gallery'));
  const galleryImgs=gallerySection?[...gallerySection.querySelectorAll('.gallery img')]:[];
  const allImgs=[...heroImgs,...galleryImgs].filter((im,i,arr)=>arr.findIndex(x=>x.src===im.src)===i);
  const imageUrl=heroImgs[0]?.getAttribute('src')||'';
  const galleryLabels=allImgs.map(im=>({src:im.getAttribute('src'),alt:im.alt||'Plant detail',caption:im.nextElementSibling?.textContent?.trim()||im.alt||'Plant detail'}));
  const propSection=findSection(['dravyaguna propert','ayurvedic properties']);
  const propRows=propSection?[...propSection.querySelectorAll('.row')]:[];
  const props=propRows.slice(0,4).map(row=>({label:textOf(row.querySelector('.k')),value:textOf(row.lastElementChild)}));
  const overviewSec=findSection(['plant identity','names & taxonomy','morphology']);
  const introText=(overviewSec?textOf(overviewSec).replace(/^Plant Identity/i,'').slice(0,420):textOf(titleOld).slice(0,420));
  const overviewText=introText.length>360?introText.slice(0,357)+'…':introText;
  const factRows=[
   ['Sanskrit Name',plantName],['Botanical Name',textOf(titleOld.querySelector('h1'))],
   ['Family',family],['Useful Part',textOf(titleOld.querySelector('.names .name:last-child strong'))||'Panchanga'],
   ['Drug ID',id],['Classical Category',(authority.match(/Category:\\s*([^·]+)/i)||[])[1]?.trim()||''],
   ['Habitat',rowValue(findSection(['morphology'])||{},'Distribution')]
  ].filter(x=>x[1]);
  const popups=[
   {key:'overview',icon:'◒',label:'Overview',sub:'Identity, habitat and classical profile',terms:['plant identity','names & taxonomy','morphology','varieties','distribution']},
   {key:'phyto',icon:'♧',label:'Phytoconstituents',sub:'Recorded constituents and plant chemistry',terms:['phytoconstituent','chemical constituents','phytochemistry']},
   {key:'uses',icon:'♟',label:'Therapeutic Uses',sub:'Traditional therapeutic applications',terms:['dravyaguna propert','ayurvedic properties','karma','therapeutic','uses']},
   {key:'dose',icon:'♙',label:'Dose & Administration',sub:'Historical dosage units from the source',terms:['dose','administration','dosage']},
   {key:'formulations',icon:'♧',label:'Formulations',sub:'Classical preparations listed in the monograph',terms:['formulation','preparation','yoga']},
   {key:'references',icon:'▣',label:'Classical References',sub:'Ayurvedic textual references',terms:['reference','classical text']}
  ];
  const used=new Set();
  const popupContent={};
  popups.forEach(p=>{
   const matches=sections.filter(s=>p.terms.some(t=>textOf(s.querySelector('.st')).toLowerCase().includes(t)));
   popupContent[p.key]=matches.map(s=>{used.add(s);return s.innerHTML}).join('')||'<p>Details are not separately listed in the existing monograph.</p>';
  });
  const other=sections.filter(s=>!used.has(s)&&!s.querySelector('.gallery'));
  if(other.length)popupContent.overview+=other.map(s=>s.innerHTML).join('');
  const page=document.createElement('main');page.className='master-page';
  const header=document.createElement('header');header.className='master-header';
  header.innerHTML='<div class="master-brand"><span class="master-mark">❧</span><div><strong>Dravyaguna Digital<br>Botanical Garden</strong><small>SRAM College &amp; Hospital</small><em>Explore · Learn · Conserve</em></div></div><div class="master-motto">Ancient Wisdom<br>for a Healthier Tomorrow</div><div class="master-planet"><span>✥</span><b>Plants<br>People<br>Planet</b></div>';
  const hero=document.createElement('section');hero.className='master-hero';
  const photo=document.createElement('div');photo.className='master-hero-photo';
  if(imageUrl){const im=document.createElement('img');im.src=imageUrl;im.alt=heroImgs[0]?.alt||plantName;photo.appendChild(im)}
  const quote=document.createElement('p');quote.textContent='“Knowledge from nature, for a healthier humanity”';photo.appendChild(quote);
  const info=document.createElement('div');info.className='master-hero-info';
  info.innerHTML='<span class="master-kicker">DRAVYAGUNA DIGITAL MONOGRAPH</span><span class="master-medal">✿<br>Medicinal<br>Plant</span><h1>'+plantName+'</h1><div class="master-sanskrit">'+(titleOld.querySelector('.names .name:first-child strong')?.innerHTML||'')+'</div><p class="master-common">'+authority+'</p><p class="master-botanical">'+botanical+'</p><div class="master-facts"><div><b>Family</b><span>'+family+'</span></div><div><b>Useful Part</b><span>'+textOf(titleOld.querySelector('.names .name:last-child strong'))+'</span></div><div><b>Drug ID</b><span>'+id+'</span></div></div><div class="master-properties"></div>';
  const pbox=info.querySelector('.master-properties');
  (props.length?props:[{label:'Rasa',value:'—'},{label:'Guna',value:'—'},{label:'Virya',value:'—'},{label:'Vipaka',value:'—'}]).forEach(p=>{const el=document.createElement('div');el.innerHTML='<b>'+p.label+'</b><span>'+p.value+'</span>';pbox.appendChild(el)});
  hero.append(photo,info);
  const gallery=document.createElement('section');gallery.className='master-gallery';
  gallery.innerHTML='<div class="master-gallery-head"><h2>✿ &nbsp; Plant Gallery</h2><p>Different parts, a single healing legacy</p></div>';
  const strip=document.createElement('div');strip.className='master-pictures';
  galleryLabels.slice(0,5).forEach(item=>{const fig=document.createElement('figure');const im=document.createElement('img');im.src=item.src;im.alt=item.alt;const cap=document.createElement('figcaption');cap.textContent=item.caption;fig.append(im,cap);strip.append(fig)});
  gallery.appendChild(strip);
  const overview=document.createElement('section');overview.className='master-overview';
  const facts=factRows.map(([k,v])=>'<dt>'+k+'</dt><dd>'+v+'</dd>').join('');
  overview.innerHTML='<article class="master-overview-inner"><aside class="master-quote">⌁<br>“Nourishing<br>Mind, Body<br>and Life”</aside><h2>◒ &nbsp; Overview</h2><p>'+overviewText+'</p><div class="master-overview-panels"><section class="master-panel master-high"><h3>🌿 &nbsp;Key Highlights</h3><ul><li>Classical Ayurvedic medicinal plant</li><li>'+plantName+' — '+authority+'</li><li>Useful part: '+textOf(titleOld.querySelector('.names .name:last-child strong'))+'</li></ul></section><section class="master-panel master-quick"><h3>🌺 &nbsp;Quick Facts</h3><dl>'+facts+'</dl></section></div></article></section>';
  const cards=document.createElement('section');cards.className='master-topic-grid';
  popups.forEach(p=>{const b=document.createElement('button');b.className='master-topic-card';b.type='button';b.innerHTML='<span>'+p.icon+'</span><strong>'+p.label+'</strong><small>'+p.sub+'</small>';b.addEventListener('click',()=>openPopup(p,b));cards.appendChild(b)});
  const footer=document.createElement('footer');footer.className='master-footer';footer.innerHTML='<p><b>🌳 &nbsp;Dravyaguna Digital Botanical Garden</b><br>SRAM College &amp; Hospital<br>Karnataka, India</p><p>Knowledge from Nature<br>for a Healthier Humanity</p><p>“Let us preserve<br>the plants that preserve us.”</p>';
  page.append(header,hero,gallery,overview,cards,footer);doc.replaceWith(page);
  const modal=document.createElement('div');modal.className='master-modal';modal.hidden=true;modal.innerHTML='<div class="master-modal-card"><button type="button" class="master-close" aria-label="Close">×</button><div class="master-modal-body"></div></div>';document.body.appendChild(modal);
  const body=modal.querySelector('.master-modal-body'),close=modal.querySelector('.master-close');let trigger=null;
  function hide(){modal.hidden=true;document.body.style.overflow='';if(trigger)trigger.focus()}
  function openPopup(p,b){trigger=b;body.innerHTML='<h2>'+p.label+'</h2>'+popupContent[p.key];modal.hidden=false;document.body.style.overflow='hidden';close.focus()}
  close.addEventListener('click',hide);modal.addEventListener('click',e=>{if(e.target===modal)hide()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.hidden)hide()});
  doc.dataset.masterRendered='1';
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();