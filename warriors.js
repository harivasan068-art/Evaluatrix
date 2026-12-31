(()=>{
"use strict"
const heroes=[
 ["Knight","Aldren","A balanced sword and shield for your first campaign.",0,0,"Thunder Strike"],
 ["Assassin","Nyx","Fast twin blades. Stronger critical hits with lighter armor.",2,-4,"Time Freeze"],
 ["Guardian","Bram","Hold the line with heavy armor and a tower shield.",-3,6,"Guardian Shield"],
 ["Mage","Lyra","Channel arcane energy into powerful ranged attacks.",4,-3,"Healing Light"],
 ["Samurai","Ren","Precise cuts grow stronger with consecutive hits.",1,1,"Knowledge Blade"],
 ["Cyber Warrior","Vega","Adaptive armor with an emergency revive circuit.",3,2,"Phoenix Recovery"]
]
const paths=["M12 2 21 6v6q-1 7-9 10-8-3-9-10V6ZM12 6v12M7 10h10","M2 2l8 4 10 15-6-4ZM22 2l-8 4L4 21l6-4Z","M4 6l8-4 8 4v10l-8 6-8-6ZM8 8l4-2 4 2v6l-4 3-4-3Z","M12 2l5 8-5 5-5-5ZM12 15v7M3 6l2 2M21 6l-2 2","M2 4q8 12 18 13M22 4Q14 16 4 17M5 14l3 6M19 14l-3 6","M3 8l9-6 9 6v8l-9 6-9-6ZM3 8l9 5 9-5M12 13v9"]
const icon=i=>'<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="'+paths[i]+'"/></svg>'
const powers=["+35 on your next hit","Add 20 seconds","Absorb 75% of the next blow","Recover 35 HP","Double the next hit","Revive once with 30 HP"]
const start=(foe,hero=0,items=[])=>({foe,max:foe,hero,items,hp:100,lock:false,right:0,total:0,combo:0,energy:0,power:null,phase:1,seconds:0})
function strike(b,right,d){
 if(b.lock||!b.foe||!b.hp)return
 b.lock=true
 b.total++
 b.combo=right?b.combo+1:0
 const owns=id=>Number(b.items.includes(id))
 const h=heroes[b.hero]
 if(right){
  b.right++
  b.energy=Math.min(5,b.energy+1)
  const base=[15,25,40][d]+h[3]+owns("sword")*2+(b.hero===4?Math.min(b.combo,6):0)
  const mult=b.combo===7?3:b.combo===3?(b.hero===1?2.5:2):1
  const damage=Math.round(base*mult)+(b.power===0?35:b.power===4?base:0)
  if([0,4].includes(b.power))b.power=null
  b.foe=Math.max(0,b.foe-damage)
  if(b.boss&&b.foe)b.phase=b.foe<=b.max/3?3:b.foe<=b.max*2/3?2:1
  return damage
 }
 const extra=b.boss&&b.phase>1
 if(extra&&b.world===1)b.energy=Math.max(0,b.energy-2)
 if(extra&&b.world===3)b.foe=Math.min(b.max,b.foe+8)
 const base=b.survival?Math.min(25,17+Math.floor(b.total/2)):b.boss?25+3*(b.phase-1)+(extra&&[0,4].includes(b.world)?4:0):20
 const damage=Math.round((base-h[4]-owns("shield")-owns("armor")*2)*(b.power===2?.25:1))
 if(b.power===2)b.power=null
 b.hp=Math.max(0,b.hp-damage)
 if(!b.hp&&b.power===5){b.hp=30;b.power=null;b.revived=true}
 return damage
}
let arenaLoad
function loadArena(){
 if(!arenaLoad)arenaLoad=new Promise((resolve,reject)=>{
  const script=document.createElement("script")
  script.src="arena.js?v=2"
  script.onload=resolve
  script.onerror=()=>{arenaLoad=null;reject()}
  document.head.append(script)
 })
 return arenaLoad
}
function soundtrack(){
 let ctx,track,current=-1
 function music(i,volume){
  if(!volume){track?.pause();return}
  if(current!==i){
   track?.pause()
   current=i
   track=new Audio("assets/warriors/cue"+i+".wav")
   track.loop=true
  }
  track.volume=volume/100
  if(track.paused)track.play().catch(()=>{})
 }
 function cue(kind,volume){
  if(!volume||!window.AudioContext)return
  ctx??=new AudioContext()
  ctx.resume().catch(()=>{})
  const notes={hit:[170,79,1250,880],hurt:[110,74,55],block:[990,1480,990],special:[440,660,880,1320,1760],win:[392,494,587,784,988,1175],lose:[330,294,220,165],level:[740,988,1480]}[kind]
  if(!notes)return
  if(kind==="hit"||kind==="block"||kind==="hurt"){
   const buffer=ctx.createBuffer(1,Math.floor(ctx.sampleRate*.2),ctx.sampleRate)
   const values=buffer.getChannelData(0)
   for(let i=0;i<values.length;i++)values[i]=(Math.random()*2-1)*(1-i/values.length)**3
   const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain()
   source.buffer=buffer;filter.type="bandpass"
   filter.frequency.value=kind==="block"?4600:kind==="hit"?2700:620
   gain.gain.value=.52*volume/100
   source.connect(filter).connect(gain).connect(ctx.destination)
   source.start()
  }
  notes.forEach((hz,i)=>{
   const osc=ctx.createOscillator(),gain=ctx.createGain()
   const t=ctx.currentTime+i*(kind==="win"||kind==="lose"?.15:.07)
   osc.type=hz<200?"triangle":"sine"
   osc.frequency.setValueAtTime(hz,t)
   if(hz<200)osc.frequency.exponentialRampToValueAtTime(40,t+.12)
   gain.gain.setValueAtTime(.12*volume/100,t)
   gain.gain.exponentialRampToValueAtTime(.0001,t+.32)
   osc.connect(gain).connect(ctx.destination)
   osc.start(t);osc.stop(t+.33)
  })
 }
 return {music,cue,stop(){track?.pause();ctx?.close()}}
}
const worlds=[
 ["Kingdom of Numbers","Quantitative Aptitude","quant","The Number Titan","Stone Sentinel","Crushing blow"],
 ["Forest of Logic","Logical Reasoning","logic","The Shadow Strategist","Thorn Warden","Energy drain"],
 ["Code Empire","Python & Algorithms","python","The Corrupted AI","Null Drone","Clock jam"],
 ["Kingdom of Words","Verbal Ability","verbal","The Silent Emperor","Ink Duelist","Life siphon"],
 ["The Final Ascension","Mixed Aptitude & Reasoning","mixed","The Knowledge Destroyer","Void Hunter","Armor breach"]
]
const worldDrills=[
 ["speed","percentage","runner"],
 ["series","memory"],
 ["python","bug","sort","sql"],
 ["grammar"],
 ["runner","percentage","series","bug"]
]
const stageMeta=[
 {key:"basics",label:"Stage 1 · Basics",name:"Basics Arena",short:"Basics",desc:"Learn core concepts and rules while playing · Beginner"},
 {key:"tricks",label:"Stage 2 · Tricks",name:"Tricks Dojo",short:"Tricks",desc:"Master speed shortcuts and mental formulas · Timed option"},
 {key:"hard",label:"Stage 3 · Main Aptitude",name:"Main Aptitude (Hard)",short:"Hard Aptitude",desc:"Harder exam-level aptitude questions · Unlocks after Basics & Tricks"},
 {key:"boss",label:"Stage 4 · Boss",name:"Boss Battle",short:"Boss",desc:"Multi-phase capstone battle across harder tiers"}
]
const ranks=["Novice","Apprentice","Bronze Warrior","Silver Warrior","Gold Warrior","Elite Knight","Master Strategist","Legendary Champion","Knowledge Emperor"]
const levels=["Beginner","Intermediate","Challenge"]
const equipment=[
 ["sword","Moonsteel sword",40,"+2 attack"],
 ["shield","Ash shield",35,"Block 1 damage"],
 ["armor","Scale armor",75,"Block 2 damage"],
 ["helmet","Sage helm",50,"+5 seconds"],
 ["artifact","Storm crystal",80,"Start with 1 energy"],
 ["skin","Rose gold finish",60,"Alternate armor tint"],
 ["potion","Healing potion",15,"Restore 25 HP once per turn"]
]
function unlocked(stars,w,m){
 if(m>=4)return true
 if(m===0)return w===0||!!stars[(w-1)+".3"]
 if(m===1)return !!stars[w+".0"]
 if(m===2)return !!stars[w+".0"]&&!!stars[w+".1"]
 return !!stars[w+".2"]
}
function formulaReady(g,w){
 if(Array.isArray(g?.claimed)&&g.claimed.includes("guide-"+w))return true
 return [0,1,2,3].some(m=>!!g?.stars?.[w+"."+m])
}
function reward(g,id,n){
 const gain=Math.max(0,n-(g.stars[id]||0))
 if(!gain)return 0
 g.stars[id]=n
 g.coins+=gain*10
 g.xp+=gain*5
 return gain*10
}
function checkNumber(value,n){
 return /^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(value.trim())&&Math.abs(Number(value)-Number(n))<1e-8
}
function dojoSubject(t){
 const id=String(t?.id||"")
 const n=Number(id.replace("trick-",""))
 if(n>=1&&n<=7)return "quant"
 if(n===8||n===9||n===12)return "logic"
 if(n===10||n===11)return "verbal"
 if(n>=13&&n<=18)return "python"
 const cat=String(t?.category||"").toLowerCase()
 if(cat.includes("quant"))return "quant"
 if(cat.includes("python")||cat.includes("dsa"))return "python"
 if(cat.includes("verbal"))return "verbal"
 return "logic"
}
function supplements(){
 const rows=[
  ["python","search","Binary search requires a sorted sequence for its usual ordering comparisons.",true,"It discards half by comparing the target with the middle value."],
  ["python","sort","Bubble sort always needs exactly n passes, even with an early stop flag.",false,"A pass with no swaps proves the sequence is sorted."],
  ["verbal","antonyms","Scarce is an antonym of abundant.",true,"Scarce means in short supply. Abundant means plentiful."],
  ["logic","seating","A sits left of B and B sits left of C in a row. C can be left of A.",false,"The order must be A, B, C."],
  ["quant","probability","Two fair independent coins land on two heads with probability 1/4.",true,"Each is heads with probability 1/2. Multiply the independent probabilities."]
 ]
 const result=rows.map(([subject,topic,prompt,truth,why])=>({subject,topic,prompt,id:"tf-"+topic,level:levels[0],correct:truth?0:1,options:["True","False"],steps:[why]}))
 const bugs=[
  ["include n in the sum","sum(range(1, n))","sum(range(1, n+1))","The stop value is excluded."],
  ["test equality","if n = 0:","if n == 0:","Use == for comparison."],
  ["append one item","a.push(n)","a.append(n)","Python lists use append."],
  ["get the last item","a[len(a)]","a[-1]","The last positive index is len(a) minus one."],
  ["return a sorted copy of a list","return a.sort()","return sorted(a)","sort mutates the list and returns None."],
  ["search for a value in a list","if a.has(n):","if n in a:","The in operator checks membership."],
  ["double every integer","[x+2 for x in a]","[x*2 for x in a]","Adding two and multiplying by two differ."],
  ["check whether a string is lowercase","if s.islower:","if s.islower():","Call the method to get its Boolean result."],
  ["remove the key k from a dictionary","del d.k","del d[k]","Use key indexing, not attribute lookup."],
  ["get the first three elements","a[:2]","a[:3]","Indices zero, one and two precede the stop index three."]
 ]
 return result.concat(bugs.map(([goal,bad,fix,why],i)=>({id:"debug-"+i,subject:"python",topic:"debug",level:levels[i%3],prompt:"Which line will "+goal+"?",code:[bad],correct:i%2,options:i%2?[bad,fix]:[fix,bad],steps:[why]})))
}
if(typeof window==="undefined"){module.exports={strike,start,unlocked,formulaReady,checkNumber,reward,stageMeta};return}
function mount(root,api){
 const {esc}=api
 const g=api.data||{version:1,hero:0,xp:0,coins:0,items:[],potions:0,stars:{},claimed:[],mistakes:[],history:[],mastery:{},skin:false,answers:[]}
 let b,q,pool,delay,impact,arena,world=0,mission=0,paused=false,remaining=0,active=0,last=0,idle=0
 const sound=soundtrack()
 const settings={quality:"auto",reduced:matchMedia("(prefers-reduced-motion: reduce)").matches,untimed:false,music:24,effects:55}
 try{
  const saved=JSON.parse(localStorage.getItem("warriors.settings"))
  for(const k of Object.keys(settings))if(typeof saved?.[k]===typeof settings[k])settings[k]=saved[k]
  if(!["auto","low","medium","high"].includes(settings.quality))settings.quality="auto"
 }catch{}
 const music=()=>sound.music(b?world+1:0,document.hidden?0:Math.min(100,Math.max(0,Number(settings.music)||0)))
 const cue=kind=>sound.cue(kind,Math.min(100,Math.max(0,Number(settings.effects)||0)))
 function scene(){
  const target=$(".w-stage,.w-preview")
  if(!target)return
  arena?.dispose()
  arena=null
  target.textContent="Preparing arena…"
  loadArena().then(()=>{
   if(!target.isConnected||!target.textContent)return
   target.replaceChildren()
   arena=window.createArena(target,{hero:g.hero,world,mission:b?mission:-1,enemy:b?.boss?3:mission%3,preview:!b,quality:settings.quality,reduced:settings.reduced,skin:g.skin})
  }).catch(()=>{target.textContent="Arena unavailable. Use Settings to retry."})
 }
 function options(){
  paused=true
  const dialog=document.createElement("dialog")
  dialog.innerHTML=`<h2>${b?"Paused":"Settings"}</h2><label>Graphics<select name="quality">${["auto","low","medium","high"].map(v=>'<option '+(settings.quality===v?"selected":"")+'>'+v+'</option>').join("")}</select></label>
  ${["reduced","untimed","music","effects"].map((k,i)=>'<label>'+["Reduced motion","Untimed learning","Music volume","Effects volume"][i]+'<input name="'+k+'" '+(i<2?'type="checkbox" '+(settings[k]?"checked":""):'type="range" value="'+Number(settings[k])+'"')+'></label>').join("")}
  ${btn("resume",b?"Resume":"Done","w-main")}${b?btn("exit","Leave battle"):""}`
  root.append(dialog)
  dialog.oninput=e=>{
   const el=e.target
   settings[el.name]=el.type==="checkbox"?el.checked:el.type==="range"?+el.value:el.value
   music()
   try{localStorage.setItem("warriors.settings",JSON.stringify(settings))}catch{}
  }
  dialog.onclose=()=>{
   dialog.remove()
   paused=false
   last=idle=performance.now()
   if(root.isConnected&&!b?.lock){scene();if(b)tools()}
  }
  dialog.showModal()
 }
 const untimed=()=>settings.untimed||mission===0||mission===1||mission===4
 function tools(){
  const h=g.hero
  $(".w-tools").innerHTML=btn("power",heroes[h][5]+" · "+(b.power!==null?"Armed":b.energy===5?"Use now":b.energy+"/5"),"",b.power!==null||b.energy<5||h===5&&b.revived||h===1&&untimed()?"disabled":"")+
   btn("heal","Potion ×"+g.potions,"",!g.potions||b.hp===100||b.drank?"disabled":"")
 }
 function power(){
  if(!b||b.lock||b.energy<5||b.power!==null)return
  b.energy=0
  if(g.hero===1)remaining+=20
  else if(g.hero===3)b.hp=Math.min(100,b.hp+35)
  else b.power=g.hero
  cue("special");hud();tools()
 }
 function tick(){
  const now=performance.now(),dt=Math.min(.5,(now-last)/1000)
  last=now
  if(!b||b.lock||paused||document.hidden||!$(".w-clock"))return
  if(now-idle<30000&&document.hasFocus())active+=dt
  if(!untimed())remaining-=dt
  $(".w-clock").textContent=untimed()?"Untimed":Math.ceil(Math.max(0,remaining))+" s"
  if(remaining<=0&&!untimed())answer(-1)
 }
 const timer=setInterval(tick,100)
 const activity=()=>{idle=performance.now()}
 function visibility(){
  if(document.hidden&&b&&!paused&&!b.lock)options()
  if(document.hidden)sound.music(0,0)
 }
 root.addEventListener("keydown",activity)
 root.addEventListener("pointerdown",activity)
 document.addEventListener("visibilitychange",visibility)

 const $=s=>root.querySelector(s)
 const btn=(id,label,cls="",attrs="")=>`<button type="button" class="${cls}" data-w="${id}" ${attrs}>${label}</button>`

 // Index concepts & speed tricks from learning-modules, lessons, and dojo-tricks
 const moduleMap=new Map((api.modules||[]).map(m=>[m.id,m]))
 const lessonMap=new Map()
 for(const [subj,arr] of Object.entries(api.lessonsBySubject||{})){
  for(const l of arr)lessonMap.set(l.id,{...l,subject:subj})
 }
 const dojoTricks=(api.dojo?.tricks||[]).filter(t=>t?.drill&&Array.isArray(t.drill.options)&&t.drill.options.length===4&&Number.isInteger(t.drill.correct))
 const dojoBySubject={quant:[],logic:[],python:[],verbal:[]}
 for(const t of dojoTricks){
  const subj=dojoSubject(t)
  dojoBySubject[subj].push(t)
 }
 function inferModuleId(item){
  if(moduleMap.has(item.topic)||lessonMap.has(item.topic))return item.topic
  const text=String(item.prompt||"").toLowerCase()
  if(item.subject==="quant"){
   if(/probab|dice|coin|card|marble|ball|bag|permut|combin|arrange/.test(text))return "permutations-probability"
   if(/profit|loss|discount|marked price|cost price|selling price|\bcp\b|\bsp\b|\bmp\b/.test(text))return "profit-loss-discount"
   if(/simple interest|compound interest|principal|annum|\bsi\b|\bci\b/.test(text))return "simple-compound-interest"
   if(/train|boat|stream|upstream|downstream|speed|km\/hr|km\/h|m\/s/.test(text))return "time-speed-distance"
   if(/pipe|cistern|fill|empty|work|workers|finish the job|alone in/.test(text))return "time-and-work"
   if(/average|\bage\b|ages|years ago|mixture|alligat|water and milk/.test(text))return "averages-ages-mixtures"
   if(/ratio|proportion|partner|share|divide.*in/.test(text))return "ratio-proportion"
   if(/hcf|lcm|remainder|unit digit|divisib|prime|factor|trailing/.test(text))return "number-system"
   if(/percent|%|salary|population|increase|decrease/.test(text))return "percentages"
   if(/series|table|chart|graph|data|bar/.test(text))return "di-and-series"
  }
  if(item.subject==="logic"){
   if(/blood|father|mother|sister|brother|uncle|aunt|son|daughter/.test(text))return "logic-4"
   if(/north|south|east|west|shadow|facing|direction|left|right/.test(text))return "logic-4"
   if(/seat|row|rank|front|back|adjacent|neighbour/.test(text))return "logic-seating"
   if(/venn|syllog|all .* are|some .* are|no .* are/.test(text))return "logic-venn"
   if(/clock|angle|calendar|day of|monday|tuesday|leap year/.test(text))return "logic-calendar"
   if(/series|continue|analog|code|letter|alphabet/.test(text))return "logic-alphabet"
  }
  if(item.subject==="verbal"){
   if(/email|subject line|interview|meeting/.test(text))return "verbal-email"
   if(/order|arrange|passage|paragraph|synonym|antonym/.test(text))return "verbal-reading"
   if(/yesterday|tomorrow|tense|has |have |did |was |were /.test(text))return "verbal-tense"
   if(/noun|verb|adjective|adverb|article|preposition/.test(text))return "verbal-grammar"
  }
  if(item.subject==="python"){
   if(/search|sort|binary|stack|queue|big o|o\(n\)/.test(text))return "python-interviews"
   if(/class|object|self|__init__|inherit|method/.test(text))return "python-objects"
   if(/file|open|try|except|error|with /.test(text))return "python-files"
   if(/def |return|recurs/.test(text))return "python-functions"
   if(/list|tuple|set|dict|key|append|extend/.test(text))return "python-collections"
   if(/for |while |range|loop|string/.test(text))return "python-loops"
  }
  return null
 }
 function inferDojoTrick(item){
  const text=String(item.prompt||"").toLowerCase()
  const matchers=[
   ["trick-1",/profit|loss|gain|cost price|selling price|notebooks|pens/],
   ["trick-2",/successive|increases by|decreases by|net %/],
   ["trick-3",/unit digit|last digit|\^/],
   ["trick-4",/hcf|greatest number dividing|same remainder/],
   ["trick-5",/dice|sum of \d|two dice/],
   ["trick-6",/workers|men.*days|wall in/],
   ["trick-7",/cube|a\^3|b\^3/],
   ["trick-8",/coded as|alphabet|letter position|ejoty/],
   ["trick-9",/shadow|morning|evening|sunrise|sunset|north|south|east|west/],
   ["trick-10",/neither|either|each of|singular/],
   ["trick-11",/synonym|antonym|root|prefix|suffix|phile|ology/],
   ["trick-12",/series|next number|\d+,\s*\d+,\s*\d+/],
   ["trick-13",/round\(/],
   ["trick-14",/\bwith\b|__enter__|__exit__|context manager/],
   ["trick-15",/bitwise|<<|>>|\^|~|&|\|/],
   ["trick-16",/hash|__eq__|__hash__|dict key|set/],
   ["trick-17",/stair|fibonacci|ways to climb/],
   ["trick-18",/lookup|o\(1\)|o\(n\)|membership/]
  ]
  for(const [id,re] of matchers){
   if(re.test(text)){
    const found=dojoTricks.find(t=>t.id===id)
    if(found)return {title:found.title,formula:found.formula||"",summary:found.summary||"",example:found.example||""}
   }
  }
  return null
 }
 function conceptFor(item){
  const resolved=inferModuleId(item)
  const mod=resolved?moduleMap.get(resolved):null
  if(mod){
   return {
    title:mod.title,
    analogy:mod.overview?.analogyTitle||"",
    summary:mod.overview?.paragraphs?.[0]||"",
    rule:mod.formulas?.rules?.[0]?mod.formulas.rules[0].label+" → "+mod.formulas.rules[0].formula:"",
    trap:mod.formulas?.traps?.[0]||""
   }
  }
  const les=resolved?lessonMap.get(resolved):null
  if(les){
   return {
    title:les.title,
    analogy:"",
    summary:les.intro||"",
    rule:les.rules?.[0]||"",
    trap:les.traps?.[0]||""
   }
  }
  if(item.hint){
   return {title:"Quick Concept Hint",analogy:"",summary:item.hint,rule:"",trap:""}
  }
  return null
 }
 function trickFor(item,stepIndex=0){
  if(item.guide)return {title:item.guide.title,summary:item.guide.trick,formula:item.guide.formula,example:item.guide.example.join(" ")}
  if(item.trick)return item.trick
  const dojoHit=inferDojoTrick(item)
  if(dojoHit)return dojoHit
  const resolved=inferModuleId(item)
  const mod=resolved?moduleMap.get(resolved):null
  if(mod?.shortcuts?.tricks?.length){
   const t=mod.shortcuts.tricks[stepIndex%mod.shortcuts.tricks.length]
   return {title:t.title,formula:"",summary:t.detail,example:t.example}
  }
  const les=resolved?lessonMap.get(resolved):null
  if(les?.tricks?.length){
   const t=les.tricks[stepIndex%les.tricks.length]
   return {title:t.title,formula:"",summary:t.detail,example:t.example}
  }
  if(item.hint){
   return {title:"Quick Method",formula:"",summary:item.hint,example:""}
  }
  return null
 }
 const dojoQuestions=dojoTricks.map(t=>{
  const subj=dojoSubject(t)
  return {
   id:"dojo-"+t.id,
   subject:subj,
   topic:t.category.toLowerCase().replace(/[^a-z0-9]+/g,"-"),
   level:"Intermediate",
   kind:"trick",
   prompt:t.drill.prompt,
   options:t.drill.options,
   correct:t.drill.correct,
   steps:[t.drill.explanation],
   trick:{title:t.title,formula:t.formula||"",summary:t.summary||"",example:t.example||""}
  }
 })
 const hardBank=Array.isArray(api.hardBank)?api.hardBank:[]
 const arcadeCatalog=Array.isArray(api.arcadeCatalog)?api.arcadeCatalog:[]
 const arcadeBest=api.arcadeBest||{}

 function drillCard(game){
  const best=Object.hasOwn(arcadeBest,game.id)?"Best "+arcadeBest[game.id]+"/100":"Play →"
  return `<a class="w-drill" href="#game/${esc(game.id)}"><strong>${esc(game.title)}</strong><small>${esc(game.description)}</small><span>${esc(best)}</span></a>`
 }
 function drillsSection(ids,heading="Quick Skill Drills & Mini-Games",note=""){
  const items=ids?arcadeCatalog.filter(x=>ids.includes(x.id)):arcadeCatalog
  if(!items.length)return ""
  return `<section class="w-drills-panel"><div class="w-drills-head"><h2>${esc(heading)}</h2>${note?'<p>'+esc(note)+'</p>':''}</div><div class="w-drills-grid">${items.map(drillCard).join("")}</div>${!ids?'<div class="w-classic-row"><a class="w-classic-link" href="quest.html">Classic Metropolis · Speed tricks, ciphers &amp; timed arenas →</a></div>':''}</section>`
 }

 function page(content){
  arena?.dispose();arena=null
  root.innerHTML=`<header><a href="#home">← Evaluatrix</a><strong>Games &amp; Warriors</strong><span>Lv. ${1+Math.floor(g.xp/100)} · ${g.coins} coins</span>${btn("map","Campaign")}${btn("settings","Settings")}</header>`+content
  window.scrollTo(0,0)
  const title=$("h1,h2")
  if(title){title.tabIndex=-1;title.focus({preventScroll:true})}
 }
 const clears=()=>Object.keys(g.stars).filter(id=>/^[0-4]\.[0-3]$/.test(id)).length
 const available=i=>i<3||clears()>=[1,3,5][i-3]
 const wins=(i)=>[0,1,2,3].reduce((n,m)=>n+(g.stars[i+"."+m]||0),0)
 const hardCleared=()=>[0,1,2,3,4].filter(w=>!!g.stars[w+".2"]).length
 const basicsDone=()=>[0,1,2,3,4].filter(w=>!!g.stars[w+".0"]).length
 const tricksDone=()=>[0,1,2,3,4].filter(w=>!!g.stars[w+".1"]).length
 const isForgeDone=w=>formulaReady(g,w)||!!api.guideReady?.(w)
 const forgeDone=()=>[0,1,2,3,4].filter(isForgeDone).length

 function forgeCards(w){
  const subj=worlds[w][2]
  if(w===0&&guided.length){
   const seen=new Set(),picks=[]
   for(const q of guided){
    const guide=q.guide
    if(!guide||seen.has(guide.id))continue
    seen.add(guide.id)
    picks.push({title:guide.title,concept:guide.concept,formula:guide.formula,trick:guide.trick,example:guide.example.join(" "),trap:guide.trap})
    if(picks.length===4)break
   }
   return picks
  }
  const picked=dojoTricks.filter(t=>w===4||dojoSubject(t)===subj).slice(0,w===4?4:3).map(t=>({
   title:t.title,concept:t.summary||"",formula:t.formula||"",trick:t.summary||"",example:t.example||"",trap:""
  }))
  const les=(api.lessonsBySubject?.[subj]||[]).slice(0,Math.max(1,4-picked.length))
  for(const l of les){
   if(picked.length>=4)break
   picked.push({title:l.title,concept:l.intro||"",formula:l.rules?.[0]||"",trick:l.tricks?.[0]?.detail||"",example:l.tricks?.[0]?.example||"",trap:l.traps?.[0]||""})
  }
  return picked.length?picked:[{title:worlds[w][1],concept:"Review the core rules and shortcuts for "+worlds[w][1]+" before entering battle.",formula:"Rule → Shortcut → Practice → Mastery",trick:"Read carefully and eliminate wrong options first.",example:"",trap:""}]
 }

 function forge(){
  b=null;music()
  const w=worlds[world]
  const done=isForgeDone(world)
  const cards=forgeCards(world)
  page(`<section class="w-menu w-forge"><small class="w-forge-kicker">Step 0 · Unlock Key for ${esc(w[0])}</small>
  <h1>Formula &amp; Tricks Scroll</h1>
  <p>Master these formulas and speed shortcuts first. Completing this scroll unlocks <strong>Basics Arena</strong> so every battle feels solvable!</p>
  <div class="w-forge-grid">${cards.map((c,i)=>`<article class="w-forge-card">
   <span class="w-forge-num">Secret ${i+1}</span>
   <h2>${esc(c.title)}</h2>
   ${c.formula?'<p class="w-formula"><code>'+esc(c.formula)+'</code></p>':""}
   ${c.trick?'<p><b>Shortcut:</b> '+esc(c.trick)+'</p>':c.concept?'<p>'+esc(c.concept)+'</p>':""}
   <details><summary>Worked example &amp; watch-out</summary>${c.example?'<p><b>Example:</b> '+esc(c.example)+'</p>':""}${c.trap?'<p class="w-trap"><b>Watch out:</b> '+esc(c.trap)+'</p>':""}</details>
  </article>`).join("")}</div>
  <div class="w-forge-actions">
   ${done?'<p class="w-unlock-note">Formula &amp; Tricks complete! <strong>Basics Arena</strong> is unlocked.</p>'+btn("play-0","Enter Basics Arena","w-main"):btn("unlock-forge","I learned Formula & Tricks — Unlock Basics →","w-main")}
   ${btn("menu","Back to "+esc(w[0]))}
  </div>${world===0?'<p class="w-forge-link"><a href="#aptitude">Open all 28 interactive Formula &amp; Tricks lessons →</a></p>':""}</section>`)
 }

 function select(){
  b=null;world=0
  const h=heroes[g.hero]
  const pathStrip=`<div class="w-journey-strip" aria-label="Learning progression">
    <div><strong>1. Formula &amp; Tricks</strong><small>Unlock key · Learn secrets first</small><span>${forgeDone()}/5 kingdoms</span></div>
    <div><strong>2. Basics Arena</strong><small>Opens after Formula &amp; Tricks</small><span>${basicsDone()}/5 kingdoms</span></div>
    <div><strong>3. Tricks Dojo</strong><small>Apply speed shortcuts</small><span>${tricksDone()}/5 kingdoms</span></div>
    <div><strong>4. Hard Aptitude</strong><small>Exam mastery &amp; boss</small><span>${hardCleared()}/5 kingdoms</span></div>
  </div>`
  page(`<section class="w-select"><div class="w-preview">${icon(g.hero)}</div><article><small>Games · Formula-First Method</small><h1>Choose your warrior</h1>
  <p>A unique way to master aptitude: unlock <strong>Basics</strong> by learning the <strong>Formula &amp; Tricks</strong> first, sharpen speed in Tricks Dojo, then conquer Hard Aptitude &amp; Bosses. <a href="#aptitude">Explore all 28 topics</a></p>
  <div class="w-roster">${heroes.map(([name],i)=>btn("hero-"+i,icon(i)+name+(available(i)?"":" · "+[1,3,5][i-3]+(i===3?" clear":" clears")),"",(available(i)?"":"disabled ")+'aria-pressed="'+(i===g.hero)+'"')).join("")}</div>
  <h2>${h[1]}</h2><p>${h[2]}</p><div class="w-stats"><span>100 HP</span><span>${15+h[3]} Attack</span><span>${10+h[4]} Defense</span><span>${hardBank.length+guided.filter(x=>x.hard).length} Hard Aptitude Qs</span></div><p>${h[5]} · ${powers[g.hero]}</p>
  <div class="w-cta-row">${btn("map","Enter campaign","w-main")}${btn("quests","Quests & Mastery")}${btn("shop","Armory")}</div></article></section>
  <div class="w-hub-below">${pathStrip}${drillsSection(null,"Quick Skill Drills & Arcade","Practice fast calculations, series, coding, SQL, and grammar right alongside your campaign.")}</div>`)
  scene()
 }
 const guided=api.guided||[]
 const catalog=worlds.slice(0,4).flatMap(([, ,subject])=>api.poolFor(subject).map(item=>({...item,subject,topic:item.topic||subject+"-general",id:String(item.id),level:item.level||levels[0]}))).concat(supplements(),dojoQuestions,hardBank,guided)
 const card=(id,title,info,disabled=false,badge="")=>btn(id,(badge?'<em class="w-badge">'+esc(badge)+'</em>':'')+"<strong>"+esc(title)+"</strong><small>"+esc(info)+"</small>","",disabled?"disabled":"")

 function map(){
  b=null;music()
  page(`<section class="w-map"><h1>Choose a kingdom</h1><p>Unique 4-stage unlock path: <strong>Formula &amp; Tricks</strong> → <strong>Basics</strong> → <strong>Tricks</strong> → <strong>Hard Aptitude &amp; Boss</strong>.</p><div class="w-regions">${worlds.map(([name,subject],i)=>{
   const open=unlocked(g.stars,i,0)
   const stepDone=[0,1,2,3].filter(m=>!!g.stars[i+"."+m]).length
   return btn("region-"+i,icon(i)+"<strong>"+name+"</strong><small>"+subject+"</small><span>"+(open?(g.stars[i+".3"]?"Cleared · ":"")+stepDone+"/4 stages · "+wins(i)+"/12 ★":"Locked")+"</span>","",open?"":"disabled")
  }).join("")}</div>
  <div class="w-map-actions">${btn("select","Warrior & Skill Drills")}${btn("quests","Learning quests")}${btn("shop","Armory")}</div>
  ${drillsSection(null,"Skill Drills & Classic Arcade","Jump into any quick drill game without leaving the hub.")}</section>`)
 }
 const missionNames=()=>["Basics Arena","Tricks Dojo","Main Aptitude (Hard)","Boss Battle","Training Ground","Mistake Revenge","Daily Quest","Weekly Challenge"]
 const health=()=>[100,130,230,400+world*25,100,120,150,280][mission]
 function key(){
  const now=new Date()
  const day=Math.floor(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000)
  return mission>=6?"event."+mission+"."+(mission===6?day:Math.floor((day+3)/7)):world+"."+mission
 }
 function enemy(){
  if(b.boss)return worlds[world][3]
  if(mission===0)return "Novice "+worlds[world][4]
  if(mission===1)return "Trickster "+worlds[world][4]
  if(mission===2)return "Elite "+worlds[world][4]
  return ["","Swift ","Elite "][mission%3]+worlds[world][4]
 }
 function progressBar(w){
  const fDone=isForgeDone(w)
  const forgeItem=`<li class="${fDone?"is-done":"is-open"}"><span>${fDone?"✓":"★"}</span><strong>Formula &amp; Tricks</strong><small>${fDone?"Ready":"Start here"}</small></li>`
  return `<ol class="w-path-bar is-five" aria-label="Kingdom mastery path">${forgeItem}${stageMeta.map((s,i)=>{
   const done=!!g.stars[w+"."+i]
   const open=unlocked(g.stars,w,i)&&(i>0||fDone)
   const cls=done?"is-done":open?"is-open":"is-locked"
   return `<li class="${cls}"><span>${done?"✓":i+1}</span><strong>${esc(s.short)}</strong><small>${done?"★".repeat(g.stars[w+"."+i]):open?"Ready":"Locked"}</small></li>`
  }).join("")}</ol>`
 }
 function menu(){
  b=null;music()
  const w=worlds[world]
  const fDone=isForgeDone(world)
  const forgeBanner=`<section class="w-forge-banner ${fDone?"is-done":""}">
   <div><small>${fDone?"Step 0 · Mastered":"Step 0 · Start Here (Unlock Key)"}</small>
   <strong>${fDone?"Formula &amp; Tricks ready — Basics Arena is unlocked":"Learn Formula &amp; Tricks to unlock Basics Arena"}</strong>
   <p>${fDone?"Review your shortcuts anytime before challenging harder stages.":"Learn the key formulas, shortcuts and worked examples first so every question feels exciting and solvable."}</p></div>
   ${btn("forge",fDone?"Review Scroll":"Study Formula & Tricks →",fDone?"":"w-main")}
  </section>`
  const details=[
   "100 HP · Untimed · Concept cards & core rules",
   "130 HP · Untimed · Apply shortcuts",
   "230 HP · Harder aptitude questions · "+(unlocked(g.stars,world,2)?"Ready":"Complete Basics & Tricks first"),
   w[3]+" · Multi-phase · "+w[5],
   "Untimed · Warm up basics & tricks",
   "All subjects · Missed questions",
   "Mixed · 150 HP",
   "Mixed · Harder aptitude"
  ]
  const badges=["Step 1 · Learn","Step 2 · Shortcuts","Step 3 · Harder","Step 4 · Capstone","Warm-up","Review","Daily","Weekly"]
  const lockMsg=[
   fDone?"Clear the previous kingdom's boss":"Learn Formula & Tricks first",
   "Complete Basics Arena first",
   "Complete Basics & Tricks first",
   "Complete Main Aptitude (Hard) first"
  ]
  page(`<section class="w-menu"><h1>${w[0]}</h1><p>${w[1]} · ${wins(world)}/12 stars</p>
  ${progressBar(world)}
  ${forgeBanner}
  <h2>Core Mastery Path</h2>
  <div class="w-grid">${[0,1,2,3].map(i=>{
   const open=unlocked(g.stars,world,i)&&(i>0||fDone)
   return card("play-"+i,missionNames()[i],open?details[i]+" "+("★".repeat(g.stars[world+"."+i]||0)):lockMsg[i],!open,badges[i])
  }).join("")}</div>
  <h2>Practice &amp; Challenges</h2>
  <div class="w-grid">${[4,5,6,7].map(i=>card("play-"+i,missionNames()[i],i===7&&!unlocked(g.stars,world,2)?lockMsg[2]:details[i],i===7&&!unlocked(g.stars,world,2),badges[i])).join("")}</div>
  <div class="w-map-actions">${btn("map","World map")}${btn("shop","Armory")}${btn("quests","Quests")}</div>
  ${drillsSection(worldDrills[world],"Related Skill Drills for "+w[0],"Sharpen this kingdom's speed with short arcade mini-games.")}</section>`)
 }
 function shop(){
  b=null;music()
  page(`<section class="w-menu"><h1>Armory</h1><p>Gear equips on purchase. You have ${g.potions} potions.</p><div class="w-grid">${equipment.map(([item,name,cost,info],i)=>{
   const owned=g.items.includes(item)
   return card("buy-"+i,name,info+" · "+(owned?item==="skin"?(g.skin?"Remove":"Wear"):"Equipped":cost+" coins"),owned?item!=="skin":g.coins<cost)
  }).join("")}</div>${btn("map","World map")}</section>`)
 }
 function buy(i){
  const [item,,cost]=equipment[i]
  if(g.items.includes(item)){if(item==="skin")g.skin=!g.skin}
  else if(g.coins>=cost){
   g.coins-=cost
   if(item==="potion")g.potions++
   else g.items.push(item)
   if(item==="skin")g.skin=true
  }
  api.save(g);shop()
 }
 function play(){
  if(mission===0&&!isForgeDone(world)){forge();return}
  if(mission<4&&!unlocked(g.stars,world,mission))return
  if(mission===7&&!unlocked(g.stars,world,2))return
  b=start(health(),g.hero,g.items)
  b.energy=+g.items.includes("artifact")
  b.survival=mission===2&&world!==1&&world!==2
  b.world=world;b.id=key();b.boss=mission===3;b.startXP=g.xp
  const missed=new Set([...g.mistakes,...api.missed.map(String)])
  const subj=worlds[world][2]
  if(mission===5){
   b.bank=catalog.filter(x=>missed.has(x.id))
  }else if(world===0&&mission<2&&guided.length){
   b.bank=guided.filter(x=>x.tier===mission)
   const cleared=new Set(g.answers.filter(a=>a.correct).map(a=>a.id))
   b.bank.sort((a,z)=>Number(cleared.has(a.id))-Number(cleared.has(z.id)))
  }else if(mission===4||mission===6){
   b.bank=catalog.filter(x=>(mission===6||world===4||x.subject===subj)&&!x.hard&&x.level==="Beginner")
  }else if(mission===7||world===4){
   b.bank=catalog.filter(x=>mission===0?x.level==="Beginner":mission===1?x.level==="Intermediate":mission===2?x.hard||x.level==="Challenge":x.level!=="Beginner")
  }else if(mission===0){
   // Stage 1: Basics — Beginner questions & concept fundamentals (no hard Level-2)
   const basics=catalog.filter(x=>x.subject===subj&&!x.hard&&x.kind!=="trick"&&x.level==="Beginner")
   b.bank=basics.length?basics:catalog.filter(x=>x.subject===subj&&!x.hard)
  }else if(mission===1){
   // Stage 2: Tricks — Dojo trick drills first, supplemented by module shortcut questions
   const drills=catalog.filter(x=>x.subject===subj&&x.kind==="trick")
   const withTricks=catalog.filter(x=>x.subject===subj&&!x.hard&&x.kind!=="trick"&&(moduleMap.has(x.topic)||lessonMap.has(x.topic)))
   b.bank=[...drills,...withTricks.filter(x=>x.level!=="Challenge")]
   if(!b.bank.length)b.bank=catalog.filter(x=>x.subject===subj&&!x.hard)
  }else if(mission===2){
   // Stage 3: Main Aptitude (Hard) — Level-2 harder aptitude & Challenge/Intermediate
   const harder=catalog.filter(x=>x.subject===subj&&(x.hard||x.level==="Challenge"||(world===2&&x.topic==="debug")))
   const fallback=catalog.filter(x=>x.subject===subj&&x.level==="Intermediate")
   b.bank=harder.length?harder:fallback.length?fallback:catalog.filter(x=>x.subject===subj)
  }else{
   // Stage 4: Grand Boss — escalating across Intermediate, Challenge, and Hard Level-2
   b.bank=catalog.filter(x=>x.subject===subj&&(x.hard||x.level!=="Beginner"))
   if(!b.bank.length)b.bank=catalog.filter(x=>x.subject===subj)
  }
  if(mission===5&&b.bank.length)b.max=b.foe=Math.min(120,15*b.bank.length)
  if(!b.bank.length){
   b=null
   page('<section class="w-menu"><h1>No mistakes to review</h1><p>Missed questions will appear here after practice.</p>'+btn("menu","Back to missions")+'</section>')
   return
  }
  pool=[];music();next()
 }
 function draw(){
  if(!pool.length)pool=[...b.bank]
  if(world===0&&mission<2&&guided.length)return pool.shift()
  const mixed=mission>=6||world===4&&mission!==5
  const targetSubj=worlds[mixed?b.total%4:world][2]
  const subset=mixed?pool.filter(x=>x.subject===targetSubj):[]
  const eligible=subset.length?subset:pool
  let matches=[]
  if(mission===0){
   matches=eligible.filter(x=>x.level==="Beginner"&&!x.hard)
  }else if(mission===1){
   // Alternate/prioritize dojo trick drills in Tricks Dojo so student sees fresh shortcuts
   const drills=eligible.filter(x=>x.kind==="trick")
   matches=drills.length?drills:eligible
  }else if(mission===2){
   // Prioritize hard Level-2 questions, then Challenge
   const hard=eligible.filter(x=>x.hard)
   const chal=eligible.filter(x=>x.level==="Challenge")
   matches=hard.length?hard:chal.length?chal:eligible
  }else if(mission===3){
   // Boss escalates by phase: Phase 1 Intermediate -> Phase 2 Challenge -> Phase 3 Hard Level-2
   if(b.phase===3)matches=eligible.filter(x=>x.hard||x.level==="Challenge")
   else if(b.phase===2)matches=eligible.filter(x=>x.level==="Challenge"||x.hard)
   else matches=eligible.filter(x=>x.level==="Intermediate")
  }else{
   const stats=g.mastery[targetSubj]||[0,0]
   const skill=(stats[0]+1)/(stats[1]+2)
   const tier=Math.max(b.phase-1,world===4||mission===7?1:0,skill>.84?2:skill>.55?1:0)
   matches=eligible.filter(x=>levels.indexOf(x.level)===tier)
  }
  const choices=matches.length?matches:eligible
  const index=mission>=6?(Number(b.id.split(".").pop())*37+b.total*17)%choices.length:Math.floor(Math.random()*choices.length)
  const item=choices[index]
  pool.splice(pool.indexOf(item),1)
  return item
 }
 function hud(){
  const bar=(i,name,n,max,player=false)=>`<article>${icon(i)}<strong>${esc(name)}</strong><span>${n} / ${max} HP</span><progress aria-label="${esc(name)} health" max="${max}" value="${n}"></progress>${player?`<progress class="energy" value="${b.energy}" max="5" aria-label="Energy"></progress>`:""}</article>`
  $(".w-hud").innerHTML=bar(g.hero,(api.name&&api.name!=="Learner"?api.name.slice(0,18):heroes[g.hero][1])+" · Lv. "+(1+Math.floor(g.xp/100)),b.hp,100,true)+btn("settings","Pause")+bar(world,enemy()+" · Lv. "+(world*4+mission+1),b.foe,b.max)
 }
 function coachCard(){
  if(q.guide&&(mission<2||mission===4||mission===6)){
   const guide=q.guide,shortcut=mission===1
   return `<aside class="w-coach ${shortcut?"is-trick":"is-basics"}"><strong>${shortcut?"Shortcut":"Basics"} · ${esc(guide.title)}</strong>
    <p>${esc(shortcut?guide.trick:guide.concept)}</p><p class="w-formula">${esc(guide.formula)}</p>
    <details><summary>See a worked example</summary><p>${esc(guide.example.join(" "))}</p><p>${esc(guide.trap)}</p></details></aside>`
  }
  if(mission===0||mission===4){
   const c=conceptFor(q)
   if(!c)return ""
   return `<aside class="w-coach is-basics" aria-label="Basics concept guide"><strong>Basics Guide · ${esc(c.title)}</strong>${c.rule?'<p><b>Key rule:</b> '+esc(c.rule)+'</p>':''}${c.summary?'<p>'+esc(c.summary)+'</p>':''}${c.trap?'<p class="w-trap"><b>Watch out:</b> '+esc(c.trap)+'</p>':''}</aside>`
  }
  if(mission===1){
   const t=trickFor(q,b.total)
   if(!t)return ""
   return `<aside class="w-coach is-trick" aria-label="Speed trick scroll"><strong>Speed Trick · ${esc(t.title)}</strong>${t.formula?'<p class="w-formula"><code>'+esc(t.formula)+'</code></p>':''}${t.summary?'<p>'+esc(t.summary)+'</p>':''}${t.example?'<p class="w-example"><b>Example:</b> '+esc(t.example)+'</p>':''}</aside>`
  }
  if(mission===2||mission===3){
   const t=trickFor(q,b.total)
   if(!t)return ""
   return `<details class="w-coach w-recall"><summary>Recall a speed trick (optional)</summary><strong>${esc(t.title)}</strong>${t.formula?'<p class="w-formula"><code>'+esc(t.formula)+'</code></p>':''}${t.summary?'<p>'+esc(t.summary)+'</p>':''}</details>`
  }
  return ""
 }
 function next(){
  b.lock=false
  q=draw()
  active=0;remaining=(mission===1?35:mission===2?45:60)+(g.items.includes("helmet")?5:0)-(b.boss&&world===2&&b.phase>1?12:0);b.drank=false;last=idle=performance.now()
  if(!$(".w-stage")){
   page('<section class="w-battle"><div class="w-stage"></div><div class="w-hud"></div><form class="w-question"></form></section>')
   scene()
  }
  const stageLabel=mission<4?stageMeta[mission].label:missionNames()[mission]
  const tierLabel=q.hard?"Hard Aptitude":q.kind==="trick"?"Speed Trick":(q.level||"Beginner")
  $(".w-question").innerHTML=`<div class="w-meta"><span>${esc(b.boss?"Phase "+b.phase+" · ":stageLabel+" · ")}${b.right}/${b.total} correct</span><span>${esc(tierLabel)}</span><span>Combo ×${b.combo}</span><span class="w-clock"></span></div>
  ${coachCard()}
  <h2>${esc(q.prompt)}</h2>${q.code?"<pre>"+esc(q.code.join("\n"))+"</pre>":""}
  <div class="w-options">${numeric()?'<input aria-label="Numerical answer" placeholder="Enter a number" inputmode="decimal" required maxlength="32"><button>Strike</button>':q.options.map((o,i)=>btn("answer-"+i,"ABCD"[i]+". "+esc(o))).join("")}</div><div class="w-tools"></div>`
  hud();tools();tick()
  $(".w-question h2").tabIndex=-1
  $(".w-question h2").focus({preventScroll:true})
  if($(".w-stage").getBoundingClientRect().top<0)$(".w-stage").scrollIntoView()
 }
 const numeric=()=>!q.guide&&mission===2&&q.subject==="quant"&&!/which|following|nearest|select|closest/i.test(q.prompt)&&b.total%3===1&&checkNumber(String(q.options[q.correct]),q.options[q.correct])
 root.onsubmit=e=>{
  e.preventDefault()
  if(!b||b.lock||!$(".w-options input"))return
  answer(checkNumber($(".w-options input").value,q.options[q.correct])?q.correct:-2)
 }
 function answer(i){
  if(b.lock||paused)return
  const right=i===q.correct,old=b.phase
  const action=right?([0,4].includes(b.power)?"special":"hit"):b.power===2?"block":"hurt"
  const damage=strike(b,right,Math.max(0,["Beginner","Intermediate","Challenge"].indexOf(q.level)))
  $(".w-question").querySelectorAll("button,input").forEach(el=>el.disabled=true)
  const gained=record(right,i)
  if(!settings.reduced&&$(".w-stage").getBoundingClientRect().bottom<180)$(".w-stage").scrollIntoView()
  arena?.play(action,b.phase)
  impact=setTimeout(()=>{
   cue(action)
   hud()
   const pop=document.createElement("strong")
   pop.textContent="−"+damage+(b.combo===3?" Critical!":b.combo===7?" Legendary!":"")
   pop.style.cssText="position:absolute;top:39%;left:"+(right?68:18)+"%;color:#fff4bb;font-size:1.65rem;text-shadow:0 2px 4px black;z-index:2"
   $(".w-stage").append(pop)
   if(!settings.reduced)pop.animate([{transform:"none"},{transform:"translateY(-42px)"}],850)
   setTimeout(()=>pop.remove(),950)
  },settings.reduced?0:450)
  delay=setTimeout(()=>{
   if(!b.hp||!b.foe){
    const result=b.hp?"win":"lose"
    arena?.play(result,b.phase);cue(result)
   }else if(old!==b.phase)arena?.play("phase",b.phase)
   const takeTrick=mission<=1?trickFor(q,b.total):null
   const trickNote=takeTrick?`<p class="w-takeaway"><b>Quick trick:</b> ${esc(takeTrick.title)}${takeTrick.formula?" ("+esc(takeTrick.formula)+")":""}</p>`:""
   $(".w-tools").replaceChildren()
   $(".w-options").innerHTML=`<div role="status"><strong>${right?"Hit":i===-1?"Time expired":"Miss"} · −${damage} HP · +${gained} XP · Correct answer: ${esc(q.options[q.correct])}</strong><p>${esc((q.steps||[]).join(" "))}</p>${trickNote}${old!==b.phase?"<p>Phase "+b.phase+" · The boss grows stronger with harder aptitude questions.</p>":""}${btn("next",b.hp&&b.foe?"Next question":"See results","w-main")}</div>`
   if(!paused)$(".w-options button").focus()
  },settings.reduced?200:960)
 }
 function record(right,choice){
  const at=Date.now()
  const gained=right?[5,8,12][Math.max(0,levels.indexOf(q.level))]:0
  const before=g.xp
  g.xp+=gained
  if(Math.floor(before/100)<Math.floor(g.xp/100))cue("level")
  const stats=g.mastery[q.subject]??=[0,0]
  stats[0]+=+right;stats[1]++
  const missed=g.mistakes.includes(q.id)
  if(right){
   if(missed&&!g.claimed.includes("redeemed"))g.claimed.push("redeemed")
   g.mistakes=g.mistakes.filter(id=>id!==q.id)
  }else if(!missed)g.mistakes.push(q.id)
  g.answers=[...g.answers.slice(-299),{id:q.id,at,correct:right}]
  b.seconds+=active
  const done=!b.hp||!b.foe
  const score=Math.round(b.right/b.total*100)
  if(done){
   b.coins=b.hp?reward(g,b.id,b.hp>=80?3:b.hp>=50?2:1):0
   g.history=[...g.history.slice(-99),{id:b.id,at,won:!!b.hp,score}]
  }
  api.save(g)
  api.answer(q.subject,q.id,right,active,choice)
  if(done)api.finish(score,b.seconds)
  return gained
 }
 const quests=[
  ["lesson","Complete a lesson","learn"],
  ["practice","Practice five questions","practice"],
  ["review","Correct a past mistake","review"],
  ["code","Solve a Python problem","quiz/python"],
  ["challenge","Pass a subject challenge","games"]
 ]
 function eligible(id){return api.tasks[id]||id==="review"&&g.claimed.includes("redeemed")}
 function questsPage(){
  const mastery=worlds.slice(0,4).map(([,name,id])=>{
   const [right,total]=g.mastery[id]||[0,0]
   return "<p>"+name+" · "+(total?right+"/"+total+" correct":"No attempts")+"</p>"
  }).join("")
  page(`<section class="w-menu"><h1>Learning quests</h1>
  <p>${ranks[Math.min(8,Math.floor(g.xp/100))]} · ${g.xp} XP · ${clears()} campaign victories · ${api.badgeCount||0} hub badges</p>
  <p>Each quest awards 20 XP and a potion once.</p>
  <div class="w-grid">${quests.map(([id,title],i)=>card("quest-"+i,title,g.claimed.includes(id)?"Claimed":eligible(id)?"Claim reward":"Open Learning Hub",g.claimed.includes(id))).join("")}</div>
  <h2>Subject mastery</h2>${mastery}
  <h2>Recent battles</h2>${g.history.slice(-5).reverse().map(h=>"<p>"+esc(new Date(h.at).toLocaleDateString())+" · "+(h.won?"Victory":"Defeat")+" · "+h.score+"% correct</p>").join("")||"<p>No battles yet.</p>"}
  ${btn("map","World map")}${btn("select","Hub & Skill Drills")}</section>`)
 }
 function claim(i){
  const [id,,route]=quests[i]
  if(!eligible(id)){location.hash=route;return}
  if(!g.claimed.includes(id)){
   g.claimed.push(id);g.xp+=20;g.potions++
   api.save(g);cue("level");questsPage()
  }
 }
 function results(){
  const coins=b.coins
  const nextStage=b.hp&&mission<3?btn("advance","Next stage: "+stageMeta[mission+1].name,"w-main"):""
  const unlockNote=b.hp&&mission===1?"<p class=\"w-unlock-note\">Basics &amp; Tricks complete! <strong>Main Aptitude (Hard)</strong> is now unlocked.</p>":b.hp&&mission===0?"<p class=\"w-unlock-note\">Basics complete! <strong>Tricks Dojo</strong> is now unlocked.</p>":""
  const award=b.hp?"<p>"+"★".repeat(g.stars[b.id])+" · "+(b.boss?world===4?"All kingdoms conquered":worlds[world+1][0]+" unlocked":missionNames()[mission])+"</p>":""
  page(`<section class="w-menu"><h1>${b.hp?"Victory":"Defeat"}</h1>${award}${unlockNote}<p>${b.right} / ${b.total} correct · +${coins} coins · +${g.xp-b.startXP} XP</p>${nextStage}${btn("play","Retry")}${btn("menu","Stages")}${btn("map","World map")}</section>`)
 }
 function click(e){
  const action=e.target.closest("[data-w]")?.dataset.w
  if(!action||!root.contains(e.target))return
  const [key,id]=action.split("-")
  music()
  if(key==="settings")options()
  if(key==="resume")$("dialog").close()
  if(key==="power")power()
  if(key==="hero"&&available(+id)){g.hero=+id;api.save(g);select();$('[aria-pressed=true]').focus()}
  if(key==="answer")answer(+id)
  if(key==="next")b.hp&&b.foe?next():results()
  if(key==="exit"){clearTimeout(delay);clearTimeout(impact);paused=false;menu()}
  if(key==="map"){clearTimeout(impact);clearTimeout(delay);api.save(g);map()}
  if(key==="region"){world=+id;menu()}
  if(key==="select")select()
  if(key==="menu")menu()
  if(key==="forge")forge()
  if(key==="unlock"&&id==="forge"){
   const flag="guide-"+world
   if(!g.claimed.includes(flag)){g.claimed.push(flag);api.save(g);cue("level")}
   menu()
  }
  if(key==="quests")questsPage()
  if(key==="quest")claim(+id)
  if(key==="shop")shop()
  if(key==="buy")buy(+id)
  if(key==="heal"&&g.potions&&!b.drank&&!b.lock){b.hp=Math.min(100,b.hp+25);g.potions--;b.drank=true;api.save(g);hud();tools()}
  if(key==="advance"){mission++;play()}
  if(key==="play"){if(id!==undefined)mission=+id;play()}
 }
 root.addEventListener("click",click)
 select()
 return ()=>{arena?.dispose();sound.stop();clearTimeout(impact);clearInterval(timer);document.removeEventListener("visibilitychange",visibility);clearTimeout(delay);root.removeEventListener("click",click);root.removeEventListener("keydown",activity);root.removeEventListener("pointerdown",activity);root.onsubmit=null}
}
window.Warriors={mount}
})()
