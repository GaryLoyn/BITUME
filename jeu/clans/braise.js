// BITUME V14c Lot 2 — clan Braise : Big-O, Flare, Mèche, Basalte (validés par le créateur).
// Rox, Râjah et Kaïros restent définis dans jeu.js, inchangés. Les règles ne changent pas : répliques, effets et sons seulement.
// Bluff : tout se joue dans le combat, une fois les deux mises confirmées ; rien ici ne s'affiche ni ne sonne pendant le choix.
'use strict';
(window.BITUME_CLANS14 = window.BITUME_CLANS14 || []).push(({ PERSO14, ANIM14, SONS14, sfx14, dual, S, $ }) => {
  const braises = n => '<b class="be"></b>'.repeat(n) // braises communes au clan
  const tag = (x, html, ms) => {
    const z = $('#cz' + x); if (!z) return
    z.insertAdjacentHTML('beforeend', `<i class="vtag14" aria-hidden="true">${html}</i>`)
    const el = z.lastElementChild; setTimeout(() => el.remove(), ms / S.speed)
  }
  const calme = nom => x => {
    const a = $('#clash .arena'); if (!a) return
    a.insertAdjacentHTML('beforeend', `<i class="vcalm14 bcalm14 from${x}" aria-hidden="true">${nom()}</i>`)
    const el = a.lastElementChild; setTimeout(() => el.remove(), 800 / S.speed)
  }
  const vers = g => {
    const ax = g.A.left - g.ar.left + g.A.width / 2, ay = g.A.top - g.ar.top + g.A.height / 2, bx = g.B.left - g.ar.left + g.B.width / 2, by = g.B.top - g.ar.top + g.B.height / 2
    return { ax, ay, bx, by, ang: Math.atan2(by - ay, bx - ax) * 180 / Math.PI, dist: Math.hypot(bx - ax, by - ay) }
  }
  const f = n => n.toFixed(1)

  const perso = (id, sig, son, l) => { PERSO14[id] = { in: l[0], atk: l[1], win: l[2], lose: l[3], sig, son: k => sfx14(son, k) } }
  perso(6, 'big', 'rire', [['Bienvenue au club.', 'Welcome to the club.'], ['Ha ! Ha ! Ha !', 'Ha! Ha! Ha!'], ['Pas sur la liste.', 'You\'re not on the list.'], ['Ça me fait rire.', 'That\'s funny.']])
  perso(7, 'flr', 'lumiere', [['Qui a coupé la lumière ?', 'Who turned off the lights?'], ['Lumière !', 'Lights on!'], ['Bonjour Paris.', 'Good morning, Paris.'], ['Juste une étincelle…', 'Just a spark…']])
  perso(36, 'mec', 'meche', [['Attention, ça chauffe.', 'Careful, it\'s hot.'], ['Allumage !', 'Ignition!'], ['Belleville brille ce soir.', 'Belleville shines tonight.'], ['Ça couve encore…', 'Still smouldering…']])
  perso(37, 'bsl', 'lave', [['J\'encaisse.', 'I can take it.'], ['À mon tour.', 'My turn.'], ['Chaque coup se rend.', 'Every blow comes back.'], ['Une égratignure de roche.', 'Just a chip in the stone.']])

  // ---------- BIG-O · MAGMA : uppercut doré, trois « HA ! » brûlants ; la cloche sonne s'il bloque vraiment un pouvoir ----------
  ANIM14.big = {
    entree: true, calme: calme(() => 'MAGMA'),
    attaque: () => '<b class="fist"></b>' + [0, 1, 2].map(i => `<b class="ha" style="--i:${i}">HA</b>`).join('') + braises(4),
    bloque: o => { tag(o.x, '<b class="bell"></b>', 1100); tag(1 - o.x, `<b class="nope">${dual('Pas sur la liste', 'Not on the list')}</b>`, 1300); sfx14('cloche', 1) },
    ko: () => '<b class="ring"></b><b class="bellko"></b>' + [0, 1, 2, 3, 4, 5].map(i => `<b class="bague" style="--i:${i}"></b>`).join('')
  }
  // ---------- FLARE · SUPERNOVA : les réverbères se rallument jusqu'à l'adversaire ; mise 0 (pouvoir actif) = toute la rue ----------
  ANIM14.flr = {
    entree: true, calme: calme(() => 'SUPERNOVA'),
    intensite: (k, o) => o.on ? 1 : .35, // intensité inversée : pleine lumière seulement si Étincelle (mise nulle) est réellement active
    attaque: (c, o) => {
      let rue = ''
      if (o.geo) {
        const v = vers(o.geo), n = 8, on = o.on ? n : 3
        rue = Array.from({ length: n }, (_, i) => { const t = (i + .5) / n; return `<b class="lamp${i < on ? ' on' : ''}" style="left:${f(v.ax + (v.bx - v.ax) * t)}px;top:${f(v.ay + (v.by - v.ay) * t)}px;--i:${o.on ? 0 : i}"></b>` }).join('')
      }
      return `${rue}<b class="dawn${o.on ? ' pleine' : ''}"></b>` + braises(3)
    },
    ko: () => '<b class="roofs"></b>' + Array.from({ length: 14 }, (_, i) => `<b class="win" style="left:${6 + (i % 7) * 13}%;bottom:${18 + Math.floor(i / 7) * 14}%;--i:${i}"></b>`).join('') + '<b class="sunrise"></b>'
  }
  // ---------- MÈCHE · RETOUR DE FLAMME : soudure, mèche qui court ; en perdant, le feu revient brûler (montant réel) ----------
  ANIM14.mec = {
    entree: true, calme: calme(() => dual('RETOUR DE FLAMME', 'BACKDRAFT')),
    attaque: (c, o) => {
      const fuse = o.geo ? (v => `<b class="fuse" style="left:${f(v.ax)}px;top:${f(v.ay + o.geo.A.height * .45)}px;width:${f(v.dist)}px;rotate:${f(v.ang)}deg"><i></i></b>`)(vers(o.geo)) : ''
      return `<b class="weld"></b>${'<b class="spk"></b>'.repeat(6)}${fuse}<b class="pop"></b>`
    },
    perd: o => { if (o.brule > 0) { tag(o.x, '<b class="couve"></b>', 1300); tag(1 - o.x, `<b class="retour">−${o.brule}</b>`, 1300) } }, // brûlure réellement infligée (0 si l'adversaire est à 2 PV)
    ko: () => '<b class="toits"></b>' + Array.from({ length: 9 }, (_, i) => `<b class="flamme" style="left:${6 + i * 11}%;--i:${i}"></b>`).join('') + [0, 1, 2].map(i => `<b class="gerbe" style="left:${25 + i * 25}%;--i:${i}"></b>`).join('')
  }
  // ---------- BASALTE · FAILLE ARDENTE : coulée de lave liquide qui refroidit ; en revanche, sa carapace se fend ----------
  ANIM14.bsl = {
    entree: true, calme: calme(() => dual('FAILLE ARDENTE', 'BLAZING RIFT')),
    attaque: (c, o) => {
      const coulee = o.geo ? (v => `<b class="coulee${o.on ? ' large' : ''}" style="left:${f(v.ax)}px;top:${f(v.ay + o.geo.A.height * .4)}px;width:${f(v.dist)}px;rotate:${f(v.ang)}deg"><i></i></b>`)(vers(o.geo)) : ''
      return `${o.on ? '<b class="carapace"></b>' : ''}<b class="impact"></b>${coulee}` + braises(3)
    },
    ko: () => '<b class="coeur"></b><b class="veines"></b><b class="croute"></b>'
  }

  // ---------- Sons (synthèse, muets si Son coupé ou Effets réduits, via sfx14) ----------
  const crepite = (noise, at) => noise('highpass', 3000, 5000, .8, .1, at, .25, .01, 35) // crépitement de feu commun au clan Braise
  SONS14.rire = ({ noise, tone }) => { for (let i = 0; i < 5; i++) noise('highpass', 4000, 3500, 3, .1, i * .04, .02, .002); for (const [at, fq] of [[.3, 150], [.42, 140], [.54, 130]]) tone('sawtooth', fq, fq * .8, .08, at, .1, .01, 0, 0, 700); crepite(noise, .5); tone('sine', 80, 40, .32, .64, .3, .004) }
  SONS14.cloche = ({ tone }) => { for (const at of [0, .18, .36]) { tone('sine', 1250, 1240, .07, at, .5, .002); tone('sine', 3120, 3100, .025, at, .3, .002) } }
  SONS14.lumiere = ({ noise, tone, k }) => { noise('bandpass', 2500, 1500, 2, .2, 0, .08, .003); for (let i = 0; i < 4; i++) tone('square', 120, 120, .012, .15 + i * .08, .06, .005, 0, 0, 900); tone('sine', 523, 1047, .04 + .05 * k, .45, .35, .05); crepite(noise, .6); tone('sine', 70, 45, .22, .66, .25, .005) }
  SONS14.meche = ({ noise, tone }) => { noise('bandpass', 3000, 2600, 4, .16, 0, .3, .01, 50); noise('highpass', 5000, 3000, 1, .14, .3, .35, .02); crepite(noise, .35); noise('lowpass', 1400, 100, .8, .35, .68, .12, .002); tone('sine', 140, 55, .28, .68, .2, .003) }
  SONS14.lave = ({ noise, tone }) => { tone('sine', 50, 34, .3, 0, .6, .05); for (const at of [.25, .36, .47]) tone('sine', 160, 90, .05, at, .08, .005); crepite(noise, .5); noise('lowpass', 900, 70, .9, .36, .62, .4, .005); noise('highpass', 6000, 2500, .7, .1, .7, .3, .05) }
})
