const fs=require('node:fs')
const html=fs.readFileSync(__dirname+'/index.html','utf8')
const script=html.split('<script>')[1].split('</script>')[0]
const noop=()=>{}
const el={children:[],style:{},append(b){this.children.push(b)},setAttribute:noop,getContext:()=>new Proxy({},{get:()=>noop})}
const document={querySelector:()=>el,createElement:()=>el,body:el}
new Function('document','requestAnimationFrame','assert',script+`
for(const choice of ['shield','test']){
reset();draw(0);pi();planning(choice==='shield');pick(0);pick(1);launch()
toggle();assert.equal(mode,'paused');toggle()
time=0;update(.01);assert.equal(mode,'menu');launch()
for(let r of [1,2]){
keys.add('Space');update(.016);draw(1);assert.ok(shots.length)
for(let k of [0,1,0]){
items=[{x,y,v:0,k}];update(.01)
if(r===1&&needed[0]+needed[1]===2){assert.equal(mode,'menu');resume()}
}
assert.equal(mode,'menu');assert.equal(needed.join(), '0,0')
if(r===1){retro();second(choice);pick(0);pick(1);launch();assert.equal(hp,choice==='shield'?4:3)}
}
assert.ok(score>=600)
}
`)(document,noop,require('node:assert/strict'))
console.log('Arcade checks passed')
