(() => {
const cfg=window.JJ_CONFIG||{},$=s=>document.querySelector(s);
const niches=['Website Design','Graphic Design','Klaviyo & Email Marketing','AI UGC & Video Creation','Social Media Content','Workflow Automation'];
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'');
const msg=(el,text)=>{el.textContent=text};
let db=null,session=null,projects=[];
function setup(){if(!window.supabase){msg($('#login-message'),'Could not load Supabase. Check your internet connection.');return false}
if(!cfg.SUPABASE_URL||!cfg.SUPABASE_ANON_KEY||cfg.SUPABASE_ANON_KEY.includes('PASTE_')){msg($('#login-message'),'Add your Supabase publishable/anon key in config.js first. Never use the service-role key.');return false}
db=window.supabase.createClient(cfg.SUPABASE_URL,cfg.SUPABASE_ANON_KEY);return true}
function fillSelects(){const opts=niches.map(n=>`<option value="${n}">${n}</option>`).join('');$('#project-niche').innerHTML=opts;$('#admin-filter').innerHTML='<option value="All">All services</option>'+opts}
function dashboard(){ $('#login-panel').hidden=true;$('#dashboard').hidden=false;$('#signed-in').textContent=session?.user?.email||'';renderServices();loadProjects()}
function renderServices(){const counts=Object.fromEntries(niches.map(n=>[n,projects.filter(p=>p.niche===n).length]));$('#service-grid').innerHTML=niches.map((n,i)=>`<article class="admin-service"><span class="number">SERVICE 0${i+1}</span><h3>${n}</h3><p class="count">${counts[n]||0} saved project${counts[n]===1?'':'s'}</p><button class="btn btn-primary create-btn" data-niche="${n}">+ Create New Project</button></article>`).join('');document.querySelectorAll('.create-btn').forEach(b=>b.addEventListener('click',()=>openDialog(b.dataset.niche)))}
async function loadProjects(){const {data,error}=await db.from('portfolio_projects').select('*').order('created_at',{ascending:false});if(error){$('#project-list').innerHTML=`<p class="form-message">Could not load projects: ${error.message}</p>`;return}projects=data||[];renderServices();renderList()}
function renderList(){const f=$('#admin-filter').value;const rows=projects.filter(p=>f==='All'||p.niche===f);if(!rows.length){$('#project-list').innerHTML='<div class="empty-admin">No projects here yet. Choose a service above and click Create New Project.</div>';return}
$('#project-list').innerHTML=rows.map(p=>`<article class="project-row"><img src="${p.cover_url||''}" alt=""><div><h3>${esc(p.title)}</h3><p>${esc(p.niche)} · ${p.published?'Published':'Draft'}</p></div><div class="project-actions"><button class="small-btn" data-edit="${p.id}">Edit</button><button class="small-btn" data-pub="${p.id}">${p.published?'Unpublish':'Publish'}</button><button class="small-btn danger" data-del="${p.id}">Delete</button></div></article>`).join('');
document.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>editProject(b.dataset.edit));document.querySelectorAll('[data-pub]').forEach(b=>b.onclick=()=>togglePublish(b.dataset.pub));document.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>deleteProject(b.dataset.del))}
function esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function openDialog(niche){$('#project-form').reset();$('#project-id').value='';$('#project-niche').value=niche||niches[0];$('#dialog-title').textContent='Create a new project';msg($('#form-message'),'');$('#project-dialog').showModal()}
function editProject(id){const p=projects.find(x=>x.id===id);if(!p)return;openDialog(p.niche);$('#project-id').value=p.id;$('#project-title').value=p.title;$('#project-description').value=p.description||'';$('#project-tools').value=p.tools||'';$('#project-video-url').value=p.video_url||'';$('#project-published').checked=!!p.published;$('#dialog-title').textContent='Edit project'}
async function upload(file,folder){if(!file)return null;const safe=file.name.replace(/[^a-zA-Z0-9._-]/g,'-');const path=`${folder}/${Date.now()}-${crypto.randomUUID()}-${safe}`;const {error}=await db.storage.from('portfolio-media').upload(path,file,{upsert:false,contentType:file.type});if(error)throw error;const {data}=db.storage.from('portfolio-media').getPublicUrl(path);return data.publicUrl}
$('#project-form').addEventListener('submit',async e=>{e.preventDefault();const btn=$('#save-project');btn.disabled=true;msg($('#form-message'),'Saving project and uploading media…');try{
const id=$('#project-id').value,old=projects.find(p=>p.id===id),niche=$('#project-niche').value,folder=slug(niche);
let cover_url=old?.cover_url||null, gallery_urls=old?.gallery_urls||[],video_url=$('#project-video-url').value.trim()||old?.video_url||null;
const cover=$('#project-cover').files[0];if(cover)cover_url=await upload(cover,folder+'/covers');
const imgs=[...$('#project-images').files];if(imgs.length)gallery_urls=[...gallery_urls,...await Promise.all(imgs.map(f=>upload(f,folder+'/gallery')))];
const video=$('#project-video').files[0];if(video)video_url=await upload(video,folder+'/videos');
const payload={niche,title:$('#project-title').value.trim(),description:$('#project-description').value.trim(),tools:$('#project-tools').value.trim(),cover_url,gallery_urls,video_url,published:$('#project-published').checked,updated_at:new Date().toISOString()};
if(id){const {error}=await db.from('portfolio_projects').update(payload).eq('id',id);if(error)throw error}else{const {error}=await db.from('portfolio_projects').insert(payload);if(error)throw error}
$('#project-dialog').close();await loadProjects();
}catch(err){msg($('#form-message'),err.message||'Something went wrong. Check Supabase setup and storage policies.')}finally{btn.disabled=false}});
async function togglePublish(id){const p=projects.find(x=>x.id===id);if(!p)return;const {error}=await db.from('portfolio_projects').update({published:!p.published,updated_at:new Date().toISOString()}).eq('id',id);if(error)alert(error.message);else loadProjects()}
async function deleteProject(id){if(!confirm('Delete this project record? Uploaded media files may remain in storage. Continue?'))return;const {error}=await db.from('portfolio_projects').delete().eq('id',id);if(error)alert(error.message);else loadProjects()}
$('#login-form').addEventListener('submit',async e=>{e.preventDefault();if(!db&&!setup())return;msg($('#login-message'),'Signing in…');const {data,error}=await db.auth.signInWithPassword({email:$('#email').value,password:$('#password').value});if(error){msg($('#login-message'),error.message);return}session=data.session;dashboard()});
$('#logout').addEventListener('click',async()=>{await db.auth.signOut();session=null;$('#dashboard').hidden=true;$('#login-panel').hidden=false});
$('#admin-filter').addEventListener('change',renderList);$('#close-dialog').onclick=()=>$('#project-dialog').close();$('#cancel-project').onclick=()=>$('#project-dialog').close();
fillSelects();if(setup()){db.auth.getSession().then(({data})=>{session=data.session;if(session)dashboard()});db.auth.onAuthStateChange((_event,s)=>{session=s;if(s)dashboard()})}
})();