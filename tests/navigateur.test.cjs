// BITUME — tests navigateur (Playwright) : les dix personnages, doubles entrées, volume maître, Fêlure, appui long, version.
// Lancer : node --test tests/   (Playwright : npm install dans tests/, ou PLAYWRIGHT_DIR=<dossier node_modules contenant playwright>)
// Le jeu est servi localement en mode invité ; jeu.js reçoit en mémoire seulement une ligne de test (rien n'est modifié sur le disque).
'use strict'
const test = require('node:test'), assert = require('node:assert/strict')
const http = require('http'), fs = require('fs'), path = require('path')

let playwright
try { playwright = require('playwright') } catch { try { playwright = require(path.join(process.env.PLAYWRIGHT_DIR || '', 'playwright')) } catch {} }

const ROOT = path.join(__dirname, '..')
const HOOK = "S.ov={type:'menu'};render();"
// Scènes de test : même principe que le mode Réalisateur (vraie manche du Labo, finish() n'écrit rien), réservé aux tests
const SCENES = `
function scene14T({atk,def,hp=12,volts=12,myV=0,opV=0,koOnly=false}){
 clearTimeout(S.clashTimer);stopTimer();log11=[];before11={q:quests().map(q=>q[1]),pts:v10().pts,frag:m8().frag,xp:progress().xp};match='lab';finalBlow=-1;run=null;S.mode=null;labHand=[atk];labMirror=false;page='lab'
 S.me=newPlayer([atk],9);S.op=newPlayer([def],9);S.op.hand.forEach(c=>c.cpu=true);S.opName='Test'
 S.me.volts=S.op.volts=volts;S.me.hp=S.op.hp=hp
 const bet=(p,v)=>({c:p.hand[0],v:Math.max(0,Math.min(v,p.volts)),rage:false})
 S.me.pend=bet(S.me,myV);S.op.pend=bet(S.op,opV);S.round=4;S.first='me';S.opFirst=false;S.ov=null;S.msg=null;S.sel=null
 if(koOnly)S.op.hp=0
}
window.__T={S,CARDS,PERSO14,
 manche:async o=>{scene14T(o);render();await clash();clearTimeout(S.clashTimer);await wait(300);S.phase='done';endRound();while(S.phase!=='end'||!S.ov)await wait(100)},
 ko:async o=>{scene14T({...o,koOnly:true});render();await finish()}};`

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

// Instrumentation audio posée avant le jeu : moteur audio, volume maître (gain relié à la sortie), suspensions/reprises
const AUDIO = () => {
  window.__A = { log: [], ac: null, master: null }
  const P = AudioContext.prototype, s = P.suspend, r = P.resume
  P.suspend = function () { __A.ac = this; __A.log.push(['suspend', performance.now()]); return s.call(this) }
  P.resume = function () { __A.ac = this; __A.log.push(['resume', performance.now()]); return r.call(this) }
  const c = GainNode.prototype.connect
  GainNode.prototype.connect = function (d, ...a) { if (d instanceof AudioDestinationNode) { __A.master = this; __A.ac = this.context } return c.call(this, d, ...a) }
}

const DIX = { HYE: 0, Rox: 4, 'Râjah': 5, 'Kaïros': 50, Miro: 9, 'Prof. Pschitt': 41, Rivet: 16, 'Fêlure': 44, Dalle: 24, Basilic: 30 }
const SIG = { HYE: 'hye', Rox: 'phx', 'Râjah': 'claw', 'Kaïros': 'ecl', Miro: 'mir', 'Prof. Pschitt': 'psc', Rivet: 'riv', 'Fêlure': 'fel', Dalle: 'dal', Basilic: 'bas' }
const NEUTRE = 1 // Naya : sans signature, adversaire neutre

let srv, browser, base
test.before(async () => {
  if (!playwright) return
  srv = await serveur(); base = `http://127.0.0.1:${srv.address().port}`
  const opts = { args: ['--autoplay-policy=no-user-gesture-required'] }
  try { browser = await playwright.chromium.launch(opts) } catch { browser = await playwright.chromium.launch({ ...opts, channel: 'chrome' }) }
})
test.after(async () => { await browser?.close(); srv?.close() })

async function page(viewport = { width: 375, height: 812 }) {
  const ctx = await browser.newContext({ viewport, hasTouch: viewport.width < 768 })
  const p = await ctx.newPage(), erreurs = []
  p.on('pageerror', e => erreurs.push(e.message))
  await p.addInitScript(AUDIO)
  await p.goto(base + '/jeu/?invite=1')
  await p.waitForFunction(() => window.__T && document.querySelector('[data-a=quick]'))
  await p.evaluate(() => { window.__T.S.speed = 1 })
  return { p, erreurs, ctx }
}
const skip = () => !playwright && 'Playwright absent : npm install dans tests/ ou PLAYWRIGHT_DIR'

test('version 14b.1 affichée (accueil et jeu) ; mode Réalisateur absent du jeu normal', { skip: skip() }, async () => {
  const { p, ctx } = await page()
  assert.match(await p.locator('.city6 small').innerText(), /14b\.1/)
  assert.equal(await p.evaluate(() => !!document.querySelector('script[src*=realisateur]') || !!window.BITUME), false)
  await p.goto(base + '/index.html')
  assert.match(await p.locator('header b').innerText(), /V14b\.1/)
  await ctx.close()
})

test('appui long en combat : texte non sélectionnable sur le plateau, menus inchangés', { skip: skip() }, async () => {
  const { p, ctx } = await page()
  await p.click('[data-a=quick]')
  await p.waitForSelector('#myHand .card')
  const us = await p.evaluate(() => ['#app', '#clash', '#myHand .card', '#ov'].map(s => getComputedStyle(document.querySelector(s)).userSelect))
  assert.deepEqual(us, ['none', 'none', 'none', 'auto'])
  await ctx.close()
})

