(() => {
  "use strict";
  const config=window.EVALUATRIX_SUPABASE||{};
  const PRODUCTION_ORIGIN="https://harivasan068-art.github.io";
  const PRODUCTION_BASE_PATH="/Evaluatrix/";
  const PRODUCTION_REDIRECT_URL=PRODUCTION_ORIGIN+PRODUCTION_BASE_PATH;
  const RETURN_HASH_KEY="evaluatrix.oauth.returnHash";
  const OAUTH_QUERY_PARAMS=["code","flow_id","state","error","error_code","error_description"];
  const validUrl=value=>{
    try{const url=new URL(value),local=["localhost","127.0.0.1"].includes(url.hostname);return (url.protocol==="https:"||(url.protocol==="http:"&&local))&&url.hostname!==""&&!url.username&&!url.password}
    catch{return false}
  };
  const configured=typeof window.createEvaluatrixSupabaseClient==="function"&&validUrl(config.url)&&typeof config.publishableKey==="string"&&config.publishableKey.trim().length>0;
  const client=configured?window.createEvaluatrixSupabaseClient(config.url,config.publishableKey,{auth:{autoRefreshToken:true,persistSession:true,detectSessionInUrl:true,flowType:"pkce"}}):null;
  let revision=null;
  const redirectUrl=()=>{
    if(typeof location==="undefined")return PRODUCTION_REDIRECT_URL;
    const url=new URL(location.href);
    if(url.origin===PRODUCTION_ORIGIN&&(url.pathname==="/Evaluatrix"||url.pathname.startsWith(PRODUCTION_BASE_PATH))){
      return PRODUCTION_REDIRECT_URL;
    }
    url.search="";
    url.hash="";
    if(url.pathname.endsWith("/index.html")){
      url.pathname=url.pathname.slice(0,-"index.html".length);
    }else if(!url.pathname.endsWith("/")&&!url.pathname.split("/").pop().includes(".")){
      url.pathname+="/";
    }
    return url.toString();
  };
  const rememberReturnRoute=()=>{
    try{
      if(typeof sessionStorage==="undefined"||typeof location==="undefined")return;
      const hash=location.hash||"";
      if(/^#[a-z0-9/_-]+$/i.test(hash))sessionStorage.setItem(RETURN_HASH_KEY,hash);
      else sessionStorage.removeItem(RETURN_HASH_KEY);
    }catch{}
  };
  const consumeReturnHash=()=>{
    try{
      if(typeof sessionStorage==="undefined")return "";
      const hash=sessionStorage.getItem(RETURN_HASH_KEY)||"";
      sessionStorage.removeItem(RETURN_HASH_KEY);
      return /^#[a-z0-9/_-]+$/i.test(hash)?hash:"";
    }catch{return ""}
  };
  const hasAuthCallbackParams=()=>{
    if(typeof location==="undefined")return false;
    try{
      const url=new URL(location.href);
      if(["code","error","error_description"].some(key=>url.searchParams.has(key)))return true;
      const hash=url.hash.startsWith("#")?url.hash.slice(1):"";
      if(hash.includes("=")&&/(^|&)(access_token|refresh_token|error|error_description)=/.test(hash)){
        return true;
      }
      return false;
    }catch{return false}
  };
  const consumeAuthCallback=()=>{
    if(typeof location==="undefined")return "";
    try{
      const url=new URL(location.href);
      let errorMessage=url.searchParams.get("error_description")||url.searchParams.get("error")||"";
      let changed=false;
      for(const key of OAUTH_QUERY_PARAMS){
        if(url.searchParams.has(key)){url.searchParams.delete(key);changed=true}
      }
      const rawHash=url.hash.startsWith("#")?url.hash.slice(1):"";
      if(rawHash.includes("=")&&/(^|&)(access_token|refresh_token|expires_in|token_type|provider_token|error|error_code|error_description)=/.test(rawHash)){
        const hashParams=new URLSearchParams(rawHash);
        if(!errorMessage)errorMessage=hashParams.get("error_description")||hashParams.get("error")||"";
        url.hash="";
        changed=true;
      }
      if(changed&&typeof history!=="undefined"&&typeof history.replaceState==="function"){
        history.replaceState(history.state,"",url.pathname+url.search+url.hash);
      }
      return errorMessage?String(errorMessage).replace(/\s+/g," ").trim().slice(0,200):"";
    }catch{return ""}
  };
  const validEmail=email=>typeof email==="string"&&/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
  const friendlyAuthError=(error,fallback)=>{
    const msg=String(error?.message||"");
    if(/invalid login credentials/i.test(msg))return Error("Incorrect email address or password. Try again or reset your password.");
    if(/email not confirmed/i.test(msg))return Error("Confirm your email address from the link sent to your inbox before signing in.");
    if(/user already registered/i.test(msg))return Error("An account with this email already exists. Try signing in instead.");
    if(/password should be at least|weak password/i.test(msg))return Error("Enter a password with at least 8 characters.");
    if(/rate limit|too many requests|over_email_send_rate_limit/i.test(msg))return Error("Too many attempts. Wait a moment and try again.");
    return Error(fallback||"Could not complete that request. Check your connection and try again.");
  };
  async function getSession(){
    if(!client)return null;
    const {data,error}=await client.auth.getSession();
    if(error)throw error;
    return data.session;
  }
  async function signInGoogle(){
    if(!client)throw Error("Account sign-in is not configured yet. Add your Supabase project URL and publishable key first.");
    rememberReturnRoute();
    const {error}=await client.auth.signInWithOAuth({provider:"google",options:{redirectTo:redirectUrl(),queryParams:{prompt:"select_account"}}});
    if(error)throw error;
  }
  async function signInEmail(email,password){
    if(!client)throw Error("Account sign-in is not configured yet. Add your Supabase project URL and publishable key first.");
    const value=String(email||"").trim().toLowerCase(),pass=String(password||"");
    if(!validEmail(value))throw Error("Enter a valid email address.");
    if(pass.length<6)throw Error("Enter your password (at least 6 characters).");
    const {data,error}=await client.auth.signInWithPassword({email:value,password:pass});
    if(error)throw friendlyAuthError(error,"Could not sign in with email and password.");
    return data.session;
  }
  async function signUpEmail(email,password,fullName){
    if(!client)throw Error("Account sign-in is not configured yet. Add your Supabase project URL and publishable key first.");
    const value=String(email||"").trim().toLowerCase(),pass=String(password||""),name=String(fullName||"").trim().slice(0,60);
    if(!validEmail(value))throw Error("Enter a valid email address.");
    if(pass.length<8)throw Error("Enter a password with at least 8 characters.");
    rememberReturnRoute();
    const options={emailRedirectTo:redirectUrl()};
    if(name)options.data={full_name:name};
    const {data,error}=await client.auth.signUp({email:value,password:pass,options});
    if(error)throw friendlyAuthError(error,"Could not create your account. Try again.");
    return {session:data?.session||null,user:data?.user||null,needsConfirmation:!data?.session};
  }
  async function resetPassword(email){
    if(!client)throw Error("Account sign-in is not configured yet. Add your Supabase project URL and publishable key first.");
    const value=String(email||"").trim().toLowerCase();
    if(!validEmail(value))throw Error("Enter a valid email address to reset your password.");
    rememberReturnRoute();
    const {error}=await client.auth.resetPasswordForEmail(value,{redirectTo:redirectUrl()});
    if(error)throw friendlyAuthError(error,"Could not send a password reset email.");
    return value;
  }
  async function updatePassword(password){
    if(!client)throw Error("Supabase is not configured.");
    const pass=String(password||"");
    if(pass.length<8)throw Error("Enter a new password with at least 8 characters.");
    const {data,error}=await client.auth.updateUser({password:pass});
    if(error)throw friendlyAuthError(error,"Could not update your password.");
    return data?.user||null;
  }
  async function linkGoogle(){
    if(!client)throw Error("Supabase is not configured.");
    rememberReturnRoute();
    const {error}=await client.auth.linkIdentity({provider:"google",options:{redirectTo:redirectUrl(),queryParams:{prompt:"select_account"}}});
    if(error)throw error;
  }
  async function signOut(){
    if(!client)return;
    const {error}=await client.auth.signOut();
    if(error)throw error;
    revision=null;
  }
  async function clearLocalSession(){
    if(!client)return;
    const {error}=await client.auth.signOut({scope:"local"});
    if(error)throw error;
    revision=null;
  }
  async function deleteAccount(confirmation){
    if(!client)throw Error("Supabase is not configured.");
    if(confirmation!=="DELETE")throw Error("Type DELETE to confirm account deletion.");
    const {data,error}=await client.functions.invoke("delete-account",{body:{confirmation}});
    if(error)throw error;
    if(!data?.deleted)throw Error("The account could not be deleted. Try again or contact support.");
    revision=null;
    return true;
  }
  async function verifyOwner(userId){
    const session=await getSession();
    if(!userId||session?.user?.id!==userId)throw Error("Sign in again before syncing progress.");
  }
  async function loadProgress(userId){
    await verifyOwner(userId);
    const {data,error}=await client.from("learner_progress").select("payload,revision,updated_at").eq("user_id",userId).maybeSingle();
    if(error)throw error;
    await verifyOwner(userId);
    revision=data?Number(data.revision):0;
    return data?{payload:window.studyStore.validate(data.payload),revision,updatedAt:data.updated_at}:null;
  }
  async function createProgress(payload,userId){
    await verifyOwner(userId);
    const {data,error}=await client.from("learner_progress").insert({user_id:userId,payload:window.studyStore.validate(payload),revision:1}).select("revision,updated_at").single();
    if(error){if(error.code==="23505")return {conflict:true};throw error}
    await verifyOwner(userId);
    revision=Number(data.revision);
    return {conflict:false,revision,updatedAt:data.updated_at};
  }
  async function saveProgress(payload,userId){
    await verifyOwner(userId);
    if(!revision)return createProgress(payload,userId);
    const next=revision+1;
    const {data,error}=await client.from("learner_progress").update({payload:window.studyStore.validate(payload),revision:next,updated_at:new Date().toISOString()}).eq("user_id",userId).eq("revision",revision).select("revision,updated_at").maybeSingle();
    if(error)throw error;
    await verifyOwner(userId);
    if(!data)return {conflict:true};
    revision=Number(data.revision);
    return {conflict:false,revision,updatedAt:data.updated_at};
  }
  window.evaluatrixAuth=Object.freeze({configured,client,redirectUrl,hasAuthCallbackParams,consumeAuthCallback,consumeReturnHash,getSession,signInGoogle,linkGoogle,signInEmail,signUpEmail,resetPassword,updatePassword,signOut,clearLocalSession,deleteAccount,loadProgress,createProgress,saveProgress});
})();
