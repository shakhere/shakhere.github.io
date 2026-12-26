'use strict'
const $=id=>document.getElementById(id)
const paths={file:'M14 2H5v20h14V7z M14 2v6h5M9 12h6M9 16h5',chart:'M3 3v18h18M8 16v-4m5 4V6m5 10V9',down:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',plus:'M5 12h14M12 5v14',pen:'M4 16 16 4l4 4L8 20H4zM13 7l4 4',marker:'M3 21h16M5 16l3-3m-1-2L17 1l6 6-10 10H9l-2-2z',undo:'M9 5 3 11l6 6M3 11h11q7 0 7 8',info:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20M12 11v5m0-9v.3',target:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10',x:'M6 6l12 12M6 18 18 6',tick:'M5 12l5 5L20 7',warn:'M12 6v7m0 4v.3',chev:'M6 9l6 6 6-6'}
const icon=k=>'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'
document.querySelectorAll('[data-i]').forEach(e=>e.insertAdjacentHTML('afterbegin',icon(e.dataset.i)))
$('wave').innerHTML=Array.from({length:32},(_,i)=>'<path fill="none" stroke="#a3ceff" stroke-opacity=".29" stroke-width=".85" d="M'+(55+i*10)+' 205 C330 '+(170+i*4)+' 280 '+(25+i*6)+' 460 '+(15+i*3)+'"/>').join('')
const sample=`Shakir Brizuela
Miami, FL   |   shakir@example.com
Education
Florida International University | Expected Fall 2028
B.S. in Computer Science · GPA 3.89/4.00 · Dean’s List, Fall 2026
Miami Dade College | Summer 2026
A.A. in Computer Science
Technical Skills
Programming: Python, JavaScript, Java (basic), HTML, CSS
Testing: Node.js test runner, GitHub Actions, regression testing
Languages: English and Spanish (fluent)
Projects
DALE — Miami weekend planner | Dec 2026
• Built a JavaScript planner that maximizes event count within a budget while preserving must-see stops and allowing for travel between neighborhoods.
• Validated the scheduling algorithm against all 262,144 subsets of 18 events. Both methods agreed on cost, feasibility and stop count across 9,519 scenarios.
• Configured GitHub Actions to run syntax checks and Node.js tests on pushes and pull requests.
Wayfind — Usability testing prototype | Dec 2026
• Built a browser experiment comparing two sign layouts and exported response times and errors to CSV.
• Verified that each layout tested all three directions across 100 simulated sessions.
Experience
Brizuela Law, PLLC — Intern | Sep 2026 – Present
• Worked with the attorney to automate appointment reminders and payment links, reducing manual follow-up.
• Troubleshoot Outlook and client payment links and verify automated PDF conversions.
Metropolis Comics — Retail Associate | Sep 2026 – Present
• Help customers find comics and process purchases at checkout.`
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
let data={text:sample,job:'',jobs:[],version:1},historyList=[]
try{data=JSON.parse(localStorage.shortlist1)||data}catch{}
function persist(){try{localStorage.shortlist1=JSON.stringify(data);$('saved').textContent='Saved in this browser · Version '+data.version}catch{$('saved').textContent='Storage unavailable. Export before leaving.'}}
function render(){
 const {rows,lines,score}=analyze(data.text),missing=10-score/10
 $('num').textContent=score;$('arc').setAttribute('stroke-dasharray',score+' 100')
 $('summary').textContent=missing?missing+' check'+(missing===1?'':'s')+' left to improve':'All text checks passed'
 $('verdict').textContent=score===100?'Looking sharp':score>=70?'Strong start':'Room to grow'
 $('count').textContent=score/10+' of 10'
 $('filename').textContent=lines[0].slice(0,35).replace(/\s+/g,'_')+'_Resume'
 $('paper').innerHTML=lines.map((l,i)=>{
 let s=esc(l).replace(/(@example\.com|GPA\s*:?\s*\d\.\d+|\b\d[\d,]* (?:scenarios|subsets|simulated sessions))/gi,'<mark>$1</mark>')
 if(!i)return '<h2>'+s+'</h2>'
 if(sections.test(l))return '<h3>'+s+'</h3>'
 if(bullet.test(l))return '<p class=bullet>'+s.replace(bullet,'')+'</p>'
 if(i<3&&(/@|linkedin|github|\d{3}[- )]/i.test(l)))return '<p class=contact>'+s+'</p>'
 let j=s.lastIndexOf('|')
 if(j>0&&/\d{4}|present/i.test(s.slice(j)))return '<p class=entry><b>'+s.slice(0,j)+'</b><i>'+s.slice(j+1)+'</i></p>'
 return '<p>'+s.replace(/^([^:]{1,24}:)/,'<b>$1</b>')+'</p>'
 }).join('')
 $('checks').innerHTML=rows.sort((a,b)=>a[1]-b[1]).map(([name,ok,why],i)=>'<details '+(!ok&&i===0?'open':'')+'><summary><span class="dot '+(ok?'':'warn')+'">'+icon(ok?'tick':'warn')+'</span>'+name+icon('chev')+'</summary><p>'+esc(why)+(ok?'':'<button type=button> Edit résumé ↗</button>')+'</p></details>').join('')
 $('undo').disabled=!historyList.length
 if(data.job){const req=terms.filter(k=>has(data.job,k)),yes=req.filter(k=>has(data.text,k)),no=req.filter(k=>!yes.includes(k));$('result').textContent=req.length?yes.length+' of '+req.length+' recognized terms appear. '+(yes.length?'Found '+yes.join(', ')+'. ':'')+(no.length?'Review '+no.join(', ')+'. Only add skills you have used.':''):'No supported technical keywords found. Try the requirements section.'}
 persist()
}
function openForm(title,html,label,save){
 $('title').textContent=title;$('fields').innerHTML=html;$('submit').textContent=label;$('form').onsubmit=e=>{e.preventDefault();if(save()!==false)$('modal').close()};$('modal').showModal()
}
$('cancel').onclick=$('close').onclick=()=>$('modal').close()
function edit(fresh=false,find=''){
 openForm(fresh?'Start a new résumé':'Edit résumé','<p>Start with your name. Use plain section headings, • for bullets and | before dates. Saving replaces the current text. Undo is available until refresh.</p><textarea required maxlength=16000 rows=16 aria-label="Résumé text" id=txt placeholder="Paste your résumé here"></textarea>','Save & review',()=>{
 const t=$('txt').value.trim();if(!t){$('txt').focus();return false}if(t!==data.text){historyList.push([data.text,data.version]);data.text=t;data.version=Math.max(data.version,data.lastVersion||1)+1;data.lastVersion=data.version;render()}})
 let a=$('txt');a.value=fresh?'':data.text;a.focus();if(find&&a.value.includes(find)){let i=a.value.indexOf(find);a.setSelectionRange(i,i+find.length)}
}
$('edit').onclick=()=>edit();$('paste').onclick=()=>edit(true)
$('checks').onclick=e=>{if(e.target.closest('button'))edit(false,e.target.closest('details').querySelector('summary').textContent.includes('Contact')?'shakir@example.com':'Projects')}
$('undo').onclick=()=>{if(historyList.length){[data.text,data.version]=historyList.pop();render()}}
$('lights').onclick=()=>{$('lights').setAttribute('aria-pressed',$('lights').classList.toggle('on'));$('paper').classList.toggle('off')}
$('paper').onclick=e=>{if(e.target.matches('mark'))edit(false,e.target.textContent)}
$('compare').onclick=()=>{openForm('Compare a job','<p>Paste a job description. Matching checks a fixed vocabulary of technical terms. It cannot assess eligibility or predict interviews.</p><textarea id=desc required rows=10 maxlength=40000 aria-label="Job description"></textarea>','Compare',()=>{data.job=$('desc').value;render()});$('desc').value=data.job}
$('export').onclick=()=>{if(!$('log').hidden){const rows=[['Company','Role','Version','Date','Status','Interviewed'],...data.jobs.map(j=>[j.co,j.role,j.v,j.date,j.state,j.met?'Yes':'No'])];let link=document.createElement('a');link.href=URL.createObjectURL(new Blob([rows.map(r=>r.map(s=>'"'+String(s).replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"').join(',')).join('\n')],{type:'text/csv'}));link.download='applications.csv';link.click();return}
 if(/@example\./i.test(data.text)){edit(false,'shakir@example.com');$('title').textContent='Replace the sample email first';return}
 let old=document.title;document.title=$('filename').textContent;print();document.title=old}
function tab(log){$('review').hidden=log;$('log').hidden=!log;$('rt').classList.toggle('active',!log);$('lt').classList.toggle('active',log);$('export').innerHTML=icon('down')+(log?'Export CSV':'Export PDF');if(log)draw()}
$('lt').onclick=()=>tab(true);$('rt').onclick=()=>tab(false)
const states=['Applied','Screening','Interview','Offer','Rejected','Withdrawn']
function draw(){
 const jobs=data.jobs,n=jobs.length,k=jobs.filter(j=>j.met).length
 $('metrics').innerHTML=[['Applications',n],['Interviews',k],['Interview rate',n?+(100*k/n).toFixed(1)+'%':'—']].map(([t,v])=>'<div class="card audit"><small>'+t+'</small><b>'+v+'</b></div>').join('')
 let comparison=$('comparison')
 if(!comparison){comparison=document.createElement('section');comparison.id='comparison';comparison.className='card audit';comparison.style.marginBottom='18px';$('metrics').after(comparison)}
 const versions=new Map()
 for(const j of jobs){const key=j.v.trim(),group=versions.get(key)||[0,0];group[0]++;group[1]+=Number(j.met);versions.set(key,group)}
 comparison.hidden=!n
 comparison.innerHTML='<h2>Interviews by résumé version</h2>'+Array.from(versions,([v,[count,hits]])=>{
 const pct=+(100*hits/count).toFixed(1)
 return '<div style="padding:10px 0;overflow-wrap:anywhere"><b>'+esc(v)+'</b> · '+hits+' of '+count+' applications ('+pct+'%)<div style="background:#eceefa;border-radius:8px;margin-top:8px"><div style="height:6px;border-radius:8px;background:#3651db;width:'+pct+'%"></div></div></div>'
 }).join('')
 $('jobs').innerHTML=n?jobs.map((j,i)=>'<div class="job row"><div><strong>'+esc(j.co)+'</strong> · '+esc(j.role)+'<br><small>'+esc(j.date)+' · '+esc(j.v)+'</small></div><label><input style="width:auto" type=checkbox data-id="'+i+'" '+(j.met?'checked':'')+'> Interviewed</label><select aria-label="Application status" data-id="'+i+'">'+states.map(s=>'<option '+(j.state===s?'selected':'')+'>'+s+'</option>').join('')+'</select><button data-id="'+i+'" aria-label="Delete application">'+icon('x')+'</button></div>').join(''):'<div class=empty><h2>Track your first application</h2><p class=muted>Log the role and résumé version you sent. Update it as you hear back.</p><button id=first>Add application</button></div>'
 if(!n)$('first').onclick=()=>$('add').click()
 persist()
}
$('add').onclick=()=>openForm('Add application','<p>Track a role you’ve applied to.</p>'+[['co','Company',''],['role','Job title',''],['v','Résumé version','Version '+data.version],['date','Date applied',new Date().toLocaleDateString('sv-SE')]].map(([id,label,val])=>'<label>'+label+'<input required maxlength=120 type="'+(id==='date'?'date':'text')+'" id="'+id+'" value="'+val+'"></label>').join(''),'Add application',()=>{data.jobs.unshift({co:$('co').value,role:$('role').value,v:$('v').value,date:$('date').value,met:false,state:'Applied'});draw()})
$('jobs').onchange=e=>{let j=data.jobs[e.target.dataset.id];if(e.target.matches('select'))j.state=e.target.value;else j.met=e.target.checked;if(['Interview','Offer'].includes(j.state))j.met=true;draw()}
$('jobs').onclick=e=>{let b=e.target.closest('button[data-id]');if(b&&confirm('Remove this application?')){data.jobs.splice(+b.dataset.id,1);draw()}}
render()
