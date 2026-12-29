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
  const e164=phone=>typeof phone==="string"&&/^\+[1-9]\d{7,14}$/.test(phone.trim());
  const normalizePhone=(phone,countryCode)=>{
    const clean=String(phone||"").trim().replace(/[\s().-]/g,"");
    if(!clean)return "";
    if(clean.startsWith("+"))return clean;
    const code=String(countryCode||"").trim();
    if(!/^\+[1-9]\d{0,3}$/.test(code))return clean;
    return code+clean.replace(/^0+/,"");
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
  async function sendPhoneCode(phone,countryCode){
    if(!client)throw Error("Account sign-in is not configured yet. Add your Supabase project URL and publishable key first.");
    const value=normalizePhone(phone,countryCode);
    if(!e164(value))throw Error("Select your country code or enter your mobile number starting with +.");
    const {error}=await client.auth.signInWithOtp({phone:value,options:{shouldCreateUser:true}});
    if(error)throw error;
    return value;
  }
  async function linkGoogle(){
    if(!client)throw Error("Supabase is not configured.");
    rememberReturnRoute();
    const {error}=await client.auth.linkIdentity({provider:"google",options:{redirectTo:redirectUrl(),queryParams:{prompt:"select_account"}}});
    if(error)throw error;
  }
  async function sendPhoneLink(phone,countryCode){
    if(!client)throw Error("Supabase is not configured.");
    const value=normalizePhone(phone,countryCode);
    if(!e164(value))throw Error("Select your country code or enter your mobile number starting with +.");
    const {error}=await client.auth.updateUser({phone:value});
    if(error)throw error;
    return value;
  }
  async function verifyPhoneLink(phone,token){
    if(!client)throw Error("Supabase is not configured.");
    const value=String(phone||"").trim(),code=String(token||"").trim();
    if(!e164(value))throw Error("Enter a valid phone number with country code.");
    if(!/^\d{6,8}$/.test(code))throw Error("Enter the verification code from your text message.");
    const {error}=await client.auth.verifyOtp({phone:value,token:code,type:"phone_change"});
    if(error)throw error;
    return getSession();
  }
  async function verifyPhoneCode(phone,token){
    if(!client)throw Error("Account sign-in is not configured yet. Add your Supabase project URL and publishable key first.");
    const value=String(phone||"").trim(),code=String(token||"").trim();
    if(!e164(value))throw Error("Enter a valid phone number with country code.");
    if(!/^\d{6,8}$/.test(code))throw Error("Enter the verification code from your text message.");
    const {data,error}=await client.auth.verifyOtp({phone:value,token:code,type:"sms"});
    if(error)throw error;
    return data.session;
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
  async function loadProgress(){
    if(!client)throw Error("Supabase is not configured.");
    const {data,error}=await client.from("learner_progress").select("payload,revision,updated_at").maybeSingle();
    if(error)throw error;
    revision=data?Number(data.revision):0;
    return data?{payload:window.studyStore.validate(data.payload),revision,updatedAt:data.updated_at}:null;
  }
  async function createProgress(payload){
    if(!client)throw Error("Supabase is not configured.");
    const session=await getSession();
    if(!session?.user?.id)throw Error("Sign in again before syncing progress.");
    const {data,error}=await client.from("learner_progress").insert({user_id:session.user.id,payload:window.studyStore.validate(payload),revision:1}).select("revision,updated_at").single();
    if(error){if(error.code==="23505")return {conflict:true};throw error}
    revision=Number(data.revision);
    return {conflict:false,revision,updatedAt:data.updated_at};
  }
  async function saveProgress(payload){
    if(!client)throw Error("Supabase is not configured.");
    if(!revision)return createProgress(payload);
    const next=revision+1;
    const {data,error}=await client.from("learner_progress").update({payload:window.studyStore.validate(payload),revision:next,updated_at:new Date().toISOString()}).eq("revision",revision).select("revision,updated_at").maybeSingle();
    if(error)throw error;
    if(!data)return {conflict:true};
    revision=Number(data.revision);
    return {conflict:false,revision,updatedAt:data.updated_at};
  }
  window.evaluatrixAuth=Object.freeze({configured,client,redirectUrl,hasAuthCallbackParams,consumeAuthCallback,consumeReturnHash,getSession,signInGoogle,linkGoogle,sendPhoneCode,verifyPhoneCode,sendPhoneLink,verifyPhoneLink,signOut,clearLocalSession,deleteAccount,loadProgress,createProgress,saveProgress});
})();
