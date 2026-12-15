// BITUME V14c — clan Volt : Naya, Récif, B-12, Sona, Zip, VYE GOLD (validés par le créateur).
// HYE reste défini dans jeu.js, inchangé. Les règles ne changent pas : ce fichier n'ajoute que répliques, effets et sons.
// Chargé avant jeu.js ; jeu.js appelle cette fonction avec son registre (voir ANIM14 dans jeu.js).
'use strict';
(window.BITUME_CLANS14 = window.BITUME_CLANS14 || []).push(({ PERSO14, ANIM14, SONS14, sfx14, dual, S, $ }) => {
  const arcs = n => '<b class="va"></b>'.repeat(n) // décharges bleues communes au clan
  const tag = (x, html, ms) => { // effet posé sur une carte du duel (pouvoir qui agit quand la manche est perdue)
    const z = $('#cz' + x); if (!z) return
    z.insertAdjacentHTML('beforeend', `<i class="vtag14" aria-hidden="true">${html}</i>`)
    const el = z.lastElementChild; setTimeout(() => el.remove(), ms / S.speed)
  }
  const calme = nom => x => { // Effets réduits : une étiquette fixe, sans mouvement
    const a = $('#clash .arena'); if (!a) return
    a.insertAdjacentHTML('beforeend', `<i class="vcalm14 from${x}" aria-hidden="true">${nom()}</i>`)
    const el = a.lastElementChild; setTimeout(() => el.remove(), 800 / S.speed)
  }
  const vers = g => { // direction et distance attaquant → défenseur, en pixels de l'arène
    const ax = g.A.left - g.ar.left + g.A.width / 2, ay = g.A.top - g.ar.top + g.A.height / 2, bx = g.B.left - g.ar.left + g.B.width / 2, by = g.B.top - g.ar.top + g.B.height / 2
    return { ax, ay, bx, by, ang: Math.atan2(by - ay, bx - ax) * 180 / Math.PI, dist: Math.hypot(bx - ax, by - ay) }
  }
  const svg = (g, d, cls) => `<svg class="${cls}" viewBox="0 0 ${g.ar.width.toFixed(0)} ${g.ar.height.toFixed(0)}" aria-hidden="true"><path pathLength="1" d="${d}"/></svg>`
  const f = n => n.toFixed(1)

  // ---------- Répliques et sons (comme les dix personnages existants) ----------
  const perso = (id, sig, son, l) => { PERSO14[id] = { in: l[0], atk: l[1], win: l[2], lose: l[3], sig, son: k => sfx14(son, k) } }
  perso(1, 'nay', 'bassdrop', [['Monte le son.', 'Turn it up.'], ['Drop !', 'Drop!'], ['Tu as senti la basse ?', 'Felt the bass?'], ['Larsen…', 'Feedback…']])
  perso(2, 'rec', 'maree', [['Marée basse… pour l\'instant.', 'Low tide… for now.'], ['Tsunami !', 'Tsunami!'], ['La Seine est à moi.', 'The Seine is mine.'], ['Juste une vaguelette.', 'Just a ripple.']])
  perso(3, 'bot', 'surchauffe', [['Escorte activée.', 'Escort online.'], ['Surchauffe !', 'Overdrive!'], ['Personne ne rentre seul.', 'No one walks home alone.'], ['Blindage… endommagé.', 'Plating… damaged.']])
  perso(34, 'son', 'radio', [['Tu écoutes Radio Sona.', 'You\'re tuned to Radio Sona.'], ['Sur toutes les ondes !', 'On every frequency!'], ['Fin de l\'émission.', 'That\'s a wrap.'], ['Perte du signal…', 'Signal lost…']])
  perso(35, 'zip', 'livraison', [['Colis pour toi.', 'Package for you.'], ['Express !', 'Express!'], ['Livré. Signe ici.', 'Delivered. Sign here.'], ['Adresse introuvable…', 'Address not found…']])
  perso(32, 'vye', 'echecs', [['Les blancs commencent.', 'White moves first.'], ['Échec.', 'Check.'], ['Trois coups d\'avance.', 'Three moves ahead.'], ['Sacrifice calculé.', 'Calculated sacrifice.']])

  const gain = o => { if (o.gain > 0) tag(o.x, `<b class="vgain">+${o.gain} Flux</b>`, 1300) } // Flux rendu par le pouvoir (Naya, VYE GOLD)

  // ---------- NAYA · BASS DROP : silence bref, puis trois ondes de choc depuis le casque ----------
  ANIM14.nay = {
    entree: true, calme: calme(() => 'BASS DROP'), perd: gain,
    attaque: () => '<b class="ring"></b><b class="ring r2"></b><b class="ring r3"></b><b class="cup"></b>' + arcs(3),
    ko: () => `<b class="vu">${'<i></i>'.repeat(12)}</b><b class="cut"></b>`
  }
  // ---------- RÉCIF · TSUNAMI : la marée monte à chaque manche, la vague balaie l'adversaire ----------
  ANIM14.rec = {
    entree: true, calme: calme(() => 'TSUNAMI'),
    attaque: (c, o) => {
      const t = [.16, .3, .46, .66][(o.round || 1) - 1] ?? .3, haut = o.on && o.round === 4 // manche 4 : son pouvoir (Dégâts +) est réellement appliqué
      const ch = o.geo ? (v => `<b class="chain" style="left:${f(v.ax)}px;top:${f(v.ay)}px;width:${f(v.dist)}px;rotate:${f(v.ang)}deg"></b>`)(vers(o.geo)) : ''
      return `<b class="tide${haut ? ' haute' : ''}" style="--tide:${haut ? .7 : t}"></b>${ch}<b class="wave"></b>${haut ? '<b class="crest"></b>' : ''}` + arcs(2)
    },
    ko: () => '<b class="flood"></b><b class="fin"></b><b class="chainko"></b>'
  }
  // ---------- B-12 · OVERDRIVE : surchauffe, coup de bélier ; ses plaques encaissent quand il perd ----------
  ANIM14.bot = {
    entree: true, calme: calme(() => 'OVERDRIVE'),
    perd: o => { if (o.on) tag(o.x, '<b class="plates"><i></i><i></i><i></i></b>', 1000) }, // Blindage réellement appliqué
    attaque: () => '<b class="gauge"><i></i></b><b class="ram"></b><b class="shock"></b><b class="shock s2"></b>' + arcs(2),
    ko: () => `<b class="tunnel"></b><b class="beam"></b>${[0, 1, 2, 3, 4, 5].map(i => `<b class="lamp" style="left:${10 + i * 16}%;animation-delay:calc(var(--d14,2.4s) * ${(.5 + i * .06).toFixed(2)})"></b>`).join('')}<b class="wings"></b>`
  }
  // ---------- SONA · ONDE PIRATE : intensité inversée — pleine puissance quand son pouvoir (mise ≤ 2) est actif ----------
  ANIM14.son = {
    entree: true, calme: calme(() => dual('ONDE PIRATE', 'PIRATE WAVE')),
    intensite: (k, o) => o.on ? 1 : .4,
    attaque: (c, o) => {
      let onde = ''
      if (o.geo) {
        const v = vers(o.geo), n = 7, amp = o.geo.A.height * (o.on ? .09 : .05), ux = (v.bx - v.ax) / v.dist, uy = (v.by - v.ay) / v.dist
        let d = `M${f(v.ax)} ${f(v.ay)}`
        for (let i = 1; i <= n * 8; i++) { const t = i / (n * 8), s = Math.sin(t * n * 2 * Math.PI) * amp; d += ` L${f(v.ax + (v.bx - v.ax) * t - uy * s)} ${f(v.ay + (v.by - v.ay) * t + ux * s)}` }
        onde = svg(o.geo, d, 'onde')
      }
      return `<b class="dial"><i></i></b>${onde}<b class="static"></b>${o.on ? '<b class="onair">ON AIR</b>' : ''}` + arcs(2)
    },
    ko: () => `${[0, 1, 2, 3, 4, 5, 6].map(i => `<b class="ant" style="left:${8 + i * 14}%;--h:${[34, 52, 40, 60, 46, 56, 38][i]}%;animation-delay:calc(var(--d14,2.4s) * ${(.12 + i * .07).toFixed(2)})"></b>`).join('')}<b class="onair">ON AIR</b>`
  }
  // ---------- ZIP · DERNIÈRE LIVRAISON : itinéraire, colis, tampon (EXPRESS quand son pouvoir, mise ≥ 4, est actif) ----------
  ANIM14.zip = {
    entree: true, calme: calme(() => dual('LIVRÉ', 'DELIVERED')),
    attaque: (c, o) => {
      let route = '', colis = ''
      if (o.geo) {
        const v = vers(o.geo), ux = (v.bx - v.ax) / v.dist, uy = (v.by - v.ay) / v.dist, w = o.geo.A.width * .35
        const pts = [0, .25, .5, .75, 1].map((t, i) => { const s = i % 4 === 0 ? 0 : (i % 2 ? w : -w); return [v.ax + (v.bx - v.ax) * t - uy * s, v.ay + (v.by - v.ay) * t + ux * s] })
        const d = 'M' + pts.map(p => f(p[0]) + ' ' + f(p[1])).join(' L')
        route = svg(o.geo, d, 'route'); colis = `<b class="box" style="offset-path:path('${d}')"></b>`
      }
      return `${route}${colis}<b class="stamp${o.on ? ' express' : ''}">${o.on ? 'EXPRESS' : dual('LIVRÉ', 'DELIVERED')}</b>${o.on ? '<b class="chrono">10:00</b>' : ''}`
    },
    ko: () => `<b class="map"></b><svg class="trace" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M6 88 L22 88 L22 64 L46 64 L46 40 L70 40 L70 18 L94 18"/></svg><b class="time">${dual('Livré en 9:58', 'Delivered in 9:58')}</b>`
  }
  // ---------- VYE GOLD · ÉCHEC ET VOLT : échiquier, saut du cavalier en L ; une pièce par niveau ; gambit visible ----------
  const PIECES = ['♟', '♞', '♜', '♛']
  ANIM14.vye = {
    entree: true, calme: calme(() => dual('ÉCHEC ET VOLT', 'CHECK AND VOLT')),
    perd: o => { if (o.gain > 0) tag(o.x, `<b class="sac">♟</b><b class="vgain">+${o.gain} Flux</b>`, 1300) }, // le gambit : sacrifice puis Flux rendu
    attaque: (c, o) => {
      let saut = ''
      if (o.geo) { const v = vers(o.geo); saut = `<b class="knight" style="offset-path:path('M${f(v.ax)} ${f(v.ay)} L${f(v.bx)} ${f(v.ay)} L${f(v.bx)} ${f(v.by)}')">♞</b>` }
      const pieces = PIECES.slice(0, Math.max(1, Math.min(4, c.lvl || 1))).map((p, i) => `<i style="--i:${i}">${p}</i>`).join('')
      return `<b class="board"></b><b class="pieces">${pieces}</b>${saut}<b class="check">${dual('ÉCHEC', 'CHECK')}</b>` + arcs(2)
    },
    ko: () => `<b class="board"></b>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<b class="p" style="left:${10 + i * 11}%;animation-delay:calc(var(--d14,2.4s) * ${(.3 + i * .05).toFixed(2)})">♟</b>`).join('')}`
  }

  // ---------- Sons (synthèse Web Audio, aucun fichier ; muets si Son coupé ou Effets réduits, via sfx14) ----------
  const decharge = (noise, at) => noise('bandpass', 3600, 2400, 5, .14, at, .09, .003, 70) // signature sonore commune du clan Volt
  SONS14.bassdrop = ({ noise, tone }) => { decharge(noise, 0); tone('sine', 140, 36, .42, .14, .5, .005); tone('square', 70, 40, .08, .14, .32, .01, 0, 0, 400); noise('lowpass', 900, 80, 1, .3, .14, .35, .004); tone('sine', 52, 36, .3, .64, .3, .005) }
  SONS14.maree = ({ noise, tone }) => { noise('lowpass', 260, 1100, .7, .3, 0, .62, .3); for (const at of [.08, .15, .22]) noise('highpass', 5200, 4200, 3, .14, at, .03, .002); decharge(noise, .5); noise('lowpass', 1400, 120, .8, .38, .6, .45, .01); tone('sine', 62, 34, .3, .62, .35, .005) }
  SONS14.surchauffe = ({ noise, tone }) => { tone('sawtooth', 180, 640, .06, 0, .38, .02, 0, 0, 1300); tone('square', 760, 980, .04, .3, .22, .01, 9, 90, 2200); decharge(noise, .55); noise('bandpass', 1800, 900, 2.5, .3, .62, .2, .003); tone('sine', 92, 40, .34, .62, .32, .004) }
  SONS14.radio = ({ noise, tone, k }) => { noise('bandpass', 400, 3200, 9, .2, 0, .4, .02, 30); tone('sine', 880, 880, .05 + .05 * k, .4, .32, .02, 6, 8); noise('highpass', 4000, 6000, .7, .12, .4, .3, .01, 45); decharge(noise, .62); tone('sine', 66, 40, .22, .66, .28, .005) }
  SONS14.livraison = ({ noise, tone }) => { tone('sine', 1047, 1047, .06, 0, .08, .005); tone('sine', 1319, 1319, .06, .09, .1, .005); for (const at of [.22, .32, .42]) noise('lowpass', 700, 300, 1, .16, at, .05, .003); decharge(noise, .55); noise('lowpass', 1200, 90, .8, .4, .64, .16, .002); tone('sine', 150, 60, .3, .64, .2, .003) }
  SONS14.echecs = ({ noise, tone }) => { noise('bandpass', 1300, 1100, 6, .3, 0, .06, .002); for (const at of [.2, .3]) tone('square', 2100, 2100, .03, at, .02, .002, 0, 0, 3000); decharge(noise, .5); noise('bandpass', 1100, 900, 6, .34, .62, .07, .002); for (const fq of [110, 165, 220]) tone('sine', fq, fq, .1, .64, .5, .02) }
})
