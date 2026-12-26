const screenEl=document.getElementById('screen')
const guide=document.getElementById('info')
const arrows=['←','↑','→']
let tasks=[],rows=[],started=null,paused=null
function station(labels,layout){
  const board=layout?labels.map((s,i)=>`<span><b>${arrows[i]}</b>${s}</span>`).join(''):
    [2,0,1].map(i=>labels[i]+' '+arrows[i]).join(' &nbsp; / &nbsp; ')
  return `<div class="station"><div class="board ${layout?'':'dense'}">${board}</div></div>`
}
function show(html){
  screenEl.innerHTML=html
  screenEl.focus({preventScroll:true})
}
function home(){
  show(`<div class="label">Penn Station study &nbsp; / &nbsp; Sign design</div>
  <h1>Which way to the train?</h1>
  <p>Try two station sign designs. See how quickly and accurately you can find your way.</p>
  ${station(['Exit A','Track 4','Tickets'],1)}
  <nav><small>6 decisions · About 1 minute</small><button class="yellow" id="start">Start test &nbsp; →</button></nav>`)
  document.getElementById('start').onclick=()=>{tasks=trials();rows=[];next()}
}
function next(){
  const t=tasks[rows.length]
  show(`<div class="label">Decision ${rows.length+1} of 6</div><h1>Find ${t.target}</h1>
  <p>Choose the direction shown on the sign.</p>${station(t.labels,t.layout)}
  <nav class="choices">${directions.map((d,i)=>`<button>${arrows[i]} ${d}</button>`).join('')}</nav>
  <small>Use the buttons or the ← ↑ → keys.</small>`)
  screenEl.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>choose(i))
  started=performance.now()
}
function choose(choice){
  if(started===null||guide.open)return
  const t=tasks[rows.length]
  rows.push({...t,choice,ms:Math.round(performance.now()-started)})
  started=null
  show(`<div class="label">Decision ${rows.length} of 6</div>
    <h1>${choice===t.answer?'Correct':'Wrong turn'}</h1>
    <p>Correct direction for ${t.target} · ${directions[t.answer]}. You chose ${directions[choice].toLowerCase()}.</p>
    ${station(t.labels,t.layout)}<nav><small>Timing paused</small><button class="yellow" id="next">${rows.length===6?'See results':'Next sign'} →</button></nav>`)
  document.getElementById('next').onclick=rows.length===6?results:next
}
const seconds=ms=>(ms/1000).toFixed(2)+' s'
function results(){
  show(`<div class="label">Session results · 6 decisions</div><h1>${rows.filter(r=>r.answer===r.choice).length} of 6 correct</h1>
    <p>Inline signs list names before arrows. Grouped signs put directions in spatial order with arrows first.</p>
    <table><tr><th>Layout</th><th>Wrong turns</th><th>Mean time</th></tr>
    ${layouts.map((label,i)=>{
      const s=stats(rows,i)
      return `<tr><td>${label}</td><td>${s.errors} of 3</td><td>${seconds(s.mean)}</td></tr>`
    }).join('')}</table>
    <p>Times include incorrect choices. This short session only describes your performance. Different destinations and practice can affect results.</p>
    <details><summary>Review decisions</summary>
    ${rows.map((r,i)=>`<p>${i+1}. ${r.target} · ${layouts[r.layout]} · ${seconds(r.ms)}<br>Chose ${directions[r.choice]} · Expected ${directions[r.answer]}</p>`).join('')}</details>
    <nav><button id="retry">Try again</button><button class="yellow" id="export">Download CSV ↓</button></nav>`)
  document.getElementById('retry').onclick=()=>{rows=[];home()}
  document.getElementById('export').onclick=()=>{
    const a=document.createElement('a')
    a.href=URL.createObjectURL(new Blob([csv(rows)],{type:'text/csv'}))
    a.download='wayfind-session.csv'
    a.click()
    setTimeout(()=>URL.revokeObjectURL(a.href),1000)
  }
}
document.addEventListener('keydown',e=>{
  const i=['ArrowLeft','ArrowUp','ArrowRight'].indexOf(e.key)
  if(i<0||e.repeat||e.altKey||e.metaKey||started===null||guide.open)return
  e.preventDefault()
  choose(i)
})
document.getElementById('help').onclick=()=>{
  if(started!==null){paused=performance.now();screenEl.style.visibility='hidden'}
  guide.showModal()
}
guide.onclose=()=>{
  if(paused!==null){
    started+=performance.now()-paused
    paused=null
    screenEl.style.visibility=''
  }
}
home()
