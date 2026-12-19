// BITUME — charge le vrai jeu/jeu.js dans une machine virtuelle Node (aucun navigateur), pour les tests.
// Le fichier n'est jamais modifié sur le disque : on ajoute seulement, en mémoire, une ligne qui expose les fonctions internes.
'use strict'
const fs = require('fs'), path = require('path'), vm = require('vm')

const JEU = path.join(__dirname, '..', 'jeu', 'jeu.js')
const HOOK = "S.ov={type:'menu'};render();"
const EXPOSE = `
globalThis.__b={S,CARDS,POOL,PERSO14,makeCardInstance,newPlayer,aiPick,resolve,side,rageCost,cost,cardLvl,loadSave,
 XP_REQ,TRAIN_COSTS,REWARD,START_OWNED,DEFAULT_XP,VERSION,MAX_STARS,skin,skin7,rarity,sigText,CLANS,deckStars,legal11,start,fight,endRound,
 get save(){return save},get match(){return match},get log11(){return log11},get finalBlow(){return finalBlow},
 survival,progress,quests,v10,BOSSES,terrain,get run(){return run},set run(v){run=v},get enemyRating(){return enemyRating},
 get koCause14(){return typeof koCause14==='undefined'?null:koCause14},imposerIA(f){aiPick=f}};` // imposerIA : enquête K.-O. fantômes, choix adverses imposés (tests seulement)

// Générateur pseudo-aléatoire déterministe (mulberry32) : mêmes duels à chaque exécution
function rng(seed) {
  let s = seed >>> 0
  return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296 }
}

// DOM factice : toute propriété ou tout appel renvoie un objet inerte
const dummy = new Proxy(function () {}, {
  get: (t, k) => k === Symbol.iterator ? function* () {} : k === Symbol.toPrimitive ? () => '' : k === 'length' ? 0 : k === 'then' ? undefined : dummy,
  apply: () => dummy, construct: () => dummy, set: () => true
})

/** Charge le moteur. store : sauvegarde initiale ({clé: valeur}) ; seed : graine du hasard.
 *  Les minuteries sont accélérées : chaque attente se résout au tour suivant de la boucle Node. */
function charger({ store = {}, seed = 15 } = {}) {
  const data = structuredClone(store), asserts = []
  let clock = 0, nextId = 1
  const live = new Set()
  const later = (fn, id) => { live.add(id); setImmediate(() => { if (live.delete(id)) fn() }); return id }
  const ctx = {
    document: dummy, navigator: {}, location: { search: '', href: '' }, history: dummy,
    invite12: { get: (k, d) => k in data ? structuredClone(data[k]) : d, set: (k, v) => { data[k] = structuredClone(v) } },
    sessionStorage: dummy, localStorage: dummy,
    setTimeout: fn => later(fn, nextId++), clearTimeout: id => live.delete(id),
    setInterval: fn => { const id = nextId++; live.add(id); const tick = () => { if (!live.has(id)) return; clock += 40; fn(); setImmediate(tick) }; setImmediate(tick); return id },
    clearInterval: id => live.delete(id), requestAnimationFrame: () => 0,
    // Mouvements réduits : les effets de canvas sont sautés (ils n'influencent pas les règles)
    MutationObserver: class { observe() {} }, matchMedia: () => ({ matches: true, addEventListener() {} }),
    performance: { now: () => clock }, URLSearchParams, structuredClone,
    console: { ...console, assert: (ok, msg) => { if (!ok) asserts.push(msg) }, log() {}, warn() {} }
  }
  ctx.window = ctx; ctx.globalThis = ctx; ctx.self = ctx
  vm.createContext(ctx)
  vm.runInContext('Math.random=globalThis.__rnd', Object.assign(ctx, { __rnd: rng(seed) }))
  // Fichiers de clan (jeu/clans/*.js) chargés avant jeu.js, comme dans la page : les 10 000 duels prouvent qu'ils ne changent pas les règles
  const CLANS = path.join(path.dirname(JEU), 'clans')
  if (fs.existsSync(CLANS)) for (const f of fs.readdirSync(CLANS).filter(f => f.endsWith('.js')).sort()) vm.runInContext(fs.readFileSync(path.join(CLANS, f), 'utf8'), ctx, { filename: 'clans/' + f })
  let src = fs.readFileSync(JEU, 'utf8')
  const at = src.lastIndexOf(HOOK)
  if (at < 0) throw Error("Point d'accroche introuvable dans jeu.js : " + HOOK)
  src = src.slice(0, at + HOOK.length) + EXPOSE + src.slice(at + HOOK.length)
  vm.runInContext(src, ctx, { filename: 'jeu.js' })
  if (asserts.length) throw Error('Auto-tests internes de jeu.js en échec : ' + asserts.join(', '))
  return { B: ctx.__b, store: data }
}

const tick = () => new Promise(r => setImmediate(r))
async function attendre(test, max = 200000) { for (let i = 0; i < max; i++) { if (test()) return; await tick() } throw Error('Délai dépassé') }

/** Joue un duel Rapide complet avec le vrai moteur ; mon camp est joué par l'IA du jeu. Renvoie le résultat. */
async function duelComplet(B) {
  const { S } = B
  B.start()
  if (S.ov && S.ov.type === 'menu') throw Error('Duel refusé par le jeu (équipe non valide, ex. plus de 25 étoiles)')
  while (S.phase !== 'end') {
    await attendre(() => S.phase === 'myPick' || S.phase === 'end')
    if (S.phase === 'end') break
    const p = B.aiPick(S.me, S.op, S.opFirst ? S.op.pend.c : null, !S.opFirst)
    S.sel = { c: p.c, v: p.v, rage: p.rage }
    B.fight()
    await attendre(() => S.phase === 'done' || S.phase === 'end')
    if (S.phase === 'done') B.endRound()
  }
  await attendre(() => S.ov && S.ov.type === 'end')
  return { res: S.ov.res, earned: S.ov.earned, hp: [S.me.hp, S.op.hp], volts: [S.me.volts, S.op.volts], round: S.round }
}

module.exports = { charger, duelComplet, attendre, rng }
