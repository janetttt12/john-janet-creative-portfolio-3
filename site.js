(() => {
 const cfg=window.JJ_CONFIG||{}, $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
 const links={behance:cfg.BEHANCE_URL,upwork:cfg.UPWORK_URL,linkedin:cfg.LINKEDIN_URL,instagram:cfg.INSTAGRAM_URL,x:cfg.X_URL};
 $$('[data-link]').forEach(a=>{const u=links[a.dataset.link];if(u)a.href=u});
 $('#year').textContent=new Date().getFullYear();
 $('#menu-toggle')?.addEventListener('click',()=>$('#nav').classList.toggle('open'));
 $$('#nav a').forEach(a=>a.addEventListener('click',()=>$('#nav').classList.remove('open')));
 const reelTrack=$('#reel-track');if(reelTrack&&!reelTrack.dataset.looped){[...reelTrack.children].forEach(node=>{const clone=node.cloneNode(true);clone.setAttribute('aria-hidden','true');reelTrack.appendChild(clone)});reelTrack.dataset.looped='true'}
 const cursor=$('.cursor-glow');window.addEventListener('pointermove',e=>{if(cursor){cursor.style.left=e.clientX+'px';cursor.style.top=e.clientY+'px'}});
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});
 $$('.reveal').forEach(el=>observer.observe(el));
 const filters=$$('#filters [data-filter]');let active='All',projects=[];
 function render(){const grid=$('#project-grid'),shown=projects.filter(p=>active==='All'||p.niche===active);if(!shown.length){grid.innerHTML='<div class="empty-work"><span>✳</span><h3>Your work goes here.</h3><p>Publish a project from your private studio dashboard and it will appear in this gallery.</p><a class="text-link" href="admin.html">Open project studio ↗</a></div>';return}
 grid.innerHTML=shown.map((p,i)=>{const preview=p.video_url&&isVideo(p.video_url)?`<video class="project-preview-video" src="${esc(p.video_url)}" muted playsinline loop autoplay preload="auto" aria-label="${esc(p.title)} video preview"></video>`:p.cover_url?`<img src="${esc(p.cover_url)}" alt="${esc(p.title)}" loading="lazy">`:'<div class="project-media-placeholder">JOHN JANET / SELECTED WORK</div>';return `<article class="project-card project-card-clickable" data-project-index="${i}" tabindex="0" role="button" aria-label="View project: ${esc(p.title)}"><div class="project-media">${preview}${p.video_url&&isVideo(p.video_url)?'<span class="project-media-tag">VIDEO</span>':''}</div><div class="project-info"><small>${esc(p.niche||'CREATIVE PROJECT').toUpperCase()}</small><h3>${esc(p.title)}</h3><p>${esc(p.description||'')}</p><span class="text-link">Read more ↗</span></div></article>`}).join('')}
 function esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
 function galleryItems(value){if(Array.isArray(value))return value.filter(Boolean);if(!value)return [];try{const a=JSON.parse(value);return Array.isArray(a)?a.filter(Boolean):[]}catch{return String(value).split(/\\r?\\n|,/).map(x=>x.trim()).filter(Boolean)}}
 function isVideo(url){return /\.(mp4|webm|mov|m4v)(\?|$)/i.test(String(url||''))}
 function openProject(p){
  const modal=$('#project-modal'),content=$('#project-modal-content');if(!modal||!content)return;
  const gallery=galleryItems(p.gallery_urls),tools=Array.isArray(p.tools)?p.tools.join(' · '):(p.tools||'');
  const media=[...(p.video_url?[p.video_url]:[]),...gallery];
  const photos=media.filter(u=>!isVideo(u)),videos=media.filter(isVideo);
  content.innerHTML=`<div class="project-modal-top"><span>JOHN JANET / SELECTED WORK</span><button class="project-modal-close" type="button" aria-label="Close">×</button></div><div class="project-modal-body"><p class="eyebrow">${esc(p.niche||'CREATIVE PROJECT')}</p><h2>${esc(p.title||'Project')}</h2>${p.cover_url?`<img class="project-modal-cover" src="${esc(p.cover_url)}" alt="${esc(p.title||'Project cover')}">`:''}<div class="project-modal-copy"><h3>THE PROJECT</h3><p>${esc(p.description||'Project details coming soon.')}</p>${tools?`<h3>TOOLS & PROCESS</h3><p>${esc(tools)}</p>`:''}</div>${videos.length?`<h3 class="media-heading">VIDEO WORK</h3><div class="project-modal-video-grid">${videos.map((u,i)=>`<video src="${esc(u)}" controls playsinline preload="metadata" aria-label="${esc(p.title||'Project')} video ${i+1}"></video>`).join('')}</div>`:''}${photos.length?`<h3 class="media-heading">PROJECT GALLERY</h3><div class="project-modal-gallery">${photos.map((u,i)=>`<img src="${esc(u)}" alt="${esc(p.title||'Project')} image ${i+1}" loading="lazy">`).join('')}</div>`:''}</div>`;
  modal.hidden=false;modal.setAttribute('aria-hidden','false');document.body.classList.add('modal-open');
  const close=()=>{modal.hidden=true;modal.setAttribute('aria-hidden','true');document.body.classList.remove('modal-open')};
  content.querySelector('.project-modal-close').addEventListener('click',close);
  modal.onclick=e=>{if(e.target===modal)close()};
  const keyClose=e=>{if(e.key==='Escape'&&!modal.hidden){close();document.removeEventListener('keydown',keyClose)}};
  document.addEventListener('keydown',keyClose);content.querySelector('.project-modal-close').focus();
 }
 const projectGrid=$('#project-grid');
 projectGrid?.addEventListener('click',e=>{const card=e.target.closest('[data-project-index]');if(card){const visible=projects.filter(p=>active==='All'||p.niche===active);openProject(visible[Number(card.dataset.projectIndex)])}});
 projectGrid?.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){const card=e.target.closest('[data-project-index]');if(card){e.preventDefault();const visible=projects.filter(p=>active==='All'||p.niche===active);openProject(visible[Number(card.dataset.projectIndex)])}}});

 filters.forEach(b=>b.addEventListener('click',()=>{active=b.dataset.filter;filters.forEach(x=>x.classList.toggle('active',x===b));render()}));
 $$('[data-filter]:not(#filters [data-filter])').forEach(a=>a.addEventListener('click',()=>{active=a.dataset.filter;filters.forEach(x=>x.classList.toggle('active',x.dataset.filter===active));render()}));
 if(cfg.CONTACT_EMAIL){$('#contact-email').href='mailto:'+cfg.CONTACT_EMAIL}else{$('#contact-email').addEventListener('click',e=>{e.preventDefault();alert('Please add your contact email in config.js to activate this button.')})}
 async function load(){if(!window.supabase||!cfg.SUPABASE_URL||!cfg.SUPABASE_ANON_KEY||cfg.SUPABASE_ANON_KEY.includes('PASTE_'))return;try{const client=window.supabase.createClient(cfg.SUPABASE_URL,cfg.SUPABASE_ANON_KEY);const {data,error}=await client.from('portfolio_projects').select('*').eq('published',true).order('created_at',{ascending:false});if(!error){projects=data||[];render()}}catch(e){console.warn('Portfolio projects could not load',e)}}
 load();
})();


