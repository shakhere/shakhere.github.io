const names=['Track 4','Exit A','Tickets','Track 2','Exit B','Restrooms']
const directions=['Left','Straight','Right']
const layouts=['Inline','Grouped']
function shuffle(items){
  const out=[...items]
  for(let i=out.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[out[i],out[j]]=[out[j],out[i]]
  }
  return out
}
// Balance both layouts and all three correct directions within each run.
function trials(){
  const targets=shuffle(names)
  const first=Math.floor(Math.random()*2)
  const positions=[shuffle([0,1,2]),shuffle([0,1,2])]
  return targets.map((target,i)=>{
    const layout=(first+i)%2
    const answer=positions[layout].pop()
    const labels=shuffle(names.filter(n=>n!==target)).slice(0,2)
    labels.splice(answer,0,target)
    return {target,labels,answer,layout}
  })
}
function stats(rows,layout){
  const subset=rows.filter(r=>r.layout===layout)
  return {errors:subset.filter(r=>r.answer!==r.choice).length,
    mean:subset.reduce((sum,r)=>sum+r.ms,0)/subset.length}
}
function csv(rows){
  return ['trial,layout,destination,left,straight,right,expected,chosen,correct,time_ms',
    ...rows.map((r,i)=>[i+1,layouts[r.layout],r.target,...r.labels,directions[r.answer],
      directions[r.choice],r.answer===r.choice,r.ms].join(','))].join('\r\n')
}
if(typeof module!=='undefined')module.exports={trials,stats,csv}
