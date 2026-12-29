const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const paths={
search:'<circle cx="10.5" cy="10.5" r="7.4"/><path d="m16 16 5 5"/>',
case:'<rect x="2.2" y="7" width="19.6" height="14" rx="2.5"/><path d="M8 7V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v3M2 12q10 4 20 0m-10 1v2"/>',
play:'<path d="M5 4.6a1.55 1.55 0 0 1 2.3-1.35l13 7.4a1.55 1.55 0 0 1 0 2.7l-13 7.4A1.55 1.55 0 0 1 5 19.4z" fill="currentColor" stroke="none"/>',
grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',close:'<path d="m5 5 14 14M5 19 19 5"/>',
youtube:'<rect x="1" y="5" width="22" height="14" rx="4"/><path fill="currentColor" stroke="none" d="M10 8.5v7l6-3.5z"/>',
insta:'<rect x="2" y="2" width="20" height="20" rx="6"/><circle cx="12" cy="12" r="4.5"/><circle cx="18" cy="6" r=".6"/>',
mail:'<rect x="2" y="4.5" width="20" height="15" rx="2.5"/><path d="m3 6 9 7 9-7"/>',
copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V3H3v12h2"/>',
circle:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v6m0 6v6M3 12h6m6 0h6"/>',
script:'<path d="M19 8V3H4v18h9M8 7h6M8 11h4m1 6 7-7 2 2-7 7-3 1z"/>',
board:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M9 4v16m0-8h13"/>',
list:'<path d="M9 5h12M9 12h12M9 19h12M2 4l2 2 2-3m-4 8 2 2 2-3m-4 8 2 2 2-3"/>',
frame:'<path d="M2 8V3h5m10 0h5v5M2 16v5h5m10 0h5v-5M8 6v12m8-12v12M5 9h14M5 15h14"/>',
camera:'<path d="M3 6h4l2-3h6l2 3h4q1 0 1 2v11q0 2-2 2H4q-2 0-2-2V8q0-2 1-2Z"/><circle cx="12" cy="13" r="4.5"/>',
sun:'<circle cx="12" cy="12" r="4.8"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>'
}
const icon=(name,n=20)=>'<svg aria-hidden="true" width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+paths[name]+'</svg>'
$$('[data-i]').forEach(el=>el.innerHTML=icon(el.dataset.i,el.matches('button')?22:el.dataset.i==='case'?17:19))
const findVideo=id=>videos.find(v=>v.id===id)
const thumb=v=>'assets/'+v.id+'.avif'
const direct=v=>'https://www.youtube.com/'+(v.c===6?'shorts/':'watch?v=')+v.id
const card=(v,ep=0)=>`<button class="video" data-watch="${v.id}"><span class="cover"><img src="${thumb(v)}" alt="" loading="${videos.indexOf(v)<4?"eager":"lazy"}">${v.time?'<time>'+v.time+'</time>':''}${ep?'<span class="episode">Ep 0'+ep+'</span>':''}<span class="play"><i>${icon('play',24)}</i></span></span><span class="caption">${v.title}</span></button>`
const toolFor={'K8JFFmbgZSs':5,'veP9KjStATQ':6,'oLOpmv1xPmU':4,'1rqnefW-2gY':4,sh8G8iqzwgQ:1,eqpMJNlXIDk:0,gHaJMvJOTEk:3}
const toolLink=(i,content,cls='plain')=>`<a href="${kits[i][2]}" class="${cls}" ${i>=5?'target="_blank" rel="noopener"':''}>${content}</a>`
const extra=v=>toolFor[v.id]!==undefined?toolLink(toolFor[v.id],'Open '+kits[toolFor[v.id]][0]):''
let current=-1, expanded=false
function renderList(){
 const list=current===-1?videos:current===4?course:selectGroup(current)
 const max=current===6?6:4
 $('#results').className='cards'+(current===6?' vertical':'')
 $('#results').innerHTML=list.slice(0,expanded?list.length:max).map((v,i)=>'<article>'+card(v,current===4?i+1:0)+(current<0?'<span class="tag">'+categories[v.c]+'</span>':extra(v))+'</article>').join('')
 $('#feedback').textContent='Showing '+$('#results').children.length+' of '+list.length+' videos'
 $('#view').hidden=list.length<=max
 $('#view').style.display=list.length<=max?'none':''
 $('#view').textContent=expanded?'Show fewer':current===-1?'View all videos':'View all ('+list.length+')'
 $('#view').setAttribute('aria-expanded',expanded)
 $$('#filters button').forEach((b,i)=>b.setAttribute('aria-pressed',current===i-1))
}
$('#filters').innerHTML=['All videos',...categories].map((s,i)=>'<button data-group="'+(i-1)+'">'+s+'</button>').join('')
$('#filters').onclick=e=>{let b=e.target.closest('button');if(!b)return;current=Number(b.dataset.group);expanded=false;renderList();b.scrollIntoView({block:'nearest',inline:'nearest'})}
$('#view').onclick=()=>{expanded=!expanded;renderList()}
renderList()
$('#course').innerHTML=course.map((v,i)=>'<article>'+card(v,i+1)+extra(v)+'</article>').join('')
$('#originals').innerHTML=selectGroup(5).map((v,i)=>`<article>${card(v)}<p>${i?'A boy opens a blank book. One page at a time, it starts to show him his own future.':'After months of messages, Reyansh is about to meet Amaira. There’s one thing he hasn’t told her.'}</p><button class="plain" data-watch="${i?'gHaJMvJOTEk':'SQe3UqAiS8M'}">${icon('play',15)} ${i?'Behind the scenes':'Watch trailer'}</button></article>`).join('')
let full=false
function reels(){$('#reels').innerHTML=selectGroup(6).slice(0,full?shorts.length:6).map(v=>card(v)).join('');$('#moreShorts').textContent=full?'Show fewer':'View all Shorts';$('#moreShorts').setAttribute('aria-expanded',full)}
$('#moreShorts').onclick=()=>{full=!full;reels()};reels()
$('#kits').innerHTML=kits.map(([name,desc,url,g],i)=>toolLink(i,'<i>'+icon(g,31)+'</i><h3>'+name+'</h3><p>'+desc+'</p>','kit')).join('')
const finder=$('#finder'), player=$('#player'),query=$('#query')
function search(){
 const term=query.value.trim().toLowerCase().replaceAll('’',"'")
 const matches=t=>t.toLowerCase().replaceAll('’',"'").includes(term)
 const items=kits.map((k,i)=>matches(k[0]+' '+k[1])?toolLink(i,'<i>'+icon(k[3],26)+'</i><span>'+k[0]+'<small>Tool</small></span>','match'):'').join('')
 const movies=videos.filter(v=>matches(v.title+' '+categories[v.c]+(v.c===4?' kids episode 0'+(course.indexOf(v)+1):''))).map(v=>`<button class="match" data-watch="${v.id}"><img loading="lazy" alt="" src="${thumb(v)}"><span>${v.title}<small>${categories[v.c]}</small></span></button>`).join('')
 $('#matches').innerHTML=(items+movies)||'<p class="match">No results. Try “camera” or “story”.</p>'
 $('#matches').scrollTop=0
}
query.oninput=search
$('#search').onclick=()=>{query.value='';search();finder.showModal();query.focus()}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-watch]')
 if(el){
 const v=findVideo(el.dataset.watch)
 if(finder.open)finder.close()
 player.classList.toggle('portrait',v.c===6)
 $('#now').textContent=v.title
 $('#watchLinks').innerHTML='<a href="'+direct(v)+'" target="_blank" rel="noopener">'+icon('youtube')+' Watch on YouTube</a>'+extra(v)
 $('#screen').innerHTML='<iframe allowfullscreen referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture" title="YouTube video" src="https://www.youtube-nocookie.com/embed/'+v.id+'?autoplay=1&rel=0"></iframe>'
 player.showModal()
 }
 if(e.target.closest('.close'))e.target.closest('dialog').close()
 if(e.target.matches('dialog')){let b=e.target.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)e.target.close()}
 if(!e.target.closest('#menu'))toggleMenu(false)
})
player.onclose=()=>$('#screen').replaceChildren()
function toggleMenu(open){$('#nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open);$('#menu').innerHTML=icon(open?'close':'menu',22)}
$('#menu').onclick=()=>toggleMenu(!$('#nav').classList.contains('open'))
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)})
const sections=$$('main>section')
function tracking(){
 let id=sections.filter(x=>x.getBoundingClientRect().top<innerHeight*.32).at(-1)?.id||'home'
 if(id==='shorts')id='videos'
 $$('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+id))
}
addEventListener('scroll',tracking,{passive:true});tracking()
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText('buisness.fusionflix@gmail.com');$('#copied').textContent='Email copied'}catch{let r=document.createRange();r.selectNodeContents($('#copy'));getSelection().removeAllRanges();getSelection().addRange(r);$('#copied').textContent='Email selected for copying'}setTimeout(()=>$('#copied').textContent='',3000)}
