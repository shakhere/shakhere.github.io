// A fictional weekend. Prices in USD per person and minutes after local midnight.
const events = [
  ['Sunset Vinyl Sessions','Music','Wynwood','Listening Yard',0,1080,120,15,'record'],
  ['South Beach Sunrise Club','Outdoors','South Beach','Lummus Park',1,420,90,0,'beach'],
  ['Little Havana Bites','Food','Little Havana','Calle Ocho',1,720,120,25,'fruit'],
  ['After Hours Gallery Walk','Art','Wynwood','NW 2nd Avenue',0,1230,90,0,'art'],
  ['Bayside Salsa Social','Music','Downtown','Bayfront Park',0,1200,120,10,'music'],
  ['Neon Nights on Ocean Drive','Outdoors','South Beach','Ocean Drive',0,1050,90,0,'city'],
  ['Tropical Farmers Market','Food','Downtown','Bayside Marketplace',1,570,120,0,'fruit'],
  ['Printmaking Studio','Art','Wynwood','NW 25th Street',1,810,90,20,'art'],
  ['Jazz by the Bay','Music','Downtown','Maurice A. Ferré Park',1,1080,120,0,'music'],
  ['Moonlight Beach Walk','Outdoors','South Beach','South Pointe Park',1,1230,90,0,'beach'],
  ['Domino Park Photo Walk','Art','Little Havana','Domino Park',2,600,90,0,'city'],
  ['Mango Brunch','Food','Little Havana','SW 8th Street',2,720,90,18,'fruit'],
  ['Sunday Record Swap','Music','Wynwood','NW 23rd Street',2,840,120,5,'record'],
  ['Biscayne Bay Paddle','Outdoors','Downtown','Biscayne Boulevard',2,960,90,35,'beach'],
  ['Courtyard Cinema','Art','Wynwood','NW 24th Street',2,1140,120,10,'art'],
  ['Cuban Coffee Workshop','Food','Little Havana','Calle Ocho',0,960,90,12,'fruit'],
  ['Acoustic Patio Set','Music','Little Havana','SW 15th Avenue',1,960,90,5,'record'],
  ['Art Deco Sketch Club','Art','South Beach','Ocean Drive',2,1020,90,0,'city']
].map(([title,type,area,venue,day,start,duration,price,art])=>({
  id:title.toLowerCase().replaceAll(' ','-'),title,type,area,venue,day,start,end:start+duration,price,art
}))
if(typeof module !== 'undefined') module.exports=events
