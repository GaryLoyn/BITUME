'use strict';
if(cloud12){
 const {db,google,check,user,read,write}=cloud12
 const base=new URL('index.html',location.href)
 const back=()=>base.href+'?lang='+(en?'en':'fr')
 let busy=false,account=null,resetting=new URLSearchParams(location.search).has('recovery')
 const panel=document.createElement('section')
 $('.content').before(panel)
 panel.hidden=true
 const message=s=>{const box=panel.hidden?$('.notice'):panel.querySelector('[role=status]');box.textContent=s}
 function form(){
  if(!panel.hidden)return
  document.querySelectorAll('input,.submit').forEach(el=>el.disabled=busy)
  $('#google').hidden=!google||mode==='reset';$('#google').disabled=busy||!google
  $('#mail').required=true;$('#nick').required=mode==='signup';$('#nick').maxLength=16;$('#nick').pattern='[A-Za-z0-9_\\-]{3,16}'
  $('#nick').placeholder='HYE5081';$('#password').required=mode!=='reset';$('#password').minLength=mode==='signup'?10:1
  $('#password').autocomplete=mode==='signup'?'new-password':'current-password'
  document.getElementById('nick').disabled=mode!=='signup';document.getElementById('password').disabled=mode==='reset';
  message(mode==='signup'?tr('Pseudo de 3 à 16 lettres sans accents, chiffres, _ ou -. Mot de passe de 10 caractères minimum.','Name of 3–16 letters A-Z, digits, _ or -. Password of at least 10 characters.'):tr('Compte BITUME','BITUME account'))
 }
 async function run(fn){
  if(busy)return
  busy=true
  try{await fn()}catch(err){
   message(err.code==='23505'?tr('Pseudo indisponible ou compte déjà initialisé.','Name taken or account already set up.'):err.message==='CONFLICT'?tr('Sauvegarde modifiée ailleurs. Recharge la page.','Save changed elsewhere. Reload the page.'):tr('Action impossible. Vérifie tes informations et ta connexion.','Action failed. Check your details and connection.'))
  }finally{busy=false}
 }
 function view(title){
  $('.content').hidden=true;panel.hidden=false;panel.className='account';panel.replaceChildren()
  const h=document.createElement('h2');h.textContent=title;panel.append(h)
  const status=document.createElement('p');status.setAttribute('role','status');panel.append(status)
 }
 function btn(name,fn){
  const b=document.createElement('button');b.textContent=name;b.onclick=()=>run(fn);panel.append(b)
 }
 const leave=()=>btn(tr('Déconnexion','Sign out'),async()=>{await check(db.auth.signOut({scope:'local'}));location.replace(back())})
 function input(type,label){
  const x=document.createElement('input');x.type=type;x.placeholder=label;x.setAttribute('aria-label',label);panel.append(x);return x
 }
 const play=()=>location.assign('jeu/index.html?cloud=1&lang='+(en?'en':'fr'))
 function options(){
  const o=[]
  for(const [local,key,title] of [[true,'bitume-v2',tr('Partie locale','Local game')],[false,'bitume-v12-guest:bitume-v2',tr('Partie invitée','Guest game')]]){
   try{
    const s=JSON.parse((local?localStorage:sessionStorage).getItem(key))
    if(Array.isArray(s?.owned)&&Array.isArray(s.deck)&&s.xp&&s.cleared&&Number.isInteger(s.money)&&Number.isInteger(s.w)&&Number.isInteger(s.l))
     o.push([s,title+' · '+s.owned.length+' '+tr('cartes','cards')+' · '+s.money+' B'])
   }catch{}
  }
  return o
 }
 async function profile(){
  if(!account)return
  view(tr('Mon compte','My account'));leave()
  if(resetting){
   const pw=input('password',tr('Nouveau mot de passe','New password'));pw.autocomplete='new-password'
   btn(tr('Valider le mot de passe','Save password'),async()=>{
    if(pw.value.length<10)return message(tr('10 caractères minimum','10 characters minimum'))
    await check(db.auth.updateUser({password:pw.value}));location.replace(back())
   });return
  }
  const row=await read(account.id)
  if(row){
   view(row.profiles.pseudo)
   message(tr('Sauvegarde en ligne','Cloud save')+' · '+row.state.owned.length+' '+tr('cartes','cards')+' · '+row.state.money+' B')
   btn(tr('Reprendre en ligne','Continue online'),play)
   for(const [s,name] of options())btn(tr('Remplacer par • ','Replace with • ')+name,async()=>{
    if(!confirm(tr('Remplacer la progression en ligne par cette partie ?','Replace online progress with this game?')))return
    await write(account.id,row.revision,s);play()
   })
  }else{
   view(tr('Choisis ton départ','Choose your start'))
   const nick=input('text',tr('Pseudo unique','Unique nickname'));nick.maxLength=16
   nick.value=account.user_metadata?.bitume_name||''
   async function start(s){
    if(!/^[A-Za-z0-9_-]{3,16}$/.test(nick.value))return message(tr('Pseudo de 3 à 16 caractères A-Z, 0-9, _ ou -.','Use 3–16 letters A-Z, digits, _ or -.'))
    if(s&&!confirm(tr('Utiliser cette partie pour ton compte ?','Use this game for your account?')))return
    await check(db.rpc('bitume_start',{p_name:nick.value,p_import:s,p_owner:account.id}))
    location.assign('jeu/index.html?cloud=1&lang='+(en?'en':'fr')+(s?'':'&welcome=1'))
   }
   for(const [s,name] of options())btn(name,()=>start(s))
   btn(tr('Nouvelle partie + pack de bienvenue','New game + welcome pack'),()=>start(null))
  }
  leave()
 }
 document.addEventListener('click',e=>{if(e.target.closest('#forgot,#signup,#login,#lang')){if(!panel.hidden)run(profile);else form()}})
 window.addEventListener('pageshow',e=>{if(e.persisted)location.reload();else form()})
 $('form').onsubmit=e=>{
  e.preventDefault()
  run(async()=>{
   const email=$('#mail').value.trim(),password=$('#password').value
   if(mode==='reset'){
    await check(db.auth.resetPasswordForEmail(email,{redirectTo:back()+'&recovery=1'}))
    return message(tr('Si le compte existe, consulte tes e-mails.','If the account exists, check your email.'))
   }
   const result=await check(mode==='signup'?db.auth.signUp({email,password,options:{emailRedirectTo:back(),data:{bitume_name:$('#nick').value}}}):db.auth.signInWithPassword({email,password}))
   $('#password').value=''
   if(!result.session)return message(tr('Consulte tes e-mails et ouvre le lien dans ce navigateur.','Check your email and open the link in this browser.'))
   account=result.session.user;await profile()
  })
 }
 $('#google').onclick=()=>run(()=>check(db.auth.signInWithOAuth({provider:'google',options:{redirectTo:back()}})))
 db.auth.onAuthStateChange(event=>{if(event==='PASSWORD_RECOVERY')resetting=true})
 form();run(async()=>{account=await user();if(account)await profile();else if(resetting)message(tr('Lien expiré ou navigateur différent. Demande un nouveau lien.','Expired link or different browser. Request another link.'))})
}

