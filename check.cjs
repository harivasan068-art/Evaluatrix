const assert = require('node:assert/strict');
const fs = require('node:fs');
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'E:/AgentTools/web-qa-20261222/node_modules/playwright');
const url = require('node:url').pathToFileURL(__dirname + '/index.html').href;
const questHtml = fs.readFileSync(__dirname + '/quest.html','utf8');
assert.equal((questHtml.match(/class="stat-tile-icon"[^>]*><svg/g)||[]).length,5,'Quest dashboard keeps five semantic SVG stat icons');
assert.match(questHtml,/<span id="dash-quick-dojo-label">Jump to Active District Dojo<\/span>/,'dynamic dojo action text has its own span beside the icon');
(async () => {
 const browser = await chromium.launch({channel:'chrome'});
 try {
 for(const width of process.argv.includes("--layout")?[]:[1366,375]){
 const p=await browser.newPage({viewport:{width,height:900}});
 p.setDefaultTimeout(7000);
 const errors=[];
 p.on('pageerror',e=>{console.error(e.message);errors.push(e.message)});
 p.on('console',e=>{if(e.type()==='error') errors.push(e.text())});
 p.on('requestfailed',r=>errors.push(r.url()));
 await p.addInitScript(()=>new PerformanceObserver(l=>window.lcp=l.getEntries().at(-1).startTime).observe({type:'largest-contentful-paint',buffered:true}));
 await p.goto(url);
 await p.waitForSelector('a[href="#settings"]',{state:'attached'});
 const click=s=>p.locator(s).first().click();
 async function fit(){
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),p.url());
 }
 await p.waitForSelector('[data-daily]');
 await p.waitForFunction(()=>window.lcp>0);
 await fit();
 await p.keyboard.press('Tab');
 assert.ok(await p.evaluate(()=>document.activeElement.matches(':focus-visible')));
 await p.screenshot({path:process.env.TEMP+'/academy'+width+'.png'});
 console.log(width,'LCP ms',await p.evaluate(()=>window.lcp));
 await click('[href="#resume"]');
 await p.waitForSelector('[href="#quiz/quant-simplify"]');
 await p.goto(url+'#lesson/percentages');
 await fit();
 await click('[href="#quiz/percentages"]');
 await click('[data-choice="0"]');
 await p.waitForSelector('article [role=status]');
 await p.reload();
 await p.goto(url+'#progress');
 await click('[href="#review"]');
 await click('[data-choice="0"]');
 await click('[data-next]');
 await click('[href="#review"]');
 await click('[data-choice="1"]');
 await click('[data-next]');
 await fit();
 await p.goto(url+'#interview');
 await p.locator('textarea').fill('A sample project');
 await p.reload();
 assert.equal(await p.locator('textarea').inputValue(),'A sample project');
 await fit();
 await p.goto(url+'#learn');
 const links=await p.locator('a[href^="#lesson/"]').evaluateAll(xs=>xs.map(x=>x.hash));
 assert.equal(links.length,63);
 for(const hash of links){
 await p.goto(url+hash);
 await p.waitForSelector('a[href^="#quiz/"]');
 assert.doesNotMatch(await p.locator('article').textContent(),/undefined|\[object Object\]/);
 await fit();
 }
 await p.goto(url+'#home');
 await click('[data-daily]');
 await fit();
 await p.goto(url+'#practice');
 await click('a[href="quest.html"]');
 await click('#guest');
 await p.waitForSelector('#page-dashboard.active');
 assert.equal(await p.locator('.back-hub-link').getAttribute('href'),'index.html#games');
 assert.deepEqual(await p.locator('#page-dashboard').evaluate(el=>{
  const dispatch=(target,event)=>{target.dispatchEvent(event);return event.defaultPrevented};
  const copy=new Event('copy',{bubbles:true,cancelable:true});
  const menu=new MouseEvent('contextmenu',{bubbles:true,cancelable:true});
  const shortcut=new KeyboardEvent('keydown',{key:'p',ctrlKey:true,bubbles:true,cancelable:true});
  return [getComputedStyle(el).userSelect,dispatch(el,copy),dispatch(el,menu),dispatch(window,shortcut)];
 }),['auto',false,false,false]);
 await click('.back-hub-link');
 await p.goto(url+'#practice');
 await click('[href="#quiz/mix"]');
 for(let i=0;i<5;i++){
  await click('[data-choice="0"]');
  await fit();
  await click('[data-next]');
 }
 await p.waitForSelector('article h1');
 assert.match(await p.locator('article h1').innerText(),/of 5 correct/);
 // Seed a wrong answer for each question and exercise every review card.
 const ids=await p.evaluate(()=>{
  const pool=[...window.__EVALUATRIX_LEARN_MODULES__.flatMap(m=>m.practice.questions),
   ...window.__EVALUATRIX_BANK__.filter(q=>q.id!==32),...Object.values(window.extraLessons).flatMap(xs=>xs.flatMap(l=>l.questions)),...Object.values(window.extraPractice).flat(),...window.placement.scenarios];
  const answers={};
  for(const q of pool){
   if(new Set(q.options).size!==4 || !q.options[q.correct] || !(q.steps||q.explanation).length)
    throw Error('Invalid question '+q.id);
   answers[q.id]=(q.correct+1)%4;
  }
  localStorage.setItem('evaluatrix.study.v1',JSON.stringify({answers}));
  return Object.keys(answers);
 });
 assert.equal(ids.length,233);
 await p.reload();
 await p.goto(url+'#review');
 await p.waitForSelector('[data-choice]');
 const result=await p.evaluate(()=>{
  const pool=[...window.__EVALUATRIX_LEARN_MODULES__.flatMap(m=>m.practice.questions),
   ...window.__EVALUATRIX_BANK__.filter(q=>q.id!==32),...Object.values(window.extraLessons).flatMap(xs=>xs.flatMap(l=>l.questions)),...Object.values(window.extraPractice).flat(),...window.placement.scenarios];
  for(const q of pool){
   const prompt=document.querySelector('h1').textContent;
   const current=pool.find(x=>x.prompt===prompt&&x.options.every((o,i)=>document.querySelectorAll('[data-choice]')[i].textContent.endsWith(o))&&(!x.code||document.querySelector('pre')?.textContent===x.code.join('\n')));
   if(!current)throw Error('Missing question '+prompt);
   document.querySelectorAll('[data-choice]')[current.correct].click();
   if(!document.querySelector('[role=status]').textContent.startsWith('Correct!')) throw Error('Feedback '+q.id);
   if(document.documentElement.scrollWidth>innerWidth) throw Error('Overflow '+q.id);
   document.querySelector('[data-next]').click();
  }
  return document.querySelector('h1').textContent;
 });
 assert.equal(result,'233 of 233 correct');
 await p.goto(url+'#progress');
 await p.waitForSelector('[href="#review"]');
 assert.match(await p.locator('article').innerText(),/63 of 63 lessons completed/);
 await click('[href="#review"]');
 await p.getByText('No mistakes to review').waitFor();
 const go=async hash=>{
  await p.goto(url+'#'+hash);
  await p.waitForFunction(h=>location.hash==='#'+h,hash);
  await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  await fit();
 };
 await go("games");
 const state=()=>p.evaluate(()=>JSON.parse(localStorage.getItem("evaluatrix.study.v1")));
 const before=await state();
 assert.equal(before.version,3);
 assert.equal(before.analytics.version,2);
 assert.equal(Object.keys(before.earned).length,233);
 assert.ok(await p.evaluate(()=>Object.keys(localStorage).some(k=>k.includes(".backup."))));
 const linksToGames=await p.locator('a[href^="#game/"]').evaluateAll(xs=>xs.map(x=>x.hash.slice(1)));
 assert.equal(linksToGames.length,10);
 for(const h of linksToGames){
  await go(h);
  await click('[data-arc="start"]');
  await fit();
 }
 await go('game/percentage');
 await click('[data-arc="start"]');
 await p.evaluate(()=>{
  for(let i=0;i<5;i++){
   const [,a,b]=document.querySelector('#arcade').textContent.match(/(\d+)% of (\d+)/);
   [...document.querySelectorAll('[data-arc="pick"]')].find(x=>+x.textContent===a*b/100).click();
   document.querySelector('[data-arc="next"]').click();
  }
 });
 assert.equal((await state()).best.percentage,100);
 await go("district/quant");
 await click('[href="#boss/quant"]');
 await p.waitForSelector('[data-choice]');
 async function solve(){
  await p.evaluate(()=>{
   const pool=[...window.__EVALUATRIX_LEARN_MODULES__.flatMap(m=>m.practice.questions),
    ...window.__EVALUATRIX_BANK__,...Object.values(window.extraLessons).flatMap(xs=>xs.flatMap(l=>l.questions)),...Object.values(window.extraPractice).flat(),...window.placement.scenarios];
   for(let i=0;i<30&&document.querySelector('[data-choice]');i++){
    const choices=document.querySelectorAll('[data-choice]');
    const q=pool.find(x=>x.prompt===document.querySelector('h1').textContent&&x.options.every((o,j)=>choices[j].textContent.endsWith(o))&&(!x.code||x.code.join('\n')===document.querySelector('pre')?.textContent));
    if(!q)throw Error(document.querySelector('h1').textContent);
    choices[q.correct].click();
    document.querySelector('[data-next]').click();
   }
  });
 }
 await solve();
 assert.ok((await state()).boss.quant);
 await go('final/quant');
 await solve();
 assert.ok((await state()).badges.quant);
 assert.equal(Object.keys((await state()).earned).length,233);
 await go('assessment');
 await click('[href="#assess"]');
 await p.waitForSelector('[data-choice]');
 await solve();
 assert.equal((await state()).history.at(-1).skills.length,7);
 assert.equal((await state()).history.at(-1).score,100);
 for(const path of ['quant','logic','python','verbal','cs','ai']){
  await go('path/'+path);
  assert.ok(await p.locator('.catalog [data-level]').count());
 }
 for(const h of ['companies','companies/0','mock/0','test/quant-simplify','interview/12','lesson/python-start','settings'])await go(h);
 await p.goto(url+'#focus');
 await p.locator('#focus-subject').selectOption('python');
 await p.locator('#focus-goal').fill('Trace a loop by hand');
 await p.locator('#focus-setup button[type="submit"]').click();
 assert.equal(await p.locator('#focus-clock').innerText(),'25:00');
 await click('[data-focus="pause"]');
 assert.equal(await p.locator('[data-focus="resume"]').count(),1);
 await p.reload();
 await p.waitForSelector('[data-focus="resume"]');
 await click('[data-focus="resume"]');
 await click('[data-focus="reset"]');
 const focusMath=await p.evaluate(()=>{
  const sample=window.studyStore.validate({}),api=window.activityAnalytics,d=new Date();
  d.setHours(10,0,0,0);
  const now=d.getTime();
  api.startFocus(sample,'python','Trace a loop',now);
  api.pauseFocus(sample,now+30000);
  const paused=api.currentRemaining(sample.analytics.focus.active,now+30000);
  api.resumeFocus(sample,now+40000);
  api.tickFocus(sample,now+1510000);
  const rated=api.rateFocus(sample,4);
  api.startBreak(sample,now+1510000);
  api.tickFocus(sample,now+1810000);
  api.recordQuestion(sample,'python',true,now);
  api.recordQuestion(sample,'python',false,now);
  api.recordLesson(sample,'python-start','python',now);
  api.recordLesson(sample,'python-start','python',now);
  api.addActive(sample,'python',18,now);
  const totals=api.sum(sample,1),clean=window.studyStore.validate(sample);
  return {paused,completed:clean.analytics.focus.totalCompleted,focusSeconds:clean.analytics.focus.totalSeconds,rating:clean.analytics.focus.sessions[0].rating,rated,breakDone:clean.analytics.focus.active.phase==="complete",attempted:totals.attempted,correct:totals.correct,lessons:totals.lessonsCompleted,activeSeconds:totals.seconds,subjectSeconds:totals.subjects.python,events:clean.analytics.events.map(event=>event.type).sort()};
 });
 assert.deepEqual(focusMath,{paused:1470,completed:1,focusSeconds:1500,rating:4,rated:true,breakDone:true,attempted:2,correct:1,lessons:1,activeSeconds:1518,subjectSeconds:1518,events:['active_time','focus_complete','lesson_complete','question_attempt','question_attempt']});
 const analyticsViews=await p.evaluate(()=>{
  const api=window.activityAnalytics,now=Date.now(),sample=window.studyStore.validate({}),today=api.today();
  api.addActive(sample,'quant',30,now-20*86400000);
  api.addActive(sample,'python',18,now);
  api.recordQuestion(sample,'python',true,now,'python-q1');
  api.recordLesson(sample,'python-start','python',now);
  api.recordQuiz(sample,'python',{title:'Python practice',score:100,attempts:3,correct:3},now,'quiz-sample');
  const month=new Date().getFullYear()*12+new Date().getMonth(),emptyInfo={completed:0,total:0,pathStats:[],subjectStats:[],nextLesson:null};
  const calendar=api.dashboard(sample,emptyInfo,month,today),profile=api.profile(sample,emptyInfo,0,'python'),recent=api.profile(sample,emptyInfo,7,'python');
  return {days:(calendar.match(/data-calendar-day=/g)||[]).length,todaySelected:calendar.includes('data-calendar-day="'+today+'"')&&calendar.includes('aria-pressed="true"'),details:calendar.includes('Python & Algorithms')&&calendar.includes('Questions attempted')&&calendar.includes('Quizzes completed'),chartSegments:(profile.match(/data-subject-select=/g)||[]).length,profileTitle:profile.includes('My Learning Analytics'),allTimePercent:profile.includes('38% · 18 sec'),recentPercent:recent.includes('100% · 18 sec'),centerTime:profile.includes('48s'),singleSubjectDetail:profile.includes('Quiz accuracy: 100%')&&profile.includes('1 lessons · 1 questions')&&!profile.includes('subject-breakdown')};
 });
 assert.equal(analyticsViews.days,new Date(new Date().getFullYear(),new Date().getMonth()+1,0).getDate());
 assert.equal(analyticsViews.todaySelected,true);
 assert.equal(analyticsViews.details,true);
 assert.equal(analyticsViews.chartSegments,12);
 assert.equal(analyticsViews.profileTitle,true);
 assert.equal(analyticsViews.allTimePercent,true);
 assert.equal(analyticsViews.recentPercent,true);
 assert.equal(analyticsViews.centerTime,true);
 assert.equal(analyticsViews.singleSubjectDetail,true);
 const nestedMigration=await p.evaluate(()=>{
  const migrated=window.studyStore.validate({version:3,analytics:{version:1,trackingStarted:12,days:{12:{activeSeconds:90,subjectSeconds:{python:90},attempted:2,correct:1,focusSessions:0,lessonsCompleted:1}},lessons:{'python-start':12},focus:{sessions:[],totalSeconds:0,totalCompleted:0,active:null}}});
  return {version:migrated.analytics.version,active:migrated.analytics.days[12].activeSeconds,lesson:migrated.analytics.lessons['python-start'],events:migrated.analytics.events.length};
 });
 assert.deepEqual(nestedMigration,{version:2,active:90,lesson:12,events:0});
 await p.goto(url+'#home');
 const homeOrder=await p.evaluate(()=>{const children=[...document.querySelector('.ev-home').children];return [document.querySelector('.ev-paths').closest('section'),document.querySelector('.ev-history'),document.querySelector('.activity-section')].map(node=>children.indexOf(node))});
 assert.ok(homeOrder[0]<homeOrder[1]&&homeOrder[1]<homeOrder[2],'calendar appears after paths and activity summaries');
 const monthBefore=await p.locator('.calendar-nav h3').innerText();
 await click('[data-calendar-month="-1"]');
 assert.notEqual(await p.locator('.calendar-nav h3').innerText(),monthBefore);
 await click('[data-calendar-month="1"]');
 assert.equal(await p.locator('[data-calendar-month="1"]').isDisabled(),true);
 const currentDay=await p.locator('.calendar-day.is-today').getAttribute('data-calendar-day');
 await click('[data-calendar-day="'+currentDay+'"]');
 assert.match(await p.locator('.calendar-detail').innerText(),/Estimated active learning time/);
 await go('test/python-start');
 await p.waitForSelector('[data-choice]');
 await solve();
 await p.goto(url+'#progress');
 await click('[data-analytics-range="0"]');
 assert.equal(await p.locator('[data-analytics-range="0"]').getAttribute('aria-pressed'),'true');
 await p.locator('.subject-legend[data-subject-select="python"]').click();
 assert.equal(await p.locator('.subject-legend[data-subject-select="python"]').getAttribute('aria-pressed'),'true');
 assert.match(await p.locator('.subject-legend[data-subject-select="python"]').innerText(),/Python & Algorithms.*Quiz accuracy: 100%/s);
 assert.equal(await p.locator('.subject-breakdown').count(),0);
 const verbalSegment=p.locator('.subject-legend[data-subject-select="verbal"]');
 await verbalSegment.focus();await p.keyboard.press('Enter');
 assert.equal(await p.locator('.subject-legend[data-subject-select="verbal"]').getAttribute('aria-pressed'),'true');
 await p.goto(url+'#settings');
 await p.locator('#nickname').fill('Test student');
 await click('[data-settings]');
 const dl=p.waitForEvent('download');
 await click('[data-export]');
 const file=await (await dl).path();
 p.on('dialog',d=>d.accept());
 await click('[data-clear]');
 assert.equal((await state()).name,'');
 await p.locator('#import').setInputFiles(file);
 await p.waitForFunction(()=>JSON.parse(localStorage.getItem('evaluatrix.study.v1')).name==='Test student');
 await p.evaluate(()=>localStorage.setItem("evaluatrix.study.v1","{bad"));
 await p.reload();
 await p.waitForSelector('#warning');
 await click('[data-restore]');
 await p.waitForSelector('#warning',{state:'hidden'});
 assert.deepEqual(errors,[]);
 console.log(links.length,'lessons checked');
 await p.close();
 }
 const page=await browser.newPage();
 const errors=[];
 page.on("pageerror",e=>errors.push(e.message));
 await page.goto(url);
 await page.evaluate(()=>{
  localStorage.setItem('evaluatrix.study.v1',JSON.stringify({version:1,notes:{0:"kept draft"},answers:{"PCT-1":1},last:"percentages",theme:"dark",large:true}));
 });
 await page.reload();
 assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem("evaluatrix.study.v1")).notes[0]),"kept draft");
 assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem("evaluatrix.study.v1")).version),3);
 assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem("evaluatrix.study.v1")).analytics.version),2);
 for(const width of [375,390,768,1024,1366,1600]){
  await page.setViewportSize({width,height:900});
  const overflow=await page.evaluate(()=>{
   const bad=[];
   for(const hash of ["home","learn","path/python","lesson/python-values","practice","set/quant/Beginner/3/1","companies","companies/11","games","game/sql","district/tech","interview/22","progress","focus","assessment","settings"]){
    history.replaceState(null,"","#"+hash);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
    if(document.documentElement.scrollWidth>innerWidth)bad.push(hash);
   }
   return bad;
  });
  assert.deepEqual(overflow,[],String(width)+"px overflow "+overflow);
  await page.evaluate(()=>{history.replaceState(null,"","#progress");window.dispatchEvent(new HashChangeEvent("hashchange"))});
  if(width===375){
   assert.ok(await page.evaluate(()=>document.querySelector('.subject-legend').getBoundingClientRect().width>200),'mobile subject legend keeps a readable width');
   await page.evaluate(()=>{history.replaceState(null,"","#home");window.dispatchEvent(new HashChangeEvent("hashchange"))});
   assert.equal(await page.evaluate(()=>getComputedStyle(document.querySelector('.calendar-detail dl')).gridTemplateColumns.split(' ').length),2,'mobile selected-day metrics use two columns');
   await page.evaluate(()=>{history.replaceState(null,"","#progress");window.dispatchEvent(new HashChangeEvent("hashchange"))});
  }
  if(width===1024)assert.equal(await page.evaluate(()=>getComputedStyle(document.querySelector('.analytics-two')).gridTemplateColumns.split(' ').length),1,'analytics panels stay readable at laptop width');
  if(width===1366)assert.equal(await page.evaluate(()=>getComputedStyle(document.querySelector('.analytics-two')).gridTemplateColumns.split(' ').length),2,'wide desktop keeps balanced side-by-side panels');
  if(width===375||width===1366)await page.screenshot({path:process.env.TEMP+'/evaluatrix-analytics-'+width+'.png',fullPage:true});
  if(width===375||width===1366){await page.evaluate(()=>{history.replaceState(null,"","#home");window.dispatchEvent(new HashChangeEvent("hashchange"))});await page.screenshot({path:process.env.TEMP+'/evaluatrix-calendar-'+width+'.png',fullPage:true})}
 }
 await page.setViewportSize({width:390,height:850});
 await page.locator(".ev-head>.ev-menu").press("Enter");
 await page.locator('nav a[href="#learn"]').press("Enter");
 await page.locator('#search').fill("python");
 await page.locator('[href="#lesson/python-start"]').click();
 await page.locator('[data-frame="1"]').press('Enter');
 await page.getByText("Step 2 / 2").waitFor();
 await page.goto(url+'#practice');
 await page.locator("#pace").selectOption("1");
 await page.locator("#custom button").click();
 await page.waitForSelector("#clock");
 await page.goto(url+'#games');
 await page.locator('a[href="quest.html"]').click();
 await page.locator("#auth-name").fill("Sample");
 await page.locator("#auth-roll").fill("Local group");
 await page.locator("#auth-gmail").fill("syntheticexample@gmail.com");
 await page.locator("#auth-submit-btn").click();
 await page.waitForSelector("#page-dashboard.active");
 await page.reload();
 await page.waitForSelector("#page-dashboard.active");
 assert.deepEqual(errors,[]);
 console.log("Profile, migration, keyboard, trace, timed practice and enlarged dark layouts checked");
 } finally {await browser.close()}
})();

