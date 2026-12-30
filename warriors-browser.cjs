const assert=require('node:assert/strict')
const {chromium}=require(process.env.PLAYWRIGHT_PATH||"E:/AgentTools/web-qa-20261222/node_modules/playwright")
const url=process.env.GAME_URL||require('node:url').pathToFileURL(__dirname+'/index.html').href
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
 const p=await browser.newPage()
 p.setDefaultTimeout(6000)
 const errors=[]
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
 p.on('console',e=>{if(e.type()==='error')errors.push(e.text())})
 p.on('requestfailed',r=>errors.push(r.url()))
 await p.route('https://**',r=>r.abort())
 await p.goto(url+'#home')
 await p.waitForSelector('#academy:not([inert])')
 await p.evaluate(()=>{
  const old=Warriors.mount
  Warriors.mount=(root,api)=>{window.gameApi=api;return old(root,api)}
 })
 const click=id=>p.locator('[data-w="'+id+'"]').first().click()
 await p.evaluate(()=>location.hash='games')
 await p.waitForSelector('.w-roster')
 await click('settings')
 await p.locator('[name=quality]').selectOption('low')
 await p.locator('[name=reduced]').check()
 await click('resume')
 await click('hero-0')
 await click('map')
 await click('region-0')
 // Verify Formula & Tricks gates Basics Arena, and Tricks/Main Aptitude remain locked
 assert.ok(await p.locator('[data-w=play-0]').isDisabled())
 assert.ok(await p.locator('[data-w=play-1]').isDisabled())
 assert.ok(await p.locator('[data-w=play-2]').isDisabled())
 await click('forge')
 await p.waitForSelector('.w-forge-card')
 await click('unlock-forge')
 await p.waitForSelector('[data-w=play-0]:enabled')
 assert.ok(await p.locator('[data-w=play-1]').isDisabled())
 assert.ok(await p.locator('[data-w=play-2]').isDisabled())
 await click('play-0')
 for(const win of [false,true]){
  if(win)await click('play')
  assert.ok(await p.locator('.w-coach.is-basics').count()===1)
  for(let n=0;n<20;n++){
   const [answer,label]=await p.evaluate(()=>{
    const q=gameApi.poolFor('quant').concat(gameApi.guided).find(q=>q.prompt===document.querySelector('.w-question h2').textContent)
    return q?[q.correct,String(q.options[q.correct])]:[0,'True']
   })
   if(await p.locator('.w-options input').count()){
    await p.locator('.w-options input').fill(win?label:'-999999')
    await p.locator('.w-options button').click()
   }else
   await click('answer-'+(win?answer:answer?0:1))
   await p.waitForSelector('.w-options [role=status] p')
   await click('next')
   if(await p.locator('.w-menu').count())break
  }
  assert.equal(await p.locator('.w-menu h1').textContent(),win?'Victory':'Defeat')
 }
 await click('menu')
 // Tricks Dojo unlocks after Basics, Main Aptitude (Hard) still locked until Tricks is done
 assert.ok(await p.locator('[data-w=play-1]').isEnabled())
 assert.ok(await p.locator('[data-w=play-2]').isDisabled())
 await click('play-1')
 await p.waitForSelector('.w-coach.is-trick')
 await p.locator('.w-options button').nth(await p.evaluate(()=>(gameApi.guided.find(q=>q.prompt===document.querySelector('.w-question h2').textContent).correct+1)%4)).click()
 await p.waitForSelector('[data-w=next]')
 await click('settings')
 await click('exit')
 await click('play-5')
 assert.ok(await p.locator('.w-stage canvas').count())
 await click('settings')
 await click('exit')
 await click('shop')
 await click('buy-6')
 const g=await p.evaluate(()=>studyStore.read().warriors)
 assert.ok(await p.evaluate(()=>studyStore.read().earned['ap-numbers-0']))
 assert.equal(g.potions,1)
 assert.equal(g.history.length,2)
 assert.equal(g.stars['0.0'],3)
 assert.equal(g.mastery.quant[1],g.answers.length)
 await p.reload()
 await p.waitForSelector('#academy:not([inert]) canvas')
 assert.deepEqual(await p.evaluate(()=>studyStore.read().warriors),g)
 assert.deepEqual(errors,[])
 console.log('Warriors browser pass')
 }finally{await browser.close()}
})()
