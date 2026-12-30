// Accelerated DOM regression. Real timing and rendering are tested separately.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||"E:/AgentTools/web-qa-20261222/node_modules/playwright")
const assert=require('node:assert/strict')
const fs=require('node:fs')
;(async()=>{
 const browser=await chromium.launch({channel:"chrome"})
 try{
 const page=await browser.newPage()
 const errors=[]
 page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
 await page.route('https://**',r=>r.abort())
 await page.goto(require('node:url').pathToFileURL(__dirname+'/index.html').href+'#home')
 await page.waitForSelector('#academy:not([inert])')
 const code=fs.readFileSync('warriors.js','utf8')
 await page.addScriptTag({content:code.replace('q=draw()', 'q=draw();window.testQuestion=q').replace('const timer=setInterval(tick,100)','const timer=0;window.expire=()=>{remaining=0;tick()}').replace('function mount(root,api){','function mount(root,api){const setTimeout=fn=>fn()').replace('const sound=soundtrack()', 'const sound={music(){},cue(){},stop(){}}').replace('function scene(){','function scene(){return;')})
 await page.evaluate(()=>location.hash='games')
 await page.waitForSelector('.w-roster')
 const report=await page.evaluate(()=>{
  const click=id=>{
   const el=document.querySelector('[data-w="'+id+'"]')
   if(!el||el.disabled)throw Error('Missing '+id)
   el.click()
  }
  click('map');click('region-0');if(!document.querySelector('[data-w=play-7]').disabled)throw Error('weekly difficulty gate')
  click('play-6');expire()
  if(!document.querySelector('[role=status]').textContent.includes('Time expired'))throw Error('timeout')
  click('settings');click('exit');click('map')
  const phases=new Set(),subjects=new Set()
  let special=0,basicsCoach=0,tricksCoach=0,hardSeen=0
  for(let i=0;i<5;i++){
   click('region-'+i)
   if(document.querySelector('[data-w=play-0]').disabled){
    click('forge')
    click('unlock-forge')
   }
   for(let m=0;m<4;m++){
    click('play-'+m)
    if(m===0&&document.querySelector('.w-coach.is-basics'))basicsCoach++
    if(m===1&&document.querySelector('.w-coach.is-trick'))tricksCoach++
    for(let j=0;j<40;j++){
     const q=testQuestion
     if(m===2&&q.hard)hardSeen++
     if(i===4&&m===3)subjects.add(q.subject)
     if(m===3)phases.add(document.querySelector('.w-meta').textContent.slice(0,7))
     if(document.querySelector('[data-w=power]:enabled')){click('power');special++}
     const input=document.querySelector('.w-options input')
     if(input){input.value=q.options[q.correct];input.form.requestSubmit()}
     else click('answer-'+q.correct)
     click('next')
     if(document.querySelector('.w-menu'))break
    }
    if(document.querySelector('.w-menu h1')?.textContent!=='Victory')throw Error('failed '+i+' '+m)
    click('menu')
   }
   click('map')
  }
  return [phases.size,subjects.size,special,studyStore.read().warriors.history.length,basicsCoach,tricksCoach,hardSeen]
 })
 assert.deepEqual(errors,[])
 assert.deepEqual(report.slice(0,2),[3,4])
 assert.equal(report[3],20)
 assert.ok(report[2]>=5)
 assert.ok(report[4]>=4,'Basics concept guides shown')
 assert.ok(report[5]>=4,'Tricks scrolls shown')
 assert.ok(report[6]>=5,'Hard Level-2 aptitude questions appeared in Stage 3')
 console.log("All campaign battles, progressive Basics->Tricks->Hard Aptitude, boss phases, timeout and charged strikes passed",report)
 }finally{await browser.close()}
})()
