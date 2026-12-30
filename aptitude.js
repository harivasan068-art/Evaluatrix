// Original guided lessons, shared by the course and the Numbers campaign.
(()=>{
 "use strict"
 const titles=["Learn","Basics","Shortcut","Interview"]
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
 function stage(data,t){
  const missing=t.questions.findIndex(q=>!data.earned[q.id])
  return missing<0?3:missing
 }
 const next=data=>topics.find(t=>stage(data,t)<3)
 const dest=(t,n)=>"#aptitude/"+t.id+"/"+n
 const go=(href,label)=>'<a class="ap-go" href="'+href+'">'+label+' →</a>'
 const esc=s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;")
 const list=items=>"<ol>"+items.map(item=>"<li>"+esc(item)+"</li>").join("")+"</ol>"
 const resume=(data,t)=>dest(t,[0,2,3,0][stage(data,t)])
 function guide(data,overviewPage=false){
  const t=next(data),done=questions.filter(q=>data.earned[q.id]).length
  const status=t?"Aptitude · Topic "+(topics.indexOf(t)+1)+" of "+topics.length:"Aptitude · All topics complete"
  return `<section class="ap-guide"><div><small>${status}</small>
   <h2>${t?esc(t.title):"Ready for a mock interview?"}</h2>
   <p>${t?["See a worked example, then try a simple question.","Try the shortcut before taking on a harder problem.","Apply what you learned to an interview question."][stage(data,t)]:"Practise ten mixed problems under time pressure."}</p>
   <progress aria-label="Aptitude questions mastered" max="${questions.length}" value="${done}"></progress>
   <small>${done} of ${questions.length} solved</small>${overviewPage?"":'<a href="#aptitude">Browse topics and revision</a>'}</div>
   ${go(t?resume(data,t):"#aptitude/mock",t?done?"Continue":"Start learning":"Take mock test")}</section>`
 }
 function revision(){
  return '<h2>Reasoning and English</h2><p>Try each question before revealing the answer.</p>'+window.aptitudeRevision.map(([title,subject,items])=>
   `<details class="ap-unit"><summary>${esc(title)} · ${items.length} exercises</summary>${items.map(([name,rule,question,answer])=>
    `<details><summary>${esc(name)}</summary><p>${esc(rule)}</p><strong>${esc(question)}</strong><details><summary>Reveal explanation</summary><p>${esc(answer)}</p></details></details>`).join("")}<p><a href="#path/${subject}">Open the full learning path →</a></p></details>`
  ).join("")
 }
 function overview(data){
  const names=["Number skills","Money and motion","Work, algebra and shapes","Patterns, chance and data"]
  return '<h1>Aptitude step by step</h1>'+guide(data,true)+names.map((label,i)=>{
   const group=topics.slice(i*7,i*7+7)
   return `<details class="ap-unit" ${group.includes(next(data))?"open":""}><summary>${i+1}. ${label} · ${group.filter(t=>stage(data,t)===3).length}/7</summary>${group.map((t,j)=>
    `<a class="ap-topic" href="${resume(data,t)}"><span>${i*7+j+1}</span><strong>${esc(t.title)}</strong><small>${["Start","Try shortcut","Interview question","Complete · Review"][stage(data,t)]}</small></a>`).join("")}</details>`
  }).join("")+revision()+'<p><a href="#path/logic">Logical reasoning</a> · <a href="#path/verbal">Verbal ability</a> · <a href="#games">Play Games</a></p>'
 }
 function lesson(data,id,step,choice){
  const t=topics.find(t=>t.id===id)
  if(!t)return overview(data)
  const n=Math.min(Number(step)||0,3,stage(data,t)+1)
  if(!Number.isInteger(n)||n<0)return overview(data)
  const q=t.questions[n-1],answered=choice!==undefined
  const example='<h2>'+esc(t.example[0])+'</h2>'+list(t.example.slice(1))
  const rule='<div class="ap-rule">'+esc(t.formula)+'</div>'
  let body,action
  if(!q){
   body='<p>'+esc(t.concept)+'</p>'+rule+'<h2>Shortcut</h2><p>'+esc(t.trick)+'</p>'+example+'<p><strong>Watch out</strong> · '+esc(t.trap)+'</p><details><summary>One more shortcut</summary><p>'+esc(t.extra)+'</p></details>'
   action=go(dest(t,1),"Try the basics")
  }else{
   body=(n===1?rule:n===2?'<div class="ap-rule">'+esc(t.trick)+'</div>':'')+
    '<h2>'+esc(q.prompt)+'</h2><div class="ap-answers">'+q.options.map((value,i)=>
    `<button data-ap="${i}" data-step="${n}" ${answered?"disabled":""}>${"ABCD"[i]}. ${esc(value)}${answered?(i===q.correct?" ✓ Correct":i===choice?" · Your answer":""):""}</button>`).join("")+'</div>'
   action=""
   if(answered){
    const ok=choice===q.correct
    body+='<div class="ap-feedback" role="status" tabindex="-1"><strong>'+(ok?"Correct!":"Let’s work through it.")+' '+esc(q.answer)+'</strong>'+list(q.steps)+(ok?"":"<p>"+esc(t.trap)+"</p>")+'</div>'
    const upcoming=next(data)
    action=!ok?go(dest(t,n),"Try again"):n<3?go(dest(t,n+1),n===1?"Use the shortcut":"Try interview level"):
     upcoming?go(resume(data,upcoming),"Next · "+esc(upcoming.title)):go("#aptitude/mock","Start timed mock")
   }
  }
  return `<article class="ap-lesson"><a href="#aptitude">← All aptitude topics</a><small>Topic ${topics.indexOf(t)+1} of ${topics.length}</small>
   <h1>${esc(t.title)}</h1><ol class="ap-steps">${titles.map((title,i)=>'<li '+(n===i?'aria-current="step"':'')+'>'+title+'</li>').join("")}</ol>
   <section class="ap-content">${body}</section>
   <nav class="ap-actions" aria-label="Lesson steps">${n?'<a href="'+dest(t,n-1)+'">← '+titles[n-1]+'</a>':""}${action}</nav></article>`
 }
 window.aptitude={topics,questions,next,stage,guide,lesson}
})()
