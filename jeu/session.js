'use strict';
let invite12
const params12=new URLSearchParams(location.search)
function script12(src,next){
 const script=document.createElement('script')
 script.src=src;script.onload=next;document.body.append(script)
}
async function startCloud12(){
 const {db,user,read,write}=cloud12
 const u=await user()
 if(!u)throw Error('AUTH')
 const row=await read(u.id)
 if(!row)throw Error('PROFILE')
 let version=row.revision,pending=null,running=false,blocked=false
 const bar=document.querySelector('#guest12'),en=params12.get('lang')==='en'
 const tr=(a,b)=>en?b:a
 const normal=tr('← Compte','← Account')
 const data={'bitume-v2':row.state,'cdb-lang':en?'en':'fr'}
 data['bitume-v2'].v6={...row.state.v6,nick:row.profiles.pseudo}
 bar.href='../index.html?lang='+(en?'en':'fr')
 bar.textContent=normal
 function stop(){
  document.querySelectorAll('#app,#ov,#clash,.tools,#evo').forEach(el=>el.inert=true);blocked=true;bar.textContent=tr('Conflit · Recharger','Conflict · Reload')
  alert(tr('Compte ou sauvegarde modifié ailleurs. Les changements non synchronisés seront perdus au rechargement.','Account or save changed elsewhere. Unsynced changes will be lost on reload.'))
 }
 db.auth.onAuthStateChange((event,session)=>{if(!session||session.user.id!==u.id)location.replace(bar.href)})
 async function flush(){
  if(running||!pending||blocked)return
  running=true
  try{
   while(pending){
    const snapshot=pending
    bar.textContent=tr('Enregistrement…','Saving…')
    version=await write(u.id,version,snapshot)
    if(pending===snapshot)pending=null
   }
   bar.textContent=normal
  }catch(e){
   if(e.message==='CONFLICT')stop()
   else bar.textContent=tr('Échec · Réessayer','Failed · Retry')
  }finally{running=false}
 }
 addEventListener('beforeunload',event=>{if(pending&&!blocked){event.preventDefault();event.returnValue=true}})
 addEventListener('online',flush)
 addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
 bar.onclick=e=>{if(pending&&!blocked){e.preventDefault();flush()}}
 invite12={get:(k,d)=>data[k]??d,set(k,v){
  data[k]=v
  if(k==='bitume-v2'&&!blocked){pending=structuredClone(v);flush()}
 }}
 if(params12.has('welcome')&&version===1&&row.state.v12?.welcome){
  history.replaceState(null,'','?cloud=1&lang='+(en?'en':'fr'))
  const card=document.createElement('dialog');card.className='welcome12'
  card.innerHTML='<h1>BITUME</h1><h2>'+tr('Nouvelle recrue du Bitume','Bitume rookie')+'</h2><p>'+tr('8 cartes · 300 pièces · 50 fragments · 1 booster Rare','8 cards · 300 coins · 50 shards · 1 Rare booster')+'</p><button>'+tr('Entrer dans Paris','Enter Paris')+'</button>'
  document.body.append(card);card.showModal();card.querySelector('button').onclick=()=>card.close()
 }
 script12('jeu.js')
}
if(!params12.has('cloud'))script12('invite.js',()=>script12('jeu.js'))
else{ // partie en ligne seulement : Supabase (≈ 220 Ko) n'est plus chargé pour les invités
 const charger12=src=>new Promise((ok,ko)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>ko(Error('LOAD '+src));document.body.append(s)})
 ;['../config.js','../supabase.js','../cloud.js'].reduce((p,src)=>p.then(()=>charger12(src)),Promise.resolve())
  .then(startCloud12).catch(()=>{document.querySelector('#guest12').textContent='← Connexion requise / Sign in'})
}

