const assert = require("node:assert/strict");
const {chromium} = require(process.env.PLAYWRIGHT_PATH || "E:/AgentTools/web-qa-20261222/node_modules/playwright");
const url = require("node:url").pathToFileURL(__dirname+"/index.html").href;

(async()=>{
 const browser=await chromium.launch({channel:"chrome"});
 try{
  const page=await browser.newPage();
  page.setDefaultTimeout(4000);
  await page.route("https://**",route=>route.abort());
  await page.addInitScript(()=>{
   const auth={
    configured:true,getSession:async()=>null,
    client:{auth:{onAuthStateChange(fn){window.authEvent=fn}}},
    loadProgress:async()=>null,
    saveProgress:async payload=>{window.synced=structuredClone(payload);return {conflict:false}},
    createProgress:async payload=>{window.uploaded=structuredClone(payload);return {conflict:false}}
   };
   Object.defineProperty(window,"evaluatrixAuth",{get:()=>auth,set(){}});
  });
  await page.goto(url+"#home");
  await page.waitForSelector("#academy:not([inert])");
  await page.evaluate(()=>{
   const saved=studyStore.read();
   saved.answers["PCT-1"]=-1;
   studyStore.save(saved);
  });
  await page.reload();
  await page.waitForSelector("#academy:not([inert])");
  assert.equal(await page.locator('nav a[href="#games"]').count(),1);
  assert.equal(await page.locator('nav a[href="#warriors"]').count(),0);
  await page.evaluate(()=>{
   window.Warriors={mount(root,api){
    window.api=api;
    return ()=>{window.cleaned=true};
   }};
  });
  await page.evaluate(()=>location.hash="games");
  await page.waitForFunction(()=>window.api);
  assert.ok(await page.evaluate(()=>["quant","logic","python","verbal"].every(s=>api.poolFor(s).length>5)));
  const stats=await page.evaluate(()=>{
   if(!api.missed.includes("PCT-1"))throw Error("Missing practice mistake");
   api.answer("quant","PCT-1",true,8);
   if(api.missed.includes("PCT-1"))throw Error("Practice mistake remained after correction");
   api.answer("logic","logic-1",false,4);
   api.finish(50,12);
   const record=studyStore.read();
   return {day:record.analytics.days[activityAnalytics.today()],games:record.analytics.events.filter(e=>e.type==="game_activity").length};
  });
  assert.equal(stats.day.attempted,2);
  assert.equal(stats.day.correct,1);
  assert.deepEqual(stats.day.subjectSeconds,{quant:8,logic:4});
  assert.equal(stats.games,1);
  await page.evaluate(()=>location.hash="home");
  await page.waitForFunction(()=>window.cleaned);
  console.log("Warriors navigation, bank access and unmount passed");
  await page.evaluate(()=>authEvent("SIGNED_IN",{user:{id:"synthetic",email:"test@example.com"}}));
  await page.evaluate(()=>location.hash="settings");
  await page.waitForSelector('[data-cloud-choice="guest"]');
  assert.equal(await page.evaluate(()=>window.uploaded),undefined);
  await page.locator('[data-cloud-choice="guest"]').click();
  await page.waitForFunction(()=>window.uploaded);
  assert.equal(await page.evaluate(()=>uploaded.analytics.days[activityAnalytics.today()].attempted),2);
  await page.evaluate(()=>location.hash="warriors");
  await page.waitForSelector("#warriors");
  await page.evaluate(()=>api.answer("logic","logic-2",true,6));
  await page.evaluate(()=>{
   window.beforeRefresh=api;
   authEvent("TOKEN_REFRESHED",{user:{id:"synthetic"}});
  });
  await page.waitForFunction(()=>window.synced);
  assert.ok(await page.evaluate(()=>api===beforeRefresh));
  assert.equal(await page.evaluate(()=>studyStore.read().analytics.days[activityAnalytics.today()].attempted),3);
  await page.evaluate(()=>authEvent("SIGNED_OUT",null));
  await page.waitForFunction(()=>studyStore.read().analytics.days[activityAnalytics.today()].attempted===2);
  console.log("Explicit migration and return to guest passed");
  await page.evaluate(()=>authEvent("SIGNED_IN",{user:{id:"second"}}));
  await page.waitForFunction(()=>!studyStore.read().analytics.days[activityAnalytics.today()]);
  await page.evaluate(()=>api.answer("quant","PCT-1",false,7));
  await page.evaluate(()=>location.hash="settings");
  await page.waitForSelector("#cloud-status");
  assert.equal(await page.locator('[data-cloud-choice="guest"]').count(),0);
  assert.equal(await page.evaluate(()=>studyStore.read().analytics.days[activityAnalytics.today()].attempted),1);
  console.log("Token refresh, autosave and existing account activity protected");
 }finally{await browser.close()}
})();