// Play the About film automatically when it enters the visitor's view.
// Muted autoplay is permitted by modern browsers; controls remain available for sound.
const aboutFilm = document.querySelector('.about-film-frame video');
if (aboutFilm && 'IntersectionObserver' in window) {
 const filmObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
   if (entry.isIntersecting && entry.intersectionRatio >= 0.45) {
    aboutFilm.play().catch(() => {});
   } else {
    aboutFilm.pause();
   }
  });
 }, { threshold: [0, 0.45, 1] });
 filmObserver.observe(aboutFilm);
}


// Mini Janet stays stationed in her original hero position.
const miniWelcome = document.querySelector('#mini-janet-welcome');
if (miniWelcome) {
 miniWelcome.querySelector('button')?.addEventListener('click', () => miniWelcome.remove());
}



/* Mini Janet free portfolio FAQ assistant — no external API required */
(()=>{
 const form=document.querySelector('#mini-chat-form'),input=document.querySelector('#mini-chat-input'),thread=document.querySelector('#mini-chat-thread');
 if(!form||!input||!thread)return;
 const answers=[
  {keys:['service','offer','do','help','work you do'],reply:'John offers Klaviyo email marketing, Shopify support, email flows and campaigns, website design, graphic design, AI-powered video content, social media creatives and workflow automation. Which service are you interested in?'},
  {keys:['portfolio','project','example','work sample','case study'],reply:'You can explore John’s selected work in the portfolio section. Use the project filters to browse website design, graphics, email marketing, AI video, social content and automation projects.'},
  {keys:['klaviyo','email','abandoned cart','welcome flow','automation flow'],reply:'John works with Klaviyo email marketing, including welcome series, abandoned-cart flows, post-purchase journeys, segmentation and campaigns. Visit the email projects section to explore related work.'},
  {keys:['shopify','store','ecommerce','e-commerce'],reply:'John can support Shopify-focused work alongside Klaviyo, including email marketing experiences that help an online store communicate with its customers.'},
  {keys:['price','cost','charge','rate','budget','how much'],reply:'Project pricing depends on the scope and requirements. I don’t want to guess a price for John. Please use the contact section to discuss your project directly.'},
  {keys:['contact','hire','work together','book','email john','reach'],reply:'Lovely! You can reach John through the contact section of this website. Share a little about your project and the service you need.'},
  {keys:['about','who is john','background','experience'],reply:'John Janet is a creative digital designer working across brand experiences, email marketing, AI-powered content and workflow automation. Explore the About section to learn more.'},
  {keys:['tool','software','platform','canva','figma','make.com','google flow','capcut'],reply:'John’s toolkit includes Klaviyo, Shopify, Canva, Figma, Make.com, Google Flow and CapCut. The toolkit section shows the platforms used across her creative work.'},
  {keys:['location','where','lagos','nigeria'],reply:'John Janet is based in Lagos, Nigeria and is open to working with clients remotely.'}
 ];
 function addMessage(text,type){const el=document.createElement('div');el.className='mini-chat-message '+type;el.textContent=text;thread.appendChild(el);thread.scrollTop=thread.scrollHeight}
 function respond(question){const q=question.toLowerCase(),match=answers.find(item=>item.keys.some(k=>q.includes(k)));addMessage(match?match.reply:'Thanks for your question! I can help with John’s services, portfolio, tools, email marketing, pricing guidance and how to get in touch. Try asking about one of those topics, or contact John directly for something specific.','assistant')}
 function send(text){const clean=(text||'').trim();if(!clean)return;thread.querySelector('.mini-chat-suggestions')?.remove();addMessage(clean,'visitor');input.value='';respond(clean)}
 form.addEventListener('submit',e=>{e.preventDefault();send(input.value)});
 thread.addEventListener('click',e=>{const button=e.target.closest('[data-mini-question]');if(button)send(button.dataset.miniQuestion)});
})();
