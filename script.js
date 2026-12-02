const sections = [
  {title:'Credentials & approach',start:1,end:12,credit:'Remark'},
  {title:'Housing.com Ã— IPL',start:13,end:16,credit:'Remark'},
  {title:'Universal Communications / Vozi',start:17,end:23,credit:'Remark'},
  {title:'Bharat Horns & 9Media',start:24,end:31,credit:'Remark'},
  {title:'Parchisi Club',start:32,end:33,credit:'Remark'},
  {title:'Real estate & home improvement',start:34,end:41,credit:'Remark'},
  {title:'Food & beverages',start:42,end:46,credit:'Remark'},
  {title:'Commerce & identity',start:47,end:50,credit:'Remark'},
  {title:'Technology & new-age products',start:51,end:55,credit:'Remark'},
  {title:'Animation & openers',start:56,end:61,credit:'Remark'},
  {title:'Interplay media work',start:62,end:62,credit:'Interplay'},
  {title:'Film & 3D production',start:63,end:71,credit:'10th Floor / Interplay'},
  {title:'Product visualisation',start:72,end:75,credit:'10th Floor'},
  {title:'Architecture & industrial films',start:76,end:80,credit:'10th Floor'},
  {title:'Campaign & production work',start:81,end:86,credit:'10th Floor / Interplay'},
  {title:'Credentials, clients & reach',start:87,end:91,credit:'Remark'}
];

const links = {
  16:[['Full project','https://www.behance.net/gallery/173952135/Housingcom-IPL-Campaign']],
  19:[['Watch project','https://drive.google.com/file/d/1HOdVvJp4zXbs-23CZxvRTd0tfVXDRINX/view?usp=sharing']],
  22:[['Full project','https://www.behance.net/gallery/154344183/Branding-Ride-Booking-Platform']],
  24:[['Full project','https://www.behance.net/gallery/165940887/Bharat-Horns-Communication-Project']],
  25:[['Visit website','https://bharathorns.in/']],26:[['Watch film','https://www.youtube.com/watch?v=cHW8eNHrz90']],27:[['Visit website','https://9mediaonline.com/']],
  32:[['Film 01','https://drive.google.com/file/d/139lPFlBBO6vmxM8pmXgsEdwod-iZKGGo/view'],['Film 02','https://drive.google.com/file/d/1ZFGWY80TS82weoDINbsGuIZ4kF4hx6rD/view']],
  33:[['Project files','https://drive.google.com/drive/folders/1eo_cA12xDd84MfI8ZNCYFtJDdVxpCfeB']],40:[['Full project','https://www.behance.net/gallery/165302813/AShridhar-Visual-Design']],
  46:[['Full project','https://www.behance.net/gallery/121260555/Social-Media-Management']],50:[['Full project','https://www.behance.net/gallery/118039755/Brand-Identity-Domestic-Articles']],
  52:[['Full project','https://www.behance.net/gallery/134631097/Project-NFT-UI']],54:[['Full project','https://www.behance.net/gallery/121205347/Electric-Car-Display-UI']],55:[['Full project','https://www.behance.net/gallery/121982535/Meet-Your-AI-Friend-UI']],
  60:[['Watch reel','https://www.instagram.com/reel/Cks3rfRgXSn/']],62:[['Media work','https://drive.google.com/drive/folders/1BiRRDCzhrUBdkE7MPVOX7yDN3mH9vpIt?usp=sharing']],65:[['Watch film','https://www.youtube.com/watch?v=dyeNGJbeO7c']],67:[['Watch promo','https://www.youtube.com/watch?v=mNkAfsrc2R4']],82:[['Watch film','https://www.youtube.com/watch?v=SKKIx2MbI_M']],84:[['Watch film','https://www.youtube.com/watch?v=kErsedgmxnM']]
};

