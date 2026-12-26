const $ = id => document.getElementById(id)
const days = ['Friday','Saturday','Sunday']
const money = n => n ? '$'+n : 'Free'
const time = n => (Math.floor(n/60)%12 || 12)+':'+String(n%60).padStart(2,'0')+(n<720?' AM':' PM')
const today = new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'}))
const friday = new Date(today)
friday.setDate(today.getDate() + [ -2,4,3,2,1,0,-1 ][today.getDay()])
function date(offset){
  const d = new Date(friday)
  d.setDate(d.getDate()+offset)
  return d.toLocaleDateString('en-US',{day:'numeric',month:'short'})
}
$('week').textContent = 'Miami, FL   /   '+date(0)+' – '+date(2)
const key = 'dale:'+friday.getFullYear()+date(0)
function read(k){
  try{return JSON.parse(localStorage.getItem(k))||[]}catch{return []}
}
const resolve = ids => events.filter(e=>ids.includes(e.id)).sort(order)
let plan = resolve(read(key)), saved = new Set(read('dale:saved'))
let category='All', free=false, evening=false, favorites=false, visible=[], timer
function notify(message){
  clearTimeout(timer)
  $('toast').textContent=message
  timer=setTimeout(()=>$('toast').textContent='',3200)
}
function persist(){
  try{
    localStorage.setItem(key,JSON.stringify(plan.map(e=>e.id)))
    localStorage.setItem('dale:saved',JSON.stringify([...saved]))
  }catch{notify('Storage unavailable. Changes last for this session.')}
  render()
}
for(const area of new Set(events.map(e=>e.area))) $('area').add(new Option(area,area))
function render(){
  $('heading').textContent=favorites?'Saved events':'What’s on'
  $('discover').classList.toggle('active',!favorites)
  $('saved').classList.toggle('active',favorites)
  $('count').textContent=plan.length
  const term=$('query').value.trim().toLowerCase()
  visible=events.filter(e=>
    (!favorites||saved.has(e.id)) &&
    (category==='All'||category===e.type) &&
    (!free||!e.price) && (!evening||e.start>=1080) &&
    (!$('day').value||e.day===Number($('day').value)) &&
    (!$('area').value||e.area===$('area').value) &&
    [e.title,e.venue,e.area,e.type].join(' ').toLowerCase().includes(term))
  if($('sort').selectedIndex===1)visible.sort(order)
  if($('sort').selectedIndex===2)visible.sort((a,b)=>a.price-b.price||order(a,b))
  $('tags').innerHTML=['All','Music','Food','Art','Outdoors','Free','After 6 PM'].map(t=>
    `<button class="pill" aria-pressed="${t==='Free'?free:t==='After 6 PM'?evening:category===t}">${t}</button>`).join('')
  $('cards').innerHTML=visible.map(e=>{
    const liked=saved.has(e.id), added=plan.includes(e)
    return `<article data-id="${e.id}">
    <div class="poster"><img alt="" src="${e.art}.svg"><strong class="price">${money(e.price)}</strong>
    <button class="heart" aria-label="Save ${e.title}" aria-pressed="${liked}">${liked?'♥':'♡'}</button></div>
    <div class="row"><div><div class="meta">${days[e.day]} · ${time(e.start)} · ${e.type}</div>
    <h3>${e.title}</h3><p>${e.venue} · ${e.area}</p></div>
    <button class="add" aria-label="Include ${e.title} in plan" aria-pressed="${added}">${added?'✓':'+'}</button></div></article>`
  }).join('') || '<div><h3>No matches</h3><p>Try a different filter or explore all events.</p><button class="reset">Show all events</button></div>'
}
function reset(toSaved=false){
  favorites=toSaved
  category='All'
  free=evening=false
  $('query').value=$('area').value=$('day').value=''
  $('sort').selectedIndex=0
  render()
}
$('saved').onclick=()=>reset(true)
$('discover').onclick=()=>reset()
for(const id of ['query','area','day','sort'])$(id).oninput=render
$('tags').onclick=({target})=>{
  if(target.tagName!=='BUTTON')return
  const t=target.textContent
  if(t==='Free')free=!free
  else if(t==='After 6 PM')evening=!evening
  else category=t
  render()
  Array.from($('tags').children).find(b=>b.textContent===t).focus()
}
$('cards').onclick=({target})=>{
  if(target.tagName!=='BUTTON')return
  if(target.className==='reset')return reset()
  const e=events.find(item=>item.id===target.closest('article').dataset.id)
  if(target.className==='heart'){
    if(saved.has(e.id))saved.delete(e.id)
    else saved.add(e.id)
  }else if(plan.includes(e))plan=plan.filter(p=>p!==e)
  else{
    const conflict=plan.find(p=>!fits(p,e))
    if(conflict)return notify('Time or travel conflict with '+conflict.title)
    plan.push(e)
    plan.sort(order)
    notify('Added to my plan')
  }
  persist()
  document.querySelector(`[data-id="${e.id}"] .${target.className}`)?.focus({preventScroll:true})
}
const modal=$('modal')
function openPanel(title,html){
  modal.innerHTML=`<div class="top"><h2 id="title">${title}</h2><button class="close" aria-label="Close">×</button></div>`+html
  modal.querySelector('.close').onclick=()=>modal.close()
  if(!modal.open)modal.showModal()
  modal.scrollTop=0
}
function showPlan(items=plan,preview=false){
  const stops=items.map(e=>`<div class="row"><div>
  <div class="meta">${days[e.day]} · ${time(e.start)} – ${time(e.end)}</div>
  <strong>${e.title} · ${money(e.price)}</strong><p>${e.area}</p>
  <a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(e.venue+', '+e.area+', Miami FL')}">Locate ${e.venue} ↗</a></div>
  ${preview?'':`<button class="close" data-remove="${e.id}" aria-label="Remove ${e.title}">−</button>`}</div>`).join('')
  openPanel(preview?'Suggested plan':'My plan',`<p>${date(0)} – ${date(2)} · ${items.length} stops · $${cost(items)} per person</p>
  <p>Sample events. Admission only. Travel estimates are approximate.</p>
  ${stops||'<p>Tap + on an event to add your first stop.</p>'}
  <div class="actions"><button id="go">${preview?'Use this plan':items.length?'Copy itinerary':'Browse events'}</button>
  ${items.length&&!preview?'<button id="clear">Clear plan</button>':''}</div><div id="status" role="status"></div>`)
  modal.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{
    plan=plan.filter(e=>e.id!==b.dataset.remove)
    persist()
    showPlan()
  })
  if($('clear'))$('clear').onclick=()=>{
    plan=[]
    persist()
    showPlan()
  }
  $('go').onclick=async()=>{
    if(preview){plan=items;persist();showPlan();return}
    if(!items.length){modal.close();reset();return}
    const list=['DALE • Miami sample weekend • $'+cost(items)+' admission per person',...items.map(e=>
      date(e.day)+' '+time(e.start)+' – '+time(e.end)+' • '+e.title+' • '+e.venue+', '+e.area+' • '+money(e.price))].join('\n')
    try{await navigator.clipboard.writeText(list);$('status').textContent='Copied to clipboard.'}
    catch{
      const field=document.createElement('textarea')
      field.value=list
      $('status').replaceChildren(field)
      field.select()
    }
  }
}
$('plan').onclick=()=>showPlan()
$('build').onclick=()=>{
  openPanel('Build my weekend',`<p>Keep your ${plan.length} existing stops and fit as many of the ${visible.length} matching events as possible. Ties favor lower admission costs.</p>
  <p>Allow 15 minutes between stops in the same neighborhood and 45 minutes across neighborhoods.</p>
  <form><label>Weekend admission budget per person ($)
  <input type="number" min="0" max="500" required value="${Math.max(50,cost(plan))}"></label>
  <button class="primary">Suggest a plan</button><p role="alert" id="error"></p></form>`)
  modal.querySelector('form').onsubmit=ev=>{
    ev.preventDefault()
    const result=optimize(visible,modal.querySelector('input').valueAsNumber,plan)
    if(!result)$('error').textContent='Your existing stops already cost $'+cost(plan)+'. Raise the budget or remove a stop.'
    else if(result.length===plan.length)$('error').textContent='No additional stops fit. Try a wider search or a higher budget.'
    else showPlan(result,true)
  }
}
render()
