const assert=require("node:assert/strict");
const fs=require("node:fs");
const vm=require("node:vm");
const source=fs.readFileSync(__dirname+"/accounts.js","utf8");
function boot(config={url:"",publishableKey:""},loc={origin:"https://evaluatrix.example",pathname:"/index.html",href:"https://evaluatrix.example/index.html#settings",hash:"#settings"}){
 const calls=[],storage=new Map(),replaced=[];
 const client={functions:{invoke:async(...args)=>{calls.push(["invoke",...args]);return {data:{deleted:true},error:null}}},auth:{
  getSession:async()=>({data:{session:null},error:null}),
  signInWithOAuth:async value=>{calls.push(["oauth",value]);return {error:null}},
  linkIdentity:async value=>{calls.push(["link",value]);return {error:null}},
  signInWithPassword:async value=>{calls.push(["password",value]);return {data:{session:{user:{id:"synthetic",email:value.email}}},error:null}},
  signUp:async value=>{calls.push(["signup",value]);return {data:{session:null,user:{id:"synthetic",email:value.email}},error:null}},
  resetPasswordForEmail:async(email,options)=>{calls.push(["reset",email,options]);return {error:null}},
  updateUser:async value=>{calls.push(["update",value]);return {data:{user:{id:"synthetic"}},error:null}},
  signOut:async(...args)=>{calls.push(["signout",...args]);return {error:null}}
 }};
 const window={EVALUATRIX_SUPABASE:config,studyStore:{validate:value=>value},createEvaluatrixSupabaseClient:(...args)=>{calls.push(["create",...args]);return client}};
 const sessionStorage={getItem:k=>storage.has(k)?storage.get(k):null,setItem:(k,v)=>storage.set(k,String(v)),removeItem:k=>storage.delete(k)};
 const history={state:null,replaceState:(_s,_t,u)=>{replaced.push(u);const parsed=new URL(u,loc.origin);loc.pathname=parsed.pathname;loc.search=parsed.search;loc.hash=parsed.hash;loc.href=parsed.toString()}};
 vm.runInNewContext(source,{window,URL,URLSearchParams,location:loc,sessionStorage,history,Error});
 return {api:window.evaluatrixAuth,calls,storage,replaced,loc};
}
async function check(name,fn){await fn();console.log("PASS",name)}
async function main(){
 await check("guest mode remains available until both public settings are present",async()=>{
  const {api}=boot();assert.equal(api.configured,false);await assert.rejects(api.signInEmail("student@example.com","password123"),/not configured/);assert.equal(boot({url:"ftp://localhost/project",publishableKey:"public-test-key"}).api.configured,false);
 });
 await check("Google OAuth strips route hashes and uses PKCE",async()=>{
  const {api,calls}=boot({url:"https://project.supabase.co",publishableKey:"public-test-key"});
  assert.equal(api.configured,true);
  await api.signInGoogle();
  assert.equal(calls[0][0],"create");
  assert.equal(calls[0][3].auth.flowType,"pkce");
  assert.equal(calls[1][1].provider,"google");
  assert.equal(calls[1][1].options.redirectTo,"https://evaluatrix.example/");
  assert.equal(api.consumeReturnHash(),"#settings");
 });
 await check("Production GitHub Pages OAuth always redirects to /Evaluatrix/",async()=>{
  const prodConfig={url:"https://xhqdzwroyaocgplchvir.supabase.co",publishableKey:"public-test-key"};
  for(const href of [
   "https://harivasan068-art.github.io/Evaluatrix/#login",
   "https://harivasan068-art.github.io/Evaluatrix/index.html#settings",
   "https://harivasan068-art.github.io/Evaluatrix"
  ]){
   const parsed=new URL(href);
   const {api,calls}=boot(prodConfig,{origin:parsed.origin,pathname:parsed.pathname,href:parsed.href,hash:parsed.hash});
   await api.signInGoogle();
   assert.equal(calls.find(c=>c[0]==="oauth")[1].options.redirectTo,"https://harivasan068-art.github.io/Evaluatrix/");
   await api.linkGoogle();
   assert.equal(calls.find(c=>c[0]==="link")[1].options.redirectTo,"https://harivasan068-art.github.io/Evaluatrix/");
  }
 });
 await check("Local development redirects separately from production",async()=>{
  const cfg={url:"https://xhqdzwroyaocgplchvir.supabase.co",publishableKey:"public-test-key"};
  const local1=boot(cfg,{origin:"http://localhost:5173",pathname:"/index.html",href:"http://localhost:5173/index.html#login",hash:"#login"});
  await local1.api.signInGoogle();
  assert.equal(local1.calls.find(c=>c[0]==="oauth")[1].options.redirectTo,"http://localhost:5173/");
  const local2=boot(cfg,{origin:"http://127.0.0.1:8080",pathname:"/Evaluatrix/",href:"http://127.0.0.1:8080/Evaluatrix/#settings",hash:"#settings"});
  await local2.api.signInGoogle();
  assert.equal(local2.calls.find(c=>c[0]==="oauth")[1].options.redirectTo,"http://127.0.0.1:8080/Evaluatrix/");
 });
 await check("OAuth callback cleans query params and preserves /Evaluatrix/ base path",async()=>{
  const cfg={url:"https://xhqdzwroyaocgplchvir.supabase.co",publishableKey:"public-test-key"};
  const cb=boot(cfg,{origin:"https://harivasan068-art.github.io",pathname:"/Evaluatrix/",href:"https://harivasan068-art.github.io/Evaluatrix/?code=pkce-test&state=xyz",hash:""});
  assert.equal(cb.api.hasAuthCallbackParams(),true);
  assert.equal(cb.api.consumeAuthCallback(),"");
  assert.equal(cb.replaced[0],"/Evaluatrix/");
  const errCb=boot(cfg,{origin:"https://harivasan068-art.github.io",pathname:"/Evaluatrix/",href:"https://harivasan068-art.github.io/Evaluatrix/?error=access_denied&error_description=User+cancelled",hash:""});
  assert.equal(errCb.api.hasAuthCallbackParams(),true);
  assert.equal(errCb.api.consumeAuthCallback(),"User cancelled");
  assert.equal(errCb.replaced[0],"/Evaluatrix/");
 });
 await check("email sign-in validates credentials and uses Supabase password auth",async()=>{
  const {api,calls}=boot({url:"https://project.supabase.co",publishableKey:"public-test-key"});
  await assert.rejects(api.signInEmail("not-an-email","secret12"),/valid email/);
  await assert.rejects(api.signInEmail("student@example.com","123"),/at least 6/);
  assert.equal(calls.some(call=>call[0]==="password"),false);
  const session=await api.signInEmail(" Student@Example.com ","secret123");
  assert.equal(session.user.email,"student@example.com");
  assert.equal(JSON.stringify(calls.find(call=>call[0]==="password")[1]),JSON.stringify({email:"student@example.com",password:"secret123"}));
 });
 await check("email sign-up validates password length and includes redirectTo",async()=>{
  const {api,calls}=boot({url:"https://xhqdzwroyaocgplchvir.supabase.co",publishableKey:"public-test-key"},{origin:"https://harivasan068-art.github.io",pathname:"/Evaluatrix/",href:"https://harivasan068-art.github.io/Evaluatrix/#login",hash:"#login"});
  await assert.rejects(api.signUpEmail("student@example.com","short"),/at least 8/);
  const res=await api.signUpEmail("student@example.com","StrongPass123","Asha Rao");
  assert.equal(res.needsConfirmation,true);
  const call=calls.find(c=>c[0]==="signup")[1];
  assert.equal(call.options.emailRedirectTo,"https://harivasan068-art.github.io/Evaluatrix/");
  assert.equal(call.options.data.full_name,"Asha Rao");
 });
 await check("password reset and password update validate inputs cleanly",async()=>{
  const {api,calls}=boot({url:"https://project.supabase.co",publishableKey:"public-test-key"});
  await assert.rejects(api.resetPassword("bad"),/valid email/);
  assert.equal(await api.resetPassword("student@example.com"),"student@example.com");
  assert.equal(calls.find(c=>c[0]==="reset")[2].redirectTo,"https://evaluatrix.example/");
  await assert.rejects(api.updatePassword("1234567"),/at least 8/);
  await api.updatePassword("NewStrongPass99");
  assert.equal(JSON.stringify(calls.find(c=>c[0]==="update")[1]),JSON.stringify({password:"NewStrongPass99"}));
 });
 await check("account deletion requires exact confirmation and invokes the server function",async()=>{
  const {api,calls}=boot({url:"https://project.supabase.co",publishableKey:"public-test-key"});await assert.rejects(api.deleteAccount("delete"),/Type DELETE/);assert.equal(calls.some(call=>call[0]==="invoke"),false);assert.equal(await api.deleteAccount("DELETE"),true);assert.equal(calls.find(call=>call[0]==="invoke")[1],"delete-account");
 });
 console.log("9 account checks passed");
}
main().catch(error=>{console.error(error);process.exitCode=1});
