const test = require('node:test')
const assert = require('node:assert/strict')
const {cost,fits,optimize} = require('./planner')
const events = require('./events')
const a = events[0]
test('unique identifiers and valid time windows',()=>{
  assert.equal(new Set(events.map(e=>e.id)).size,events.length)
  assert.ok(events.every(e=>e.end>e.start && e.end<=1440 && e.price>=0))
})
test('same area requires a 15 minute gap',()=>{
  assert.ok(!fits(a,{...a,start:a.end+14}))
  assert.ok(fits(a,{...a,start:a.end+15}))
})
test('cross-town requires a 45 minute gap',()=>{
  assert.ok(!fits(a,{...a,area:'Other',start:a.end+44}))
  assert.ok(fits(a,{...a,area:'Other',start:a.end+45}))
})
test('reject overspent pinned plan',()=>assert.equal(optimize(events,0,[a]),null))
test('retain a paid pin even outside the filter',()=>{
  const result=optimize(events.slice(1),15,[a])
  assert.ok(result.includes(a))
  assert.equal(cost(result),15)
  assert.ok(result.every(e=>e===a||fits(a,e)))
})
test('prefer lower prices for ties',()=>{
  const cheaper={...a,price:2}
  assert.deepEqual(optimize([a,cheaper],50),[cheaper])
})
test('empty search',()=>assert.deepEqual(optimize([],10),[]))
test('match exhaustive search for every whole-dollar budget from 0 to 500',()=>{
  // The fixture is deliberately small. Keep this oracle independent of the DP.
  const sample=events.slice(0,18)
  const exact=Array(501).fill(-1)
  for(let mask=0;mask<2**sample.length;mask++){
    const selected=sample.filter((_,i)=>mask & (1<<i))
    if(selected.some((e,i)=>selected.slice(0,i).some(p=>!fits(p,e))))continue
    const spend=cost(selected)
    exact[spend]=Math.max(exact[spend],selected.length)
  }
  let count=-1, spend=0
  for(let dollars=0;dollars<=500;dollars++){
    if(exact[dollars]>count){count=exact[dollars];spend=dollars}
    const result=optimize(sample,dollars)
    assert.deepEqual([result.length,cost(result)],[count,spend])
    assert.ok(result.every((e,i)=>result.slice(0,i).every(p=>fits(p,e))))
  }
})
