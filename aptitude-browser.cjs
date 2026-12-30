const assert=require('node:assert/strict')
const {chromium}=require(process.env.PLAYWRIGHT_PATH||"E:/AgentTools/web-qa-20261222/node_modules/playwright")
const url=require('node:url').pathToFileURL(__dirname+'/index.html').href
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
 const p=await browser.newPage()
 p.setDefaultTimeout(6000)
 const errors=[]
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
 p.on('console',e=>{if(e.type()==='error')errors.push(e.text())})
 await p.route('https://**',r=>r.abort())
 const fit=async()=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),p.url())
 const go=async hash=>{await p.goto(url+'#'+hash);await p.waitForTimeout(120)}
 const next=()=>p.locator('.ap-actions .ap-go').click()
 await go('home')
 await p.waitForSelector('#academy:not([inert]) .ap-guide')
 // Verify Formula-First mini trail renders on Home
 assert.ok(await p.locator('.ap-mini-trail li').count()===4)
 for(const width of [1366,820,390]){
  await p.setViewportSize({width,height:850})
  await fit()
  await p.screenshot({path:process.env.TEMP+'/ap-home'+width+'.png'})
 }
 // Opening lesson lands on Formula & Tricks first
 await p.locator('.ap-guide .ap-go').click()
 await p.waitForSelector('.ap-card.is-formula')
 assert.ok(p.url().endsWith('numbers/0'))
 await fit()
 // Formula hide/reveal toggle works interactively
 await p.locator('[data-ap-toggle="formula"]').click()
 assert.equal(await p.locator('[data-ap-toggle="formula"]').getAttribute('aria-pressed'),'true')
 assert.ok(await p.locator('.ap-formula-body').isHidden())
 await p.locator('[data-ap-toggle="formula"]').click()
 assert.ok(await p.locator('.ap-formula-body').isVisible())
 // Progressive worked example reveal
 const wbBefore=await p.locator('.ap-wb-count').innerText()
 assert.ok(wbBefore.startsWith('Step 1'))
 await p.locator('[data-ap-reveal]').click()
 assert.ok((await p.locator('.ap-wb-count').innerText()).startsWith('Step 2'))
 await p.locator('[data-ap-reveal-all]').click()
 assert.ok(await p.locator('.ap-unlock-btn.is-ready').count()===1)
 await p.screenshot({path:process.env.TEMP+'/ap-lesson390.png',fullPage:true})
 // Direct navigation to Basics before unlocking Formula & Tricks redirects back with lock banner
 await go('aptitude/numbers/1')
 await p.waitForSelector('.ap-lock-note')
 assert.ok((await p.locator('[aria-current="step"]').innerText()).includes('Formula & Tricks'))
 // Unlock Basics by completing Formula & Tricks
 await p.locator('[data-ap-unlock="numbers"]').click()
 await p.waitForSelector('.ap-unlock-box.is-unlocked')
 await next()
 await p.waitForSelector('[data-ap]')
 assert.ok(p.url().endsWith('numbers/1'))
 const answers=await p.evaluate(()=>aptitude.topics[0].questions.map(q=>q.correct))
 const choose=i=>p.locator('[data-ap="'+i+'"]').click()
 // Wrong answer shows feedback and retry path
 await choose((answers[0]+1)%4)
 await p.waitForSelector('.ap-feedback.is-wrong')
 await next()
 for(let i=0;i<3;i++){
  await choose(answers[i])
  assert.ok(await p.locator('.ap-feedback.is-right').innerText().then(x=>x.includes('Correct!')))
  await fit()
  await next()
  if(i===0){
   await go('home')
   await p.reload()
   await p.locator('.ap-guide .ap-go').click()
   await p.waitForSelector('[data-ap]')
   assert.ok(p.url().endsWith('numbers/2'))
  }
 }
 await p.waitForSelector('.ap-lesson h1')
 assert.ok(!p.url().includes('numbers'))
 await go('learn')
 await p.locator('a[href="#aptitude"]').first().click()
 assert.equal(await p.locator('.ap-topic').count(),28)
 assert.equal(await p.locator('.ap-method-card').count(),4)
 assert.equal(await p.getByText('Reveal explanation',{exact:true}).count(),44)
 await fit()
 await go('aptitude/mock')
 assert.equal(await p.locator('#clock').count(),0)
 // Locked probability topic redirects directly to Formula & Tricks step 0
 await go('aptitude/probability/3')
 await p.waitForSelector('.ap-lock-note')
 assert.ok((await p.locator('[aria-current=step]').innerText()).includes('Formula & Tricks'))
 // Unlock probability Formula & Tricks, then answer Basics
 await p.locator('[data-ap-unlock="probability"]').click()
 await p.waitForSelector('.ap-unlock-box.is-unlocked')
 await next()
 await p.waitForSelector('[data-ap]')
 assert.ok((await p.locator('[aria-current=step]').innerText()).includes('Basics'))
 await choose(0)
 await p.waitForSelector('.ap-feedback')
 await p.evaluate(()=>{
  const data=studyStore.read()
  for(const t of aptitude.topics)data.earned[aptitude.formulaKey(t)]=true
  for(const q of aptitude.questions)data.earned[q.id]=true
  studyStore.save(data)
 })
 await p.reload()
 await go('aptitude/mock')
 await p.waitForSelector('#clock')
 assert.deepEqual(errors,[])
 console.log('Formula-First guided learning, toggle, whiteboard reveal, lock redirect, retry, persistence, 28 topics, mock and layout passed')
 }finally{await browser.close()}
})()
