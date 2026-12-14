'use strict';
const cloud12=(()=>{
 const {url,publishableKey:key,google}=window.BITUME_CONFIG
 if(!url&&!key)return null
 if(!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url)||!/^sb_publishable_[\w-]+$/.test(key))return null
 const db=supabase.createClient(url,key,{auth:{flowType:'pkce',persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}})
 const check=async request=>{const {data,error}=await request;if(error)throw error;return data}
 async function user(){return (await check(db.auth.getSession())).session?.user}
 async function read(id){
  return check(db.from('player_saves').select('revision,state,updated_at,profiles(pseudo)').eq('user_id',id).maybeSingle())
 }
 async function write(id,revision,state){
  const row=await check(db.from('player_saves').update({state}).eq('user_id',id).eq('revision',revision).select('revision').maybeSingle())
  if(!row)throw Error('CONFLICT')
  return row.revision
 }
 return {db,google,check,user,read,write}
})()
