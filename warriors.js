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
  script.src="arena.js"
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
 ["The Final Ascension","Mixed placement","mixed","The Knowledge Destroyer","Void Hunter","Armor breach"]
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
 return m<4&&(w===0&&m===0||!!stars[m?w+"."+(m-1):(w-1)+".3"])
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
if(typeof window==="undefined"){module.exports={strike,start,unlocked,checkNumber,reward};return}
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
 const untimed=()=>settings.untimed||mission===4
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
 function page(content){
  arena?.dispose();arena=null
  root.innerHTML=`<header><a href="#home">← Evaluatrix</a><strong>Knowledge Warriors</strong><span>Lv. ${1+Math.floor(g.xp/100)} · ${g.coins} coins</span>${btn("settings","Settings")}</header>`+content
  window.scrollTo(0,0)
  const title=$("h1,h2")
  if(title){title.tabIndex=-1;title.focus({preventScroll:true})}
 }
 function select(){
  b=null;world=0
  const h=heroes[g.hero]
  page(`<section class="w-select"><div class="w-preview">${icon(g.hero)}</div><article><small>Master Knowledge. Conquer Kingdoms.</small><h1>Choose your warrior</h1>
  <div class="w-roster">${heroes.map(([name],i)=>btn("hero-"+i,icon(i)+name+(available(i)?"":" · "+[1,3,5][i-3]+(i===3?" clear":" clears")),"",(available(i)?"":"disabled ")+'aria-pressed="'+(i===g.hero)+'"')).join("")}</div>
  <h2>${h[1]}</h2><p>${h[2]}</p><div class="w-stats"><span>100 HP</span><span>${15+h[3]} Attack</span><span>${10+h[4]} Defense</span></div><p>${h[5]} · ${powers[g.hero]}</p>${btn("map","Enter campaign","w-main")}</article></section>`)
  scene()
 }
 const catalog=worlds.slice(0,4).flatMap(([, ,subject])=>api.poolFor(subject).map(item=>({...item,subject,topic:item.topic||subject+"-general",id:String(item.id),level:item.level||levels[0]}))).concat(supplements())
 const clears=()=>Object.keys(g.stars).filter(id=>/^[0-4]\.[0-3]$/.test(id)).length
 const available=i=>i<3||clears()>=[1,3,5][i-3]
 const card=(id,title,info,disabled=false)=>btn(id,"<strong>"+esc(title)+"</strong><small>"+esc(info)+"</small>","",disabled?"disabled":"")
 const wins=(i)=>[0,1,2,3].reduce((n,m)=>n+(g.stars[i+"."+m]||0),0)
 function map(){
  b=null;music()
  page(`<section class="w-map"><h1>Choose a kingdom</h1><div class="w-regions">${worlds.map(([name,subject],i)=>{
   const open=unlocked(g.stars,i,0)
   return btn("region-"+i,icon(i)+"<strong>"+name+"</strong><small>"+subject+"</small><span>"+(open?(g.stars[i+".3"]?"Cleared · ":"")+wins(i)+"/12 ★":"Locked")+"</span>","",open?"":"disabled")
  }).join("")}</div>${btn("select","Change warrior")}${btn("quests","Learning quests")}${btn("shop","Armory")}</section>`)
 }
 const missionNames=()=>["Standard Battle","Speed Challenge",world===2?"Debugging Dungeon":world===1?"Puzzle Arena":"Survival Mode","Boss Battle","Training Ground","Mistake Revenge","Daily Quest","Weekly Challenge"]
 const health=()=>[100,130,230,400+world*25,100,120,150,280][mission]
 function key(){
  const now=new Date()
  const day=Math.floor(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000)
  return mission>=6?"event."+mission+"."+(mission===6?day:Math.floor((day+3)/7)):world+"."+mission
 }
 function enemy(){return b.boss?worlds[world][3]:["","Swift ","Elite "][mission%3]+worlds[world][4]}
 function menu(){
  b=null;music()
  const w=worlds[world]
  page(`<section class="w-menu"><h1>${w[0]}</h1><p>${w[1]} · ${wins(world)}/12 stars</p><div class="w-grid">${missionNames().map((name,i)=>{
   const open=i>=4||unlocked(g.stars,world,i)
   const detail=["100 HP","130 HP · 20 seconds",world===1||world===2?"230 HP · Elite":"230 HP · Attacks grow stronger",w[3]+" · "+w[5],"Untimed · Practice","All subjects · Missed questions","Mixed · 150 HP","Mixed · Elite"][i]
   return card("play-"+i,name,open?detail+" "+"★".repeat(g.stars[world+"."+i]||0):"Clear the previous mission",!open)
  }).join("")}</div>${btn("map","World map")}${btn("shop","Armory")}</section>`)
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
  if(mission<4&&!unlocked(g.stars,world,mission))return
  b=start(health(),g.hero,g.items)
  b.energy=+g.items.includes("artifact")
  b.survival=mission===2&&world!==1&&world!==2
  b.world=world;b.id=key();b.boss=mission===3;b.startXP=g.xp
  const missed=new Set([...g.mistakes,...api.missed.map(String)])
  b.bank=catalog.filter(x=>mission===5?missed.has(x.id):mission===2&&world===2?x.topic==="debug":mission>=6||world===4||x.subject===worlds[world][2])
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
  const mixed=mission>=6||world===4&&mission!==5
  const stats=g.mastery[worlds[mixed?b.total%4:world][2]]||[0,0]
  const skill=(stats[0]+1)/(stats[1]+2)
  const tier=Math.max(b.phase-1,world===4||mission===7?1:0,skill>.84?2:skill>.55?1:0)
  const subset=mixed?pool.filter(x=>x.subject===worlds[b.total%4][2]):[]
  const eligible=subset.length?subset:pool
  const matches=eligible.filter(x=>levels.indexOf(x.level)===tier)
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
 function next(){
  b.lock=false
  q=draw()
  active=0;remaining=(mission===1?20:60)+(g.items.includes("helmet")?5:0)-(b.boss&&world===2&&b.phase>1?12:0);b.drank=false;last=idle=performance.now()
  if(!$(".w-stage")){
   page('<section class="w-battle"><div class="w-stage"></div><div class="w-hud"></div><form class="w-question"></form></section>')
   scene()
  }
  $(".w-question").innerHTML=`<div class="w-meta"><span>${b.boss?"Phase "+b.phase+" · ":""}${b.right}/${b.total} correct</span><span>${esc(q.level||"Beginner")}</span><span>Combo ×${b.combo}</span><span class="w-clock"></span></div>
  <h2>${esc(q.prompt)}</h2>${q.code?"<pre>"+esc(q.code.join("\n"))+"</pre>":""}
  <div class="w-options">${numeric()?'<input aria-label="Numerical answer" placeholder="Enter a number" inputmode="decimal" required maxlength="32"><button>Strike</button>':q.options.map((o,i)=>btn("answer-"+i,"ABCD"[i]+". "+esc(o))).join("")}</div><div class="w-tools"></div>`
  hud();tools();tick()
  $(".w-question h2").tabIndex=-1
  $(".w-question h2").focus({preventScroll:true})
  if($(".w-stage").getBoundingClientRect().top<0)$(".w-stage").scrollIntoView()
 }
 const numeric=()=>q.subject==="quant"&&!/which|following|nearest|select|closest/i.test(q.prompt)&&b.total%3===1&&checkNumber(String(q.options[q.correct]),q.options[q.correct])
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
  const gained=record(right)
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
   $(".w-tools").replaceChildren()
   $(".w-options").innerHTML=`<div role="status"><strong>${right?"Hit":i===-1?"Time expired":"Miss"} · −${damage} HP · +${gained} XP · Correct answer: ${esc(q.options[q.correct])}</strong><p>${esc(q.steps.join(" "))}</p>${old!==b.phase?"<p>Phase "+b.phase+" · The boss grows stronger.</p>":""}${btn("next",b.hp&&b.foe?"Next question":"See results","w-main")}</div>`
   if(!paused)$(".w-options button").focus()
  },settings.reduced?200:960)
 }
 function record(right){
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
  api.answer(q.subject,q.id,right,active)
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
  <p>${ranks[Math.min(8,Math.floor(g.xp/100))]} · ${g.xp} XP · ${clears()} campaign victories</p>
  <p>Each quest awards 20 XP and a potion once.</p>
  <div class="w-grid">${quests.map(([id,title],i)=>card("quest-"+i,title,g.claimed.includes(id)?"Claimed":eligible(id)?"Claim reward":"Open Learning Hub",g.claimed.includes(id))).join("")}</div>
  <h2>Subject mastery</h2>${mastery}
  <h2>Recent battles</h2>${g.history.slice(-5).reverse().map(h=>"<p>"+esc(new Date(h.at).toLocaleDateString())+" · "+(h.won?"Victory":"Defeat")+" · "+h.score+"% correct</p>").join("")||"<p>No battles yet.</p>"}
  ${btn("map","World map")}</section>`)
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
  const nextStage=b.hp&&mission<3?btn("advance","Next mission","w-main"):""
  const award=b.hp?"<p>"+"★".repeat(g.stars[b.id])+" · "+(b.boss?world===4?"All kingdoms conquered":worlds[world+1][0]+" unlocked":missionNames()[mission])+"</p>":""
  page(`<section class="w-menu"><h1>${b.hp?"Victory":"Defeat"}</h1>${award}<p>${b.right} / ${b.total} correct · +${coins} coins · +${g.xp-b.startXP} XP</p>${nextStage}${btn("play","Retry")}${btn("menu","Missions")}${btn("map","World map")}</section>`)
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
  if(key==="map"){api.save(g);map()}
  if(key==="region"){world=+id;menu()}
  if(key==="select")select()
  if(key==="menu")menu()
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
