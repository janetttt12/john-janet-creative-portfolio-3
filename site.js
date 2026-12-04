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





/* Mini Janet — service-aware portfolio guide with practical, honest guidance */
(()=>{
 const form=document.querySelector('#mini-chat-form'),input=document.querySelector('#mini-chat-input'),thread=document.querySelector('#mini-chat-thread');
 if(!form||!input||!thread)return;
 let lastTopic='';
 const services={
  'ai-video':{
   keys:['ai video','ai-video','ai ugc','ugc','google flow','video generation','ai generated video','product video','video ad'],
   name:'AI video creation',
   overview:'John creates AI-powered video content, including UGC-style concepts, product-promo videos and visual storytelling. Her toolkit includes Google Flow and CapCut.',
   guide:'A sensible workflow is: (1) decide the goal and audience, (2) choose the video format and length, (3) write a short hook-led script, (4) prepare consistent scene and character prompts, (5) generate the clips in Google Flow, and (6) edit, add captions and sound in CapCut. Start with one clear message rather than trying to fit everything into one video.',
   ask:'Are you planning a product advert, an AI UGC-style video, or a story/reel?'
  },
  'email-marketing':{
   keys:['klaviyo','email marketing','email flow','email automation','abandoned cart','welcome series','welcome flow','post purchase','post-purchase','browse abandonment','win back','win-back','email campaign','newsletter','email template'],
   name:'Klaviyo email marketing',
   overview:'John works on Klaviyo email marketing: welcome series, abandoned-cart flows, browse-abandonment flows, post-purchase journeys, win-back flows, segmentation, email template design and campaigns.',
   guide:'For a Shopify store, a practical starting order is: (1) connect and check the Shopify–Klaviyo integration, (2) collect consent correctly, (3) build a welcome flow, (4) set up an abandoned-cart flow, (5) add post-purchase messages, and (6) review deliverability and performance. Keep messages useful and avoid sending too frequently.',
   ask:'Are you starting from scratch, improving existing flows, or planning a one-off campaign?'
  },
  'shopify':{
   keys:['shopify','online store','ecommerce','e-commerce','shopify store','product page','store setup'],
   name:'Shopify support',
   overview:'John’s e-commerce work includes Shopify-focused website experiences and Klaviyo integration for customer email marketing.',
   guide:'Before changing a store, clarify the products, target customer, key pages and desired action. Check the mobile shopping experience, product descriptions, navigation, checkout path and email capture. For retention, connect the store with Klaviyo and plan consent-based customer journeys.',
   ask:'Do you need help with the store design, product pages, or connecting Shopify to Klaviyo?'
  },
  'automation':{
   keys:['workflow automation','make.com','make automation','business automation','automate','automation','rss','buffer','integration','connect apps'],
   name:'Workflow automation',
   overview:'John builds workflow automations that connect tools and reduce repetitive manual work. Her toolkit includes Make.com, and her experience includes content-publishing workflows and integrations.',
   guide:'A good automation starts with a repeatable process. Map the trigger, the data each step needs, the action to take, and what should happen if a step fails. Test with sample data, add error handling, and monitor usage so the workflow stays reliable.',
   ask:'Which task do you want to automate, and which apps are involved?'
  },
  'graphic-design':{
   keys:['graphic design','graphics','flyer','brand design','branding','social media design','social graphics','canva design','figma design','poster','banner'],
   name:'Graphic and social design',
   overview:'John creates visual design assets such as brand graphics, flyers, banners and social media creatives, using tools including Canva and Figma.',
   guide:'Start with the purpose, audience, platform and one main message. Choose the correct dimensions, establish a clear visual hierarchy, use a consistent type and colour system, and keep the call to action easy to find. Check readability on a phone before publishing.',
   ask:'What are you designing: a flyer, social post, ad creative, banner or brand asset?'
  },
  'web-design':{
   keys:['website design','web design','website','landing page','portfolio website','web development','vercel','site redesign'],
   name:'Website and landing-page design',
   overview:'John works on website and digital experience design, including portfolio and landing-page projects.',
   guide:'A useful website plan begins with the visitor and the action you want them to take. Organise the page around a clear headline, relevant proof or work samples, concise service information and a visible contact action. Test navigation, forms, loading and mobile layouts before launch.',
   ask:'Are you creating a new website, improving an existing one, or building a landing page?'
  },
  'video-editing':{
   keys:['video editing','edit videos','video editor','capcut editing','reels editing','short form video','short-form video','subtitles','captions'],
   name:'Video editing',
   overview:'John offers video-editing and short-form social content support. CapCut is part of her creative toolkit.',
   guide:'For a short social video, open with the strongest moment, remove pauses, keep the pacing purposeful, add readable captions, balance audio and finish with one clear call to action. Preview it on a phone before exporting.',
   ask:'Are you editing a Reel, TikTok, advert, tutorial or longer video?'
  },
  'social-content':{
   keys:['social media content','social media','content calendar','instagram content','tiktok content','reels','social post'],
   name:'Social media content',
   overview:'John creates social media creatives and short-form content for digital platforms.',
   guide:'Choose one audience and one goal per post. Build a simple content mix of helpful tips, proof of work, product or service highlights and clear invitations to take action. Adapt the hook and format to the platform instead of reposting every asset unchanged.',
   ask:'Which platform are you creating for, and what do you want the content to achieve?'
  }
 };
 const general={
  services:'John’s services include Klaviyo email marketing and automation, Shopify support, AI-powered video and UGC-style content, video editing, graphic and social media design, website design, and workflow automation. I can explain what each service involves and help you think through the right starting point.',
  portfolio:'You can explore John’s selected work in the portfolio gallery. Look for the project category closest to your need; project pages show examples and, where provided, the tools and process.',
  pricing:'Pricing depends on the scope, deliverables, complexity and timeline. I can help you prepare a clear project brief, but I cannot confirm a price or make a quote on John’s behalf. Use the contact section to request an estimate.',
  contact:'To contact John, use the contact section on this website. Include your business or project, what you need done, any relevant links or examples, and your preferred timeline.',
  about:'John Janet is a creative digital professional working across email marketing, e-commerce, visual design, AI-powered content and workflow automation. The About section has more information about her background.',
  tools:'John’s toolkit includes Klaviyo, Shopify, Canva, Figma, Make.com, Google Flow and CapCut. The toolkit section shows the platforms used across her work.',
  greeting:'Hello! 😊 I can help you understand John’s services and think through your project. Ask me about AI video, Klaviyo email marketing, Shopify, graphic design, websites, video editing, social content or workflow automation.',
  scope:'I’m Mini Janet, John’s portfolio assistant, so I can help with her listed services, portfolio, tools and project enquiries. I’m not able to advise on unrelated topics, but if you tell me what you’re trying to achieve with a creative, website, email-marketing or automation project, I’ll guide you to the relevant service.'
 };
 function addMessage(message,type){const el=document.createElement('div');el.className='mini-chat-message '+type;el.textContent=message;thread.appendChild(el);thread.scrollTop=thread.scrollHeight}
 function norm(s){return s.toLowerCase().replace(/[^a-z0-9\s-]/g,' ').replace(/\s+/g,' ').trim()}
 function findService(q){
  const hits=Object.entries(services).flatMap(([id,s])=>s.keys.filter(k=>q.includes(norm(k))).map(k=>({id,key:k})));
  return hits.sort((a,b)=>norm(b.key).length-norm(a.key).length)[0]?.id||'';
 }
 function answer(question){
  const q=norm(question);
  if(/^(hi|hello|hey|good morning|good afternoon|good evening)$/.test(q)){lastTopic='';return general.greeting}
  const id=findService(q);
  if(id){
   lastTopic=id;const s=services[id];
   if(/how (do|can|should) i|where do i start|steps|process|guide|advice|tips|recommend|best way|what should/.test(q))return s.name+': '+s.guide+' '+s.ask;
   if(/price|pricing|cost|charge|rate|budget|how much/.test(q))return general.pricing;
   if(/portfolio|example|sample|show me/.test(q))return 'You can look for '+s.name.toLowerCase()+' examples in John’s portfolio gallery. '+s.overview+' Would you like guidance on planning a project in this area?';
   return s.overview+' '+s.guide+' '+s.ask;
  }
  if(/service|what do you offer|what does john do|what can john do/.test(q)){lastTopic='';return general.services}
  if(/portfolio|project|work sample|case study|example/.test(q)){return general.portfolio}
  if(/price|pricing|cost|charge|rate|budget|how much/.test(q))return general.pricing;
  if(/contact|hire|work together|get in touch|reach john/.test(q))return general.contact;
  if(/about john|who is john|who is janet|background|experience/.test(q))return general.about;
  if(/tool|software|platform|canva|figma|capcut/.test(q))return general.tools;
  if(lastTopic&&/^(more|tell me more|explain|how|why|what next|continue)$/.test(q)){
   const s=services[lastTopic];return s.name+': '+s.guide+' '+s.ask;
  }
  if(/^(thanks|thank you|okay|ok)$/.test(q))return 'You’re welcome! If you tell me a little about your project, I can help you identify a useful next step or point you to the right section of John’s portfolio.';
  return general.scope;
 }
 function send(value){const clean=(value||'').trim();if(!clean)return;thread.querySelector('.mini-chat-suggestions')?.remove();addMessage(clean,'visitor');input.value='';addMessage(answer(clean),'assistant')}
 form.addEventListener('submit',e=>{e.preventDefault();send(input.value)});
 thread.addEventListener('click',e=>{const b=e.target.closest('[data-mini-question]');if(b)send(b.dataset.miniQuestion)});
})();

