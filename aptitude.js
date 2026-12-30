// Original guided lessons, shared by the course and the Numbers campaign.
// Formula-First Unlock System: Formula & Tricks -> Basics -> Shortcut -> Interview.
(()=>{
 "use strict"
 const titles=["Formula & Tricks","Basics","Shortcut","Interview"]
 const levels=["Beginner","Intermediate","Challenge"]
 const topics=[...window.aptitudeMaths,...window.aptitudeAdvanced].map((lesson,i)=>{
  const questions=lesson.questions.map(([prompt,answer,a,b,c,...steps],j)=>{
   // Keep the index stable across reloads so saved answers remain meaningful.
   const correct=(i*7+j*3+Math.floor(i/3)+1)%4
   const options=[a,b,c]
   options.splice(correct,0,answer)
   return {id:"ap-"+lesson.id+"-"+j,topic:"ap-"+lesson.id,subject:"quant",category:"Quantitative Aptitude",
    prompt,answer,options,correct,steps,level:levels[j],tier:j,hard:j===2,kind:j===1?"trick":"guided",guide:lesson}
  })
  return {...lesson,extra:window.aptitudeTips[lesson.id],questions}
 })
 const questions=topics.flatMap(t=>t.questions)
 const formulaKey=t=>"ap-"+t.id+"-learn"
 // Returning learners who already solved a question keep their Formula & Tricks stage unlocked.
 const isFormulaDone=(data,t)=>!!(data?.earned?.[formulaKey(t)]||t.questions.some(q=>data?.earned?.[q.id]))
 function stage(data,t){
  if(!isFormulaDone(data,t))return 0
  const missing=t.questions.findIndex(q=>!data?.earned?.[q.id])
  return missing<0?4:missing+1
 }
 const next=data=>topics.find(t=>stage(data,t)<4)
 const dest=(t,n)=>"#aptitude/"+t.id+"/"+n
 const go=(href,label)=>'<a class="ap-go" href="'+href+'">'+label+' →</a>'
 const esc=s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")
 const list=items=>"<ol>"+items.map(item=>"<li>"+esc(item)+"</li>").join("")+"</ol>"
 const resume=(data,t)=>dest(t,[0,1,2,3,0][stage(data,t)])
 const lockIcon='<svg aria-hidden="true" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="10" height="7" rx="1.5"/><path d="M5 7V5a3 3 0 0 1 6 0v2"/></svg>'
 const checkIcon='<svg aria-hidden="true" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 8.5 3.2 3.2L13 4.8"/></svg>'
 const keyIcon='<svg aria-hidden="true" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="5.5" cy="8.5" r="3"/><path d="M8 8.5h6M12 8.5v2.5M14 8.5v2"/></svg>'
 const stageLabels=["Learn Formula","Basics open","Shortcut open","Interview open","Mastered"]

 function trail(currentStage,activeIndex){
  return `<ol class="ap-steps" aria-label="Topic unlock levels">${titles.map((title,i)=>{
   const done=i<currentStage
   const locked=i>currentStage
   const current=activeIndex!==undefined?i===activeIndex:i===Math.min(currentStage,3)
   const cls=[done?"is-done":"",locked?"is-locked":"",current?"is-current":""].filter(Boolean).join(" ")
   const badge=done?checkIcon:locked?lockIcon:i===0?keyIcon:String(i+1)
   const state=done?"Complete":locked?"Locked":"Unlocked"
   return `<li class="${cls}" ${current?'aria-current="step"':""} title="${esc(title+" — "+state)}"><span class="ap-step-badge" aria-hidden="true">${badge}</span><span class="ap-step-name">${esc(title)}</span></li>`
  }).join("")}</ol>`
 }

 function guide(data,overviewPage=false){
  const t=next(data)
  const done=questions.filter(q=>data?.earned?.[q.id]).length
  const formulasDone=topics.filter(topic=>isFormulaDone(data,topic)).length
  const st=t?stage(data,t):4
  const status=t?"Formula-First · Topic "+(topics.indexOf(t)+1)+" of "+topics.length:"Formula-First · All 28 topics complete"
  const headline=t?esc(t.title):"Ready for your mock interview?"
  const prompt=t?[
   "Start here: learn the formula, trick and worked example to unlock Basics.",
   "Basics unlocked! Answer the starter question to unlock Shortcut practice.",
   "Shortcut unlocked! Apply the fast trick to unlock the Interview question.",
   "Interview level unlocked! Solve the challenge to master this topic."
  ][st]:"Practise ten mixed interview problems under time pressure."
  const cta=t?["Learn Formula & Tricks","Enter Basics","Try Shortcut","Solve Interview"][st]:"Take mock test"
  const miniTrail=t?`<ol class="ap-mini-trail" aria-label="Current topic levels">${titles.map((label,i)=>{
   const cls=i<st?"is-done":i===st?"is-active":"is-locked"
   return `<li class="${cls}"><span>${i<st?"✓":i>st?lockIcon:i===0?keyIcon:i+1}</span>${esc(i===0?"Formula & Tricks":label)}</li>`
  }).join("")}</ol>`:""
  return `<section class="ap-guide"><div><small>${status}</small>
   <h2>${headline}</h2>
   <p>${prompt}</p>
   ${miniTrail}
   <progress aria-label="Aptitude questions mastered" max="${questions.length}" value="${done}"></progress>
   <small class="ap-meta-count">${formulasDone}/${topics.length} formulas learned · ${done}/${questions.length} questions solved</small>${overviewPage?"":'<a href="#aptitude">Browse all 28 topics &amp; revision</a>'}</div>
   ${go(t?resume(data,t):"#aptitude/mock",cta)}</section>`
 }

 function methodStrip(){
  const items=[
   ["1","Formula & Tricks","Unlock key","Learn the rule, secret shortcut & step-by-step example first.",keyIcon],
   ["2","Basics","Opens after Step 1","Build confidence on a friendly, guided starter question.",checkIcon],
   ["3","Shortcut Drill","Opens after Basics","Solve faster using the exact mental trick you learned.",checkIcon],
   ["4","Interview Level","Opens after Shortcut","Clear real exam-style challenges with zero guesswork.",checkIcon]
  ]
  return `<section class="ap-method" aria-label="How Evaluatrix teaches">
   <div class="ap-method-head"><strong>Why you learn faster here</strong><span>Unlock each level by mastering the rule first</span></div>
   <div class="ap-method-grid">${items.map(([num,title,badge,desc],i)=>`<div class="ap-method-card ${i===0?"is-key":""}">
    <span class="ap-method-num">${num}</span><h3>${title}</h3><small>${badge}</small><p>${desc}</p></div>`).join("")}</div>
  </section>`
 }

 function revision(){
  return '<h2>Reasoning and English</h2><p>Read the rule first, try the question in your head, then reveal the explanation.</p>'+window.aptitudeRevision.map(([title,subject,items])=>
   `<details class="ap-unit"><summary>${esc(title)} · ${items.length} exercises</summary>${items.map(([name,rule,question,answer])=>
    `<details><summary>${esc(name)}</summary><p>${esc(rule)}</p><strong>${esc(question)}</strong><details><summary>Reveal explanation</summary><p>${esc(answer)}</p></details></details>`).join("")}<p><a href="#path/${subject}">Open the full learning path →</a></p></details>`
  ).join("")
 }

 function overview(data){
  const names=["Number skills","Money and motion","Work, algebra and shapes","Patterns, chance and data"]
  return '<h1>Aptitude step by step</h1>'+guide(data,true)+methodStrip()+names.map((label,i)=>{
   const group=topics.slice(i*7,i*7+7)
   const mastered=group.filter(t=>stage(data,t)===4).length
   return `<details class="ap-unit" ${group.includes(next(data))?"open":""}><summary>${i+1}. ${label} · ${mastered}/7 mastered</summary>${group.map((t,j)=>{
    const st=stage(data,t)
    const statusCls=st===4?"is-done":st===0?"is-start":"is-open"
    const icon=st===4?checkIcon:st===0?keyIcon:String(i*7+j+1)
    return `<a class="ap-topic ${statusCls}" href="${resume(data,t)}"><span>${icon}</span><strong>${esc(t.title)}</strong><small>${stageLabels[st]}</small></a>`
   }).join("")}</details>`
  }).join("")+revision()+'<p class="ap-footer-links"><a href="#path/logic">Logical reasoning</a> · <a href="#path/verbal">Verbal ability</a> · <a href="#games">Play Games</a></p>'
 }

 function formulaDeck(t,formulaDone,unlockedNow){
  const totalSteps=t.example.length-1
  const stepsHtml=t.example.slice(1).map((step,i)=>
   `<li class="ap-wb-step" data-wb-step="${i}" ${i===0||formulaDone?"":"hidden"}>${esc(step)}</li>`
  ).join("")
  const shownCount=formulaDone?totalSteps:1
  const allShown=shownCount>=totalSteps
  const unlockBanner=formulaDone
   ?`<div class="ap-unlock-box is-unlocked" role="status" ${unlockedNow?'tabindex="-1"':""}>
     <div><strong>${checkIcon} ${unlockedNow?"Basics level unlocked!":"Formula &amp; Tricks mastered"}</strong>
     <p>${unlockedNow?"Awesome! You learned the formula and shortcut. Jump into the Basics level and put it to work.":"Your Basics, Shortcut and Interview levels unlock in order from here. Review anytime."}</p></div>
     ${go(dest(t,1),unlockedNow?"Start Basics level":"Open Basics level")}</div>`
   :`<div class="ap-unlock-box">
     <div><strong>${keyIcon} Ready to unlock the Basics level?</strong>
     <p>Walk through the formula, speed trick and worked example above, then tap to unlock your first question.</p></div>
     <button type="button" class="ap-go ap-unlock-btn ${allShown?"is-ready":""}" data-ap-unlock="${esc(t.id)}">I learned Formula &amp; Tricks — Unlock Basics →</button></div>`
  return `<div class="ap-deck">
   <section class="ap-card is-concept"><div class="ap-card-label">Big idea · Why it works</div><p>${esc(t.concept)}</p></section>
   <section class="ap-card is-formula"><div class="ap-card-label">Golden formula <button type="button" class="ap-chip" data-ap-toggle="formula" aria-pressed="false">Hide to test memory</button></div>
    <div class="ap-formula-body"><p class="ap-rule-text">${esc(t.formula)}</p></div>
    <p class="ap-formula-hint" hidden>Say the formula from memory, then tap “Reveal formula” to check!</p></section>
   <section class="ap-card is-trick"><div class="ap-card-label">Speed trick spotlight</div><p>${esc(t.trick)}</p>
    <details class="ap-bonus"><summary>Bonus shortcut</summary><p>${esc(t.extra)}</p></details></section>
   <section class="ap-card is-example ap-whiteboard" data-wb-total="${totalSteps}" data-wb-shown="${shownCount}">
    <div class="ap-card-label">Guided worked example <span class="ap-wb-count" aria-live="polite">Step ${shownCount} of ${totalSteps}</span></div>
    <h2>${esc(t.example[0])}</h2>
    <ol class="ap-wb-list">${stepsHtml}</ol>
    <div class="ap-wb-controls" ${allShown?"hidden":""}>
     <button type="button" class="ap-wb-next" data-ap-reveal>Reveal next step →</button>
     <button type="button" class="ap-chip" data-ap-reveal-all>Show all steps</button>
    </div>
   </section>
   <section class="ap-card is-trap"><div class="ap-card-label">Watch out · Common mistake</div><p>${esc(t.trap)}</p></section>
  </div>${unlockBanner}`
 }

 function lesson(data,id,step,choice,opts={}){
  const t=topics.find(t=>t.id===id)
  if(!t)return overview(data)
  const st=stage(data,t)
  const rawRequested=Number(step)
  const requested=Number.isInteger(rawRequested)?rawRequested:0
  const maxOpen=Math.min(3,st)
  const n=Math.max(0,Math.min(requested,maxOpen))
  const wasRedirected=requested>maxOpen
  const q=n>0?t.questions[n-1]:null
  const answered=choice!==undefined
  const formulaDone=isFormulaDone(data,t)
  const lockNote=wasRedirected
   ?`<p class="ap-lock-note" role="status">${lockIcon} <strong>${esc(titles[Math.min(requested,3)])} is locked.</strong> ${n===0?"Learn the Formula &amp; Tricks first to unlock the Basics level!":"Complete "+esc(titles[n])+" to unlock the next level."}</p>`
   :""
  let body,action=""
  if(!q){
   body=formulaDeck(t,formulaDone,!!opts.unlockedNow)
   action=formulaDone?go(dest(t,1),"Go to Basics"):""
  }else{
   const helper=n===1
    ?`<details class="ap-reminder" open><summary>Formula reminder</summary><p>${esc(t.formula)}</p></details>`
    :n===2
     ?`<details class="ap-reminder is-trick" open><summary>Shortcut reminder</summary><p>${esc(t.trick)}</p></details>`
     :`<details class="ap-reminder is-interview"><summary>Need a hint? Peek at the rule</summary><p>${esc(t.formula)}</p><p>${esc(t.trick)}</p></details>`
   body=helper+'<h2>'+esc(q.prompt)+'</h2><div class="ap-answers">'+q.options.map((value,i)=>
    `<button type="button" data-ap="${i}" data-step="${n}" ${answered?"disabled":""}>${"ABCD"[i]}. ${esc(value)}${answered?(i===q.correct?" ✓ Correct":i===choice?" · Your answer":""):""}</button>`).join("")+'</div>'
   if(answered){
    const ok=choice===q.correct
    body+='<div class="ap-feedback '+(ok?"is-right":"is-wrong")+'" role="status" tabindex="-1"><strong>'+(ok?"Correct! ":"Let’s work through it. ")+esc(q.answer)+'</strong>'+list(q.steps)+(ok?"":"<p><strong>Watch out ·</strong> "+esc(t.trap)+"</p>")+'</div>'
    const upcoming=next(data)
    action=!ok?go(dest(t,n),"Try again"):n<3?go(dest(t,n+1),n===1?"Shortcut unlocked — Continue":"Interview unlocked — Continue"):
     upcoming?go(resume(data,upcoming),"Next topic · "+esc(upcoming.title)):go("#aptitude/mock","Start timed mock")
   }
  }
  const backLabel=n===1?"Formula & Tricks":n>1?titles[n-1]:""
  return `<article class="ap-lesson"><a href="#aptitude">← All aptitude topics</a><small>Topic ${topics.indexOf(t)+1} of ${topics.length} · Formula-First Path</small>
   <h1>${esc(t.title)}</h1>${trail(st,n)}${lockNote}
   <section class="ap-content">${body}</section>
   <nav class="ap-actions" aria-label="Lesson steps">${backLabel?'<a href="'+dest(t,n-1)+'">← '+esc(backLabel)+'</a>':""}${action}</nav></article>`
 }
 window.aptitude={topics,questions,next,stage,guide,lesson,formulaKey,isFormulaDone}
})()
