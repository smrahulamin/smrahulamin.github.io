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
 const grid=document.querySelector('.grid');grid.replaceChildren()
 data.splice(0,data.length,...d.photos)
 d.photos.forEach(([title,desc,src],j)=>{
 const button=document.createElement('button'),box=document.createElement('span'),img=new Image(),cap=document.createElement('span'),name=document.createElement('b')
 if(!j)box.className='wide';img.alt='';img.src=src;if(src==='3.webp')img.className='rot';box.append(img)
 cap.className='row';name.textContent=title;cap.append(name,'↗');button.append(box,cap);button.onclick=()=>{show(j);modal.showModal()};grid.append(button)})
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
   render(o.data);current=o.data;version=o.version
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
 const label=document.createElement('label'),file=document.createElement('input');file.type='file';file.accept='image/*'
 if(src){const image=new Image();image.src=src;image.alt='';host.append(image)}
 label.textContent=src?'Replace photo':'Add photo';label.append(file);host.append(label)
 file.onchange=()=>run(async()=>{if(!file.files[0])return;uploading++;try{const img=await createImageBitmap(file.files[0]),canvas=document.createElement('canvas'),scale=Math.min(1,1400/Math.max(img.width,img.height));canvas.width=img.width*scale;canvas.height=img.height*scale;canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);img.close();apply(canvas.toDataURL('image/jpeg',.82));editor();schedule()}finally{uploading--;if(dirty)schedule()}})
}
function editor(){
 const host=by('controls');host.replaceChildren();upload(host,draft.pic,x=>draft.pic=x)
 names.forEach((name,j)=>input(host,name,draft.fields,j))
 upload(host,null,x=>draft.photos.unshift(['New site photo','',x]))
 draft.photos.forEach((a,j)=>{let el=document.createElement('fieldset');upload(el,a[2],x=>a[2]=x);input(el,'Photo title',a,0);input(el,'Description',a,1);let del=document.createElement('button');del.type='button';del.textContent='Remove photo';del.onclick=()=>{if(confirm('Remove this photo from the public portfolio?')){draft.photos.splice(j,1);editor();schedule()}};el.append(del);host.append(el)})
}
form.onsubmit=e=>{e.preventDefault();if(!busy){dirty=true;flush()}}
by('logout').onclick=()=>run(async()=>{if(!canLeave())return;await api('logout');display(false);panel.close()})
by('change').onclick=()=>run(async()=>{if(!canLeave())return;await api('password',{password:by('newpass').value});by('newpass').value='';display(false);msg.textContent='Password updated. Sign in again.'})
by('backup').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(draft)],{type:'application/json'}));a.download='portfolio-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
by('restore').onchange=e=>run(async()=>{const d=JSON.parse(await e.target.files[0].text());if(!check(d))throw Error('Invalid portfolio backup');if(confirm('Replace the public portfolio with this backup?')){draft=d;editor();schedule()}})
function validPhoto(s){return typeof s==='string'&&(/^[0-4]\.webp$|^portrait\.jpg$/.test(s)||(/^data:image\/jpeg;base64,\/9j\//.test(s)&&!(/[^a-zA-Z0-9+/=]/.test(s.slice(23)))))}
const valid=x=>typeof x==='string'&&x.length<5000
function check(d){return d&&Array.isArray(d.fields)&&d.fields.length===14&&d.fields.every(valid)&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.fields[12])&&validPhoto(d.pic)&&Array.isArray(d.photos)&&d.photos.length<=100&&d.photos.every(a=>Array.isArray(a)&&a.length===3&&valid(a[0])&&valid(a[1])&&validPhoto(a[2]))}
