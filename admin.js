const groups=['All','Structural','Architectural']
const tags=['Foundations','Columns','Beams','Layout','Rebar detailing','Floor plans','High-rise 3D','Other']
const samples=[
 ['Beam reinforcement','Concept diagram showing longitudinal bars and stirrups. Illustrative only.','beam','Structural','Beams'],
 ['Two-bedroom apartment','Concept plan with a shared living area, kitchen and two bedrooms.','plan','Architectural','Floor plans'],
 ['High-rise massing','A 3D concept study of stacked balconies, recessed glazing and a vertical core.','tower','Architectural','High-rise 3D']]
function picture(src){
 if(!['beam','tower','plan'].includes(src))return src
 let s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480"><defs><pattern id="p" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#527767" opacity=".18"/></pattern></defs><rect width="640" height="480" fill="#e6eee9"/><rect width="640" height="480" fill="url(#p)"/>'
 if(src==='plan'){
 s+='<g fill="#fcfaf2" stroke="#123b36" stroke-width="10"><rect x="67" y="56" width="506" height="365"/><path d="M280 56v132m0 47v62m0 46v78M67 236h213M425 56v113h58m46 0h44M280 350h59v71" fill="none"/></g><path d="M280 190h45q0 45-45 45m0 63h45q0 45-45 45M482 169v-45q45 0 45 45m-188 252v-50q50 0 50 50" stroke="#588379" fill="none" stroke-width="2"/><path stroke="#fff" stroke-width="13" d="M339 421h50M103 56h98M67 293v72M573 227v96"/><g fill="#bed4c3" stroke="#568274" stroke-width="2">'
 for(let y of [85,266])s+='<rect x="90" y="'+y+'" width="118" height="92" rx="4"/><rect x="95" y="'+(y+5)+'" width="24" height="38"/><rect x="95" y="'+(y+49)+'" width="24" height="38"/>'
 s+='<path d="M446 69h110v76h-27V94h-83Z"/><path d="M422 224h115v114h-32v-82h-83Z"/><rect x="415" y="270" width="60" height="44"/><circle cx="351" cy="126" r="32"/></g><g fill="#143b36" font-size="15" font-family="sans-serif"><text x="98" y="205">BEDROOM 01</text><text x="98" y="389">BEDROOM 02</text><text x="438" y="133">KITCHEN</text><text x="421" y="367">LIVING</text></g>'
 }else if(src==='tower'){
 s+='<path fill="#aec7b8" d="M75 391l255-68 242 63-235 84Z"/><path fill="#3e695e" d="M295 42l100-24 72 29v332l-72 30-100-46Z"/>'
 for(let n=0;n<12;n++){
 let y=354-n*26
 s+='<g transform="translate(0 '+y+')"><path fill="#214b46" d="M175 0l161 44v28l-161-44Z"/><path fill="#638c82" d="M336 44l126-48v28L336 72Z"/>'
 for(let x=187;x<335;x+=22)s+='<path stroke="#9fb8ad" stroke-width="3" d="M'+x+' '+((x-175)*.273)+'v27"/>'
 s+='<path fill="#fffdf0" d="M160 0l128-44 188 40-140 54Z"/><path fill="#d0d8cc" d="M160 0l176 50 140-54v6L336 57 160 7Z"/></g>'
 }
 s+='<path fill="#bf8154" d="M250 94l24 7v338l-24-7Z"/><path fill="#153e35" d="M354 42l50-16 32 9v21l-52 19-30-9Z"/><path fill="#86ac97" d="M354 42l50-16 32 9-52 20Z"/>'
 }else{
 s+='<path fill="#163e3b" d="M0 0H640V480H0Z"/><rect width="640" height="480" fill="url(#p)"/><g transform="translate(82 220) skewY(-14)" fill="none" stroke-linejoin="round">'
 for(let x=0;x<=480;x+=30)s+='<path d="M'+x+' 0l64-34v145l-64 34Z" stroke="#a8cbb9" stroke-width="4"/>'
 s+='<path d="M-28 0h500M-28 145h500M30-34h520M30 111h520M-28 72h500" stroke="#f3bc7e" stroke-width="7"/></g><g stroke="#fff" fill="none"><path d="M385 260v95h57M198 190v-85h-65"/></g><g font-family="sans-serif" font-size="17" fill="white"><text x="60" y="97">Stirrups</text><text x="396" y="383">Longitudinal bars</text></g>'
 }
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s+'</svg>')
}
function upgrade(d){
 if(!d.jobs){
 d.jobs=[['Green Home Plan & Design Consultant','Junior Assistant Engineer','Present','']]
 if(d.fields[0]==='Rahul Amin')d.fields[0]='S.M. Rahul Amin'
 if(d.fields[13]==='Foundation work')d.fields[13]='Selected work'
 d.photos.push(...structuredClone(samples))
 }
 for(const a of d.photos)if(a.length===3)a.push('Structural',({'0.webp':tags[0],'1.webp':tags[4],'2.webp':tags[1],'3.webp':tags[3],'4.webp':tags[3]})[a[2]]||'Other')
 return d
}
const elNew=(tag,text)=>{let e=document.createElement(tag);e.textContent=text;return e}
let group='All',topic='All topics'
function gallery(d){
 const jobs=by('jobs');jobs.replaceChildren();by('experience').hidden=!d.jobs.length
 for(const [company,role,period,note] of d.jobs){
 const a=elNew('article','');a.append(elNew('small',period),elNew('h3',company),elNew('strong',role));if(note)a.append(elNew('p',note));jobs.append(a)}
 const filters=by('filters'),grid=document.querySelector('.grid');filters.replaceChildren();grid.replaceChildren()
 const available=d.photos.filter(a=>group==='All'||a[3]===group)
 for(const g of groups){const b=elNew('button',g);b.setAttribute('aria-pressed',g===group);b.onclick=()=>{group=g;topic='All topics';gallery(d)};filters.append(b)}
 const pick=elNew('select','');pick.setAttribute('aria-label','Filter by topic')
 const opts=['All topics',...new Set(available.map(a=>a[4]))];if(!opts.includes(topic))topic=opts[0]
 for(const t of opts)pick.add(new Option(t,t,false,t===topic));pick.onchange=()=>{topic=pick.value;gallery(d)};filters.append(pick)
 data.splice(0,data.length,...available.filter(a=>topic===opts[0]||a[4]===topic))
 if(!data.length)grid.append(elNew('p','No entries in this category yet.'))
 data.forEach(([title,desc,src,g,t],j)=>{
 const b=elNew('button',''),img=new Image();img.alt='';img.loading='lazy';img.src=picture(src);if(src==='3.webp')img.className='rot'
 const concept=samples.some(s=>s[2]===src)
 b.append(img,elNew('em',concept?'Concept · '+t:t),elNew('b',title))
 b.onclick=()=>{show(j);modal.showModal()};grid.append(b)})
}
function choose(host,label,list,index,values){
 let l=elNew('label',label),sel=elNew('select','');values.forEach(v=>sel.add(new Option(v,v,false,v===list[index])));sel.onchange=()=>{list[index]=sel.value;schedule()};l.append(sel);host.append(l)
}
function action(host,text,fn){const b=elNew('button',text);b.type='button';b.onclick=fn;host.append(b)}
function sectionEdit(host,name,id){
 let box=elNew('details','');box.id=id;box.append(elNew('summary',name));host.append(box);return box
}
function editor(){
 const root=by('controls'),openIds=[...root.querySelectorAll('details[open]')].map(n=>n.id)
 root.replaceChildren()
 const host=sectionEdit(root,'Photos & drawings','photosEdit'),jobs=sectionEdit(root,'Employment history','jobsEdit'),profile=sectionEdit(root,'Profile & contact','profileEdit')
 for(const k of openIds.length?openIds:['photosEdit'])by(k).open=true
 upload(profile,draft.pic,x=>draft.pic=x)
 names.forEach((name,j)=>input(profile,name,draft.fields,j))
 action(jobs,'+ Add job',()=>{draft.jobs.unshift(['','','','']);editor();by('jobsEdit').querySelector('textarea').focus()})
 draft.jobs.forEach((job,j)=>{let block=elNew('fieldset','');['Company','Position','Dates or duration','Responsibilities'].forEach((s,n)=>input(block,s,job,n));action(block,'Remove job',()=>{if(confirm('Remove this job?')){draft.jobs.splice(j,1);editor();schedule()}});jobs.append(block)})
 const category=['Structural','Other'];choose(host,'New photo category',category,0,groups.slice(1));choose(host,'Topic',category,1,tags)
 upload(host,null,(x,f)=>draft.photos.unshift([f.name.replace(/\.[^.]+$/,''),'',x,...category]))
 draft.photos.forEach((a,j)=>{
 let block=elNew('fieldset','');upload(block,a[2],x=>{if(samples.some(s=>s[2]===a[2]))a[1]='';a[2]=x});input(block,'Title',a,0);input(block,'Description',a,1)
 choose(block,'Category',a,3,groups.slice(1));choose(block,'Topic',a,4,tags)
 action(block,'Remove photo',()=>{if(confirm('Remove this photo from the public portfolio?')){draft.photos.splice(j,1);editor();schedule()}});host.append(block)})
}
const fields=['.brand','.hero small','h1','.hero h3','.hero p','.location','#about article h3','#about article p','#about article+article h3','#about article+article p','footer h2','footer p','footer a','#work h2']
const names=['Brand','Speciality','Full name','Position','Introduction','Location','Qualification','Institute','Skills','Skills overview','Contact heading','Career interests','Email','Gallery heading']
const nodes=fields.map(s=>document.querySelector(s))
const initial={fields:['Rahul Amin','Civil engineering portfolio','S.M. Rahul\nAmin','Junior Assistant Engineer',nodes[4].textContent,'Gazipur, Bangladesh',nodes[6].textContent,'Model Institute of Science & Technology (MIST)\nGazipur, Bangladesh',...nodes.slice(8,12).map(e=>e.textContent),'aminsmrahul@gmail.com','Foundation work'],pic:'portrait.jpg',photos:data.map((v,i)=>[...v,i+'.webp'])}
let current=initial,version=null,draft
const panel=by('panel'),form=by('edit'),login=by('login'),msg=by('message')
function render(d){
 nodes.forEach((e,i)=>{const svg=e.querySelector('svg');e.replaceChildren(...(svg?[svg]:[]),d.fields[i]+(i===12?' ↗':''));if(i===2){let dot=document.createElement('span');dot.textContent='.';e.append(dot)}})
 nodes[12].href='mailto:'+d.fields[12];document.title=d.fields[2].replaceAll('\n',' ')+' | '+d.fields[1]
 const pic=document.querySelector('.portrait img');pic.src=d.pic;pic.alt=d.fields[2]
 gallery(d)
}
async function api(route,body={}){
 const r=await fetch('/api/'+route,{method:'POST',headers:{'X-Portfolio':'admin','Content-Type':'application/json'},body:JSON.stringify(body)})
 const out=await r.json().catch(()=>({error:"Server unavailable."}));if(!r.ok){if(r.status===401)display(false);throw Error(out.error||'Request failed')}return out
}
async function run(fn){msg.textContent='Working…';try{await fn();if(msg.textContent==='Working…')msg.textContent=''}catch(e){msg.textContent=e.message}}
let dirty=false,busy=false,reading=null,timer,uploading=0
const remote=location.hostname.endsWith('.github.io')?'https://smrahulamin.boundlessigloo65.chatgpt.site':''
async function refresh(){
 if(dirty||busy||modal.open||panel.open&&!form.hidden)return true
 if(reading)return reading
 const old=version
 reading=(async()=>{
  const u=remote+'/api/content'+(old?'?v='+encodeURIComponent(old):'')
  const r=await fetch(u,{cache:'no-store',credentials:'omit'})
  if(!r.ok)throw Error('Server unavailable')
  if(r.status===204)return true
  const o=await r.json()
  if(o.data&&o.version!==old&&old===version&&!dirty&&!busy&&(!panel.open||form.hidden)){
   upgrade(o.data);render(o.data);current=o.data;version=o.version
  }
  return true
 })().catch(()=>false).finally(()=>reading=null)
 return reading
}
refresh()
setInterval(()=>{if(!document.hidden)refresh()},10000)
window.addEventListener('pageshow',refresh)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh();else if(dirty)flush()})
window.addEventListener('online',()=>dirty?flush():refresh())
window.addEventListener('beforeunload',e=>{if(dirty||busy||uploading){e.preventDefault();e.returnValue=''}})
function schedule(){
 dirty=true;clearTimeout(timer);msg.textContent='Waiting to save…'
 timer=setTimeout(flush,1200)
}
async function flush(){
 clearTimeout(timer)
 if(busy||!dirty||uploading)return
 if(draft.jobs.some(a=>!a[0].trim())){msg.textContent='Enter the company name or remove the blank job.';return}
 if(!check(draft)){msg.textContent='Not saved. Check your email, text and photos.';return}
 busy=true;dirty=false;msg.textContent='Saving to server…'
 const copy=structuredClone(draft)
 try{
  const r=await api('save',{data:copy,version})
  if(!r.version)throw Error('No server confirmation.')
  version=r.version;current=copy;render(current)
  msg.textContent='Saved to server ✓'
 }catch(e){
  dirty=true;msg.textContent='Not saved. '+e.message+' Retry with Save changes.'
  clearTimeout(timer);return
 }finally{busy=false}
 if(dirty)schedule()
}
function canLeave(){
 if(uploading||busy||dirty){flush();return false}
 return true
}
panel.oncancel=e=>{if(!canLeave())e.preventDefault()}
by('closePanel').onclick=()=>{if(canLeave())panel.close()}
panel.onclose=()=>{form.hidden=true;by('save').hidden=true;refresh()}
function display(on){by('save').hidden=!on;form.hidden=!on;login.hidden=on;if(on&&!dirty){draft=structuredClone(current);editor()}}
by('admin').onclick=()=>{if(remote){location.href=remote+'/#admin';return}panel.showModal();run(async()=>{if(!await refresh())throw Error('Storage unavailable. Reload to retry.');display((await api('session')).active)})}
login.onsubmit=e=>{e.preventDefault();run(async()=>{await api('login',Object.fromEntries(new FormData(login)));login.reset();display(true)})}
function input(host,name,list,n){
 let label=document.createElement('label'),field=document.createElement('textarea');label.textContent=name;field.value=list[n];field.maxLength=4999;field.rows=field.value.length>60?4:2;field.oninput=()=>{list[n]=field.value;schedule()};label.append(field);host.append(label)
}
function upload(host,src,apply){
 const label=document.createElement('label'),file=document.createElement('input');file.type='file';file.accept='image/*';file.multiple=!src
 if(src){const image=new Image();image.src=picture(src);image.alt='';host.append(image)}
 label.textContent=src?'Replace photo':'Add photos';label.append(file);host.append(label)
 file.onchange=()=>run(async()=>{if(!file.files[0])return;uploading++;try{for(const f of Array.from(file.files).reverse()){const img=await createImageBitmap(f),canvas=document.createElement('canvas'),scale=Math.min(1,1400/Math.max(img.width,img.height));canvas.width=img.width*scale;canvas.height=img.height*scale;canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);img.close();apply(canvas.toDataURL('image/jpeg',.78),f)}editor();schedule()}finally{uploading--;if(dirty)schedule()}})
}
form.onsubmit=e=>{e.preventDefault();if(!busy){dirty=true;flush()}}
by('logout').onclick=()=>run(async()=>{if(!canLeave())return;await api('logout');display(false);panel.close()})
by('change').onclick=()=>run(async()=>{if(!canLeave())return;await api('password',{password:by('newpass').value});by('newpass').value='';display(false);msg.textContent='Password updated. Sign in again.'})
by('backup').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(draft)],{type:'application/json'}));a.download='portfolio-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
by('restore').onchange=e=>run(async()=>{const d=JSON.parse(await e.target.files[0].text());if(!check(d))throw Error('Invalid portfolio backup');if(confirm('Replace the public portfolio with this backup?')){draft=upgrade(d);editor();schedule()}})
function validPhoto(s){return typeof s==='string'&&(['tower','beam','plan'].includes(s)||/^[0-4]\.webp$|^portrait\.jpg$/.test(s)||(/^data:image\/jpeg;base64,\/9j\//.test(s)&&!(/[^a-zA-Z0-9+/=]/.test(s.slice(23)))))}
const valid=x=>typeof x==='string'&&x.length<5000
function check(d){return d&&Array.isArray(d.fields)&&d.fields.length===14&&d.fields.every(valid)&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.fields[12])&&validPhoto(d.pic)&&Array.isArray(d.photos)&&d.photos.length<=100&&d.photos.every(a=>Array.isArray(a)&&(a.length===3||(a.length===5&&valid(a[3])&&valid(a[4])))&&valid(a[0])&&valid(a[1])&&validPhoto(a[2]))&&(d.jobs===undefined||(Array.isArray(d.jobs)&&d.jobs.length<=50&&d.jobs.every(j=>Array.isArray(j)&&j.length===4&&j.every(valid))))}

upgrade(initial);render(initial)
if(!remote&&location.hash==='#admin')by('admin').click()
let startX=0
by('photo').ontouchstart=e=>startX=e.touches[0].clientX
by('photo').ontouchend=e=>{const dx=e.changedTouches[0].clientX-startX;if(Math.abs(dx)>55)show(i+(dx<0?1:-1))}
