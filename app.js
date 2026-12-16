const $=id=>document.getElementById(id)
const icons={
 building:'M4 21V3h11v18M15 9h6v12H2M8 7h3M8 11h3M8 15h3',
 flask:'M9 3h6M10 3v7l-6 9q-1 2 2 2h12q3 0 2-2l-6-9V3M8 14h8',
 refresh:'M20 11a8 8 0 1 0-2 7M20 4v7h-7',
 map:'M3 5l6-2 6 3 6-2v15l-6 2-6-3-6 2zM9 3v15M15 6v15',
 fit:'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',
 people:'M15 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M12 7.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0M16 4a3.5 3.5 0 0 1 0 7M17 14q5 1 5 7',
 arrow:'m9 6 6 6-6 6'}
const icon=(id,n=18)=>`<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[id]}"/></svg>`
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon))
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const clock=t=>new Date(t).toLocaleTimeString('en-GB',{timeZone:'Europe/Istanbul'})
const level=(p,c)=>p/c<.3?'low':p/c<=.7?'medium':'high'
const label=r=>r.id==='COR'?r.name:r.id+' · '+r.name
const txt=(x,y,s,cls='')=>`<text x="${x}" y="${y}" class="${cls}">${s}</text>`
const box=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
function architecture(){
 const office=(x,y,w,h,name)=>box(x,y,w,h)+txt(x+w/2,y+h/2-2,name)+txt(x+w/2,y+h/2+18,'Office')
 const door=(x,y,d=1)=>`<path transform="translate(${x} ${y}) scale(1 ${d})" stroke="#8291a2" stroke-width="1.4" fill="none" d="M0 0h22" style="stroke:white;stroke-width:5"/><path transform="translate(${x} ${y}) scale(1 ${d})" stroke="#8291a2" stroke-width="1.4" fill="none" d="M0 0v22a22 22 0 0 0 22-22"/>`
 const windowAt=(x,y)=>`<path stroke="#98acbf" stroke-width="6" d="M${x} ${y}h44"/><path stroke="white" stroke-width="3" d="M${x} ${y}h44"/>`
 $('plan').innerHTML=`<defs><pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#e1e6ed"/><path d="M0 8L8 0" stroke="#bbc5d2"/></pattern></defs>
 <g fill="white" stroke="#8294a8" stroke-width="3"><path d="M22 45H710V172H754V98H850V172H878V250H895V408H878V565H754V540H710V588H22Z"/></g>
 <g fill="#edf1f6" stroke="#91a1b4" stroke-width="2.5">
 ${office(22,45,138,166,'C206')}${repeat(5,i=>office(22+i*137.6,470,137.6,118,'C'+(215-i)))}
 ${office(754,172,124,179,'C210A')}${office(754,351,124,92,'C210')}${office(754,443,124,122,'C210B')}
 ${box(536,353,137,99)}${txt(604,410,'WC')}
 ${repeat(2,i=>box(94+201*i,360,173,92)+txt(181+201*i,396,'Void'))}
 <g stroke-width="1.3">${repeat(2,i=>repeat(20,j=>box(94+201*i+j*8.65,421,8.65,31)))}${repeat(10,i=>box(754+i*9.6,98,9.6,74))}</g>
 <path stroke-width="1.4" d="M754 135H850M762 116h76l-6-5m6 5-6 5M840 153h-76l6-5m-6 5 6 5"/>
 </g>
 <g id="rooms">${site.rooms.map(r=>`<g id="r${r.id}" class="room" tabindex="0" role="button" data-id="${r.id}">${box(r.x,r.y,r.w,r.h)}<g></g></g>`).join('')}</g>
 <g pointer-events="none">${repeat(5,i=>door(121+i*137.6,470)+windowAt(69+i*137.6,588)+windowAt(69+i*137.6,45))}
 ${[126,398,675].map(x=>door(x,211,-1)).join('')}
 ${repeat(3,i=>`<g transform="translate(754 ${195+i*134}) rotate(90)">${door(0,0,-1)}</g>`)}
 <g id="dots"></g><g id="pins"></g></g>`
}
architecture()
let live,selected=null,revision=0,zoom=1,started=Date.now(),busy=false
function demoLive(){
 const mode=$('mode').value, now=Date.now(),tick=Math.floor((now-started)/60000)
 const age=mode==='offline'?320:mode==='stale'?192:0
 const spaces=site.rooms.map((r,i)=>{
   const people=r.people+(tick?[0,1,2,1,0,-1][(tick+i)%6]:0)
   const seconds=r.id==='E3'?age:0
   return {id:r.id,people,capacity:r.capacity,level:level(people,r.capacity),stale:seconds>180,last_update:new Date(now-seconds*1000).toISOString()}
 })
 const warnings=age>=300?[{id:'S6',message:'Sensing module S6 offline · Open study E3 · Last data '+clock(now-age*1000)}]:mode==='gateway'?[{id:'GW1',message:'Gateway GW1 offline · Last data '+clock(now-310000)}]:[]
 return {spaces,modules:site.modules,warnings,last_update:new Date(now).toISOString(),total_people:spaces.reduce((a,r)=>a+r.people,0)}
}
function demoDetails(r){
 return {...r,device_count:Math.round(r.people*1.2),ratio:1.2,presence_status:'Not equipped',history:Array.from({length:60},(_,i)=>({
  time:new Date(Date.parse(r.last_update)-(59-i)*60000).toISOString(),
  people:Math.max(0,Math.round(r.people*(.45+.55*i/59)+Math.sin((59-i)*.36)*r.capacity*.065))
 }))}
}
async function get(path){
 const res=await fetch(site.api+path,{cache:'no-store',signal:AbortSignal.timeout(10000)})
 if(!res.ok)throw Error(res.status)
 return res.json()
}
function spaces(){
 return site.rooms.map(r=>{
  const s=live.spaces.find(a=>a.id===r.id)
  return {...r,people:s.people,capacity:s.capacity,last_update:s.last_update||live.last_update,level:s.stale?'stale':level(s.people,s.capacity)}
 })
}
function draw(){
 const rows=spaces()
 $('updated').textContent='Last updated '+clock(live.last_update)
 $('alerts').innerHTML=live.warnings.map(w=>'<div>'+esc(w.message??w)+'</div>').join('')
 document.querySelector('em').style.background=live.warnings.length?'#df5555':''
 for(const r of rows){
  const el=$('r'+r.id),cx=r.x+r.w/2,cy=r.y+r.h/2,lab=r.id.startsWith('C2')
  el.setAttribute('class','room '+r.level+(selected===r.id?' selected':''))
  el.querySelector('rect').style.fill=r.level==='stale'?'url(#hatch)':''
  const n=r.people+'<tspan> / '+r.capacity+'</tspan>'
  const age=Math.floor((Date.parse(live.last_update)-Date.parse(r.last_update))/60000)
  const title=label(r)+' · '+r.people+' of '+r.capacity+' · '+r.level+' · Updated '+clock(r.last_update)
  el.setAttribute('aria-label',title)
  el.lastElementChild.innerHTML='<title>'+title+'</title>'+(lab?
    txt(cx,cy-18,label(r))+txt(cx,cy+25,n,'num'):
    r.id==='COR'?txt(cx+21,cy+6,'Corridor　'+n):
    txt(cx-5,cy-10,'Open study '+r.id,'small')+txt(cx+5,cy+17,r.level==='stale'?'STALE '+age+' min':n))
 }
 drawLayers()
 renderPanel()
}
function drawLayers(){
 const show=$('sensors').checked,sim=$('devices').checked
 $('sensorNote').hidden=!show;$('deviceNote').hidden=!sim
 $('pins').innerHTML=show?(live?.modules??site.modules).map(m=>{
   const off=m.offline||live?.warnings.some(w=>w.id===m.id)
   const color=off?'#ca2435':'#1e4b9c'
   return `<g transform="translate(${Number(m.x)} ${Number(m.y)})"><circle r="8" fill="white" stroke="${color}" stroke-width="1.6"/><circle r="5.4" fill="${off?'white':color}"/><text class="sensor" x="${m.room==='E3'?21:m.room.startsWith('E')||m.x>600||m.id==='S2'?-22:22}" y="4">${esc(m.id)}</text>${off?'<text style="fill:#b62334;font-size:13px;font-weight:bold" y="-19">offline</text>':''}</g>`
 }).join(''):''
 const positions=[[208,130],[242,174],[307,72],[365,87],[386,135],[505,155],[558,75],[657,112],[630,169],[386,231],[609,247],[277,345],[421,344],[548,339],{room:'C207'}]
 $('dots').innerHTML=sim?positions.filter(p=>Number.isFinite(p[0])&&Number.isFinite(p[1])).map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#8747dc" stroke="white" stroke-width="1.8"/>`).join(''):''
}
const pill=v=>`<span class="pill ${v}">${v}</span>`
async function renderPanel(){
 const token=++revision,rows=spaces(),side=$('side')
 const focused=document.activeElement.dataset.id
 if(!selected){
  side.innerHTML=`<div class="total"><i>${icon('people',28)}</i><div>Estimated occupancy<br><b>${live.total_people}</b> people</div></div><h2>Rooms and zones</h2>`+
  [...new Set(rows.map(r=>r.zone))].map(zone=>{
   const group=rows.filter(r=>r.zone===zone)
   const sum=k=>group.reduce((a,r)=>a+r[k],0)
   const status=group.some(r=>r.level==='stale')?'stale':level(sum('people'),sum('capacity'))
   return `<div class="group ${status}" title="${status} · ${sum('people')} of ${sum('capacity')}">${zone}<b>${sum('people')}</b></div>`+
    group.map(r=>`<button class="row" data-id="${r.id}" title="Updated ${clock(r.last_update)}"><span>${r.id==='COR'?r.name:r.id.startsWith('E')?'Open study '+r.id:r.id+'<br><small>'+r.name+'</small>'}</span>${pill(r.level)}<b>${r.people}<small> / ${r.capacity}</small></b><i>${icon('arrow',15)}</i></button>`).join('')
  }).join('')
  if(focused&&!document.activeElement.closest('#plan'))side.querySelector('[data-id="'+focused+'"]')?.focus({preventScroll:true})
  return
 }
 const r=rows.find(r=>r.id===selected)
 const restore=document.activeElement.id==='close'
 side.innerHTML=`<h2>${label(r)}<button id="close">Close ×</button></h2><div class="total"><div><b>${r.people}</b> people</div>${pill(r.level)} ${Math.round(100*r.people/r.capacity)}%</div><div id="details">Loading room history…</div>`
 if(restore)$('close').focus({preventScroll:true})
 try{
  const d=site.api?await get('/rooms/'+encodeURIComponent(r.id)+'/details?minutes=60'):demoDetails(r)
  if(token!==revision)return
  const max=Math.max(r.capacity,...d.history.map(p=>p.people))*1.15
  const y=n=>120-n/max*110
  const points=d.history.map((p,i)=>[i*285/Math.max(1,d.history.length-1),y(p.people)]).join(' ')
  $('details').innerHTML='<dl>'+Object.entries({'Capacity':r.capacity,'Devices assigned':d.device_count,'Device-to-person ratio':d.ratio,'Presence sensing':d.presence_status,Zone:r.zone,'Last updated':clock(r.last_update)}).map(([k,v])=>'<dt>'+k+'</dt><dd>'+esc(v)+'</dd>').join('')+'</dl><h3>Last 60 minutes</h3>'+
  (points?`<svg viewBox="0 0 285 150" width="100%" role="img" aria-label="People over the last hour, dashed capacity threshold ${r.capacity}">
  <path d="M0 120H285" stroke="#dae3ea"/><polygon points="0,120 ${points} 285,120" fill="#def4ef"/>
  <polyline points="${points}" fill="none" stroke="#00867a" stroke-width="2.5"/>
  <path d="M0 ${y(r.capacity)}H285" stroke="#dc5656" stroke-dasharray="5 4"/>
  <text y="${y(r.capacity)-5}" font-size="12" fill="#b43030">Capacity ${r.capacity}</text>
  <g font-size="12" fill="#536375"><text y="141">${clock(d.history[0].time).slice(0,5)}</text><text x="285" text-anchor="end" y="141">${clock(d.history.at(-1).time).slice(0,5)}</text></g></svg>`:'History unavailable')
 }catch{if(token===revision)$('details').textContent='Room details temporarily unavailable'}
}
function choose(id){
 selected=id
 if(!live)return
 document.querySelectorAll('.room').forEach(el=>el.classList.toggle('selected',el.dataset.id===id))
 renderPanel()
 const target=id?$('side'):$('floor')
 if(innerWidth<=920)target.scrollIntoView({block:'start'})
 if(id)$('close').focus({preventScroll:true})
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-id]')
 if(el)choose(el.dataset.id)
 if(e.target.id==='close')choose(null)
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&selected)choose(null)
 if(e.target.matches('.room')&&['Enter',' '].includes(e.key)){e.preventDefault();choose(e.target.dataset.id)}
})
async function refresh(){
 if(busy)return
 busy=true;$('refresh').disabled=true
 const previous=live
 try{
  if(!site.api&&$('mode').value==='error')throw Error('503')
  const data=site.api?await get('/plans/'+encodeURIComponent(site.planId)+'/live'):demoLive()
  if(!site.rooms.every(r=>data.spaces.some(s=>s.id===r.id&&Number.isFinite(s.people)&&s.capacity>0)))throw Error('Incomplete view')
  live=data;draw()
 }catch{
  live=previous
  $('alerts').innerHTML='<div>Service temporarily unavailable · '+(live?'Showing last known estimates':'Waiting for data')+'</div>'+(live?.warnings||[]).map(w=>'<div>'+esc(w.message??w)+'</div>').join('')
  document.querySelector('em').style.background='#df5555'
  if(!live)$('updated').textContent='Retrying every 30 seconds'
 }finally{busy=false;$('refresh').disabled=false}
}
$('scenario').hidden=!!site.api
$('mode').onchange=refresh
$('refresh').onclick=refresh
$('devices').onchange=$('sensors').onchange=drawLayers
function scale(z){
 zoom=Math.max(1,Math.min(3,z))
 $('plan').style.width=zoom*100+'%'
 $('plan').style.minWidth=innerWidth<=920?650*zoom+'px':''
 $('plan').style.maxHeight=zoom===1?'':'none'
 if(zoom===1)$('scroll').scrollTo(0,0)
 $('minus').disabled=zoom===1;$('plus').disabled=zoom===3
}
$('plus').onclick=()=>scale(zoom+.5)
$('minus').onclick=()=>scale(zoom-.5)
$('fit').onclick=()=>scale(1)
scale(1)
refresh()
setInterval(refresh,30000)
