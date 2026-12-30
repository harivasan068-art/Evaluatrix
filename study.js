(() => {
"use strict";
const root = document.querySelector("#academy");
const startupStarted=performance.now();
let startupCompleted=false;
function completeStartup(){
 if(startupCompleted)return;
 startupCompleted=true;
 clearTimeout(window.__startupTimer);
 const screen=document.querySelector("#startup-screen");
 if(!screen)return;
 screen.dataset.ready="true";
 const delay=Math.max(0,650-(performance.now()-startupStarted));
 setTimeout(()=>screen.classList.add("is-done"),delay);
}
const esc = s => String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const list = xs => '<ol>'+xs.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol>';
const panel = (title,body,open=false) => '<details '+(open?'open':'')+'><summary>'+esc(title)+'</summary>'+body+'</details>';
const link = (hash,label,primary=false) => '<a class="'+(primary?'cta':'row')+'" href="#'+hash+'">'+esc(label)+' <span aria-hidden="true">→</span></a>';
const bank = window.__EVALUATRIX_BANK__;
const analytics = window.activityAnalytics;
const quant = window.__EVALUATRIX_LEARN_MODULES__.map(m=>({
 ...m, questions:m.practice.questions.map(q=>({...q,steps:q.explanation}))
}));

const {plans,prompts,technical,hr,scenarios}=window.placement;
const titles={quant:"Quantitative Aptitude",logic:"Logical Reasoning",python:"Python & Programming",verbal:"Verbal Ability",cs:"Computer Science",ai:"AI & Machine Learning"};
const levels=["Beginner","Intermediate","Challenge"];
const paths=Object.entries(titles).map(([id,title])=>{
 const old=(window.pathLessons[id]||[]).map((l,i)=>({...l,id:id+"-"+(i+1),questions:l.ids.map(n=>bank.find(q=>q.id===n))}));
 const extra=window.extraLessons[id];
 const lessons=id==="quant"?[extra[0],quant[8],...quant.filter((_,i)=>i!==8),...extra.slice(1)]:
 id==="python"?[...extra,...old]:[...old,...extra];
 lessons.forEach((l,i)=>{
  l.path=id;
  l.rank=levels[Math.floor(i*3/lessons.length)];
  l.questions=[...l.questions,...(window.extraPractice?.[l.id]||[])];
  l.questions.forEach((q,j)=>{
   q.topic=l.id;
   q.level=levels[Math.floor(j*3/l.questions.length)];
  });
 });
 return {id,title,lessons};
});
const lessons=paths.flatMap(p=>p.lessons);
const questions=[...quant.flatMap(l=>l.questions),...bank.filter(q=>q.id!==32),...lessons.flatMap(l=>l.questions).filter(q=>!bank.includes(q)&&!quant.some(m=>m.questions.includes(q))),...scenarios];
const pathFor=id=>paths.find(p=>p.id===id);
const lessonFor=id=>lessons.find(l=>l.id===id);
const poolFor=id=>id==="tech"?scenarios.slice(0,3):id==="hr"?scenarios.slice(3):
 pathFor(id).lessons.flatMap(l=>l.questions).concat(id==="quant"?bank.filter(q=>!q.topic&&q.category==="Quantitative Aptitude"):[]);
const store=window.studyStore;
let data=store.read();
let cloudSession=null,cloudSyncEnabled=false,cloudChoice=null,cloudMessage="",authMode="signin",authShowPassword=false,authEmailDraft="",authActionBusy=false,cloudSaveTimer=0;
let profileEditing=false,profileNotice="",profileAvatarDraft=null,authLegalDoc="";
function save(){
 if(!store.save(data))root.querySelector("#warning")?.removeAttribute("hidden");
 if(cloudSyncEnabled&&!authActionBusy){
  clearTimeout(cloudSaveTimer);
  const generation=sessionGeneration;
  cloudSaveTimer=setTimeout(async()=>{
   try{
    const result=await window.evaluatrixAuth.saveProgress(data,cloudSession.user.id);
    if(generation!==sessionGeneration)return;
    if(result.conflict){cloudSyncEnabled=false;cloudChoice={kind:"conflict"};cloudMessage="Your account progress changed on another device. Choose which copy to keep in Settings."}
    else cloudMessage="Account progress synced.";
    const status=root.querySelector("#cloud-status");if(status)status.textContent=cloudMessage;
   }catch{if(generation!==sessionGeneration)return;cloudSyncEnabled=false;cloudMessage="Could not sync just now. Your learning is still saved on this device; check Settings to retry.";const status=root.querySelector("#cloud-status");if(status)status.textContent=cloudMessage}
  },900);
 }
}
const day=()=>{
 const d=new Date();
 return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000;
};
function streak(){
 let d=day(),count=0;
 if(!data.days[d]) d--;
 while(data.days[d--]) count++;
 return count;
}
const correct=q=>data.answers[q.id]===q.correct;
const complete=l=>l.questions.every(correct);
const aptitude=window.aptitude;
const missed=()=>questions.concat(aptitude.questions).filter(q=>Number.isInteger(data.answers[q.id])&&!correct(q));
const dailyPool=quant.flatMap(l=>l.questions).filter(q=>q.prompt.length<=82);
let daily, today;
let analyticsRange=30, selectedProfileSubject="quant", calendarMonth=new Date().getFullYear()*12+new Date().getMonth(), calendarSelectedDay=day(), activeLastInteraction=0, activeLastTick=Date.now(), activeSubject=null;

const safeHttpAvatar=url=>{
 if(typeof url!=="string"||!url)return "";
 try{const u=new URL(url);return u.protocol==="https:"?u.toString():""}catch{return ""}
};
const activeAvatarUrl=()=>{
 if(profileAvatarDraft!==null)return profileAvatarDraft;
 if(data.avatar)return data.avatar;
 const meta=cloudSession?.user?.user_metadata;
 return safeHttpAvatar(meta?.avatar_url||meta?.picture||"");
};
const accountFullName=()=>String(cloudSession?.user?.user_metadata?.full_name||cloudSession?.user?.user_metadata?.name||"").trim();
const name=()=>data.name||accountFullName()||"Learner";
const percent=(n,d)=>d?Math.round(n/d*100):0;
function questionSubject(q){
 const topic=lessonFor(q.topic)?.path||q.topic;
 if(analytics.subjects.some(s=>s.id===topic))return topic;
 const category=String(q.category||"").toLowerCase();
 if(category.includes("quant"))return "quant";
 if(category.includes("logic"))return "logic";
 if(category.includes("python")||category.includes("program"))return "python";
 if(category.includes("verbal")||category.includes("grammar"))return "verbal";
 if(category.includes("computer")||category.includes("sql"))return "cs";
 if(category.includes("machine learning")||category==="ai")return "ai";
 return null;
}
function currentSubject(){
 const [route,id]=location.hash.slice(1).split("/");
 if(route==="aptitude")return "quant";
 const lesson=lessonFor(id);
 if(lesson)return lesson.path;
 if(titles[id])return id;
 if(route==="game")return ({speed:"quant",percentage:"quant",runner:"quant",series:"logic",python:"python",bug:"python",sort:"python",memory:"cs",sql:"cs",grammar:"verbal"})[id]||null;
 if(route==="district"||route==="boss"||route==="final")return id==="tech"?"cs":titles[id]?id:null;
 if(route==="interview")return technical.includes(Number(id))&&Number(id)!==1?"cs":"verbal";
 if(route==="companies"||route==="mock")return "cs";
 if(route==="focus")return data.analytics.focus.active?.subject||null;
 return null;
}
function focusRunning(){
 const active=data.analytics.focus.active;
 return !!active&&active.runningSince!==null&&active.phase!=="complete";
}
function flushActivity(now=Date.now()){
 const elapsed=Math.floor((now-activeLastTick)/1000);
 if(activeLastInteraction&&document.visibilityState!=="hidden"&&!focusRunning()&&now-activeLastInteraction<=60000&&elapsed>0){
  analytics.addActive(data,activeSubject,elapsed,now);
  save();
 }
 activeLastTick=now;
}
function noteInteraction(){
 if(root.querySelector("#warriors"))return;
 const now=Date.now();flushActivity(now);activeLastInteraction=now;activeSubject=currentSubject();activeLastTick=now;
}
function analyticsInfo(){
 const subjectStats=analytics.subjects.map(subject=>{
  const pool=subject.id==="quant"?poolFor(subject.id).concat(aptitude.questions):poolFor(subject.id),seen=pool.filter(q=>Number.isInteger(data.answers[q.id])&&data.answers[q.id]!==-2);
  const right=seen.filter(q=>data.answers[q.id]===q.correct).length;
  return {...subject,attempted:seen.length,accuracy:percent(right,seen.length)};
 });
 return {completed:lessons.filter(complete).length,total:lessons.length,subjectStats,streak:streak(),
  pathStats:paths.map(path=>({name:path.title,total:path.lessons.length,completed:path.lessons.filter(complete).length})),
  nextLesson:lessons.find(item=>!complete(item))||null};
}
function currentLesson(){
 const last=lessonFor(data.last);
 return last&&!complete(last)?last:lessons.find(l=>!complete(l))||last||lessons[0];
}
function record(q,i,assisted=false){
 const lesson=lessonFor(q.topic),wasComplete=lesson?complete(lesson):false;
 data.answers[q.id]=i;
 delete data.warriorReviews[q.id];
 data.days[day()]=true;
 if(i!==-2)analytics.recordQuestion(data,questionSubject(q),i>=0&&i===q.correct,Date.now(),q.id);
 if(lesson&&!wasComplete&&complete(lesson))analytics.recordLesson(data,lesson.id,lesson.path);
 if(!assisted&&i===q.correct)data.earned[q.id]=true;
 save();
}
function home(){
 today=day();
 daily=dailyPool[today%dailyPool.length];
 const current=currentLesson();
 return window.renderHome({guide:aptitude.guide(data),started:!!data.last,name:name(),current:current.title,stage:titles[current.path],
 recent:[...(data.last?["Studied "+(lessonFor(data.last)?.title||"a lesson")]:[]),...data.history.slice(-2).reverse().map(h=>h.title+" · "+h.score+"%")],
 weak:[...new Set(missed().map(q=>lessonFor(q.topic)?.title||q.category||"Interview technique"))].slice(0,3),
 paths:paths.map(p=>({...p,total:p.lessons.length,done:p.lessons.filter(complete).length})),daily,answer:data.daily[today]??null,
 analytics:analytics.dashboard(data,analyticsInfo(),calendarMonth,calendarSelectedDay)});
}
const options=items=>items.map(([v,t])=>'<option value="'+esc(v)+'">'+esc(t)+'</option>').join("");
const select=(label,id,items)=>'<label>'+label+'<select id="'+id+'">'+options(items)+'</select></label>';
const allLevels=[["","All levels"],...levels.map(x=>[x,x])];
const pageHead = (icon, title) => '<div class="ev-page-head">' + (window.evIcon ? window.evIcon(icon) : '') + '<h1>' + esc(title) + '</h1></div>';
function library(path){
 return pageHead("learn", path?.title||"Learn")+
 (!path||path.id==="quant"?aptitude.guide(data):"")+
 '<p>Choose a lesson below. Solve its practice questions to complete it.</p>'+
 '<div class="fields"><label>Find lessons<input id="search" type="search" placeholder="Search by topic"></label>'+select("Difficulty","filter",allLevels)+'</div><p id="empty" hidden>No matches. Try a different topic or level.</p>'+
 (path?[path]:paths).map(p=>'<section class="catalog"><h2>'+p.title+' · '+p.lessons.filter(complete).length+'/'+p.lessons.length+'</h2>'+p.lessons.map((l,i)=>
 '<a class="row" data-level="'+l.rank+'" href="#lesson/'+l.id+'"><span>'+esc(l.title)+'<small>'+l.rank+' · ~'+(5+2*l.questions.length)+' min · '+(i?'After '+esc(p.lessons[i-1].title):'No prerequisites')+'</small></span><b>'+(complete(l)?"Complete":l.questions.filter(correct).length+"/"+l.questions.length)+'</b></a>').join('')+
 link("district/"+(p.id==="ai"?"tech":p.id),"Metropolis missions")+'</section>').join('');
}
function trace(t,i=0){
 const f=t.frames[i];
 return '<h2>Code trace simulator</h2><p>Guided dry run of a fixed program. No Python runtime is used.</p><p>'+esc(t.problem)+'</p><pre>'+t.code.map((s,j)=>j+1===f.line?'<mark>'+esc(s)+'</mark>':esc(s)).join("\n")+'</pre><p aria-live="polite">Step '+(i+1)+' / '+t.frames.length+' · Line '+f.line+' — '+esc(f.text)+'</p>'+
 '<button data-frame="'+Math.max(0,i-1)+'" '+(!i?'disabled':'')+'>Previous</button> <button data-frame="'+((i+1)%t.frames.length)+'">'+(i===t.frames.length-1?'Replay':'Next step')+'</button>'+panel("Expected output",'<pre>'+esc(t.output)+'</pre>');
}
function diagram(id){
 const diagrams={
  "logic-4":["Family and direction map","You → Father → His sister (your aunt)\n\n          North ↑ right hand\n   West ← facing    East →\n          South ↓"],
  "logic-seating":["Seats from left to right","1 · Bo   |   2 · Al   |   3 · Cy   |   4 · Dia"],
  "logic-venn":["Disjoint counting regions","Python only   Both   SQL only\n     8          4        5\n\nOutside both groups · 3"],
  "percentages":["25% is one quarter","■ ■ ■ ■ ■  25 of 100\n□ □ □ □ □\n□ □ □ □ □\n□ □ □ □ □\nEach square represents 5."],
  "quant-simplify":["Calculate multiplication first","2 + 3 × 4\n    └─12─┘\n2 + 12 = 14"]
 };
 const pair=diagrams[id];
 return pair?'<figure><figcaption>'+esc(pair[0])+'</figcaption><pre>'+esc(pair[1])+'</pre></figure>':'';
}
function lesson(l){
 const path=paths.find(p=>p.lessons.includes(l));
 data.last=l.id;
 save();
 let content;
 if(l.formulas){
 const f=l.formulas;
 content=l.overview.paragraphs.map(x=>'<p>'+esc(x)+'</p>').join('')+
 panel("Key formulas",list(f.rules.map(r=>r.label+" → "+r.formula))+list(f.variables.map(v=>v.symbol+" — "+v.desc)),true)+
 panel("Shortcuts",l.shortcuts.tricks.map(t=>'<h3>'+esc(t.title)+'</h3><p>'+esc(t.detail)+'</p><p>'+esc(t.example)+'</p>').join(''),true)+
 panel("Common mistakes",list(f.traps))+
 l.examples.items.map((e,i)=>panel(e.tier,'<strong>'+esc(e.question)+'</strong>'+list(e.traditional)+'<b>Quick method</b>'+list(e.shortcut),i===0)).join('');
 }else content='<p>'+esc(l.intro)+'</p>'+list(l.rules)+'<h2>Worked example</h2><strong>'+esc(l.example)+'</strong>'+list(l.steps);

 const prev=path.lessons[path.lessons.indexOf(l)-1],q=l.questions.at(-1);
 const summary=l.rules?.[0]||l.formulas.rules[0].formula;
 const t=window.traces[l.id];
 const goal={quant:"Compare quantities in a placement problem",python:"Predict how a program behaves before running it",logic:"Check a conclusion against the given clues",verbal:"Choose precise words for a workplace message",cs:"Explain a system design choice to an interviewer",ai:"Connect a modelling decision to the data it needs"};
 const outline='<aside aria-label="Path outline"><a href="#path/'+path.id+'">← '+path.title+'</a><details><summary>Lesson outline</summary>'+path.lessons.map((item,i)=>'<a '+(item===l?'aria-current="page" ':'')+'href="#lesson/'+item.id+'">'+(i+1)+'. '+esc(item.title)+(complete(item)?' ✓':'')+'</a>').join("")+'</details></aside>';
 return '<div class="reading">'+outline+'<div><small>Lesson '+(path.lessons.indexOf(l)+1)+' of '+path.lessons.length+' · '+l.rank+'</small><h1>'+esc(l.title)+'</h1><p>'+goal[l.path]+'. Use the worked example, then try the same method independently.</p>'+
 '<progress aria-label="Lesson progress" max="'+l.questions.length+'" value="'+l.questions.filter(correct).length+'"></progress>'+
 panel("Review prerequisites",prev?link("lesson/"+prev.id,prev.title):"Start here. No earlier lesson is required.")+
 panel("Explain more simply",esc(l.questions[0].hint||l.questions[0].steps[0]))+
 diagram(l.id)+content+(t?'<section id="trace">'+trace(t)+'</section>':'')+
 (l.formulas?'':panel("Common mistake",esc(l.mistake||("Before choosing an answer, check this rule — "+summary))))+
 panel("Show another example",esc(q.prompt)+(q.code?'<pre>'+esc(q.code.join("\n"))+'</pre>':'')+list(q.steps))+
 '<h2>Quick revision</h2><p>'+esc(summary)+'</p>'+
 link("quiz/"+l.id,"Practice · "+l.questions.length+" questions",true)+link("test/"+l.id,"Take the mini test")+'</div></div>';
}

const skills=["quant","logic","verbal","python","cs","tech","hr"];
const skillTitle=id=>titles[id]||(id==="tech"?"Technical interview":"HR preparation");
const districts=["quant","logic","python","verbal","cs","tech"];
const districtNames=["Aptitude","Logic","Coding","Communication","Computer Science","Interview"];
const gameIds=["percentage","runner","bug","grammar","sql","memory"];
const classic='<a class="row" href="quest.html">Classic Metropolis · Speed tricks, ciphers and timed arenas →</a>';
function practice(){
 return pageHead("practice", "Practice")+'<p>Build a set from the available questions. Timed practice allows one minute per question. Read feedback at your own pace.</p><form id="custom"><div class="fields">'+
 select("Topic","subject",[["mix","All topics"],...paths.map(p=>[p.id,p.title]),...lessons.map(l=>[l.id,l.title])])+select("Difficulty","difficulty",allLevels)+
 select("Questions","count",[1,3,5,10,20].map(n=>[n,"Up to "+n]))+select("Pace","pace",[[0,"Untimed"],[1,"Timed"]])+'</div><button class="cta">Start practice</button></form>'+
 link("review","Review mistakes · "+missed().length)+link("quiz/mix","Mixed practice · 5 questions")+link("assessment","Placement assessment")+classic;
}
function sample(pool,count=5){
 const copy=pool.slice();
 for(let i=copy.length-1;i>0;i--){
 const j=Math.floor(Math.random()*(i+1));
 [copy[i],copy[j]]=[copy[j],copy[i]];
 }
 return copy.slice(0,count);
}

let run,timer;
function begin(items,title,opts={}){
 if(!items.length)return '<h1>No mistakes to review</h1><p>Missed questions will appear here until you get them right.</p>'+link("practice","Find practice",true);
 run={id:"quiz-"+Date.now()+"-"+Math.random().toString(36).slice(2,8),items,title,index:0,score:0,choice:null,elapsed:0,outcomes:[],completed:false,...opts};
 return quiz();
}
function result(){
 const {items,title,l,score,exam,district,boss,assessment,elapsed,outcomes}=run;
 const accuracy=percent(score,items.length);
 const skills=assessment?Array.from({length:7},(_,i)=>percent(outcomes.slice(i*3,i*3+3).filter(Boolean).length,3)):[];
 if(!run.completed){
  run.completed=true;
  data.history.push({kind:"quiz",eventId:run.id,title,score:accuracy,seconds:elapsed,date:day(),skills});
  data.history=data.history.slice(-100);
  const quizSubjects=[...new Set(items.map(questionSubject).filter(Boolean))];
  const subject=quizSubjects.length===1?quizSubjects[0]:null;
  analytics.recordQuiz(data,subject,{title,score:accuracy,attempts:items.length,correct:score},Date.now(),run.id);
 }
 const passed=accuracy>=67;
 if(district&&passed)data[boss?"boss":"badges"][district]=true;
 if(exam&&l&&passed)data.badges[l.id]=true;
 save();
 const next=l&&lessons[lessons.indexOf(l)+1];
 return '<h1>'+score+' of '+items.length+' correct</h1><p>'+accuracy+'% accuracy · '+elapsed+' seconds of answering time</p>'+
 (assessment?report(data.history.at(-1)):"")+
 (district||exam&&l?'<p role="status">'+(passed?(boss?'Boss cleared. Final examination unlocked.':'Stage complete. Badge earned.'):'Revisit the explanations, then try again for 67% or higher.')+'</p>':'')+
 (district?link("district/"+district,"Return to district"):"")+
 (missed().length?link("review","Review mistakes · "+missed().length):"")+
 (l?link("lesson/"+l.id,"Revisit lesson")+(exam?"":link("test/"+l.id,"Take the mini test")):"")+
 (next?link("lesson/"+next.id,"Next lesson · "+next.title,true):link("practice","More practice",true));
}
function quiz(){
 const {items,index,choice,exam,timed}=run;
 const q=items[index];
 if(!q)return result();
 const locked=choice!==null;
 if(!locked){
  run.start=Date.now();
  if(timed)timer=setInterval(()=>{
   const remaining=60-Math.floor((Date.now()-run.start)/1000);
   if(remaining<=0)answer(-1);
   else root.querySelector("#clock").textContent=remaining+" s";
  },250);
 }
 const help=exam||locked?"":panel("Give me a hint",esc(q.hint||q.steps[0]))+'<button data-solve>Show the solution</button>';
 return '<a href="#practice">← Practice</a><p>'+esc(run.title)+' · Question '+(index+1)+' of '+items.length+' · '+esc(q.level||"Challenge")+(timed&&!locked?' · <b id="clock">60 s</b>':'')+'</p><h1 class="prompt">'+esc(q.prompt)+'</h1>'+
 (q.code?'<pre>'+esc(q.code.join("\n"))+'</pre>':'')+help+
 q.options.map((x,i)=>'<button class="row '+(locked&&i===q.correct?'yes':choice===i?'no':'')+'" data-choice="'+i+'" '+(locked?'disabled':'')+'>'+("ABCD"[i])+'. '+esc(x)+(choice===i?' · Your answer':'')+'</button>').join('')+
 (locked?'<section tabindex="-1" role="status"><h2>'+(choice===q.correct?"Correct!":(choice===-1?"Time is up. ":"")+"Correct answer — "+esc(q.options[q.correct]))+'</h2>'+list(q.steps)+'</section><button class="cta" data-next>'+(index+1===items.length?"See results":"Next question →")+'</button>'+(!exam&&q.topic?link("similar/"+q.id,"Practise a similar question"):""):"");
}
function answer(i){
 if(!run||run.choice!==null)return;
 clearInterval(timer);
 const q=run.items[run.index];
 run.elapsed+=Math.round((Date.now()-run.start)/1000);
 run.choice=i;
 run.outcomes.push(i===q.correct);
 if(i===q.correct)run.score++;
 record(q,i,i<0);
 root.querySelector("article").innerHTML=quiz();
 root.querySelector("[role=status]").focus();
}
const xp=()=>Object.keys(data.earned).length*10+Object.keys(data.badges).length*50+Object.values(data.best).reduce((a,b)=>a+Math.floor(b/5),0);
function games(){
 const points=xp(),week=Object.keys(data.days).filter(n=>n<=day()&&n>day()-7).length;
 return pageHead("games", "Metropolis")+'<p>'+points+' XP · '+(points>=1000?"Mentor":points>=300?"Explorer":"Apprentice")+' · '+Object.keys(data.badges).length+' badges</p><p>Earn 10 XP per unique correct answer, 50 per new badge and up to 20 per game best.</p>'+
 '<h2>Missions</h2>'+link("home","Daily challenge · "+(data.daily[day()]!=null?"Complete":"Open"))+'<p>Weekly goal · Study on 4 days this week. '+week+' active days in the past seven.</p>'+
 link("warriors","Knowledge Warriors",true)+
 '<h2>District map</h2><div class="districts">'+districts.map((id,i)=>'<a href="#district/'+id+'"><b>0'+(i+1)+'</b>'+districtNames[i]+'<small>'+(data.badges[id]?"Badge earned":data.boss[id]?"Final unlocked":"Start missions")+'</small></a>').join("")+'</div>'+
 classic+'<p>Classic mode keeps its own local profile and XP. Switching tabs during its exams costs a heart.</p><h2>Skill games</h2>'+window.arcade.catalog.map(g=>'<a class="row" href="#game/'+g.id+'"><span>'+esc(g.title)+'<small>'+esc(g.description)+'</small></span><b class="best">'+(Object.hasOwn(data.best,g.id)?'Best '+data.best[g.id]+'/100':'Play →')+'</b></a>').join("");
}
function district(id){
 const i=districts.indexOf(id),game=gameIds[i];
 const practiceDone=poolFor(id).some(correct),unlocked=practiceDone&&data.best[game]>0;
 return pageHead("games", districtNames[i]+' District')+'<p>Get a skill question right and score in the game to unlock the boss. Pass each challenge with at least 67%.</p>'+
 link(id==="tech"?"interview/12":"path/"+id,"1. Learn the fundamentals")+
 link("quiz/"+id,"2. Skill check"+(practiceDone?" · Complete":""))+
 link("game/"+game,"3. "+window.arcade.catalog.find(g=>g.id===game).title+(data.best[game]?" · Complete":""))+
 (unlocked?link("boss/"+id,"4. Boss challenge"):"<p>4. Boss challenge · Locked</p>")+
 (data.boss[id]?link("final/"+id,"5. District exam"+(data.badges[id]?" · Badge earned":"")):"<p>5. District exam · Locked</p>")+classic;
}

function companies(id){
 const plan=plans[id];
 if(!plan||!plans.includes(plan))return pageHead("companies", "Company preparation")+'<p>Choose a study plan. These are independent recommendations. No company recruitment process or past question is claimed.</p><div class="fields">'+plans.map((p,i)=>'<a class="row" href="#companies/'+i+'"><span>'+esc(p.name)+'<small>'+esc(p.focus)+'</small></span>→</a>').join("")+'</div>';
 return '<a href="#companies">← Companies</a>'+pageHead("companies", plan.name)+'<h2>Eligibility</h2><p>'+esc(plan.verified||"No verified criteria on file. Check the role’s official posting for degree, graduation year, marks, location and application dates.")+'</p><h2>Recommended practice</h2><p>'+esc(plan.focus)+'. This order is a study suggestion. All questions are practice material.</p>'+
 plan.order.map(k=>link("quiz/"+k,({cs:"Technical MCQs",python:"Coding round · Output and concepts"})[k]||titles[k])).join("")+
 link("interview/12","Technical interview")+link("interview/5","HR interview")+link("mock/"+id,"Start mock assessment · 15 questions",true);
}
let current;
function interview(id){
 current=Number.isInteger(+id)&&prompts[+id]?+id:0;
 const [title,tip,example,follow]=prompts[current],tech=technical.includes(current)&&current!==1;
 const ids=tech?technical:hr;
 return pageHead("interview", "Interview Lab")+'<div class="fields">'+link("interview/12","Technical interviews")+link("interview/0","HR interviews")+'</div>'+
 select("Question","topic",ids.map(i=>[i,prompts[i][0]] )).replace('value="'+current+'"','value="'+current+'" selected')+
 '<h2>'+esc(title)+'</h2><p><strong>What the interviewer wants to hear</strong> · '+esc(tip)+'</p>'+
 '<label for="draft">Your answer</label><textarea id="draft" maxlength="3000" rows="6" placeholder="Choose an example from your own experience.">'+esc(data.notes[current]||"")+'</textarea><small>Drafts save in this browser. Leave out personal details.</small>'+
 panel("Compare with a sample answer",'<p>'+esc(example)+'</p>Replace the example with a specific task you worked on. Describe your decision, why it worked and one limitation.')+
 '<h3>Follow-up</h3><p>'+esc(follow)+'</p><h3>Self-assessment</h3>'+
 ["I answered the question directly.","I included concrete evidence.","I can explain the follow-up."].map((s,i)=>'<label class="tick"><input type="checkbox" data-check="'+current+'-'+i+'" '+(data.checks[current+"-"+i]?"checked":"")+'>'+s+'</label>').join("")+
 link("interview/"+ids[(ids.indexOf(current)+1)%ids.length],"Next prompt",true);
}
function report(h){
 if(!h)return '<p>No complete assessment yet. Finish all seven sections to see your skills report.</p>';
 const strong=h.score>=80&&h.skills.length===7&&h.skills.every(v=>v>=66);
 const weak=skills.filter((id,i)=>h.skills[i]<67);
 return '<h2>'+h.score+'% accuracy · '+(strong?"Strong coverage":h.score>=60?"Developing":"Building foundations")+'</h2><p>'+h.seconds+' seconds answering · '+Math.round(h.seconds/21)+' seconds per question. '+(h.seconds>1260?"Try a timed set to practise pacing.":"Within the suggested 21 minutes.")+'</p>'+
 skills.map((id,i)=>'<div class="meter"><span>'+skillTitle(id)+'</span><progress aria-label="'+skillTitle(id)+'" max="100" value="'+h.skills[i]+'"></progress><b>'+h.skills[i]+'%</b></div>').join("")+
 '<p>Strengths · '+(skills.filter((_,i)=>h.skills[i]>=67).map(skillTitle).join(", ")||"Keep building accuracy")+'</p>'+
 (weak.length?weak.map(id=>link(id==="tech"?"interview/12":id==="hr"?"interview":"path/"+id,"Revise "+skillTitle(id))).join(""):link("practice","Try a timed mixed set"));
}
function assessment(){
 return pageHead("assessment", "Placement assessment")+'<p>21 practice questions · 3 per skill. Answer at your pace. Interview sections assess decisions in written scenarios. Results are study guidance only.</p><p>Strong coverage requires 80% overall and at least two correct in each of seven areas. XP has no effect.</p>'+
 link("assess","Begin assessment",true)+report(data.history.findLast(h=>h.skills.length===7));
}
function profileIdentityMeta(){
 const user=cloudSession?.user,identities=user?.identities||[],providers=new Set(identities.map(i=>i.provider));
 const email=user?.email||"";
 const emailVerified=!!(email&&(user.email_confirmed_at||user.confirmed_at||providers.has("google")));
 const linked=[providers.has("google")?"Google":null,providers.has("email")?"Email":null,user?.phone?"Phone":null].filter(Boolean);
 const status=user?(linked.length?"Verified account · "+linked.join(" & "):"Signed in"):"Local guest profile";
 return {user,providers,email,emailVerified,linked,status};
}
function profileAvatarMarkup(label,size="lg"){
 const src=activeAvatarUrl();
 if(src)return '<img class="profile-avatar-img profile-avatar-'+size+'" src="'+esc(src)+'" alt="'+esc(label)+' profile photo">';
 const initials=label.trim().split(/\s+/).slice(0,2).map(w=>Array.from(w)[0]).join("").toUpperCase()||"L";
 return '<span class="profile-avatar-fallback profile-avatar-'+size+'" aria-hidden="true">'+esc(initials)+'</span>';
}
function progress(){
 const {user,providers,email,emailVerified,status}=profileIdentityMeta();
 const displayName=name();
 const headerHtml='<section class="profile-header-card" aria-label="Student profile">'+
  '<div class="profile-identity-wrap">'+profileAvatarMarkup(displayName,"lg")+
   '<div class="profile-identity-copy">'+
    '<span class="profile-status-pill'+(user?' is-verified':'')+'">'+esc(status)+'</span>'+
    '<h1>'+esc(displayName)+'</h1>'+
    '<p class="profile-email-line">'+(email?esc(email)+(emailVerified?' <span class="profile-verified-tag">Verified</span>':''):(user?.phone?esc(user.phone)+' <span class="profile-verified-tag">Verified</span>':'Not signed in — progress saved on this device'))+'</p>'+
   '</div>'+
  '</div>'+
  '<div class="profile-header-actions">'+
   (profileEditing?'<button type="button" class="row" data-profile-cancel>Cancel</button>':'<button type="button" class="cta" data-profile-edit>Edit Profile</button>')+
   (!user?'<a class="row" href="#login">Sign in</a>':'')+
  '</div>'+
  (profileNotice?'<p class="profile-notice" role="status">'+esc(profileNotice)+'</p>':'')+
 '</section>';

 const yearOptions=["","1st Year","2nd Year","3rd Year","4th Year","Final Year / Graduate"];
 const personalInfoHtml=profileEditing?
  '<section class="profile-section" aria-labelledby="personal-heading"><div class="profile-section-head"><div><p class="eyebrow">Personal information</p><h2 id="personal-heading">Edit profile</h2></div></div>'+
   '<form id="profile-edit-form" class="profile-form-card">'+
    '<div class="profile-photo-row">'+profileAvatarMarkup(displayName,"md")+'<div class="profile-photo-controls"><label class="profile-upload-btn" for="profile-avatar-file">Upload photo</label><input id="profile-avatar-file" type="file" accept="image/png,image/jpeg,image/webp" hidden>'+(activeAvatarUrl()?'<button type="button" data-profile-avatar-clear>Remove photo</button>':'')+'<small>PNG, JPEG, or WebP. Resized locally.</small></div></div>'+
    '<div class="profile-form-grid">'+
     '<label>Full name<input id="profile-full-name" maxlength="60" value="'+esc(data.name||accountFullName())+'" placeholder="Enter your full name"></label>'+
     '<label>Email address<input id="profile-email" type="email" readonly value="'+esc(email)+'" placeholder="'+(user?'Phone-only account':'Sign in with Google to link verified email')+'"></label>'+
     '<label>College<input id="profile-college" maxlength="120" value="'+esc(data.college)+'" placeholder="Enter your college or university"></label>'+
     '<label>Department<input id="profile-department" maxlength="120" value="'+esc(data.department)+'" placeholder="e.g. Computer Science"></label>'+
     '<label>Current academic year<select id="profile-academic-year">'+yearOptions.map(y=>'<option value="'+esc(y)+'" '+(data.academicYear===y?'selected':'')+'>'+esc(y||"Select year")+'</option>').join("")+'</select></label>'+
    '</div>'+
    '<div class="profile-form-actions"><button type="submit" class="cta">Save</button><button type="button" data-profile-cancel>Cancel</button></div>'+
   '</form></section>':
  '<section class="profile-section" aria-labelledby="personal-heading"><div class="profile-section-head"><div><p class="eyebrow">Personal information</p><h2 id="personal-heading">Student details</h2></div></div>'+
   '<dl class="profile-info-grid">'+
    '<div><dt>Full name</dt><dd>'+esc(data.name||accountFullName()||"Not added")+'</dd></div>'+
    '<div><dt>Email address</dt><dd>'+(email?esc(email)+(emailVerified?' · Verified':''):'Not linked')+'</dd></div>'+
    '<div><dt>College</dt><dd>'+esc(data.college||"Not added")+'</dd></div>'+
    '<div><dt>Department</dt><dd>'+esc(data.department||"Not added")+'</dd></div>'+
    '<div><dt>Current academic year</dt><dd>'+esc(data.academicYear||"Not added")+'</dd></div>'+
   '</dl></section>';

 let syncHtml="";
 if(cloudChoice?.kind==="guest")syncHtml='<section class="account-choice"><h3>Copy your guest progress?</h3><p>Copy all guest learning records and Knowledge Warriors progress into this empty account. Your guest profile stays separate.</p><div><button class="cta" type="button" data-cloud-choice="guest">Copy guest progress</button><button type="button" data-cloud-choice="device">Keep account separate</button></div></section>';
 else if(cloudChoice?.kind==="both")syncHtml='<section class="account-choice"><h3>Choose which learning progress to keep</h3><p>This device and your account both have saved progress. Your device copy is backed up before the account copy is loaded.</p><div><button type="button" data-cloud-choice="account">Use account progress</button><button class="cta" type="button" data-cloud-choice="device">Use this device and replace account progress</button></div></section>';
 else if(cloudChoice?.kind==="device")syncHtml='<section class="account-choice"><h3>Bring this device’s progress to your account?</h3><p>Your current local progress will be copied to this account. It stays saved on this device too.</p><div><button class="cta" type="button" data-cloud-choice="device">Sync this device</button><button type="button" data-cloud-choice="stay-local">Keep using this device only</button></div></section>';
 else if(cloudChoice?.kind==="conflict")syncHtml='<section class="account-choice"><h3>Resolve a progress sync conflict</h3><p>Another device saved progress after this device last synced. Choose a copy to continue.</p><div><button type="button" data-cloud-choice="account">Load latest account progress</button><button class="cta" type="button" data-cloud-choice="device">Replace account with this device</button></div></section>';

 const auth=window.evaluatrixAuth;
 const securityBlock=user?
  '<div class="account-settings-grid">'+
   '<div class="account-setting-item"><h3>Profile &amp; sync</h3><p>'+esc(cloudMessage||"Account progress syncs automatically when signed in.")+'</p>'+syncHtml+'<a class="row" href="#settings">Preferences &amp; data backup <span aria-hidden="true">→</span></a></div>'+
   '<div class="account-setting-item"><h3>Account security</h3><p>Connected methods: '+esc(profileIdentityMeta().linked.join(" and ")||"Active session")+'</p>'+(!providers.has("google")?'<button class="row" type="button" data-account-link-google '+(authActionBusy?'disabled':'')+'>Link Google sign-in</button>':'<p class="account-linked">Google sign-in linked</p>')+(user.email?'<p class="account-linked">Email account linked'+(emailVerified?' (verified)':'')+'</p><details class="account-delete-disclosure"><summary>Change password</summary><form id="account-password-form" class="account-form"><label for="account-new-password">New password</label><input id="account-new-password" name="password" type="password" autocomplete="new-password" minlength="8" placeholder="At least 8 characters" required><button class="row" type="submit" '+(authActionBusy?'disabled':'')+'>Update password</button></form></details>':'')+'</div>'+
   '<div class="account-setting-item"><h3>Privacy &amp; session</h3><p>Progress is isolated per user via Supabase Row Level Security. Signing out keeps your local study copy on this device.</p><div class="account-setting-actions"><button class="account-signout" type="button" data-account-signout '+(authActionBusy?'disabled':'')+'>Sign out</button></div><details class="account-delete-disclosure"><summary>Delete account</summary><div class="account-delete"><p>Permanently removes your Evaluatrix sign-in and cloud progress. Your local device copy stays here.</p><form id="account-delete-form"><label for="account-delete-confirm">Type DELETE to confirm</label><input id="account-delete-confirm" name="confirmation" autocomplete="off" required><button class="account-delete-button" type="submit" '+(authActionBusy?'disabled':'')+'>Delete account</button></form></div></details></div>'+
  '</div>':
  '<div class="account-settings-grid">'+
   '<div class="account-setting-item"><h3>Profile &amp; preferences</h3><p>Manage display theme, text size, JSON export, and local backup recovery.</p><a class="row" href="#settings">Open Preferences &amp; Data <span aria-hidden="true">→</span></a></div>'+
   '<div class="account-setting-item"><h3>Account security</h3><p>'+(auth?.configured?'Sign in with Google or email & password to sync progress across devices.':'Account sign-in is unavailable until Supabase is connected.')+'</p><a class="cta" href="#login">Sign in to Evaluatrix <span aria-hidden="true">→</span></a></div>'+
   '<div class="account-setting-item"><h3>Privacy information</h3><p>Your answers, profile details, and learning activity are stored locally in this browser until you sign in to sync.</p></div>'+
  '</div>';

 const accountHtml='<section class="profile-section" aria-labelledby="account-settings-heading"><div class="profile-section-head"><div><p class="eyebrow">Account settings</p><h2 id="account-settings-heading">Security, privacy &amp; sync</h2></div></div>'+securityBlock+'</section>';

 return analytics.profile(data,analyticsInfo(),analyticsRange,selectedProfileSubject,missed().length,{headerHtml,personalInfoHtml,accountHtml});
}
function accountPanel(){
 const auth=window.evaluatrixAuth,user=cloudSession?.user;
 if(!auth?.configured){
  return '<section class="account-panel"><div><p class="eyebrow">Account & sync</p><h2>Local guest mode</h2><p>Your progress stays saved in this browser. Cloud sync becomes available once Supabase authentication is configured.</p></div><a class="row" href="#login">View sign-in page <span aria-hidden="true">→</span></a></section>';
 }
 if(!user){
  return '<section class="account-panel"><div><p class="eyebrow">Account & sync</p><h2>Local guest profile</h2><p id="cloud-status" class="account-status" role="status">'+esc(cloudMessage||"Progress is saved on this device. Sign in to sync your lessons, quizzes, and profile across devices.")+'</p></div><a class="cta auth-setup-link" href="#login">Sign in or create account</a><a class="row" href="#progress">Open Student Profile & Analytics <span aria-hidden="true">→</span></a></section>';
 }
 let choice="";
 if(cloudChoice?.kind==="guest")choice='<section class="account-choice"><h3>Copy your guest progress?</h3><p>Copy all guest learning records and Knowledge Warriors progress into this empty account. Your guest profile stays separate.</p><div><button class="cta" type="button" data-cloud-choice="guest">Copy guest progress</button><button type="button" data-cloud-choice="device">Keep account separate</button></div></section>';
 else if(cloudChoice?.kind==="both")choice='<section class="account-choice"><h3>Choose which learning progress to keep</h3><p>This device and your account both have saved progress. Your device copy is backed up before the account copy is loaded.</p><div><button type="button" data-cloud-choice="account">Use account progress</button><button class="cta" type="button" data-cloud-choice="device">Use this device and replace account progress</button></div></section>';
 else if(cloudChoice?.kind==="device")choice='<section class="account-choice"><h3>Bring this device’s progress to your account?</h3><p>Your current local progress will be copied to this account. It stays saved on this device too.</p><div><button class="cta" type="button" data-cloud-choice="device">Sync this device</button><button type="button" data-cloud-choice="stay-local">Keep using this device only</button></div></section>';
 else if(cloudChoice?.kind==="conflict")choice='<section class="account-choice"><h3>Resolve a progress sync conflict</h3><p>Another device saved progress after this device last synced. Choose a copy to continue.</p><div><button type="button" data-cloud-choice="account">Load latest account progress</button><button class="cta" type="button" data-cloud-choice="device">Replace account with this device</button></div></section>';
 return '<section class="account-panel"><div><p class="eyebrow">Account & sync</p><h2>Signed in as '+esc(user.email||user.phone||"Evaluatrix Student")+'</h2><p id="cloud-status" class="account-status" role="status">'+esc(cloudMessage||"Cloud sync is active for your account.")+'</p></div>'+choice+'<a class="row" href="#progress">Manage student profile, security & sign out <span aria-hidden="true">→</span></a></section>';
}
function settings(){
 return pageHead("settings", "Settings")+'<p>Manage display preferences, account sync, and local learning backups.</p>'+accountPanel()+
 '<label>Display name<input id="nickname" maxlength="40" value="'+esc(data.name)+'" placeholder="Learner"></label>'+
 select("Theme","theme",[["light","Light"],["dark","Dark"]]).replace('value="'+dataTheme()+'"','value="'+dataTheme()+'" selected')+
 '<label class="tick"><input id="large" type="checkbox" '+(data.large?"checked":"")+'>Larger text</label><button class="cta" data-settings>Save preferences</button>'+
 '<h2>Learning data</h2><p>Exports include interview drafts. Classic quest profiles are separate. Import and reset create a local backup before replacing Hub progress.</p>'+
 '<button data-export>Export JSON</button> <button data-restore>Restore last backup</button><label>Import Hub JSON<input type="file" id="import" accept=".json"></label><button data-clear>Reset Hub progress</button><p role="status" id="notice"></p>';
}
function loginPage(){
 const auth=window.evaluatrixAuth,user=cloudSession?.user;
 const legalModal=authLegalDoc?
  '<div class="auth-legal-sheet" role="dialog" aria-modal="false" aria-labelledby="auth-legal-title">'+
   '<div class="auth-legal-head"><h3 id="auth-legal-title">'+(authLegalDoc==="terms"?"Terms of Service":"Privacy Policy")+'</h3><button type="button" class="auth-legal-close" data-legal-close aria-label="Close">Close</button></div>'+
   (authLegalDoc==="terms"?
    '<p>Evaluatrix provides self-paced aptitude, reasoning, Python, verbal, and interview preparation material for educational practice. Placement readiness scores are study guidance and do not guarantee hiring outcomes. You are responsible for keeping your sign-in credentials secure and using the platform lawfully.</p>':
    '<p>Your learning progress, notes, and analytics are stored locally in your browser. When you sign in with Google or email via Supabase, synced progress is stored in your isolated user record protected by Row Level Security so only your authenticated account can read or update it. You can export or delete your account anytime from your Profile.</p>')+
  '</div>':'';

 const googleIcon='<svg class="auth-google-mark" aria-hidden="true" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.74 7.18l7.28 5.65c4.25-3.92 7.5-9.73 7.5-17.3Z"/><path fill="#FBBC05" d="M10.54 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.88.93 7.55 2.56 10.78l7.98-6.19Z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.9-5.78l-7.28-5.65c-2.02 1.35-4.61 2.15-8.62 2.15-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 43.62 14.62 48 24 48Z"/></svg>';
 const eyeOpen='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="3"/></svg>';
 const eyeClosed='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.2A10.4 10.4 0 0 1 12 5c6.5 0 10 7 10 7a16.8 16.8 0 0 1-3.3 4.3M6.6 6.6A17.2 17.2 0 0 0 2 12s3.5 7 10 7c1.9 0 3.6-.5 5-1.3"/></svg>';
 const spinner=authActionBusy?'<span class="auth-spinner" aria-hidden="true"></span>':'';
 const hasError=cloudMessage&&!authActionBusy&&/^(Could not|Enter |Incorrect |Confirm |An account |Password |Too many )/.test(cloudMessage);
 const statusBox=cloudMessage?'<p id="cloud-status" class="'+(hasError?'auth-error':'auth-status')+'" role="'+(hasError?'alert':'status')+'">'+esc(cloudMessage)+'</p>':'';

 const headings={
  signin:["Welcome Back","Continue your placement preparation journey."],
  signup:["Create Account","Start syncing your placement preparation across devices."],
  reset:["Reset Password","Enter your email address and we will send a password reset link."],
  recovery:["Set New Password","Choose a strong password for your Evaluatrix account."]
 };
 const [heading,subtitle]=headings[authMode]||headings.signin;

 let methodContent="";
 if(!auth?.configured){
  methodContent='<p id="cloud-status" class="auth-status" role="status">'+esc(cloudMessage||"Supabase authentication is not configured for this environment yet.")+'</p><a class="cta auth-setup-link" href="#home">Continue as guest</a>';
 }else if(authMode==="recovery"&&user){
  methodContent=statusBox+
   '<form id="auth-recovery-form" class="account-form auth-form">'+
    '<label for="auth-new-password">New password</label>'+
    '<div class="auth-password-wrap"><input id="auth-new-password" name="password" type="'+(authShowPassword?'text':'password')+'" autocomplete="new-password" minlength="8" placeholder="At least 8 characters" required><button type="button" class="auth-password-toggle" data-toggle-password aria-label="'+(authShowPassword?'Hide password':'Show password')+'" aria-pressed="'+(authShowPassword?'true':'false')+'">'+(authShowPassword?eyeClosed:eyeOpen)+'</button></div>'+
    '<button class="cta auth-email-submit" type="submit" '+(authActionBusy?'disabled':'')+'>'+(authActionBusy?'Updating…':'Update password')+'</button>'+
   '</form>';
 }else if(user){
  methodContent='<p class="auth-status" role="status">Signed in as <strong>'+esc(user.email||user.phone||"your Evaluatrix account")+'</strong>.</p><div class="auth-signed-actions"><a class="cta auth-setup-link" href="#progress">Open Student Profile</a><button type="button" class="auth-signout-btn" data-account-signout '+(authActionBusy?'disabled':'')+'>Sign out</button></div>';
 }else if(authMode==="reset"){
  methodContent=statusBox+
   '<form id="auth-reset-form" class="account-form auth-form">'+
    '<label for="auth-reset-email">Email address</label>'+
    '<input id="auth-reset-email" name="email" type="email" autocomplete="email" value="'+esc(authEmailDraft)+'" placeholder="student@example.com" required>'+
    '<button class="cta auth-email-submit" type="submit" '+(authActionBusy?'disabled':'')+'>'+(authActionBusy?'Sending link…':'Send reset link')+'</button>'+
    '<div class="auth-mode-row"><button type="button" class="auth-link-btn" data-auth-mode="signin">Back to sign in</button></div>'+
   '</form>';
 }else{
  const isSignup=authMode==="signup";
  methodContent=statusBox+
   '<button class="auth-google" type="button" data-account-google '+(authActionBusy?'disabled':'')+'>'+spinner+googleIcon+'<span>'+(authActionBusy?'Connecting…':'Continue with Google')+'</span></button>'+
   '<div class="auth-divider"><span>or continue with email</span></div>'+
   '<form id="auth-email-form" class="account-form auth-form">'+
    (isSignup?'<label for="auth-name">Full name</label><input id="auth-name" name="fullName" type="text" autocomplete="name" maxlength="60" placeholder="Enter your full name">':'')+
    '<label for="auth-email">Email address</label>'+
    '<input id="auth-email" name="email" type="email" autocomplete="email" value="'+esc(authEmailDraft)+'" placeholder="student@example.com" required>'+
    '<div class="auth-label-row"><label for="auth-password">Password</label>'+(!isSignup?'<button type="button" class="auth-link-btn" data-auth-mode="reset">Forgot password?</button>':'')+'</div>'+
    '<div class="auth-password-wrap"><input id="auth-password" name="password" type="'+(authShowPassword?'text':'password')+'" autocomplete="'+(isSignup?'new-password':'current-password')+'" minlength="'+(isSignup?8:6)+'" placeholder="'+(isSignup?'At least 8 characters':'Enter your password')+'" required><button type="button" class="auth-password-toggle" data-toggle-password aria-label="'+(authShowPassword?'Hide password':'Show password')+'" aria-pressed="'+(authShowPassword?'true':'false')+'">'+(authShowPassword?eyeClosed:eyeOpen)+'</button></div>'+
    '<button class="cta auth-email-submit" type="submit" '+(authActionBusy?'disabled':'')+'>'+(authActionBusy?(isSignup?'Creating account…':'Signing in…'):(isSignup?'Create Account':'Sign In'))+'</button>'+
    '<p class="auth-mode-switch">'+(isSignup?'Already have an account? <button type="button" class="auth-link-btn" data-auth-mode="signin">Sign in</button>':'New to Evaluatrix? <button type="button" class="auth-link-btn" data-auth-mode="signup">Create an account</button>')+'</p>'+
   '</form>';
 }

 const brandSvg='<svg class="auth-brand-mark" width="32" height="32" viewBox="0 0 38 38" aria-hidden="true"><path fill="#0a1c3b" d="M5 7h30l-6 7H13v3.5h14l-6 6h-8v3.5h15l6 7H5Z"/><path fill="#2864d8" d="M2 3h31l-6 7H10v4h15l-6 6h-9v4h16l6 7H2Z"/><path fill="#78bdff" d="M2 3l8 7v14l-8 7Z"/></svg>';
 const showcaseArt='<svg class="auth-illustration" viewBox="0 0 360 156" aria-hidden="true" fill="none"><rect x="12" y="16" width="336" height="128" rx="10" fill="#10213d" stroke="#2a4778"/><rect x="30" y="34" width="144" height="92" rx="6" fill="#183159" stroke="#365c99"/><rect x="44" y="48" width="66" height="8" rx="4" fill="#78bdff"/><rect x="44" y="64" width="112" height="6" rx="3" fill="#4b74b5"/><rect x="44" y="76" width="92" height="6" rx="3" fill="#4b74b5"/><rect x="44" y="96" width="116" height="10" rx="5" fill="#0e1e38"/><rect x="44" y="96" width="82" height="10" rx="5" fill="#2864d8"/><circle cx="256" cy="80" r="38" stroke="#27477a" stroke-width="10"/><path d="M256 42a38 38 0 0 1 34 21" stroke="#2864d8" stroke-width="10" stroke-linecap="round"/><path d="M290 63a38 38 0 0 1-14 49" stroke="#16845b" stroke-width="10" stroke-linecap="round"/><circle cx="256" cy="80" r="22" fill="#14294b" stroke="#2e5088"/><path d="M248 80l5 5 11-11" stroke="#78bdff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

 return '<section class="auth-layout" aria-label="Sign in to Evaluatrix">'+
  '<div class="auth-showcase">'+
   '<div class="auth-brand-row">'+brandSvg+'<span>EVALUATRIX</span></div>'+
   '<h2>Structured placement preparation, saved everywhere you study.</h2>'+
   '<p>Continue across aptitude, reasoning, Python, and technical interviews with verified cloud sync.</p>'+
   showcaseArt+
   '<ul class="auth-highlights"><li>Active learning time and topic mastery analytics</li><li>63 structured lessons and placement assessments</li><li>Private per-user sync protected by row-level security</li></ul>'+
  '</div>'+
  '<div class="auth-panel">'+
   '<div class="auth-panel-head"><p class="eyebrow">EVALUATRIX</p><h1>'+heading+'</h1><p class="auth-subtitle">'+subtitle+'</p></div>'+
   methodContent+
   '<p class="auth-guest"><a href="#home">Continue as guest</a></p>'+
   '<footer class="auth-footer"><button type="button" data-legal="terms">Terms of Service</button><span aria-hidden="true">·</span><button type="button" data-legal="privacy">Privacy Policy</button></footer>'+
   legalModal+
  '</div>'+
 '</section>';
}
const dataTheme=()=>data.theme==="dark"?"dark":"light";
function hasLearningData(value=data){
 return !!value.warriors||!!value.name||!!value.theme||value.large===true||Object.keys(value.answers||{}).length>0||Object.keys(value.notes||{}).length>0||(value.history||[]).length>0||Object.keys(value.days||{}).length>0||Object.keys(value.checks||{}).length>0||Object.keys(value.daily||{}).length>0||Object.values(value.analytics?.days||{}).some(item=>item.activeSeconds||item.attempted||item.lessonsCompleted||item.focusSessions)||(value.analytics?.events||[]).length>0||(value.analytics?.focus?.sessions||[]).length>0||Object.keys(value.badges||{}).length>0||Object.keys(value.earned||{}).length>0||Object.keys(value.best||{}).length>0;
}
function stableData(value){
 if(Array.isArray(value))return value.map(stableData);
 if(value&&typeof value==="object")return Object.fromEntries(Object.keys(value).sort().map(key=>[key,stableData(value[key])]));
 return value;
}
function sameLearningData(a,b){return JSON.stringify(stableData(a))===JSON.stringify(stableData(b))}
let sessionGeneration=0;
function switchProfile(session){
 clearTimeout(cloudSaveTimer);
 sessionGeneration++;
 cloudSession=session||null;
 cloudSyncEnabled=false;
 cloudChoice=null;
 cloudMessage="";
 activeLastInteraction=0;
 profileAvatarDraft=null;
 profileEditing=false;
 unmountWarriors?.();
 unmountWarriors=null;
 data=store.select(session?.user?.id||null);
}
async function loadAccountSession(session){
 switchProfile(session);
 if(!session){authShowPassword=false;return}
 const userId=session.user.id,generation=sessionGeneration;
 try{
  const remote=await window.evaluatrixAuth.loadProgress(userId);
  if(generation!==sessionGeneration)return;
  const localHas=hasLearningData();
  if(remote){
   if(localHas&&!sameLearningData(data,remote.payload)){
    cloudChoice={kind:"both"};cloudMessage="Both this device and your account have saved progress. Choose a copy below.";
   }else{
    if(!localHas)data=store.replace(remote.payload);
    cloudSyncEnabled=true;cloudMessage="Account progress is synced on this device.";
   }
  }else if(localHas){
   cloudChoice={kind:"device"};cloudMessage="Choose whether to sync the copy saved for this account.";
  }else if(hasLearningData(store.guest()||{})){
   cloudChoice={kind:"guest"};cloudMessage="Choose whether to bring your guest progress to this account in Settings.";
  }else{
   const result=await window.evaluatrixAuth.createProgress(data,userId);
   if(generation!==sessionGeneration)return;
   if(result.conflict){cloudChoice={kind:"conflict"};cloudMessage="New account progress found. Review it in Settings."}
   else{cloudSyncEnabled=true;cloudMessage="Your account is ready. New learning will sync automatically."}
  }
 }catch{
  if(generation!==sessionGeneration)return;
  cloudSyncEnabled=false;cloudChoice=null;cloudMessage="Could not load account progress. Your device copy is unchanged. Check your connection and Supabase setup.";
 }
}
async function chooseCloudCopy(choice){
 if(authActionBusy||!cloudSession)return;
 const userId=cloudSession.user.id,generation=sessionGeneration;
 authActionBusy=true;cloudMessage="Updating account progress…";render(false);
 try{
  const auth=window.evaluatrixAuth;
  if(choice==="stay-local"){
   await auth.signOut();switchProfile(null);cloudMessage="Signed out. Your progress remains on this device.";
  }else if(choice==="guest"&&cloudChoice?.kind==="guest"){
   const guest=store.guest();
   if(!guest)throw Error("Guest data unavailable");
   if(data.warriors||store.read().warriors){
    cloudChoice={kind:"device"};
    cloudMessage="Your account has a campaign. Guest progress stays separate.";
    return;
   }
   if(hasLearningData()&&!confirm("Replace your new local account progress with guest data? A local backup will remain.")){
    cloudMessage="Guest progress was not copied.";
    return;
   }
   const result=await auth.createProgress(guest,userId);
   if(generation!==sessionGeneration)return;
   if(result.conflict){cloudChoice={kind:"conflict"};cloudMessage="Account progress already exists. Your guest copy is unchanged."}
   else{data=store.replace(guest);cloudChoice=null;cloudSyncEnabled=true;cloudMessage="Guest progress copied. The guest profile stays separate."}
  }else if(choice==="account"){
   const latest=await auth.loadProgress(userId);
   if(generation!==sessionGeneration)return;
   if(!latest){cloudChoice={kind:"device"};cloudMessage="No account copy was found. Choose whether to upload this device’s progress."}
   else{data=store.replace(latest.payload);cloudChoice=null;cloudSyncEnabled=true;cloudMessage="Latest account progress loaded and synced."}
  }else if(choice==="device"){
   const result=cloudChoice?.kind==="guest"?await auth.createProgress(data,userId):await auth.saveProgress(data,userId);
   if(generation!==sessionGeneration)return;
   if(result.conflict){await auth.loadProgress(userId);cloudSyncEnabled=false;cloudChoice={kind:"both"};cloudMessage="Account progress changed during sync. Choose again to review the latest copy."}
   else{cloudChoice=null;cloudSyncEnabled=true;cloudMessage="This device’s progress is now synced to your account."}
  }
 }catch{if(generation===sessionGeneration){cloudSyncEnabled=false;cloudMessage="Could not update account progress. Your device copy is safe. Check the connection and retry."}}
 finally{authActionBusy=false;render(false)}
}
const activeMap={learn:"path lesson learn test aptitude",practice:"practice quiz similar review assessment assess set",games:"games warriors game district boss final",companies:"companies mock",progress:"progress profile focus",settings:"settings",login:"login",interview:"interview"};
function routeBody(route,id,params){
 const l=lessonFor(id),path=pathFor(id);
 switch(route){
 case "aptitude":
  if(id==="mock"&&!aptitude.next(data))return begin(sample(aptitude.questions.filter(q=>q.tier===2),10),"Aptitude interview mock",{exam:true,timed:true});
  return aptitude.lesson(data,id,params[0]);
 case "learn":case "path":return library(path);
 case "lesson":return l?lesson(l):library();
 case "practice":return practice();
 case "review":return begin(missed(),"Review");
 case "similar":{
  const q=questions.concat(aptitude.questions).find(q=>String(q.id)===id);
  if(q?.guide)return aptitude.lesson(data,q.guide.id,0);
  return begin(sample(lessonFor(q?.topic)?.questions.filter(x=>x!==q)||questions,1),"Related practice");
 }
 case "set":{
  const pool=l?l.questions:path?poolFor(id):questions;
  const items=pool.filter(q=>!params[0]||(q.level||"Challenge")===params[0]);
  return items.length?begin(sample(items,Math.min(20,Number(params[1])||5)),"Custom practice",{timed:params[2]==="1"}):practice();
 }
 case "quiz":case "test":return begin(l?(route==="test"?sample(l.questions,3):l.questions):sample(skills.includes(id)||path?poolFor(id):questions),l?.title||path?.title||"Mixed practice",{l,exam:route==="test"});
 case "interview":return interview(id);
 case "progress":case "profile":return progress();
 case "focus":return analytics.focusPage(data);
 case "settings":return settings();
 case "login":return loginPage();
 case "companies":return companies(id);
 case "mock":return plans.includes(plans[id])?begin(plans[id].order.flatMap(x=>sample(poolFor(x),3)),plans[id].name+" mock",{exam:true,timed:true}):companies();
 case "assessment":return assessment();
 case "assess":return begin(skills.flatMap(s=>sample(poolFor(s),3)),"Placement assessment",{exam:true,assessment:true});
 case "games":return games();
 case "district":return districts.includes(id)?district(id):games();
 case "final":case "boss":{
  const boss=route==="boss";
  if(!districts.includes(id)||!(boss?poolFor(id).some(correct)&&data.best[gameIds[districts.indexOf(id)]]>0:data.boss[id]))return games();
  return begin(sample(id==="tech"?scenarios:poolFor(id),boss?3:10),skillTitle(id)+(boss?" boss":" final"),{exam:true,district:id,boss,timed:boss});
 }
 case "game":return window.arcade.render(id,{best:data.best,esc,finish(game,score,max,difficulty){
  data.best[game]=Math.max(data.best[game]||0,percent(score,max));
  data.days[day()]=true;
  const seconds=Math.round((Date.now()-gameStart)/1000),gameId="game-"+game+"-"+Date.now()+"-"+Math.random().toString(36).slice(2,6);
  data.history.push({kind:"game",eventId:gameId,title:game+" · "+difficulty,score:percent(score,max),seconds,date:day(),skills:[]});
  analytics.recordEvent(data,"game_activity",null,{game,difficulty},Date.now(),seconds,gameId);
  save();
 }})+link("games","Back to Games & Warriors");
 default:return home();
 }
}
let gameStart,unmountWarriors;
function level2Subject(category){
 const cat=String(category||"").toLowerCase();
 if(cat.includes("numerical")||cat.includes("data interpretation"))return "quant";
 if(cat.includes("reasoning"))return "logic";
 if(cat.includes("verbal")||cat.includes("reading"))return "verbal";
 if(cat.includes("programming"))return "python";
 return null;
}
function hardAptitudeBank(){
 const raw=window.__EVALUATRIX_LEVEL2_BANK__||[];
 return raw.filter(q=>q&&Array.isArray(q.options)&&q.options.length===4&&new Set(q.options).size===4&&Number.isInteger(q.correct)&&q.correct>=0&&q.correct<4&&q.prompt&&level2Subject(q.category))
  .map(q=>({
   id:"l2-"+q.id,
   subject:level2Subject(q.category),
   topic:String(q.category||"aptitude").toLowerCase().replace(/[^a-z0-9]+/g,"-"),
   category:q.category,
   level:"Challenge",
   hard:true,
   prompt:q.prompt,
   options:q.options,
   correct:q.correct,
   steps:Array.isArray(q.steps)?q.steps:[String(q.steps||"")]
  }));
}
function showWarriors(startView="select"){
 activeLastInteraction=0;
 if(authActionBusy){
  root.innerHTML='<p role="status">Finishing account changes before opening Games & Warriors…</p>';
  return;
 }
 if(analytics.pauseFocus(data))save();
 root.style.paddingLeft="0";
 root.innerHTML='<div id="warning" role="alert" '+(store.blocked?'':'hidden')+'>Storage unavailable. Changes are temporary.</div><div id="warriors" role="main" tabindex="-1"></div>';
 root.removeAttribute("inert");
 root.removeAttribute("aria-busy");
 completeStartup();
 const host=root.querySelector("#warriors");
 host.focus();
 window.scrollTo(0,0);
 const owner=data;
 const active=()=>owner===data&&host.isConnected;
 function saveCampaign(){
  // An account campaign is a separate save. Never import over an active campaign.
  if(cloudChoice?.kind==="guest"){
   cloudChoice=null;
   cloudSyncEnabled=true;
   cloudMessage="Guest progress stays separate from this account campaign.";
  }
  save();
 }
 try{
  unmountWarriors=window.Warriors.mount(host,{
   poolFor,esc,name:name(),data:data.warriors||null,
   startView,
   modules:window.__EVALUATRIX_LEARN_MODULES__||[],
   dojo:window.__EVALUATRIX_DOJO_DATA__||null,
   hardBank:hardAptitudeBank(),
   guided:aptitude.questions,
   guideReady:w=>w===0&&aptitude.isFormulaDone(data,aptitude.topics[0]),
   lessonsBySubject:Object.fromEntries(paths.map(p=>[p.id,p.lessons.map(l=>({
    id:l.id,title:l.title,intro:l.intro||l.overview?.paragraphs?.[0]||"",
    rules:l.rules||(l.formulas?.rules||[]).map(r=>r.label+" → "+r.formula),
    traps:l.formulas?.traps||(l.mistake?[l.mistake]:[]),
    tricks:l.shortcuts?.tricks||[],
    examples:l.examples?.items||[]
   }))])),
   arcadeCatalog:window.arcade?.catalog||[],
   arcadeBest:data.best||{},
   districts:districts.map((id,i)=>({
    id,name:districtNames[i],game:gameIds[i],
    badge:!!data.badges[id],boss:!!data.boss[id]
   })),
   dailyDone:data.daily[day()]!=null,
   weekDays:Object.keys(data.days).filter(n=>n<=day()&&n>day()-7).length,
   hubXp:xp(),
   badgeCount:Object.keys(data.badges).length,
   get missed(){
    return missed().filter(q=>!data.warriorReviews[q.id]).map(q=>q.id);
   },
   tasks:{lesson:lessons.some(complete)||aptitude.topics.some(t=>aptitude.stage(data,t)===4),practice:Object.values(data.answers).filter(i=>i>=0).length>=5,
    review:data.history.some(h=>h.title==="Review"&&h.score>0),code:poolFor("python").some(correct),challenge:Object.keys(data.badges).length>0},
   save(game){if(active()){data.warriors=store.cleanWarriors(game);saveCampaign()}},
   answer(subject,id,right,seconds,choice){
    if(!active())return;
    // One attempt can count toward the course and the campaign. Log its time only once.
    const task=aptitude.questions.find(q=>q.id===id);
    if(task&&Number.isInteger(choice)&&choice>=-1&&choice<4){
     data.answers[id]=choice;
     if(right)data.earned[id]=true;
     else delete data.warriorReviews[id];
    }
    if(right&&Object.hasOwn(data.answers,id))data.warriorReviews[id]=true;
    analytics.recordQuestion(data,subject,right,Date.now(),id);
    if(!focusRunning()&&Number.isFinite(seconds)){
     for(let remaining=Math.min(3600,Math.floor(seconds));remaining>0;remaining-=30)analytics.addActive(data,subject,remaining);
    }
    data.days[day()]=true;
    saveCampaign();
   },
   finish(score,seconds){
    if(!active())return;
    analytics.recordEvent(data,"game_activity",null,{game:"warriors",score:Math.round(score)},Date.now(),Math.max(0,Math.min(86400,Math.floor(seconds||0))));
    save();
   }
  });
 }catch(error){
  console.error(error);
  host.innerHTML='<p role="alert">Could not load Games & Warriors. Reload to retry or <a href="#home">return to Home</a>.</p>';
 }
}
function render(focus=true){
 unmountWarriors?.();
 unmountWarriors=null;
 root.style.removeProperty("padding-left");
 clearInterval(timer);run=null;
 const [route,id,...params]=location.hash.slice(1).split("/");
 if(route==="warriors"||route==="games"){showWarriors();return}
 if(route==="resume"){location.replace("#lesson/"+currentLesson().id);return}
 const active=Object.keys(activeMap).find(k=>activeMap[k].split(" ").includes(route))||"home";
 document.documentElement.dataset.theme=dataTheme();
 document.documentElement.classList.toggle("large",data.large);
 gameStart=Date.now();
 const body=routeBody(route,id,params);
 const shellClass=route==="login"?" study-auth":(route==="progress"||route==="profile")?" study-profile":"";
 root.innerHTML=window.renderHeader(active,streak(),name(),!!cloudSession)+'<main tabindex="-1"><div id="warning" role="alert" '+(store.blocked?'':'hidden')+'>Storage unavailable or unreadable. Changes are temporary. Check Settings for backup recovery.</div>'+(active==="home"?body:'<article class="study'+shellClass+'">'+body+'</article>')+'</main>';
 root.removeAttribute("inert");
 root.removeAttribute("aria-busy");
 completeStartup();
 window.mountHomeScene?.(root);
 if(focus) focusMain();
}
function focusMain(){
 root.querySelector("main").focus({preventScroll:true});
 window.scrollTo(0,0);
}

const field=id=>document.getElementById(id);
function notice(message){field("notice").textContent=message}
async function authRequest(action){
 authActionBusy=true;cloudMessage="Working…";render(false);
 try{await action()}
 catch(error){const message=String(error?.message||"");cloudMessage=/^(Enter |Incorrect |Confirm |An account |Password |Too many )/.test(message)||message.includes("not configured")?message:"Could not complete that request. Check your connection and try again."}
 finally{authActionBusy=false;render(false)}
}
function replaceProgress(fn){
 try{data=fn();if(cloudSyncEnabled)save();render();notice("Learning data updated.")}
 catch(e){notice("Could not update data. "+e.message)}
}
root.addEventListener("submit",async e=>{
 if(e.target.id==="custom"){
  e.preventDefault();
  location.hash=["set",...["subject","difficulty","count","pace"].map(id=>field(id).value)].join("/");
 }
 if(e.target.id==="focus-setup"){
  e.preventDefault();
  const goal=field("focus-goal").value.trim();
  if(analytics.startFocus(data,field("focus-subject").value,goal)){
   save();activeSubject=field("focus-subject").value;render(false);
  }
 }
 if(e.target.id==="profile-edit-form"){
  e.preventDefault();
  data.name=field("profile-full-name").value.trim().slice(0,60);
  data.college=field("profile-college").value.trim().slice(0,120);
  data.department=field("profile-department").value.trim().slice(0,120);
  data.academicYear=field("profile-academic-year").value.trim().slice(0,120);
  if(profileAvatarDraft!==null)data.avatar=profileAvatarDraft;
  profileEditing=false;profileAvatarDraft=null;
  profileNotice=store.blocked?"Temporary profile changes applied.":"Profile updated.";
  save();render(false);
  return;
 }
 if(e.target.id==="auth-email-form"){
  e.preventDefault();
  const email=field("auth-email")?.value||"",password=field("auth-password")?.value||"",fullName=field("auth-name")?.value||"";
  authEmailDraft=email.trim();
  if(authMode==="signup"){
   await authRequest(async()=>{
    const res=await window.evaluatrixAuth.signUpEmail(email,password,fullName);
    if(res.session){
     await loadAccountSession(res.session);
     if(fullName.trim()&&!data.name&&!cloudChoice){data.name=fullName.trim().slice(0,60);save()}
     authMode="signin";authShowPassword=false;cloudMessage=cloudChoice?cloudMessage:"Account created and signed in.";
    }else{
     authMode="signin";authShowPassword=false;cloudMessage="Account created. Check "+authEmailDraft+" for your confirmation link before signing in.";
    }
   });
  }else{
   await authRequest(async()=>{
    const session=await window.evaluatrixAuth.signInEmail(email,password);
    authShowPassword=false;await loadAccountSession(session);cloudMessage=cloudChoice?cloudMessage:"Signed in. Account progress is synced.";
   });
  }
  return;
 }
 if(e.target.id==="auth-reset-form"){
  e.preventDefault();
  const email=field("auth-reset-email")?.value||"";
  authEmailDraft=email.trim();
  await authRequest(async()=>{
   const sentTo=await window.evaluatrixAuth.resetPassword(email);
   authMode="signin";cloudMessage="Password reset link sent to "+sentTo+". Check your inbox.";
  });
  return;
 }
 if(e.target.id==="auth-recovery-form"){
  e.preventDefault();
  const password=field("auth-new-password")?.value||"";
  await authRequest(async()=>{
   await window.evaluatrixAuth.updatePassword(password);
   authMode="signin";authShowPassword=false;cloudMessage="Password updated. Your account is ready.";
  });
  return;
 }
 if(e.target.id==="account-password-form"){
  e.preventDefault();
  const password=field("account-new-password")?.value||"";
  await authRequest(async()=>{
   await window.evaluatrixAuth.updatePassword(password);
   cloudMessage="Password updated.";
  });
  return;
 }
 if(e.target.id==="account-delete-form"){
  e.preventDefault();const confirmation=field("account-delete-confirm").value.trim();
  if(confirmation!=="DELETE"){cloudMessage="Type DELETE to confirm account deletion.";render(false);return}
  if(!confirm("Permanently delete this Evaluatrix account and its cloud progress? The copy on this device will remain."))return;
  authActionBusy=true;cloudMessage="Deleting your account…";render(false);
  try{await window.evaluatrixAuth.deleteAccount(confirmation);await window.evaluatrixAuth.clearLocalSession();switchProfile(null);cloudMessage="Your account and synced progress were deleted. This device’s copy remains."}
  catch(error){cloudMessage="Could not delete the account. Check the connection and try again."}
  finally{authActionBusy=false;render(false)}
  return;
 }
});
root.addEventListener("change",async e=>{
 const el=e.target;
 if(el.id==="topic")location.hash="interview/"+el.value;
 if(el.dataset.check){data.checks[el.dataset.check]=el.checked;save()}
 if(el.id==="profile-avatar-file"&&el.files[0]){
  const file=el.files[0];
  try{
   if(file.size>5000000||!/^image\/(png|jpeg|webp)$/.test(file.type))throw Error();
   const url=URL.createObjectURL(file);
   try{
    const img=new Image();
    img.src=url;
    await img.decode();
    const size=160,c=document.createElement("canvas");
    c.width=size;c.height=size;
    const ctx=c.getContext("2d"),minSide=Math.min(img.naturalWidth,img.naturalHeight);
    ctx.drawImage(img,(img.naturalWidth-minSide)/2,(img.naturalHeight-minSide)/2,minSide,minSide,0,0,size,size);
    let dataUrl=c.toDataURL("image/webp",0.82);
    if(!dataUrl.startsWith("data:image/webp")||dataUrl.length>46000)dataUrl=c.toDataURL("image/jpeg",0.8);
    if(dataUrl.length<=48000){profileAvatarDraft=dataUrl;profileNotice="";render(false)}
    else{profileNotice="Could not fit image; try a smaller photo.";render(false)}
   }finally{URL.revokeObjectURL(url)}
  }catch{profileNotice="Choose a PNG, JPEG, or WebP image under 5 MB.";render(false)}
  el.value="";
 }
 if(el.id==="import"&&el.files[0]){
  const file=el.files[0];
  try{
   if(file.size>2000000)throw Error();
   const obj=JSON.parse(await file.text());
   if(!Object.hasOwn(obj,"answers")||!Object.hasOwn(obj,"notes"))throw Error();
   const clean=store.validate(obj);
   if(el.isConnected&&confirm("Replace this browser’s Hub progress with this file?"))replaceProgress(()=>store.replace(clean));
  }catch{if(el.isConnected)notice("Choose a valid Evaluatrix Hub backup under 2 MB.")}
  el.value="";
 }
});
root.addEventListener("input",e=>{
 if(e.target.id==="auth-email"||e.target.id==="auth-reset-email")authEmailDraft=e.target.value;
 if(e.target.id==="draft"){data.notes[current]=e.target.value;save()}
 if(["search","filter"].includes(e.target.id)){
  const query=field("search").value.trim().toLowerCase(),level=field("filter").value;
  root.querySelectorAll(".catalog").forEach(s=>{
   const rows=[...s.querySelectorAll("[data-level]")];
   rows.forEach(r=>r.hidden=!!((level&&level!==r.dataset.level)||!(s.querySelector("h2").textContent+" "+r.textContent).toLowerCase().includes(query)));
   s.hidden=rows.every(r=>r.hidden);
  });
  field("empty").hidden=!!root.querySelector(".catalog:not([hidden])");
 }
});
root.addEventListener("pointerdown",noteInteraction,{passive:true});
root.addEventListener("keydown",noteInteraction);
root.addEventListener("input",noteInteraction);
root.addEventListener("change",noteInteraction);
root.addEventListener("focusin",noteInteraction);
root.addEventListener("scroll",noteInteraction,{capture:true,passive:true});
root.addEventListener("keydown",e=>{
 const target=e.target.closest("[data-subject-select]");
 if(target&&(e.key==="Enter"||e.key===" ")){
  e.preventDefault();selectedProfileSubject=target.dataset.subjectSelect;render(false);
  root.querySelector('.subject-legend[data-subject-select="'+selectedProfileSubject+'"]')?.focus();
 }
});
root.addEventListener("click",e=>{
 const toggleFormula=e.target.closest("[data-ap-toggle='formula']");
 if(toggleFormula){
  const card=toggleFormula.closest(".ap-card");
  const body=card?.querySelector(".ap-formula-body");
  const hint=card?.querySelector(".ap-formula-hint");
  if(body&&hint){
   const hiding=!body.hidden;
   body.hidden=hiding;
   hint.hidden=!hiding;
   toggleFormula.setAttribute("aria-pressed",String(hiding));
   toggleFormula.textContent=hiding?"Reveal formula":"Hide to test memory";
  }
  return;
 }
 const revealStep=e.target.closest("[data-ap-reveal],[data-ap-reveal-all]");
 if(revealStep){
  const board=revealStep.closest(".ap-whiteboard");
  if(!board)return;
  const total=Number(board.dataset.wbTotal)||0;
  const showAll=revealStep.hasAttribute("data-ap-reveal-all");
  const nextShown=showAll?total:Math.min(total,(Number(board.dataset.wbShown)||1)+1);
  board.dataset.wbShown=String(nextShown);
  board.querySelectorAll("[data-wb-step]").forEach((el,i)=>{el.hidden=i>=nextShown});
  const count=board.querySelector(".ap-wb-count");
  if(count)count.textContent="Step "+nextShown+" of "+total;
  if(nextShown>=total){
   const controls=board.querySelector(".ap-wb-controls");
   if(controls)controls.hidden=true;
   root.querySelector(".ap-unlock-btn")?.classList.add("is-ready");
  }
  return;
 }
 const unlockTopic=e.target.closest("[data-ap-unlock]");
 if(unlockTopic){
  const id=unlockTopic.dataset.apUnlock;
  const topic=aptitude.topics.find(t=>t.id===id);
  if(!topic)return;
  data.earned[aptitude.formulaKey(topic)]=true;
  data.days[day()]=true;
  save();
  root.querySelector(".ap-lesson").outerHTML=aptitude.lesson(data,id,0,undefined,{unlockedNow:true});
  root.querySelector(".ap-unlock-box")?.focus();
  return;
 }
 const attempt=e.target.closest("[data-ap]");
 if(attempt&&!attempt.disabled){
  const [,id]=location.hash.split("/");
  const step=attempt.dataset.step;
  const topic=aptitude.topics.find(t=>t.id===id);
  const tier=Number(step)-1;
  if(!topic||!aptitude.isFormulaDone(data,topic)||tier+1>aptitude.stage(data,topic)||!topic.questions[tier])return;
  const choice=Number(attempt.dataset.ap);
  record(topic.questions[tier],choice);
  root.querySelector(".ap-lesson").outerHTML=aptitude.lesson(data,id,step,choice);
  root.querySelector(".ap-feedback").focus();
  return;
 }
 const a=e.target.closest("a");
 if(a&&a.hash===location.hash&&a.hash){e.preventDefault();render();return}
 const subjectTarget=e.target.closest("[data-subject-select]");
 if(subjectTarget){selectedProfileSubject=subjectTarget.dataset.subjectSelect;render(false);root.querySelector('.subject-legend[data-subject-select="'+selectedProfileSubject+'"]')?.focus();return}
 const b=e.target.closest("button");
 if(!b||b.disabled)return;
 const has=k=>b.hasAttribute("data-"+k);
 if(has("profile-edit")){profileEditing=true;profileAvatarDraft=null;profileNotice="";render(false);field("profile-full-name")?.focus();return}
 if(has("profile-cancel")){profileEditing=false;profileAvatarDraft=null;profileNotice="";render(false);return}
 if(has("profile-avatar-clear")){profileAvatarDraft="";render(false);return}
 if(has("legal")){authLegalDoc=b.dataset.legal||"";render(false);return}
 if(has("legal-close")){authLegalDoc="";render(false);return}
 if(has("auth-mode")){authMode=b.dataset.authMode||"signin";authShowPassword=false;cloudMessage="";render(false);(field("auth-email")||field("auth-reset-email")||field("auth-name"))?.focus();return}
 if(has("toggle-password")){
  const input=b.previousElementSibling,val=input?.value||"";
  authShowPassword=!authShowPassword;render(false);
  const next=root.querySelector("#auth-password,#auth-new-password");
  if(next){next.value=val;next.focus()}
  return;
 }
 if(has("account-google")){authRequest(async()=>{await window.evaluatrixAuth.signInGoogle();cloudMessage="Continue with Google, then return to Evaluatrix."});return}
 if(has("account-link-google")){authRequest(async()=>{await window.evaluatrixAuth.linkGoogle();cloudMessage="Continue with Google to link it to this account."});return}
 if(has("account-signout")){clearTimeout(cloudSaveTimer);authRequest(async()=>{if(cloudSyncEnabled){const saved=await window.evaluatrixAuth.saveProgress(data,cloudSession.user.id);if(saved.conflict)cloudMessage="A newer account copy exists. Your device copy is still safe."}await window.evaluatrixAuth.signOut();switchProfile(null);authMode="signin";authShowPassword=false;profileEditing=false;profileAvatarDraft=null;cloudMessage="Signed out. Your progress remains on this device.";if(location.hash!=="#login")location.hash="login"});return}
 if(has("cloud-choice")){chooseCloudCopy(b.dataset.cloudChoice);return}
 if(has("calendar-month")){
  const current=new Date().getFullYear()*12+new Date().getMonth();
  calendarMonth=Math.max(0,Math.min(current,calendarMonth+Number(b.dataset.calendarMonth)));
  const year=Math.floor(calendarMonth/12),month=calendarMonth%12,last=new Date(year,month+1,0).getDate();
  const selectedDate=new Date(calendarSelectedDay*86400000),sameMonth=selectedDate.getUTCFullYear()===year&&selectedDate.getUTCMonth()===month;
  if(!sameMonth)calendarSelectedDay=Date.UTC(year,month,Math.min(1,last))/86400000;
  render(false);root.querySelector('[data-calendar-month="'+b.dataset.calendarMonth+'"]')?.focus();return;
 }
 if(has("calendar-day")){
  calendarSelectedDay=Number(b.dataset.calendarDay);render(false);root.querySelector('[data-calendar-day="'+calendarSelectedDay+'"]').focus();return;
 }
 if(has("analytics-range")){
  analyticsRange=Number(b.dataset.analyticsRange);
  render(false);
  return;
 }
 if(has("focus")){
  const action=b.dataset.focus;
  if(action==="pause")analytics.pauseFocus(data);
  if(action==="resume")analytics.resumeFocus(data);
  if(action==="reset")analytics.resetFocus(data);
  if(action==="break")analytics.startBreak(data);
  if(action==="rate")analytics.rateFocus(data,Number(field("focus-rating").value));
  save();render(false);return;
 }
 if(has("settings")){
  data.name=field("nickname").value.trim();data.large=field("large").checked;data.theme=field("theme").value;
  save();render();notice(store.blocked?"Temporary preferences applied.":"Preferences saved.");
 }
 if(has("export")){
  const a=document.createElement("a");a.download="evaluatrix.json";
  a.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:"application/json"}));a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),3000);
 }
 if(has("clear")&&confirm(cloudSyncEnabled?"Reset synced learning progress and drafts on this account and this device? A local backup will remain.":"Reset learning progress and drafts? A local backup will remain."))replaceProgress(()=>store.replace({}));
 if(has("restore")&&confirm("Restore the latest readable Hub backup?"))replaceProgress(store.restore);
 if(has("frame")){
  field("trace").innerHTML=trace(window.traces[location.hash.split("/")[1]],+b.dataset.frame);
  field("trace").querySelector("button:last-of-type").focus();
 }
 if(has("daily")){
  if(today!==day()){render();return}
  const i=Number(b.dataset.daily);
  data.daily[today]=i;
  record(daily,i);
  render(false);
  const status=root.querySelector(".ev-daily [role=status]");
  status.tabIndex=-1;status.focus();
 }
 if(!run)return;
 if(has("choice"))answer(Number(b.dataset.choice));
 if(has("solve"))answer(-2);
 if(has("next")){
  run.index++;run.choice=null;
  root.querySelector("article").innerHTML=quiz();
  root.querySelector("header").outerHTML=window.renderHeader(Object.keys(activeMap).find(k=>activeMap[k].split(" ").includes(location.hash.slice(1).split("/")[0]))||"practice",streak(),name(),!!cloudSession);
  focusMain();
 }
});
window.addEventListener("hashchange",()=>{
 flushActivity();activeSubject=currentSubject();activeLastTick=Date.now();render();
});
document.addEventListener("visibilitychange",()=>{
 if(document.visibilityState==="hidden"){
  if(analytics.pauseFocus(data))save();
  activeLastInteraction=0;
 }
 activeLastTick=Date.now();
});
window.addEventListener("beforeunload",()=>{
 flushActivity();
 if(analytics.pauseFocus(data))save();
});
if(analytics.tickFocus(data))save();
setInterval(()=>{
 const now=Date.now();
 if(now-activeLastTick>=15000)flushActivity(now);
 if(analytics.tickFocus(data))save();
 const clock=field("focus-clock"),active=data.analytics.focus.active;
 if(clock&&active){clock.textContent=String(Math.floor(analytics.currentRemaining(active,now)/60)).padStart(2,"0")+":"+String(analytics.currentRemaining(active,now)%60).padStart(2,"0")}
},1000);
async function bootAccount(){
 const auth=window.evaluatrixAuth;
 if(!auth?.configured){render(false);return}
 let accountBootDone=false;
 const isOAuthReturn=auth.hasAuthCallbackParams?.()||false;
 try{
  const session=await Promise.race([auth.getSession(),new Promise((_,reject)=>setTimeout(()=>reject(Error("Authentication check timed out")),isOAuthReturn?8000:4500))]);
  const callbackError=auth.consumeAuthCallback?.();
  if(callbackError&&!session){
   cloudMessage="Could not complete Google sign-in. "+callbackError;
  }else{
   await loadAccountSession(session);
  }
  if(isOAuthReturn){
   const returnHash=auth.consumeReturnHash?.();
   const targetHash=cloudChoice?"#settings":(returnHash||location.hash||"#login");
   if(targetHash&&location.hash!==targetHash){
    history.replaceState(history.state,"",location.pathname+location.search+targetHash);
   }
  }
 }
 catch{
  auth.consumeAuthCallback?.();
  cloudMessage="Account services are temporarily unavailable. You can still use the local guest profile.";
 }
 finally{accountBootDone=true}
 render(false);
 auth.client.auth.onAuthStateChange((event,session)=>{
  if(event==="PASSWORD_RECOVERY"&&session){
   setTimeout(()=>{switchProfile(session);authMode="recovery";authShowPassword=false;cloudMessage="Enter a new password to complete your reset.";if(location.hash!=="#login")location.hash="login";render(false)},0);
   return;
  }
  if(event==="SIGNED_OUT"){
   setTimeout(()=>{switchProfile(null);authMode="signin";authShowPassword=false;cloudMessage="Signed out. Your progress remains on this device.";render(false)},0);
  }else if(accountBootDone&&(event==="SIGNED_IN"||event==="TOKEN_REFRESHED"||event==="USER_UPDATED")&&session){
   setTimeout(async()=>{
    const prevUserId=cloudSession?.user?.id;
    if(authActionBusy)return;
    if(prevUserId!==session.user?.id){
     await loadAccountSession(session);
    }else{
     cloudSession=session;
     return;
    }
    render(false);
   },0);
  }
 });
}
bootAccount();
})();
