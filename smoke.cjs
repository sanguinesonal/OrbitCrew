const assert = require('node:assert/strict')
const html = require('node:fs').readFileSync(__dirname + '/index.html','utf8')
const script = html.split('<script>')[1].split('</script>')[0]
const el = {querySelectorAll:()=>Array(4).fill(el),querySelector:()=>el,
  classList:{toggle(){}},focus(){},setAttribute(){}}
const game = new Function('document',script + `
return {restart, choose, checkPlan, next(){step++;render()}, scores(){return results}}
`)(el)
for(const success of [true,false]){
  game.restart()
  game.choose(success?1:0)
  game.next()
  game.choose(0)
  game.choose(2)
  if(!success) game.choose(3)
  game.checkPlan()
  for(const answer of success?[0,2,1]:[1,0,0]){
    game.next()
    game.choose(answer)
  }
  game.next()
  assert.deepEqual(game.scores(),Array(5).fill(success))
}
console.log('Both scoring paths passed')