for (const [nom, id] of Object.entries(DIX)) {
  test(`${nom} : manche gagnée avec sa signature, puis son K.-O., sans erreur`, { skip: skip() }, async () => {
    const { p, erreurs, ctx } = await page()
    await p.evaluate(() => { window.__T.S.speed = 3 })
    const vu = p.evaluate(sig => new Promise(r => { const o = new MutationObserver(() => { if (document.querySelector(`.sig14.${sig}14`)) { o.disconnect(); r(true) } }); o.observe(document.body, { subtree: true, childList: true }); setTimeout(() => r(false), 9000) }), SIG[nom])
    await p.evaluate(([a, d]) => window.__T.manche({ atk: a, def: d, myV: 12, opV: 0 }), [id, NEUTRE])
    assert.equal(await vu, true, 'signature visible')
    const ko = await p.evaluate(async ([a, d, sig]) => { const t = performance.now(); const fin = window.__T.ko({ atk: a, def: d }); await new Promise(r => setTimeout(r, 300)); const scene = !!document.querySelector(`.ko14.${sig}k14`); await fin; return { scene, ms: performance.now() - t, reste: !!document.querySelector('.ko14') } }, [id, NEUTRE, SIG[nom]])
    assert.equal(ko.scene, true, 'scène de K.-O. propre au personnage')
    assert.equal(ko.reste, false, 'la scène se retire')
    assert.ok(ko.ms < 3000, `K.-O. trop long : ${Math.round(ko.ms)} ms à vitesse ×3`)
    assert.deepEqual(erreurs, [])
    await ctx.close()
  })
}

test('double entrée : les deux personnages entrent ensemble, une seule bulle à la fois', { skip: skip() }, async () => {
  const { p, ctx } = await page()
  const r = await p.evaluate(async () => {
    const vu = { cls: new Set(), bulles: 0 }
    const o = new MutationObserver(() => { vu.bulles = Math.max(vu.bulles, document.querySelectorAll('.bub14').length); document.querySelectorAll('#clash .in14').forEach(e => vu.cls.add(e.className)) })
    o.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] })
    await window.__T.manche({ atk: 9, def: 30 }); o.disconnect()
    return { cls: [...vu.cls].join(' '), bulles: vu.bulles }
  })
  assert.match(r.cls, /mirin14/); assert.match(r.cls, /basin14/)
  assert.equal(r.bulles, 1)
  await ctx.close()
})

test('Fêlure : silence bref au K.-O., le son revient (fin normale, toucher, bouton Son)', { skip: skip() }, async () => {
  const { p, ctx } = await page()
  await p.click('#sndBtn'); await p.click('#sndBtn') // crée le moteur audio par un vrai clic
  const r = await p.evaluate(async () => {
    const T = window.__T, w = ms => new Promise(x => setTimeout(x, ms)), out = {}
    __A.log = []; let t = performance.now(); await T.ko({ atk: 44, def: 1 })
    out.normal = { ms: performance.now() - t, log: __A.log.map(x => x[0]), etat: __A.ac?.state }
    __A.log = []; const f = T.ko({ atk: 44, def: 1 }); await w(560); out.pendant = __A.ac.state; document.querySelector('.ko14').click(); await f; await w(100)
    out.toucher = __A.ac.state
    const g = T.ko({ atk: 44, def: 1 }); await w(500); document.getElementById('sndBtn').click(); out.gainCoupe = __A.master.gain.value; await w(150); document.getElementById('sndBtn').click(); await g; await w(200)
    out.bouton = { etat: __A.ac.state, gain: __A.master.gain.value, muet: T.S.muted }
    return out
  })
  assert.deepEqual(r.normal.log, ['suspend', 'resume'])
  assert.equal(r.normal.etat, 'running')
  assert.ok(r.normal.ms < 3500, `K.-O. de Fêlure : ${Math.round(r.normal.ms)} ms`)
  assert.equal(r.pendant, 'suspended'); assert.equal(r.toucher, 'running')
  assert.equal(r.gainCoupe, 0)
  assert.deepEqual(r.bouton, { etat: 'running', gain: 1, muet: false })
  await ctx.close()
})

test('volume maître : Son coupé = 0 partout, Son rétabli = 1, aucune coupure Fêlure si Son coupé', { skip: skip() }, async () => {
  const { p, ctx } = await page()
  await p.click('#sndBtn')
  const r = await p.evaluate(async () => { const T = window.__T; __A.log = []; const coupe = { muet: T.S.muted, gain: __A.master?.gain.value ?? 0 }; await T.ko({ atk: 44, def: 1 }); return { coupe, suspensions: __A.log.length } })
  await p.click('#sndBtn')
  const apres = await p.evaluate(() => ({ muet: window.__T.S.muted, gain: __A.master.gain.value }))
  assert.equal(r.coupe.muet, true); assert.equal(r.coupe.gain, 0); assert.equal(r.suspensions, 0)
  assert.deepEqual(apres, { muet: false, gain: 1 })
  await ctx.close()
})

test('PC 16:9 : manche Basilic contre Miro sans erreur', { skip: skip() }, async () => {
  const { p, erreurs, ctx } = await page({ width: 1280, height: 720 })
  await p.evaluate(() => { window.__T.S.speed = 3 })
  await p.evaluate(() => window.__T.manche({ atk: 30, def: 9, myV: 12 }))
  assert.deepEqual(erreurs, [])
  await ctx.close()
})
