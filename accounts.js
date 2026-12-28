(() => {
  "use strict";
  const config=window.EVALUATRIX_SUPABASE||{};
  const validUrl=value=>{
    try{const url=new URL(value),local=["localhost","127.0.0.1"].includes(url.hostname);return (url.protocol==="https:"||(url.protocol==="http:"&&local))&&url.hostname!==""&&!url.username&&!url.password}
    catch{return false}
  };
  const configured=typeof window.createEvaluatrixSupabaseClient==="function"&&validUrl(config.url)&&typeof config.publishableKey==="string"&&config.publishableKey.trim().length>0;
  const client=configured?window.createEvaluatrixSupabaseClient(config.url,config.publishableKey,{auth:{autoRefreshToken:true,persistSession:true,detectSessionInUrl:true,flowType:"pkce"}}):null;
  let revision=null;
  const redirectUrl=()=>{const url=new URL(location.href);url.search="";return url.toString()};
  const e164=phone=>typeof phone==="string"&&/^\+[1-9]\d{7,14}$/.test(phone.trim());
  async function getSession(){
    if(!client)return null;
    const {data,error}=await client.auth.getSession();
    if(error)throw error;
    return data.session;
  }
  async function signInGoogle(){
    if(!client)throw Error("Account sign-in is not configured yet. Add your Supabase project URL and publishable key first.");
    const {error}=await client.auth.signInWithOAuth({provider:"google",options:{redirectTo:redirectUrl(),queryParams:{prompt:"select_account"}}});
    if(error)throw error;
  }
  async function sendPhoneCode(phone){
    if(!client)throw Error("Account sign-in is not configured yet. Add your Supabase project URL and publishable key first.");
    const value=String(phone||"").trim();
    if(!e164(value))throw Error("Enter your phone number with country code, for example +14155552671.");
    const {error}=await client.auth.signInWithOtp({phone:value,options:{shouldCreateUser:true}});
    if(error)throw error;
    return value;
  }
  async function linkGoogle(){
    if(!client)throw Error("Supabase is not configured.");
    const {error}=await client.auth.linkIdentity({provider:"google",options:{redirectTo:redirectUrl(),queryParams:{prompt:"select_account"}}});
    if(error)throw error;
  }
  async function sendPhoneLink(phone){
    if(!client)throw Error("Supabase is not configured.");
    const value=String(phone||"").trim();
    if(!e164(value))throw Error("Enter your phone number with country code, for example +14155552671.");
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
  window.evaluatrixAuth=Object.freeze({configured,client,getSession,signInGoogle,linkGoogle,sendPhoneCode,verifyPhoneCode,sendPhoneLink,verifyPhoneLink,signOut,clearLocalSession,deleteAccount,loadProgress,createProgress,saveProgress});
})();
