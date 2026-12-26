const {test}=require('node:test')
const assert=require('node:assert/strict')
const {trials,stats,csv}=require('./study')
test('balanced destinations and correct directions over 100 sessions',()=>{
  for(let i=0;i<100;i++){
    const tasks=trials()
    assert.equal(new Set(tasks.map(t=>t.target)).size,6)
    for(const t of tasks)assert.equal(t.labels[t.answer],t.target)
    for(const layout of [0,1]){
      assert.deepEqual(tasks.filter(t=>t.layout===layout).map(t=>t.answer).sort(),[0,1,2])
    }
  }
})
const rows=trials().map(t=>({...t,choice:0,ms:1000*(t.answer+1)}))
test('means include wrong answers',()=>{
  for(const layout of [0,1])assert.deepEqual(stats(rows,layout),{errors:2,mean:2000})
})
test('CSV has a header, six rows and ten columns',()=>{
  const lines=csv(rows).split('\r\n')
  assert.equal(lines.length,7)
  assert.ok(lines.every(line=>line.split(',').length===10))
})
