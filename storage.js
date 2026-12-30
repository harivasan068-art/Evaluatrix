// Hub and classic quest records stay separate. Never write over an unreadable source.
window.studyStore = (() => {
 const guestKey="evaluatrix.study.v1";
 let key=guestKey,backup=key+".backup";
 function select(userId){
  if(userId!==null&&!/^[a-zA-Z0-9_-]{1,100}$/.test(userId))throw Error("Invalid profile");
  const next=userId===null?guestKey:guestKey+".account."+userId;
  if(next!==key){key=next;backup=key+".backup";blocked=false}
  return read();
 }
 function guest(){
  try{return validate(JSON.parse(localStorage.getItem(guestKey))||{})}
  catch{return null}
 }
 const record=x=>x!==null && typeof x==="object" && !Array.isArray(x);
 const text=x=>typeof x==="string" && x.length<=3000;
 const shortText=x=>typeof x==="string" && x.length<=120;
 const safeAvatar=x=>typeof x==="string" && (x===""||(x.length<=48000 && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(x)));
 const score=n=>Number.isInteger(n)&&n>=0&&n<=100;
 const subjects=["quant","logic","python","verbal","cs","ai"];
 const count=n=>Number.isInteger(n)&&n>=0&&n<=1000000;
 const timestamp=n=>Number.isSafeInteger(n)&&n>=0;
 function cleanAnalytics(raw){
  if(raw===undefined)return {version:2,trackingStarted:null,days:{},lessons:{},events:[],focus:{sessions:[],totalSeconds:0,totalCompleted:0,active:null}};
  if(!record(raw)||![1,2].includes(raw.version)||!record(raw.days)||!record(raw.lessons)||!record(raw.focus))throw Error("Invalid analytics");
  const days={};
  const dayEntries=Object.entries(raw.days);
  if(dayEntries.length>6000)throw Error("Too many activity days");
  for(const [key,value] of dayEntries){
   if(!/^\d{1,6}$/.test(key)||!count(Number(key))||!record(value)||!record(value.subjectSeconds))throw Error("Invalid activity day");
   const subjectSeconds={};
   for(const [subject,seconds] of Object.entries(value.subjectSeconds)){
    if(!subjects.includes(subject)||!count(seconds)||seconds>86400)throw Error("Invalid subject duration");
    subjectSeconds[subject]=seconds;
   }
   const activeSeconds=value.activeSeconds??0,attempted=value.attempted??0,correct=value.correct??0,focusSessions=value.focusSessions??0,lessonsCompleted=value.lessonsCompleted??0;
   if(!count(activeSeconds)||activeSeconds>86400||!count(attempted)||!count(correct)||correct>attempted||!count(focusSessions)||!count(lessonsCompleted))throw Error("Invalid activity totals");
   const subjectCounts=field=>{
    const rawCounts=value[field]??{};
    if(!record(rawCounts)||Object.entries(rawCounts).some(([subject,n])=>!subjects.includes(subject)||!count(n)))throw Error("Invalid subject activity counts");
    return Object.fromEntries(Object.entries(rawCounts));
   };
   const subjectAttempts=subjectCounts("subjectAttempts"),subjectCorrect=subjectCounts("subjectCorrect"),subjectQuizAttempts=subjectCounts("subjectQuizAttempts"),subjectQuizCorrect=subjectCounts("subjectQuizCorrect");
   if(subjects.some(subject=>(subjectCorrect[subject]||0)>(subjectAttempts[subject]||0)||(subjectQuizCorrect[subject]||0)>(subjectQuizAttempts[subject]||0)))throw Error("Invalid subject accuracy totals");
   days[key]={activeSeconds,subjectSeconds,attempted,correct,focusSessions,lessonsCompleted,subjectAttempts,subjectCorrect,subjectQuizAttempts,subjectQuizCorrect};
  }
  const lessons={};
  const lessonEntries=Object.entries(raw.lessons);
  if(lessonEntries.length>10000||lessonEntries.some(([id,date])=>!/^[-a-zA-Z0-9_.]{1,80}$/.test(id)||id in Object.prototype||!count(date)))throw Error("Invalid lesson events");
  for(const [id,date] of lessonEntries)lessons[id]=date;
  const focus=raw.focus;
  const sessions=focus.sessions===undefined?[]:focus.sessions;
  if(!Array.isArray(sessions)||sessions.length>500||!Number.isSafeInteger(focus.totalSeconds??0)||(focus.totalSeconds??0)<0||(focus.totalSeconds??0)>1000000000||!count(focus.totalCompleted??0))throw Error("Invalid focus history");
  const ids=new Set();
  const cleanSessions=sessions.map(session=>{
   if(!record(session)||typeof session.id!=="string"||session.id.length<1||session.id.length>100||ids.has(session.id)||!subjects.includes(session.subject)||!text(session.goal)||!count(session.day)||!Number.isInteger(session.seconds)||session.seconds!==1500||!(session.rating===null||Number.isInteger(session.rating)&&session.rating>=1&&session.rating<=5))throw Error("Invalid focus session");
   ids.add(session.id);
   return {id:session.id,subject:session.subject,goal:session.goal,day:session.day,seconds:session.seconds,rating:session.rating};
  });
  let active=null;
  if(focus.active!==undefined&&focus.active!==null){
   const session=focus.active;
   if(!record(session)||typeof session.id!=="string"||session.id.length<1||session.id.length>100||!subjects.includes(session.subject)||!text(session.goal)||!timestamp(session.startedAt)||!Number.isInteger(session.remainingSeconds)||session.remainingSeconds<0||session.remainingSeconds>1500||!["focus","break","complete"].includes(session.phase)||!(session.runningSince===null||timestamp(session.runningSince))||session.phase==="complete"&&(session.remainingSeconds!==0||session.runningSince!==null))throw Error("Invalid active focus session");
   active={id:session.id,subject:session.subject,goal:session.goal,startedAt:session.startedAt,remainingSeconds:session.remainingSeconds,phase:session.phase,runningSince:session.runningSince};
  }
  const trackingStarted=raw.trackingStarted??null;
  if(!(trackingStarted===null||count(trackingStarted)))throw Error("Invalid tracking date");
  const events=raw.version===2?raw.events:[];
  if(!Array.isArray(events)||events.length>12000)throw Error("Invalid activity events");
  const eventIds=new Set();
  const cleanEvents=events.map(event=>{
   const details=event?.details??{};
   if(!record(event)||typeof event.id!=="string"||event.id.length>140||!event.id||eventIds.has(event.id)||!timestamp(event.at)||!['active_time','question_attempt','lesson_complete','quiz_complete','focus_complete','game_activity'].includes(event.type)||!(event.subject===null||subjects.includes(event.subject))||!count(event.durationSeconds??0)||event.durationSeconds>86400||!record(details)||Object.keys(details).length>8||Object.entries(details).some(([key,value])=>key.length>40||!(typeof value==="string"&&value.length<=180||typeof value==="boolean"||Number.isSafeInteger(value)&&value>=0)))throw Error("Invalid activity event");
   eventIds.add(event.id);return {id:event.id,at:event.at,type:event.type,subject:event.subject??null,durationSeconds:event.durationSeconds??0,details};
  });
  return {version:2,trackingStarted,days,lessons,events:cleanEvents,focus:{sessions:cleanSessions,totalSeconds:focus.totalSeconds??0,totalCompleted:focus.totalCompleted??0,active}};
 }
 const checks={answers:v=>Number.isInteger(v)&&v>=-2&&v<4,days:v=>v===true,notes:text,daily:v=>score(v)&&v<4,
  warriorReviews:v=>v===true,earned:v=>v===true,badges:v=>v===true,best:score,checks:v=>typeof v==="boolean",boss:v=>v===true};
 let blocked=false;
 function cleanWarriors(game){
  const id=v=>typeof v==="string"&&/^[-a-zA-Z0-9_.:]{1,140}$/.test(v)&&!(v in Object.prototype);
  const ids=values=>Array.isArray(values)&&values.length<=10000&&values.every(id);
  const entries=(map,check)=>record(map)&&Object.keys(map).length<=10000&&Object.entries(map).every(([k,v])=>id(k)&&check(v,k));
  const pair=(v,k)=>subjects.includes(k)&&Array.isArray(v)&&v.length===2&&v.every(timestamp)&&v[0]<=v[1];
  if(!record(game)||game.version!==1||!count(game.hero)||game.hero>=6||typeof game.skin!=="boolean"||
     ![game.xp,game.coins,game.potions].every(timestamp)||![game.items,game.claimed,game.mistakes].every(ids)||
     !entries(game.stars,n=>count(n)&&n<=3)||!entries(game.mastery,pair)||
     !Array.isArray(game.history)||game.history.length>1000||game.history.some(h=>!record(h)||!id(h.id)||!timestamp(h.at)||typeof h.won!=="boolean"||!count(h.score))||
     !Array.isArray(game.answers)||game.answers.length>12000||game.answers.some(a=>!record(a)||!id(a.id)||!timestamp(a.at)||typeof a.correct!=="boolean"))
    throw Error("Invalid Knowledge Warriors progress");
  const {version,hero,xp,coins,potions,items,claimed,mistakes,stars,mastery,skin}=game;
  return {version,hero,xp,coins,potions,items,claimed,mistakes,stars,mastery,skin,
   history:game.history.map(({id,at,won,score})=>({id,at,won,score})),
   answers:game.answers.map(({id,at,correct})=>({id,at,correct}))};
 }
 function validate(obj){
  if(!record(obj)||![undefined,1,2,3].includes(obj.version))throw Error("Unsupported format");
  const out={version:3};
  for(const [k,fn] of Object.entries(checks)){
   const map=obj[k]===undefined?{}:obj[k];
   if(!record(map)||Object.entries(map).some(([id,v])=>!/^[-a-zA-Z0-9_.]{1,80}$/.test(id)||id in Object.prototype||!fn(v)))throw Error("Invalid "+k);
   out[k]=map;
  }
  for(const k of ["last","name","theme","week"]){
   if(obj[k]!==undefined&&!text(obj[k]))throw Error("Invalid "+k);
   out[k]=obj[k]||"";
  }
  for(const k of ["college","department","academicYear"]){
   if(obj[k]!==undefined&&!shortText(obj[k]))throw Error("Invalid "+k);
   out[k]=obj[k]||"";
  }
  if(obj.avatar!==undefined&&!safeAvatar(obj.avatar))throw Error("Invalid avatar");
  out.avatar=obj.avatar||"";
  out.large=obj.large===true;
  out.history=obj.history===undefined?[]:obj.history;
  if(!Array.isArray(out.history)||out.history.some(h=>!record(h)||!text(h.title)||!score(h.score)||!Number.isFinite(h.seconds)||!Number.isInteger(h.date)||!Array.isArray(h.skills)||h.skills.some(x=>!score(x))||h.kind!==undefined&&!["quiz","game"].includes(h.kind)))throw Error("Invalid history");
  out.analytics=cleanAnalytics(obj.analytics);
  if(obj.warriors!==undefined)out.warriors=cleanWarriors(obj.warriors);
  return out;
 }
 function write(k,raw){
  localStorage.setItem(k,raw);
  if(localStorage.getItem(k)!==raw)throw Error("Storage check failed");
 }
 function replace(data){
  const clean=validate(data);
  const before=localStorage.getItem(key);
  if(before!==null)write(backup+"."+Date.now(),before);
  write(key,JSON.stringify(clean));
  blocked=false;
  return clean;
 }
 function read(){
  try{
   const raw=localStorage.getItem(key);
   if(raw===null)return validate({});
   const obj=JSON.parse(raw);
   const data=validate(obj);
   if(obj.version!==3||obj.analytics?.version!==2)return replace(data);
   return data;
  }catch{blocked=true;return validate({})}
 }
 function save(data){
  if(blocked)return false;
  try{write(key,JSON.stringify(data));return true}catch{blocked=true;return false}
 }
 function restore(){
  const keys=Object.keys(localStorage).filter(k=>k.startsWith(backup+".")).sort().reverse();
  for(const k of keys){
   let saved;
   try{saved=validate(JSON.parse(localStorage.getItem(k)))}catch{continue}
   return replace(saved);
  }
  throw Error("No readable backup found");
 }
 return {read,save,replace,restore,validate,select,guest,cleanWarriors,get blocked(){return blocked}};
})();
