// BITUME — serveur local de test : sert le dépôt en mode invité, et ajoute en mémoire à jeu.js des scènes de test (rien n'est modifié sur le disque).
'use strict'
const http = require('http'), fs = require('fs'), path = require('path')

const ROOT = process.env.BITUME_ROOT || path.join(__dirname, '..') // BITUME_ROOT : servir une autre copie du jeu (mesure avant/après)
const HOOK = "S.ov={type:'menu'};render();"
// Scènes de test : même principe que le mode Réalisateur (vraie manche du Labo, finish() n'écrit rien), réservé aux tests
const SCENES = `
function scene14T({atk,def,hp=12,volts=12,myV=0,opV=0,koOnly=false,round=4,prev=null,second=false,myHp=null,terrain=null,defHand=null}){
 clearTimeout(S.clashTimer);stopTimer();log11=[];before11={q:quests().map(q=>q[1]),pts:v10().pts,frag:m8().frag,xp:progress().xp};match='lab';finalBlow=-1;if(typeof koCause14!=='undefined')koCause14=[null,null];run=null;S.mode=terrain==null?null:{clan:terrain};labHand=[atk];labMirror=false;page='lab'
 S.me=newPlayer([atk],9);S.op=newPlayer(defHand||[def],9);S.op.hand.forEach(c=>c.cpu=true);S.opName='Labo · Démo'
 S.me.volts=S.op.volts=volts;S.me.hp=S.op.hp=hp;S.me.prev=prev;if(myHp!=null)S.me.hp=myHp
 const bet=(p,v)=>({c:p.hand[0],v:Math.max(0,Math.min(v,p.volts)),rage:false})
 S.me.pend=bet(S.me,myV);S.op.pend=bet(S.op,opV);S.round=round;S.first='me';S.opFirst=second;S.ov=null;S.msg=null;S.sel=null
 if(koOnly)S.op.hp=0
}
window.__T={S,CARDS,PERSO14,
 manche:async o=>{scene14T(o);render();await clash();clearTimeout(S.clashTimer);await wait(300);if((o.round??4)<4){S.phase='wait';$('#clash').classList.remove('show');return} // manches 1 à 3 : on s'arrête après le combat (pas de manche suivante)
 S.phase='done';endRound();while(S.phase!=='end'||!S.ov)await wait(100)},
 ko:async o=>{scene14T({...o,koOnly:true});render();await finish()},
 choix:o=>{scene14T(o);S.me.pend=null;S.phase='myPick';S.opFirst=true;render()}}; // écran de choix : l'adversaire a déjà engagé sa carte`

function serveur() {
  const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.ttf': 'font/ttf' }
  const srv = http.createServer((req, res) => {
    const url = decodeURIComponent(req.url.split('?')[0]).replace(/\/$/, '/index.html')
    const file = path.join(ROOT, url)
    if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end() }
    let body = fs.readFileSync(file)
    if (url === '/jeu/jeu.js') { const s = body.toString('utf8'), at = s.lastIndexOf(HOOK); body = s.slice(0, at + HOOK.length) + SCENES + s.slice(at + HOOK.length) }
    res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' }); res.end(body)
  })
  return new Promise(r => srv.listen(0, '127.0.0.1', () => r(srv)))
}

module.exports = { serveur }
