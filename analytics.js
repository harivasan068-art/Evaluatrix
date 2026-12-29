(() => {
 "use strict";
 const subjects=[
  {id:"quant",name:"Quantitative Aptitude"},
  {id:"logic",name:"Logical Reasoning"},
  {id:"python",name:"Python & Algorithms"},
  {id:"verbal",name:"Verbal Ability"},
  {id:"cs",name:"Computer Science Fundamentals"},
  {id:"ai",name:"AI/ML Fundamentals"}
 ];
 const colors=["#2864d8","#16845b","#b7791f","#c43d3d","#526179","#6d66a5"];
 const esc=s=>String(s??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
 const dayFrom=ms=>{const date=new Date(ms);return Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000};
 const today=()=>dayFrom(Date.now());
 const labelDay=n=>new Date(n*86400000).toLocaleDateString(undefined,{month:"short",day:"numeric",timeZone:"UTC"});
 const formatTime=n=>{
  const seconds=Math.max(0,Math.floor(n||0));
  return seconds<60?seconds+" sec":Math.floor(seconds/60)+" min"+(seconds%60?" "+seconds%60+" sec":"");
 };
 const emptyDay=()=>({activeSeconds:0,subjectSeconds:{},attempted:0,correct:0,focusSessions:0,lessonsCompleted:0,subjectAttempts:{},subjectCorrect:{},subjectQuizAttempts:{},subjectQuizCorrect:{}});
 const row=(data,day)=>data.analytics.days[day]||emptyDay();
 const learningDay=item=>!!(item.activeSeconds||item.attempted||item.lessonsCompleted||item.focusSessions);
 function activityStreak(data){let date=today(),count=0;if(!learningDay(row(data,date)))date--;while(learningDay(row(data,date))){count++;date--}return count}
 const sum=(data,days)=>{
  const out={seconds:0,attempted:0,correct:0,focusSessions:0,lessonsCompleted:0,subjects:Object.fromEntries(subjects.map(s=>[s.id,0])),subjectAttempts:{},subjectCorrect:{},subjectQuizAttempts:{},subjectQuizCorrect:{},days:[]};
  const end=today(),recorded=Object.keys(data.analytics.days).map(Number);
  const start=Number.isInteger(days)&&days>0?end-days+1:recorded.length?Math.min(end,Math.min(...recorded)):end+1;
  for(let day=start;day<=end;day++){
   const item=row(data,day);
   out.seconds+=item.activeSeconds;out.attempted+=item.attempted;out.correct+=item.correct;out.focusSessions+=item.focusSessions;out.lessonsCompleted+=item.lessonsCompleted;
   for(const subject of subjects){out.subjects[subject.id]+=item.subjectSeconds[subject.id]||0;out.subjectAttempts[subject.id]=(out.subjectAttempts[subject.id]||0)+(item.subjectAttempts?.[subject.id]||0);out.subjectCorrect[subject.id]=(out.subjectCorrect[subject.id]||0)+(item.subjectCorrect?.[subject.id]||0);out.subjectQuizAttempts[subject.id]=(out.subjectQuizAttempts[subject.id]||0)+(item.subjectQuizAttempts?.[subject.id]||0);out.subjectQuizCorrect[subject.id]=(out.subjectQuizCorrect[subject.id]||0)+(item.subjectQuizCorrect?.[subject.id]||0)}
   out.days.push({day,...item});
  }
  return out;
 };
 function touchDay(data,day=today()){
  data.analytics.trackingStarted??=day;
  return data.analytics.days[day]||(data.analytics.days[day]=emptyDay());
 }
 function recordEvent(data,type,subject,details={},at=Date.now(),durationSeconds=0,id){
  const event={id:id||type+"-"+at+"-"+Math.random().toString(36).slice(2,8),at,type,subject:subject||null,details,durationSeconds};
  if(data.analytics.events.some(item=>item.id===event.id))return false;
  data.analytics.events.push(event);
  if(data.analytics.events.length>12000)data.analytics.events.splice(0,data.analytics.events.length-12000);
  return true;
 }
 function addActive(data,subject,seconds,at=Date.now()){
  const amount=Math.min(30,Math.max(0,Math.floor(seconds)));
  if(!amount)return false;
  const item=touchDay(data,dayFrom(at));
  item.activeSeconds=Math.min(86400,item.activeSeconds+amount);
  if(subject&&subjects.some(s=>s.id===subject))item.subjectSeconds[subject]=Math.min(86400,(item.subjectSeconds[subject]||0)+amount);
  recordEvent(data,"active_time",subject,{source:"recent_interaction"},at,amount);
  return true;
 }
 function recordQuestion(data,subject,correct,at=Date.now(),questionId=null){
  const item=touchDay(data,dayFrom(at));
  item.attempted=Math.min(1000000,item.attempted+1);
  if(correct)item.correct=Math.min(item.attempted,item.correct+1);
  if(subject&&subjects.some(s=>s.id===subject)){item.subjectAttempts[subject]=Math.min(1000000,(item.subjectAttempts[subject]||0)+1);if(correct)item.subjectCorrect[subject]=Math.min(item.subjectAttempts[subject],(item.subjectCorrect[subject]||0)+1)}
  recordEvent(data,"question_attempt",subject,{correct:!!correct,questionId:String(questionId||"").slice(0,80)},at,0);
 }
 function recordQuiz(data,subject,details,at=Date.now(),id){
  if(!recordEvent(data,"quiz_complete",subject,details,at,0,id))return false;
  if(subject&&subjects.some(s=>s.id===subject)){
   const item=touchDay(data,dayFrom(at)),attempts=details.attempts||0,correct=Math.min(attempts,details.correct||0);
   item.subjectQuizAttempts[subject]=Math.min(1000000,(item.subjectQuizAttempts[subject]||0)+attempts);
   item.subjectQuizCorrect[subject]=Math.min(item.subjectQuizAttempts[subject],(item.subjectQuizCorrect[subject]||0)+correct);
  }
  return true;
 }
 function recordLesson(data,id,subject=null,at=Date.now()){
  if(typeof id!=="string"||!id||Object.hasOwn(data.analytics.lessons,id))return false;
  const day=dayFrom(at),item=touchDay(data,day);
  data.analytics.lessons[id]=day;item.lessonsCompleted=Math.min(1000000,item.lessonsCompleted+1);
  recordEvent(data,"lesson_complete",subject,{lessonId:id},at,0,"lesson-"+id);
  return true;
 }
 function currentRemaining(active,now=Date.now()){
  if(!active)return 0;
  if(active.runningSince===null)return active.remainingSeconds;
  return Math.max(0,active.remainingSeconds-Math.floor((now-active.runningSince)/1000));
 }
 function startFocus(data,subject,goal,now=Date.now()){
  if(data.analytics.focus.active&&data.analytics.focus.active.phase!=="complete")return false;
  data.analytics.trackingStarted??=dayFrom(now);
  data.analytics.focus.active={id:"focus-"+now+"-"+Math.random().toString(36).slice(2,8),subject,goal:goal.trim().slice(0,180),startedAt:now,remainingSeconds:1500,phase:"focus",runningSince:now};
  return true;
 }
 function pauseFocus(data,now=Date.now()){
  const active=data.analytics.focus.active;
  if(!active||active.runningSince===null||active.phase==="complete")return false;
  active.remainingSeconds=currentRemaining(active,now);active.runningSince=null;
  return true;
 }
 function resumeFocus(data,now=Date.now()){
  const active=data.analytics.focus.active;
  if(!active||active.runningSince!==null||active.phase==="complete"||active.remainingSeconds<=0)return false;
  active.runningSince=now;return true;
 }
 function resetFocus(data){
  if(!data.analytics.focus.active)return false;
  data.analytics.focus.active=null;return true;
 }
 function startBreak(data,now=Date.now()){
  const previous=data.analytics.focus.active;
  if(!previous||previous.phase!=="complete")return false;
  data.analytics.focus.active={id:previous.id,subject:previous.subject,goal:previous.goal,startedAt:previous.startedAt,remainingSeconds:300,phase:"break",runningSince:now};
  return true;
 }
 function finishFocus(data,active,now){
  const session={id:active.id,subject:active.subject,goal:active.goal,day:dayFrom(now),seconds:1500,rating:null};
  const sessions=data.analytics.focus.sessions;
  if(!sessions.some(item=>item.id===session.id)){
   sessions.push(session);if(sessions.length>500)sessions.splice(0,sessions.length-500);
   data.analytics.focus.totalSeconds=Math.min(1000000000,data.analytics.focus.totalSeconds+1500);
   data.analytics.focus.totalCompleted=Math.min(1000000,data.analytics.focus.totalCompleted+1);
   const item=touchDay(data,session.day);
   item.activeSeconds=Math.min(86400,item.activeSeconds+1500);
   item.subjectSeconds[session.subject]=Math.min(86400,(item.subjectSeconds[session.subject]||0)+1500);
   item.focusSessions=Math.min(1000000,item.focusSessions+1);
   recordEvent(data,"focus_complete",session.subject,{sessionId:session.id,goal:session.goal},now,1500,"focus-"+session.id);
  }
 }
 function tickFocus(data,now=Date.now()){
  const active=data.analytics.focus.active;
  if(!active||active.runningSince===null||active.phase==="complete"||currentRemaining(active,now)>0)return false;
  const phase=active.phase;
  active.remainingSeconds=0;active.runningSince=null;active.phase="complete";
  if(phase==="focus")finishFocus(data,active,now);
  return true;
 }
 function rateFocus(data,rating){
  const active=data.analytics.focus.active;
  if(!active||active.phase!=="complete"||!Number.isInteger(rating)||rating<1||rating>5)return false;
  const session=data.analytics.focus.sessions.find(item=>item.id===active.id);
  if(!session)return false;
  session.rating=rating;return true;
 }
 function isGameHistory(entry){
  if(entry.kind)return entry.kind==="game";
  return (window.arcade?.catalog||[]).some(game=>entry.title.startsWith(game.title+" · "));
 }
 function quizHistory(data,days){
  const after=days?today()-days+1:0;
  return data.history.filter(item=>!isGameHistory(item)&&(!days||item.date>=after)).slice(-60);
 }
 function subjectStatsList(data,range=30){
  const totals=sum(data,range===0?null:range),values=totals.subjects,total=Object.values(values).reduce((a,b)=>a+b,0),after=range?today()-range+1:0;
  const stats=subjects.map((subject,i)=>{
   const seconds=values[subject.id],attempted=totals.subjectAttempts[subject.id]||0,correct=totals.subjectCorrect[subject.id]||0;
   const quizAttempts=totals.subjectQuizAttempts[subject.id]||0,quizCorrect=totals.subjectQuizCorrect[subject.id]||0;
   const legacyLessons=Object.entries(data.analytics.lessons).filter(([id,date])=>(!range||date>=after)&&id.startsWith(subject.id+"-")).length;
   return {...subject,color:colors[i],seconds,percent:total?Math.round(seconds/total*100):0,lessons:legacyLessons,attempted,correct,accuracy:quizAttempts>=3?Math.round(quizCorrect/quizAttempts*100):null,quizAttempts};
  });
  return {stats,total,totals};
 }
 function interactiveSubjectChart(data,range=30,selected="quant"){
  const {stats,total}=subjectStatsList(data,range),radius=44,circ=2*Math.PI*radius;
  let offset=0;
  const circles=total?stats.map((subject,i)=>{
   const length=total?circ*subject.seconds/total:0,start=offset;offset+=length;
   const tooltip=subject.name+": "+formatTime(subject.seconds)+", "+subject.percent+" percent";
   return '<circle class="donut-segment'+(selected===subject.id?' is-active':'')+'" cx="60" cy="60" r="44" fill="none" stroke="'+colors[i]+'" stroke-width="'+(selected===subject.id?18:14)+'" stroke-dasharray="'+length.toFixed(2)+' '+(circ-length).toFixed(2)+'" stroke-dashoffset="'+(-start).toFixed(2)+'" transform="rotate(-90 60 60)" role="button" tabindex="0" data-subject-select="'+subject.id+'" aria-pressed="'+(selected===subject.id)+'" aria-label="'+esc(tooltip)+'"><title>'+esc(tooltip)+'</title></circle>';
  }).join(""):'<circle class="donut-track" cx="60" cy="60" r="44" fill="none" stroke-width="14" aria-hidden="true"/>';
  const legend=stats.map((subject,i)=>'<li><button class="subject-legend'+(selected===subject.id?' is-active':'')+'" type="button" data-subject-select="'+subject.id+'" aria-pressed="'+(selected===subject.id)+'"><span class="legend-dot" style="--legend:'+colors[i]+'"></span><span class="legend-copy"><span class="legend-primary"><span class="legend-name">'+esc(subject.name)+'</span><b>'+subject.percent+'% · '+formatTime(subject.seconds)+'</b></span><small>'+subject.lessons+' lessons · '+subject.attempted+' questions · Quiz accuracy: '+(subject.accuracy===null?'not enough data':subject.accuracy+'%')+'</small></span></button></li>').join("");
  return '<section class="analytics-panel subject-distribution"><h3>Subject learning time</h3><p class="chart-note">Active learning time and quiz accuracy are tracked separately.</p><div class="subject-chart"><div class="donut-stage"><svg viewBox="0 0 120 120" role="group" aria-label="Interactive subject learning time chart"><circle class="donut-well" cx="60" cy="60" r="53" aria-hidden="true"/><circle class="donut-track" cx="60" cy="60" r="44" fill="none" stroke-width="14" aria-hidden="true"/>'+circles+'<circle class="donut-hub" cx="60" cy="60" r="32" aria-hidden="true"/><text x="60" y="59" text-anchor="middle" class="donut-total">'+esc(total<60?Math.floor(total)+"s":total<3600?Math.floor(total/60)+"m":(total/3600).toFixed(1)+"h")+'</text><text x="60" y="72" text-anchor="middle" class="donut-unit">total time</text></svg></div><ul>'+legend+'</ul></div>'+(total?'':'<p class="analytics-empty">No learning activity recorded in this period yet. Start a lesson or focus session to see your distribution.</p>')+'</section>';
 }
 function selectedSubjectCard(data,range=30,selected="quant"){
  const {stats,total}=subjectStatsList(data,range);
  const s=stats.find(item=>item.id===selected)||stats[0];
  return '<section class="analytics-panel selected-subject-panel" aria-live="polite"><div class="selected-subject-head"><span class="legend-dot" style="--legend:'+s.color+'"></span><h3>'+esc(s.name)+'</h3><span class="selected-subject-share">'+(total?s.percent+'% of period':'0% share')+'</span></div><dl class="selected-subject-metrics"><div><dt>Active learning time</dt><dd>'+formatTime(s.seconds)+'</dd></div><div><dt>Lessons completed</dt><dd>'+s.lessons+'</dd></div><div><dt>Questions attempted</dt><dd>'+s.attempted+'</dd></div><div><dt>Quiz accuracy</dt><dd>'+(s.accuracy===null?'Not enough data':s.accuracy+'%')+'</dd></div></dl></section>';
 }
 function accuracyChart(data,days){
  const entries=quizHistory(data,days);
  if(!entries.length)return '<section class="analytics-panel"><h3>Quiz accuracy over time</h3><p class="analytics-empty">No quiz accuracy history is recorded yet. Complete a practice set to start this chart.</p></section>';
  const width=600,height=170,left=22,right=18,top=18,bottom=132,step=(width-left-right)/Math.max(1,entries.length-1);
  const points=entries.map((item,i)=>({x:left+i*step,y:bottom-item.score*(bottom-top)/100,item}));
  const path=points.map((p,i)=>(i?"L":"M")+p.x.toFixed(1)+" "+p.y.toFixed(1)).join(" ");
  const line=points.length>1?'<path class="accuracy-line" d="'+path+'"/>':'';
  const dots=points.map(p=>'<circle class="accuracy-point" cx="'+p.x.toFixed(1)+'" cy="'+p.y.toFixed(1)+'" r="4"><title>'+esc(labelDay(p.item.date)+": "+p.item.score+"% · "+p.item.title)+'</title></circle>').join("");
  const rows=entries.slice().reverse().slice(0,8).map(item=>'<li><time datetime="'+new Date(item.date*86400000).toISOString().slice(0,10)+'">'+esc(labelDay(item.date))+'</time><span>'+esc(item.title)+'</span><b>'+item.score+'%</b></li>').join("");
  return '<section class="analytics-panel"><h3>Quiz accuracy over time</h3><svg viewBox="0 0 '+width+' '+height+'" role="img" aria-label="Accuracy from '+entries.length+' recorded quiz results">'+
   '<line x1="'+left+'" y1="'+top+'" x2="'+(width-right)+'" y2="'+top+'" class="chart-gridline"/><line x1="'+left+'" y1="'+bottom+'" x2="'+(width-right)+'" y2="'+bottom+'" class="chart-axis"/><text x="2" y="22">100%</text><text x="2" y="136">0%</text>'+line+dots+'</svg><ol class="accuracy-list">'+rows+'</ol></section>';
 }
 function dashboard(data,info,monthValue=new Date().getFullYear()*12+new Date().getMonth(),selected=today()){
  const currentMonth=new Date().getFullYear()*12+new Date().getMonth();
  const value=Math.min(currentMonth,Math.max(0,monthValue)),year=Math.floor(value/12),month=value%12;
  const daysInMonth=new Date(year,month+1,0).getDate(),offset=(new Date(year,month,1).getDay()+6)%7;
  const dates=Array.from({length:daysInMonth},(_,i)=>dayFrom(new Date(year,month,i+1).getTime()));
  const rows=dates.map(d=>row(data,d)),activeDays=rows.filter(learningDay).length;
  const monthLessons=rows.reduce((n,r)=>n+r.lessonsCompleted,0),total=sum(data,null),cells=Array.from({length:offset},()=>'<span aria-hidden="true"></span>');
  dates.forEach((d,i)=>{const r=rows[i],level=r.activeSeconds>=3600?3:r.activeSeconds>=900?2:(r.activeSeconds||r.attempted||r.lessonsCompleted||r.focusSessions)?1:0;cells.push('<button type="button" class="calendar-day activity-level-'+level+(d===today()?' is-today':'')+(d===selected?' is-selected':'')+'" data-calendar-day="'+d+'" aria-pressed="'+(d===selected)+'" aria-label="'+esc(labelDay(d)+', '+formatTime(r.activeSeconds)+' active learning, '+r.lessonsCompleted+' lessons, '+r.attempted+' questions')+'">'+(i+1)+'</button>')});
  const detail=row(data,selected),events=data.analytics.events.filter(e=>dayFrom(e.at)===selected);
  const eventIds=new Set(events.map(e=>e.id));
  const quizCount=events.filter(e=>e.type==="quiz_complete").length+data.history.filter(h=>h.date===selected&&!isGameHistory(h)&&(!h.eventId||!eventIds.has(h.eventId))).length;
  const gameCount=events.filter(e=>e.type==="game_activity").length+data.history.filter(h=>h.date===selected&&isGameHistory(h)&&(!h.eventId||!eventIds.has(h.eventId))).length;
  const studied=[...new Set([...Object.keys(detail.subjectSeconds).filter(id=>detail.subjectSeconds[id]>0),...events.map(e=>e.subject).filter(Boolean)])];
  const selectedDate=new Date(selected*86400000).toLocaleDateString(undefined,{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'});
  return '<section class="activity-section" aria-labelledby="activity-heading"><div class="activity-heading"><div><p class="eyebrow">Your learning, in context</p><h2 id="activity-heading">Learning Activity Calendar</h2></div><a class="analytics-link" href="#progress">My analytics →</a></div><div class="calendar-summary"><div><span>Current streak</span><b>'+activityStreak(data)+' days</b></div><div><span>Total learning time</span><b>'+formatTime(total.seconds)+'</b></div><div><span>Lessons this month</span><b>'+monthLessons+'</b></div><div><span>Active days this month</span><b>'+activeDays+'</b></div></div><section class="analytics-panel learning-calendar"><header class="calendar-nav"><button type="button" data-calendar-month="-1" aria-label="Previous month">‹</button><h3>'+esc(new Date(year,month,1).toLocaleDateString(undefined,{month:'long',year:'numeric'}))+'</h3><button type="button" data-calendar-month="1" aria-label="Next month" '+(value>=currentMonth?'disabled':'')+'>›</button></header><div class="calendar-layout"><div class="calendar-main"><div class="calendar-weekdays" aria-hidden="true">'+['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(x=>'<span>'+x+'</span>').join('')+'</div><div class="calendar-grid">'+cells.join('')+'</div><div class="calendar-legend"><span>No activity</span>'+[0,1,2,3].map(i=>'<i class="activity-level-'+i+'" aria-hidden="true"></i>').join('')+'<span>High activity</span></div></div><aside class="calendar-detail" aria-live="polite"><h3>'+esc(selectedDate)+'</h3><dl><div><dt>Estimated active learning time</dt><dd>'+formatTime(detail.activeSeconds)+'</dd></div><div><dt>Lessons completed</dt><dd>'+detail.lessonsCompleted+'</dd></div><div><dt>Questions attempted</dt><dd>'+detail.attempted+'</dd></div><div><dt>Quizzes completed</dt><dd>'+quizCount+'</dd></div><div><dt>Focus sessions completed</dt><dd>'+detail.focusSessions+'</dd></div><div><dt>Subjects studied</dt><dd>'+(studied.length?studied.map(id=>subjects.find(s=>s.id===id)?.name||id).join(', '):'No subject detail recorded')+'</dd></div><div><dt>Game activity</dt><dd>'+gameCount+' sessions</dd></div></dl></aside></div></section><p class="chart-note">Activity stays in this browser. Older dates show saved daily totals; full event details begin with this update.</p></section>';
 }
 function insights(info,data){
  const out=[];
  const weak=info.subjectStats.filter(s=>s.attempted>=3&&s.accuracy<60).sort((a,b)=>a.accuracy-b.accuracy);
  if(weak.length)out.push({title:"Review "+weak[0].name,why:"Your latest saved answers are "+weak[0].accuracy+"% accurate across "+weak[0].attempted+" attempted questions." ,href:weak[0].id==="ai"?"path/ai":"path/"+weak[0].id,action:"Open this subject"});
  const next=info.nextLesson;
  if(next)out.push({title:"Continue with "+next.title,why:"This is the next incomplete lesson in your current learning paths.",href:"lesson/"+next.id,action:"Open lesson"});
  const started=data.analytics.trackingStarted;
  if(started!==null&&today()-started>=13){
   const recent=sum(data,14).subjects;
   const untouched=subjects.find(s=>recent[s.id]===0);
   if(untouched)out.push({title:"Return to "+untouched.name,why:"No study time for this subject is recorded in the last 14 days.",href:"path/"+untouched.id,action:"Choose a lesson"});
  }
  if(started!==null&&today()-started>=6){
   const activeDays=sum(data,7).days.filter(item=>item.activeSeconds>0||item.attempted>0).length;
   if(activeDays<4)out.push({title:"Build a steadier weekly rhythm",why:"Activity is recorded on "+activeDays+" of the past 7 days. Your existing weekly goal is 4 active days.",href:"focus",action:"Plan a focus session"});
  }
  if(!out.length)out.push({title:"Build a useful baseline",why:"Complete lessons and practice questions. Recommendations appear after enough activity is recorded.",href:"practice",action:"Start practice"});
  return '<section class="analytics-panel"><h3>Learning insights</h3><ul class="insights-list">'+out.slice(0,3).map(item=>'<li><strong>'+esc(item.title)+'</strong><p>'+esc(item.why)+'</p><a href="#'+item.href+'">'+esc(item.action)+' →</a></li>').join("")+'</ul></section>';
 }
 function strengths(info){
  const measured=info.subjectStats.filter(subject=>subject.attempted>=3).sort((a,b)=>b.accuracy-a.accuracy);
  if(!measured.length)return '<section class="analytics-panel"><h3>Strengths &amp; areas to improve</h3><p class="analytics-empty">Answer at least three questions in a subject to see a useful accuracy signal.</p></section>';
  const strongest=measured[0],needs=measured.filter(subject=>subject.accuracy<60).sort((a,b)=>a.accuracy-b.accuracy)[0];
  return '<section class="analytics-panel"><h3>Strengths &amp; areas to improve</h3><div class="strength-grid"><div><span>Strongest recorded subject</span><b>'+esc(strongest.name)+' · '+strongest.accuracy+'%</b><small>'+strongest.attempted+' latest answers</small></div>'+
   (needs?'<div><span>More practice may help</span><b>'+esc(needs.name)+' · '+needs.accuracy+'%</b><small>'+needs.attempted+' latest answers</small></div>':'<div><span>Improvement area</span><b>No low-accuracy subject yet</b><small>Based on subjects with at least three answers.</small></div>')+'</div></section>';
 }
 function profile(data,info,range=30,selectedSubject="quant",reviewCount=0,accountCtx=null){
  const totals=range===0?sum(data,null):sum(data,range);
  const streakDays=Number.isInteger(info.streak)?info.streak:activityStreak(data);
  const overviewCards='<section class="profile-section" aria-labelledby="overview-heading"><div class="profile-section-head"><div><p class="eyebrow">Learning overview</p><h2 id="overview-heading">Activity summary</h2></div><div class="progress-actions"><a class="cta" href="#review">Review mistakes · '+reviewCount+'</a><a class="row" href="#assessment">Placement assessment</a></div></div>'+
   '<div class="profile-overview-grid">'+
    '<div class="overview-card"><span>Total active learning time</span><strong>'+formatTime(totals.seconds)+'</strong><small>'+(totals.seconds?'Recorded from active study':'No active time recorded yet')+'</small></div>'+
    '<div class="overview-card"><span>Lessons completed</span><strong>'+info.completed+' / '+info.total+'</strong><small>'+info.completed+' of '+info.total+' lessons completed</small></div>'+
    '<div class="overview-card"><span>Questions attempted</span><strong>'+totals.attempted+'</strong><small>'+(totals.attempted?totals.correct+' answered correctly':'Try practice sets to track accuracy')+'</small></div>'+
    '<div class="overview-card"><span>Current learning streak</span><strong>'+streakDays+' '+(streakDays===1?'day':'days')+'</strong><small>'+(streakDays?'Consecutive active days':'Complete a lesson today to start')+'</small></div>'+
   '</div></section>';

  const distributionSection='<section class="profile-section" aria-labelledby="analytics-title"><div class="profile-section-head"><div><p class="eyebrow">My learning distribution</p><h2 id="analytics-title">My Learning Analytics</h2></div><div class="analytics-range" aria-label="Analytics time range">'+[[7,"7 days"],[30,"30 days"],[0,"All time"]].map(([days,label])=>'<button type="button" data-analytics-range="'+days+'" aria-pressed="'+(range===days)+'">'+label+'</button>').join("")+'</div></div>'+
   '<div class="analytics-two">'+interactiveSubjectChart(data,range,selectedSubject)+'<div class="analytics-right-col">'+selectedSubjectCard(data,range,selectedSubject)+accuracyChart(data,range||null)+'</div></div>'+
   (info.pathStats?.length?'<section class="analytics-panel topic-panel"><h3>Path completion</h3><div class="topic-progress-list">'+info.pathStats.map(item=>'<div><span>'+esc(item.name)+'</span><progress aria-label="'+esc(item.name)+' completion" max="'+item.total+'" value="'+item.completed+'"></progress><b>'+item.completed+' / '+item.total+'</b></div>').join("")+'</div></section>':'')+'</section>';

  if(!accountCtx)return overviewCards+distributionSection;
  return accountCtx.headerHtml+accountCtx.personalInfoHtml+overviewCards+distributionSection+accountCtx.accountHtml;
 }
 function focusPage(data){
  const active=data.analytics.focus.active,session=active?.phase==="complete"?data.analytics.focus.sessions.find(item=>item.id===active.id):null;
  const controls=active&&active.phase!=="complete"?'<div class="focus-timer" aria-live="polite"><span id="focus-clock">'+formatClock(currentRemaining(active))+'</span><span>'+(active.phase==="break"?"Short break":"Focus session")+'</span></div><p class="focus-goal">'+esc(active.goal||"Study session")+' · '+esc(subjects.find(s=>s.id===active.subject)?.name||active.subject)+'</p><div class="focus-controls">'+
    (active.runningSince===null?'<button class="cta" type="button" data-focus="resume">Resume</button>':'<button class="cta" type="button" data-focus="pause">Pause</button>')+'<button type="button" data-focus="reset">Reset</button></div><p class="chart-note">The timer records elapsed session time. It cannot measure concentration.</p>':
    '<form id="focus-setup" class="focus-setup"><label>Subject<select id="focus-subject">'+subjects.map(s=>'<option value="'+s.id+'">'+s.name+'</option>').join("")+'</select></label><label>Study goal<input id="focus-goal" maxlength="180" placeholder="For example: practise percentage change"></label><button class="cta" type="submit">Start 25-minute focus</button></form>'+
    (session?'<section class="focus-complete" role="status"><h2>Focus session complete</h2><p>'+esc(session.goal||"Study session")+' · '+esc(subjects.find(s=>s.id===session.subject)?.name||session.subject)+'</p>'+(session.rating?'Thank you for rating your focus.':'<label>How focused did you feel? <select id="focus-rating"><option value="">Choose a rating</option>'+[1,2,3,4,5].map(n=>'<option value="'+n+'">'+n+' / 5</option>').join("")+'</select></label><button type="button" data-focus="rate">Save rating</button>')+' <button type="button" data-focus="break">Start 5-minute break</button></section>':'');
  const sessions=data.analytics.focus.sessions.slice(-8).reverse();
  return '<h1>Focus Mode</h1><p>Use a 25-minute study block for one subject and a clear goal. A completed timer records a session, not a measurement of attention.</p><section class="focus-card">'+controls+'</section><div class="activity-stats focus-stats"><div><span>Completed today</span><b>'+row(data,today()).focusSessions+'</b></div><div><span>Completed this week</span><b>'+sum(data,7).focusSessions+'</b></div><div><span>All-time completed</span><b>'+data.analytics.focus.totalCompleted+'</b></div><div><span>Recorded timer time</span><b>'+formatTime(data.analytics.focus.totalSeconds)+'</b></div></div><section class="analytics-panel"><h2>Recent focus sessions</h2>'+(sessions.length?'<ol class="focus-history">'+sessions.map(item=>'<li><time>'+esc(labelDay(item.day))+'</time><span>'+esc(subjects.find(s=>s.id===item.subject)?.name||item.subject)+'</span><span>'+esc(item.goal||"Study session")+'</span><b>'+formatTime(item.seconds)+'</b></li>').join("")+'</ol>':'<p class="analytics-empty">No focus sessions completed yet.</p>')+'</section>';
 }
 function formatClock(seconds){return String(Math.floor(seconds/60)).padStart(2,"0")+":"+String(seconds%60).padStart(2,"0")}
 window.activityAnalytics={subjects,today,sum,addActive,recordEvent,recordQuestion,recordQuiz,recordLesson,startFocus,pauseFocus,resumeFocus,resetFocus,startBreak,tickFocus,currentRemaining,rateFocus,quizHistory,dashboard,profile,focusPage};
})();
