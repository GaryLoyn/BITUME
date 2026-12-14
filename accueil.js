'use strict';
const $=s=>document.querySelector(s)
let en=new URLSearchParams(location.search).get('lang')==='en',mode='login'
const tr=(a,b)=>en?b:a
function draw(){
 const signup=mode==='signup',reset=mode==='reset'
 document.documentElement.lang=en?'en':'fr'
 document.title=tr('BITUME — Jeu de cartes en ligne à Paris','BITUME — Online Card Game in Paris')
 $('#about').textContent=tr('Jeu de cartes en ligne à Paris. Collectionne les cartes des 8 clans et découvre les 8 mythiques.','An online card game set in Paris. Collect cards from all 8 clans and discover the 8 mythics.')
 $('#lang').textContent=en?'FR':'EN'
 $('.poster img').alt=tr('HYE Delta, Kaïros et Nyx devant la tour Eiffel','HYE Delta, Kaïros and Nyx in front of the Eiffel Tower')
 $('.brand p').innerHTML=tr('Une ville. Huit clans. Une seule légende. <em>La tienne.</em>','One city. Eight clans. One legend. <em>Yours.</em>')
 $('h2').innerHTML=reset?tr('Mot de passe <em>oublié ?</em>','Forgot your <em>password?</em>'):tr('Bienvenue dans <em>Paris</em>','Welcome to <em>Paris</em>')
 $('#login').textContent=tr('Connexion','Sign in')
 $('#signup').textContent=tr('Inscription','Sign up')
 $('#login').setAttribute('aria-pressed',String(!signup))
 $('#signup').setAttribute('aria-pressed',String(signup))
 $('.gift').hidden=$('#pseudo').hidden=!signup
 $('.gift span').textContent=tr('Pack prévu pour les nouveaux comptes · 8 cartes, 300 pièces, 50 fragments et 1 booster Rare.','Planned welcome pack · 8 cards, 300 coins, 50 shards and 1 Rare booster.')
 $('#pseudo span').textContent=tr('Pseudo','Player name')
 $('#mailLabel').textContent=tr('Adresse e-mail','Email address')
 $('#mail').placeholder=tr('nom@exemple.fr','name@example.com')
 $('#secret').hidden=$('#google').hidden=reset
 $('#secret span').textContent=tr('Mot de passe','Password')
 $('#forgot').hidden=signup
 $('#forgot').textContent=reset?tr('Retour à la connexion','Back to sign in'):tr('Mot de passe oublié ?','Forgot your password?')
 $('.submit').textContent=reset?tr('Envoyer le lien','Send reset link'):signup?tr('Créer mon compte','Create account'):tr('Se connecter','Sign in')
 $('#google span').textContent=tr('Continuer avec Google','Continue with Google')
 $('.notice').textContent=tr('Aperçu des comptes en ligne · Connexion indisponible pour le moment.','Online account preview · Sign-in is currently unavailable.')
 $('.or').textContent=tr('OU','OR')
 let ongoing=false
 try{ongoing=!!sessionStorage.getItem('bitume-v12-guest:bitume-v2')}catch{}
 $('#guest').innerHTML=(ongoing?tr('Reprendre en invité','Resume guest game'):tr('Jouer en invité','Play as guest'))+' <span>→</span>'
 $('#guest').href='jeu/index.html?lang='+document.documentElement.lang
 $('.sub').textContent=tr('Partie temporaire dans cet onglet.','Temporary game in this tab.')
 $('footer').textContent=tr('57 CARTES  /  8 CLANS  /  8 MYTHIQUES','57 CARDS  /  8 CLANS  /  8 MYTHICS')
}
$('#login').onclick=()=>{mode='login';draw()}
$('#signup').onclick=()=>{mode='signup';draw()}
$('#forgot').onclick=()=>{mode=mode==='reset'?'login':'reset';draw()}
$('#lang').onclick=()=>{en=!en;draw()}
$('form').onsubmit=e=>e.preventDefault()
window.addEventListener('pageshow',draw)
draw()
