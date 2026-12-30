const {chromium}=require(process.env.PLAYWRIGHT_PATH||"E:/AgentTools/web-qa-20261222/node_modules/playwright")
const assert=require('node:assert/strict')
;(async()=>{
const browser=await chromium.launch({channel:"chrome"})
try{
const p=await browser.newPage()
await p.addInitScript(()=>new PerformanceObserver(l=>window.lcp=l.getEntries().at(-1).startTime).observe({type:'largest-contentful-paint',buffered:true}))
await p.route('https://**',r=>r.abort())
await p.goto(require('node:url').pathToFileURL(__dirname+'/index.html').href+'#warriors')
await p.waitForSelector('#academy:not([inert]) canvas')
await p.waitForTimeout(1200)
const click=id=>p.locator('[data-w="'+id+'"]').first().click()
for(const [stage,id] of [['select','map'],['map','region-0'],['mission','forge'],['forge','unlock-forge'],['mission-unlocked','play-0'],['battle','settings']]){
 for(const width of [1366,820,390]){
 await p.setViewportSize({width,height:840})
 await p.waitForTimeout(350)
 await p.screenshot({path:process.env.TEMP+'/kw-'+stage+width+'.png',fullPage:true})
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),stage+width)
 }
 console.log(stage,await p.evaluate(()=>window.lcp))
 await click(id)
}
await p.keyboard.press('Tab')
assert.ok(await p.evaluate(()=>document.activeElement.matches(':focus-visible')))
await p.keyboard.press('Escape')
console.log((await p.locator('#warriors').ariaSnapshot()).slice(0,700))
}finally{await browser.close()}
})()
