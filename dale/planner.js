function cost(items) {
  return items.reduce((sum, e) => sum + e.price, 0)
}
function order(a, b) {
  return a.day - b.day || a.start - b.start || a.end - b.end
}
function fits(a, b) {
  if (a.day !== b.day) return true
  const buffer = a.area === b.area ? 15 : 45
  return a.end + buffer <= b.start || b.end + buffer <= a.start
}
// Best itinerary ending at each stop for each budget. A single predecessor
// isn't sufficient because travel time depends on BOTH neighborhoods.
function optimize(items, budget, pinned = []) {
  const remaining = budget - cost(pinned)
  if (remaining < 0) return null
  const candidates = items.filter(e => pinned.every(p => fits(e,p))).sort(order)
  const table = []
  function better(a,b) {
    if(a.length !== b.length) return a.length > b.length ? a : b
    return cost(a) <= cost(b) ? a : b
  }
  let best = []
  candidates.forEach((e,i) => {
    table[i] = []
    for(let amount=e.price; amount<=remaining; amount++) {
      let prefix = []
      for(let j=0; j<i; j++) {
        const prior = table[j][amount-e.price]
        if(prior && fits(candidates[j],e)) prefix = better(prefix,prior)
      }
      const path = [...prefix,e]
      table[i][amount] = path
      best = better(best,path)
    }
  })
  return [...pinned,...best].sort(order)
}
if(typeof module !== 'undefined') module.exports={cost,order,fits,optimize}
