const assert=require("node:assert/strict");
const fs=require("node:fs");
const vm=require("node:vm");
const source=fs.readFileSync(__dirname+"/accounts.js","utf8");
function boot(config={url:"",publishableKey:""}){
 const calls=[],client={functions:{invoke:async(...args)=>{calls.push(["invoke",...args]);return {data:{deleted:true},error:null}}},auth:{
  getSession:async()=>({data:{session:null},error:null}),
  signInWithOAuth:async value=>{calls.push(["oauth",value]);return {error:null}},
  linkIdentity:async value=>{calls.push(["link",value]);return {error:null}},
  signInWithOtp:async value=>{calls.push(["otp",value]);return {error:null}},
  verifyOtp:async value=>{calls.push(["verify",value]);return {data:{session:{user:{id:"synthetic"}}},error:null}},
  updateUser:async value=>{calls.push(["update",value]);return {error:null}},
  signOut:async(...args)=>{calls.push(["signout",...args]);return {error:null}}
 }};
 const window={EVALUATRIX_SUPABASE:config,studyStore:{validate:value=>value},createEvaluatrixSupabaseClient:(...args)=>{calls.push(["create",...args]);return client}};
 vm.runInNewContext(source,{window,URL,location:{origin:"https://evaluatrix.example",pathname:"/index.html",href:"https://evaluatrix.example/index.html#settings"},Error});
 return {api:window.evaluatrixAuth,calls};
}
async function check(name,fn){await fn();console.log("PASS",name)}
async function main(){
 await check("guest mode remains available until both public settings are present",async()=>{
  const {api}=boot();assert.equal(api.configured,false);await assert.rejects(api.sendPhoneCode("+14155552671"),/not configured/);assert.equal(boot({url:"ftp://localhost/project",publishableKey:"public-test-key"}).api.configured,false);
 });
 await check("Google OAuth uses the current same-origin route and PKCE",async()=>{
  const {api,calls}=boot({url:"https://project.supabase.co",publishableKey:"public-test-key"});assert.equal(api.configured,true);await api.signInGoogle();assert.equal(calls[0][0],"create");assert.equal(calls[0][3].auth.flowType,"pkce");assert.equal(calls[1][1].provider,"google");assert.equal(calls[1][1].options.redirectTo,"https://evaluatrix.example/index.html#settings");
 });
 await check("phone sign-in validates E.164 and requests SMS OTP",async()=>{
  const {api,calls}=boot({url:"https://project.supabase.co",publishableKey:"public-test-key"});await assert.rejects(api.sendPhoneCode("555-0100"),/country code/);assert.equal(calls.some(call=>call[0]==="otp"),false);assert.equal(await api.sendPhoneCode("+14155552671"),"+14155552671");assert.equal(JSON.stringify(calls.find(call=>call[0]==="otp")[1].options),JSON.stringify({shouldCreateUser:true}));
 });
 await check("phone OTP verification accepts valid and rejects malformed codes",async()=>{
  const {api,calls}=boot({url:"https://project.supabase.co",publishableKey:"public-test-key"});await assert.rejects(api.verifyPhoneCode("+14155552671","123"),/verification code/);const session=await api.verifyPhoneCode("+14155552671","123456");assert.equal(session.user.id,"synthetic");assert.equal(JSON.stringify(calls.find(call=>call[0]==="verify")[1]),JSON.stringify({phone:"+14155552671",token:"123456",type:"sms"}));
 });
 await check("phone linking verifies the phone change on the current account",async()=>{
  const {api,calls}=boot({url:"https://project.supabase.co",publishableKey:"public-test-key"});assert.equal(await api.sendPhoneLink("+14155552671"),"+14155552671");await api.verifyPhoneLink("+14155552671","654321");assert.equal(JSON.stringify(calls.find(call=>call[0]==="update")[1]),JSON.stringify({phone:"+14155552671"}));assert.equal(calls.find(call=>call[0]==="verify")[1].type,"phone_change");
 });
 await check("account deletion requires exact confirmation and invokes the server function",async()=>{
  const {api,calls}=boot({url:"https://project.supabase.co",publishableKey:"public-test-key"});await assert.rejects(api.deleteAccount("delete"),/Type DELETE/);assert.equal(calls.some(call=>call[0]==="invoke"),false);assert.equal(await api.deleteAccount("DELETE"),true);assert.equal(calls.find(call=>call[0]==="invoke")[1],"delete-account");
 });
 console.log("6 account checks passed");
}
main().catch(error=>{console.error(error);process.exitCode=1});
