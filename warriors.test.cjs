const assert=require('node:assert/strict')
const {strike,start}=require('./warriors.js')
for(const right of [false,true]){
 const b=start(100)
 for(let i=0;i<30;i++){
  const before={...b}
  strike(b,right,i%3)
  if(before.hp && before.foe) assert.equal(right?b.foe:b.hp,Math.max(0,right?before.foe-([15,25,40][i%3]*(i===2?2:1)):before.hp-20))
  assert.ok(b.hp>=0&&b.foe>=0)
  const after={...b}
  strike(b,!right,0)
  assert.deepEqual(b,after)
  b.lock=false
 }
 assert.equal(right?b.foe:b.hp,0)
}
console.log('Combat tests passed')
const combo=start(500)
for(let i=1;i<=7;i++){
 const n=strike(combo,true,0)
 assert.equal(n,i===3?30:i===7?45:15)
 combo.lock=false
}
assert.equal(combo.energy,5)
combo.power=2
assert.equal(strike(combo,false,0),5)
assert.equal(combo.combo,0)
assert.equal(combo.power,null)

const {unlocked,checkNumber,reward,stageMeta}=require('./warriors.js')
assert.equal(stageMeta.length,4)
assert.equal(stageMeta[0].key,'basics')
assert.equal(stageMeta[1].key,'tricks')
assert.equal(stageMeta[2].key,'hard')
assert.equal(stageMeta[3].key,'boss')
// Main Aptitude (stage 2) must stay locked until BOTH Basics (0) and Tricks (1) are completed.
assert.equal(unlocked({},0,0),true)
assert.equal(unlocked({},0,1),false)
assert.equal(unlocked({},0,2),false)
assert.equal(unlocked({'0.0':1},0,1),true)
assert.equal(unlocked({'0.0':1},0,2),false)
assert.equal(unlocked({'0.1':1},0,2),false)
assert.equal(unlocked({'0.0':1,'0.1':1},0,2),true)
assert.equal(unlocked({'0.0':1,'0.1':1},0,3),false)
assert.equal(unlocked({'0.0':1,'0.1':1,'0.2':1},0,3),true)
const stars={}
for(let w=0;w<5;w++)for(let m=0;m<4;m++){
 assert.equal(unlocked(stars,w,m),true)
 assert.equal(unlocked(stars,w,m+1),m+1>=4)
 stars[w+'.'+m]=1
}
for(const value of ['','Infinity','0x10','16x','1 6'])assert.equal(checkNumber(value,16),false)
assert.ok(checkNumber(' 16.00 ',16))
for(let h=0;h<6;h++){
 const b=start(500,h)
 b.boss=true
 const phases=new Set()
 while(b.foe){phases.add(b.phase);strike(b,true,2);b.lock=false}
 assert.equal(phases.size,3)
}
const g={coins:0,xp:0,stars:{}}
reward(g,'0.0',3)
const orig={...g}
reward(g,'0.0',2)
assert.deepEqual(g,orig)

const {formulaReady}=require('./warriors.js')
assert.equal(formulaReady({claimed:[],stars:{}},0),false)
assert.equal(formulaReady({claimed:['guide-0'],stars:{}},0),true)
assert.equal(formulaReady({claimed:['guide-0'],stars:{}},1),false)
// Backwards compatibility: already-earned star counts as Formula & Tricks learned
assert.equal(formulaReady({claimed:[],stars:{'1.0':1}},1),true)
assert.equal(formulaReady({claimed:[],stars:{'1.0':1}},2),false)
console.log('Campaign tests passed')