const slides = document.querySelector('#slides');
const motionMonths=document.querySelector('#motion-months');
const motionPages=[['nov',1,'November 2022 Â· Case study cover'],['nov',2,'Campaign approach'],['nov',3,'November overview'],['nov',4,'November impressions'],['nov',5,'November engagement'],['nov',6,'November top content'],['dec',3,'December overview'],['dec',4,'December impressions'],['dec',5,'December engagement'],['dec',6,'December top content'],['jan',3,'January overview'],['jan',4,'January impressions'],['jan',5,'January engagement'],['jan',6,'January top content']];
const motionSection=document.createElement('section');motionSection.className='motion-month';motionSection.setAttribute('aria-label','Motion Education case study highlights');const motionHead=document.createElement('div');motionHead.className='motion-month-head';motionHead.innerHTML='<h3>Selected performance story</h3><span>14 unique pages Â· scroll â†’</span>';const motionRail=document.createElement('div');motionRail.className='motion-rail';motionPages.forEach(([key,page,labelText])=>{const figure=document.createElement('figure');figure.className='motion-page';const img=document.createElement('img');img.src=window.MOTION[`${key}-${String(page).padStart(2,'0')}`];img.alt=`Motion Education social media case study: ${labelText}`;img.loading='lazy';img.decoding='async';const caption=document.createElement('figcaption');caption.textContent=labelText;figure.append(img,caption);motionRail.append(figure)});motionSection.append(motionHead,motionRail);motionMonths.append(motionSection);
for(let page=1; page<=91; page++){
  if(page===91) continue;
  const section=sections.find(s=>page>=s.start&&page<=s.end);
  const article=document.createElement('article'); article.className='slide'; article.id=`slide-${page}`; article.dataset.page=String(page).padStart(2,'0'); article.dataset.title=section.title;
  const img=document.createElement('img'); img.src=window.SLIDES[page]; img.alt=`Portfolio page ${page}: ${section.title}, collaborative work credited to ${section.credit}`; img.loading=page<3?'eager':'lazy'; img.decoding='async'; article.append(img);
  if(links[page]){const box=document.createElement('div');box.className='slide-links';links[page].forEach(([label,url])=>{const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noreferrer';a.textContent=`${label} â†—`;box.append(a)});article.append(box)}
  slides.append(article);
}

const list=document.querySelector('#index-list'); sections.forEach((s,i)=>{const a=document.createElement('a');a.href=`#slide-${s.start}`;a.innerHTML=`<small>${String(i+1).padStart(2,'0')}</small><span>${s.title}</span><small>${String(s.start).padStart(2,'0')}â€“${String(s.end).padStart(2,'0')}</small>`;a.addEventListener('click',closeIndex);list.append(a)});
const sectionNav=document.querySelector('#section-nav');sections.forEach((s,i)=>{const a=document.createElement('a');a.href=`#slide-${s.start}`;a.dataset.start=s.start;a.dataset.end=s.end;a.innerHTML=`<small>${String(i+1).padStart(2,'0')}</small>${s.title}`;sectionNav.append(a)});
const panel=document.querySelector('.project-index'); function openIndex(){panel.classList.add('open');panel.setAttribute('aria-hidden','false');document.querySelector('.index-close').focus()} function closeIndex(){panel.classList.remove('open');panel.setAttribute('aria-hidden','true')}
document.querySelectorAll('.index-open').forEach(b=>b.addEventListener('click',openIndex));document.querySelector('.index-close').addEventListener('click',closeIndex);
const slideEls=[...document.querySelectorAll('.slide')]; const label=document.querySelector('#progress-label'); let current=0;
const sectionLinks=[...document.querySelectorAll('.section-nav a')];
function updateSectionNav(page){sectionLinks.forEach(a=>{const active=page>=+a.dataset.start&&page<=+a.dataset.end;a.classList.toggle('active',active);if(active){const left=a.offsetLeft-(sectionNav.clientWidth-a.offsetWidth)/2;sectionNav.scrollTo({left:Math.max(0,left),behavior:'smooth'})}})}
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');current=slideEls.indexOf(e.target);label.textContent=`${String(current+1).padStart(2,'0')} / 90`;updateSectionNav(current+1)}}),{rootMargin:'-30% 0px -45% 0px',threshold:0});slideEls.forEach(s=>observer.observe(s));
function go(delta){const active=document.activeElement;if(['INPUT','TEXTAREA'].includes(active.tagName))return;current=Math.max(0,Math.min(slideEls.length-1,current+delta));slideEls[current].scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
document.addEventListener('keydown',e=>{if(['ArrowDown','PageDown'].includes(e.key)){e.preventDefault();go(1)}if(['ArrowUp','PageUp'].includes(e.key)){e.preventDefault();go(-1)}if(e.key.toLowerCase()==='i')openIndex();if(e.key==='Escape')closeIndex()});
const toggle=document.querySelector('.nav-toggle'),nav=document.querySelector('.nav-links');toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',open)});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
let noteTimer;document.querySelectorAll('.slide-links a').forEach(a=>a.addEventListener('click',()=>{const n=document.querySelector('#cursor-note');n.textContent='Opening original project link';n.classList.add('show');clearTimeout(noteTimer);noteTimer=setTimeout(()=>n.classList.remove('show'),1800)}));

