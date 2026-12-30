const assert=require("node:assert/strict");
const fs=require("node:fs");
const vm=require("node:vm");
const localStorage={
 getItem(key){return this[key]??null},
 setItem(key,value){this[key]=value}
};
let user="learner-a",row;
const client={
 auth:{getSession:async()=>({data:{session:{user:{id:user}}}})},
 from(table){
  assert.equal(table,"learner_progress");
  const filters={};
  let patch;
  return {
   select(){return this},
   insert(record){row=record;return this},
   update(record){patch=record;return this},
   eq(key,value){filters[key]=value;return this},
   async single(){return {data:row}},
   async maybeSingle(){
    assert.equal(filters.user_id,user);
    if(!row||Object.entries(filters).some(([key,value])=>row[key]!==value))return {data:null};
    if(patch)Object.assign(row,patch);
    return {data:row};
   }
  };
 }
};
const window={
 EVALUATRIX_SUPABASE:{url:"http://localhost",publishableKey:"test-only"},
 createEvaluatrixSupabaseClient:()=>client
};
for(const file of ["storage.js","accounts.js"]){
 vm.runInNewContext(fs.readFileSync(__dirname+"/"+file,"utf8"),{window,localStorage,URL});
}
const store=window.studyStore,auth=window.evaluatrixAuth;
const game={version:1,hero:0,xp:23,coins:12,potions:1,items:["sword"],stars:{"0-1":3},claimed:["review"],
 mistakes:["PCT-1"],history:[{id:"0-1",at:123,won:true,score:88}],mastery:{quant:[1,2]},
 skin:false,answers:[{id:"PCT-1",at:123,correct:false}]};
const copy=value=>JSON.parse(JSON.stringify(value));
(async()=>{
 for(let hero=0;hero<6;hero++)for(let star=0;star<=3;star++){
  const warriors={...game,hero,stars:{"0-1":star}};
  assert.deepEqual(copy(store.validate({warriors})).warriors,warriors);
 }
 for(const invalid of [{hero:6},{xp:-1},{coins:0.1},{version:2},{items:["<svg>"]},{stars:{constructor:3}},{mastery:{logic:[9,1]}}]){
  assert.throws(()=>store.validate({warriors:{...game,...invalid}}));
 }
 store.save({...store.read(),warriors:game});
 const guest=store.read();
 assert.equal(store.select(user).warriors,undefined);
 assert.equal(await auth.loadProgress(user),null);
 await auth.createProgress(guest,user);
 store.replace(guest);
 const account=store.read();
 account.warriors.xp++;
 store.save(account);
 assert.equal((await auth.saveProgress(account,user)).conflict,false);
 assert.equal((await auth.loadProgress(user)).payload.warriors.xp,24);
 row.revision++;
 assert.equal((await auth.saveProgress(account,user)).conflict,true);
 user="learner-b";
 assert.equal(store.select(user).warriors,undefined);
 await assert.rejects(auth.saveProgress(account,"learner-a"));
 assert.equal(await auth.loadProgress(user),null);
 assert.equal(store.select(null).warriors.xp,23);
 assert.equal(store.select("learner-a").warriors.xp,24);
 console.log("Warriors validation, guest separation, synthetic Supabase round trip and conflict checks passed");
})();