;(()=>{const cfg=window.JJ_CONFIG||{},$=q=>document.querySelector(q),form=$('#client-review-form'),host=$('#public-reviews');if(!window.supabase||!cfg.SUPABASE_URL||!cfg.SUPABASE_ANON_KEY)return;const db=window.supabase.createClient(cfg.SUPABASE_URL,cfg.SUPABASE_ANON_KEY);const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));async function load(){if(!host)return;const {data,error}=await db.from('client_reviews').select('id,name,company,country,rating,review,created_at').eq('status','approved').order('created_at',{ascending:false}).limit(12);if(error){console.warn('Client reviews unavailable:',error.message);return}if(!data?.length)return;host.innerHTML=data.map(r=>'<article class="public-review-card"><div class="public-review-stars">'+('★'.repeat(Number(r.rating)||0))+('☆'.repeat(5-(Number(r.rating)||0)))+'</div><blockquote>“'+esc(r.review)+'”</blockquote><div class="public-review-author"><strong>'+esc(r.name)+'</strong><small>'+[r.company,r.country].filter(Boolean).map(esc).join(' · ')+'</small></div></article>').join('')}load();if(form)form.addEventListener('submit',async e=>{e.preventDefault();const btn=$('#submit-review'),msg=$('#review-form-message');if($('#review-website').value.trim())return;btn.disabled=true;msg.textContent='Sending your review…';const payload={name:$('#review-name').value.trim(),company:$('#review-company').value.trim()||null,country:$('#review-country').value.trim()||null,rating:Number($('#review-rating').value),review:$('#review-text').value.trim(),consent:$('#review-consent').checked,status:'pending'};const {error}=await db.from('client_reviews').insert(payload);if(error)msg.textContent='Could not send your review yet. Please try again or email me directly.';else{form.reset();msg.textContent='Thank you! Your review is received and waiting for approval.'}btn.disabled=false})})();