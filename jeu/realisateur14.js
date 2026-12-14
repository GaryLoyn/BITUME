/* =====================================================================
   BITUME · MODE RÉALISATEUR — V14a.2 (dev)
   D'après la première version de DeepSeek, branchée sur le vrai moteur.
   Fichier de DÉVELOPPEMENT : jamais dans le zip de production.

   Une scène est une vraie manche du Labo (match='lab') jouée par clash() :
   mêmes règles, mêmes animations, aucune récompense, aucune écriture
   (ni sauvegarde locale, ni Supabase). Les stats des cartes ne changent pas.
   Ouverture : ?realisateur=1 ou Ctrl+Alt+R.

   V14a.2-fix : ralenti ×0,25 complet.
   --rsp (root slow-motion factor) est posée sur <html> pendant une prise et
   restaurée à 1 dans le finally, même après une interruption.
   ===================================================================== */
(() => {
'use strict';

const R = {
  open: false, atk: 4, def: 5, hp: 12, volts: 12, myV: 6, opV: 0,
  myRage: false, opRage: false, speed: 1, hideUI: false, vertical: false,
  forceKO: true, auto: false, busy: false
};
const $ = s => document.querySelector(s);
let B, S, CARDS, CLANS, PERSO14, lastScene = null;
const DUAL = (a, b) => (S.lang === 'fr' ? a : b);

const CSS = `
#r14{position:fixed;right:14px;bottom:14px;z-index:90;font:13px/1.3 system-ui,sans-serif;color:#fff;background:#0b0b12ee;
 border:2px solid #ffcf50;border-radius:14px;padding:12px 14px;width:320px;max-height:92vh;overflow:auto;box-shadow:0 8px 30px #000a}
#r14.folded{width:auto;padding:8px 12px}
#r14 h3{margin:0 0 8px;font-size:14px;letter-spacing:.06em;text-transform:uppercase;color:#ffcf50}
#r14 label{display:grid;grid-template-columns:1fr auto;gap:6px;align-items:center;margin:5px 0}
#r14 select,#r14 input[type=number]{width:100%;background:#15151f;color:#fff;border:1px solid #3a3a4a;border-radius:7px;padding:4px 6px;font:inherit}
#r14 input[type=range]{width:100%}
#r14 .row{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}
#r14 button{flex:1;min-width:64px;background:#23233a;color:#fff;border:1px solid #4a4a66;border-radius:8px;padding:7px 8px;font:inherit;cursor:pointer}
#r14 button.go{background:#ffcf50;color:#111;border-color:#fff2c0;font-weight:700}
#r14 button.on{background:#2f6b3a;border-color:#7ee29a}
#r14 button:disabled{opacity:.5;cursor:wait}
#r14 small{display:block;margin-top:8px;opacity:.65;font-size:11px}
#r14 hr{border:0;border-top:1px solid #2a2a3a;margin:10px 0}
/* tournage : le panneau disparaît pendant la scène */
body.r14-busy #r14{display:none}
/* interface masquée : barres, mains, boutons — les PV, le Flux et les bulles restent (lisibilité) */
body.r14-hide #opBar,body.r14-hide #myBar,body.r14-hide #mid,body.r14-hide #opHand,body.r14-hide #myHand,body.r14-hide .tools,
body.r14-hide #clash .next,body.r14-hide #clash .zi ul,body.r14-hide #clash .zi .st,body.r14-hide #guest12{visibility:hidden!important}
/* ===== Cadre 9:16 réel : même boîte centrée pour l'arène, le K.-O., le flash et le résultat ===== */
body.r14-9x16{--fw:min(100vw,56.25vh);--fh:min(100vh,177.78vw);background:#000}
body.r14-9x16 #clash,body.r14-9x16 #ov,body.r14-9x16 .ko14,body.r14-9x16 .flash14{inset:auto!important;left:calc(50vw - var(--fw)/2)!important;top:calc(50vh - var(--fh)/2)!important;
 width:var(--fw)!important;height:var(--fh)!important;transform:none!important}
body.r14-9x16 #clash .arena{width:100%;height:100%;max-height:none;margin:0;overflow:hidden}
body.r14-9x16 #ov .panel{width:auto;max-height:none}
/* bandes noires : un cadre transparent dont l'ombre noircit tout l'extérieur */
body.r14-9x16::after{content:'';position:fixed;left:calc(50vw - var(--fw)/2);top:calc(50vh - var(--fh)/2);width:var(--fw);height:var(--fh);
 box-shadow:0 0 0 200vmax #000;pointer-events:none;z-index:89}
/* disposition mobile dans le cadre, même sur un écran large (copie des règles max-width:980/700/600px de legendes11.css et style.css) */
body.r14-9x16 #clash{padding-inline:6px}
body.r14-9x16 #clash .arena{grid-template-columns:minmax(0,1fr) 54px minmax(0,1fr);gap:6px;align-content:center} /* duel centré verticalement dans le cadre */
body.r14-9x16 #clash .cz{flex-direction:column;text-align:center;gap:5px}
body.r14-9x16 #clash .cz>.card{width:min(100%,235px)}
body.r14-9x16 #clash .cz .tx,body.r14-9x16 .zi .pips{display:none}
body.r14-9x16 .radar11 b{font-size:44px}
body.r14-9x16 .zi,body.r14-9x16 .zi ul{font-size:12px}
body.r14-9x16 #clash .cz .nm{font-size:15px}
body.r14-9x16 #clash .zi .atk strong{font-size:46px}
body.r14-9x16 .bub14{font-size:14px;padding:3px 8px 2px;top:-6px}
body.r14-9x16 .pv14{justify-content:center;flex-wrap:wrap;gap:3px 6px;padding:3px 6px;font-size:12px}
body.r14-9x16 .pv14 i{flex-basis:100%;order:3}
body.r14-9x16 .ko14>b{font-size:min(150px,calc(var(--fw) * .24))} /* le K.-O. tient dans le cadre */
/* panneau masqué pendant les prises et sur l'écran de résultat (Ctrl+Alt+R le fait revenir) */
body:has(#ov.show .recap11):not(.r14-peek) #r14{display:none}
`;

function cardOptions(sel) {
  return CARDS.map((c, i) => `<option value="${i}"${i === sel ? ' selected' : ''}>${String(i + 1).padStart(2, '0')} · ${c.n} · ${CLANS[c.c][S.lang]}${PERSO14[i] ? ' ★' : ''}</option>`).join('');
}

function panelHTML() {
  const a = CARDS[R.atk], warn = [];
  if (!PERSO14[R.atk]) warn.push(DUAL(`${a.n} n'a pas encore de signature animée : attaque générique du clan.`, `${a.n} has no animated signature yet.`));
  if (R.atk === R.def) warn.push(DUAL('Attaquant et défenseur identiques (mode Miroir).', 'Same card on both sides (mirror).'));
  if (R.forceKO) warn.push(DUAL('K.-O. forcé : les deux camps partent à 1 PV, le perdant de la manche tombe. La manche suit les vraies règles : si le défenseur la gagne, c\'est lui qui fait le K.-O.', 'Forced K.O.: both sides start at 1 HP.'));
  return `
<h3>🎬 Réalisateur · V14a.2 dev</h3>
<label>Attaquant (toi)<select id="r14atk">${cardOptions(R.atk)}</select></label>
<label>Défenseur<select id="r14def">${cardOptions(R.def)}</select></label>
<hr>
<label>PV des deux camps<input type="number" id="r14hp" min="1" max="12" value="${R.hp}"${R.forceKO ? ' disabled' : ''}></label>
<label>Flux des deux camps<input type="number" id="r14vt" min="0" max="12" value="${R.volts}"></label>
<label>Ma mise <b id="r14myVl">${R.myV}</b></label><input type="range" id="r14myV" min="0" max="12" value="${R.myV}">
<label>Sa mise <b id="r14opVl">${R.opV}</b></label><input type="range" id="r14opV" min="0" max="12" value="${R.opV}">
<div class="row"><button id="r14myR" class="${R.myRage ? 'on' : ''}">Surchauffe · moi</button><button id="r14opR" class="${R.opRage ? 'on' : ''}">Surchauffe · lui</button></div>
<hr>
<label>Ralenti<select id="r14spd">${[1, .5, .25].map(v => `<option value="${v}"${R.speed === v ? ' selected' : ''}>×${String(v).replace('.', ',')}</option>`).join('')}</select></label>
<div class="row"><button id="r14hide" class="${R.hideUI ? 'on' : ''}">Masquer l'interface</button><button id="r14vert" class="${R.vertical ? 'on' : ''}">9:16</button></div>
<div class="row"><button id="r14ko" class="${R.forceKO ? 'on' : ''}">K.-O. forcé</button><button id="r14auto" class="${R.auto ? 'on' : ''}">Répétition auto</button></div>
<div class="row"><button id="r14play" class="go"${R.busy ? ' disabled' : ''}>▶ JOUER LA MANCHE</button><button id="r14koBtn" class="go"${R.busy ? ' disabled' : ''}>💀 K.-O. DIRECT</button></div>
${warn.length ? `<small>⚠ ${warn.join('<br>⚠ ')}</small>` : ''}
<small>Vraie manche du Labo : règles, stats et sauvegardes inchangées, aucune récompense, aucune écriture Supabase. Échap pour replier.</small>`;
}

function paint() {
  const el = $('#r14');
  if (!R.open) { el.innerHTML = '<button id="r14toggle" class="go">🎬 Réalisateur</button>'; el.classList.add('folded'); $('#r14toggle').onclick = () => { R.open = true; paint(); }; return; }
  el.innerHTML = panelHTML(); el.classList.remove('folded');
  const num = (id, k) => { $(id).onchange = e => { R[k] = +e.target.value; paint(); }; };
  num('#r14atk', 'atk'); num('#r14def', 'def'); num('#r14hp', 'hp'); num('#r14vt', 'volts'); num('#r14spd', 'speed');
  $('#r14myV').oninput = e => { R.myV = +e.target.value; $('#r14myVl').textContent = R.myV; };
  $('#r14opV').oninput = e => { R.opV = +e.target.value; $('#r14opVl').textContent = R.opV; };
  const flip = (id, k, fx) => { $(id).onclick = () => { R[k] = !R[k]; fx?.(); paint(); }; };
  flip('#r14myR', 'myRage'); flip('#r14opR', 'opRage'); flip('#r14ko', 'forceKO'); flip('#r14auto', 'auto');
  flip('#r14hide', 'hideUI', () => document.body.classList.toggle('r14-hide', R.hideUI));
  flip('#r14vert', 'vertical', () => document.body.classList.toggle('r14-9x16', R.vertical));
  $('#r14play').onclick = () => shoot(B.playScene14);
  $('#r14koBtn').onclick = () => shoot(B.koScene14);
}

/* V14a.2-fix : publie le facteur de ralenti que le CSS lit via var(--rsp,1). */
function applySpeed() {
  document.documentElement.style.setProperty('--rsp', S.speed);
}

/* Une prise : la vitesse du joueur ne sert que pendant la scène.
   S.speed ET --rsp sont rendues dans le finally, même après une interruption. */
async function shoot(scene) {
  if (R.busy) return;
  lastScene = scene; document.body.classList.remove('r14-peek');
  R.busy = true; document.body.classList.add('r14-busy');
  const speed = S.speed;
  try {
    do {
      S.speed = R.speed; applySpeed();
      await scene({ atk: R.atk, def: R.def, hp: R.hp, volts: R.volts, myV: R.myV, opV: R.opV, myRage: R.myRage, opRage: R.opRage, forceKO: R.forceKO });
      if (R.auto) await new Promise(r => setTimeout(r, 1200));
    } while (R.auto);
  } catch (e) {
    console.error('[Réalisateur] scène interrompue', e);
  } finally {
    S.speed = speed; applySpeed(); R.busy = false; document.body.classList.remove('r14-busy'); paint();
  }
}

function init() {
  B = window.BITUME; ({ S, CARDS, CLANS, PERSO14 } = B);
  const style = document.createElement('style'); style.textContent = CSS; document.head.append(style);
  const el = document.createElement('div'); el.id = 'r14'; document.body.append(el);
  R.open = new URLSearchParams(location.search).get('realisateur') === '1';
  paint();
  applySpeed();
  addEventListener('keydown', e => {
    if (e.ctrlKey && e.altKey && e.code === 'KeyR') {
      const hidden = getComputedStyle($('#r14')).display === 'none'; // masqué sur l'écran de résultat : on le fait revenir ouvert
      document.body.classList.add('r14-peek'); R.open = hidden ? true : !R.open; paint();
    }
    if (e.code === 'Escape') { R.auto = false; if (R.open && !R.busy) { R.open = false; paint(); } } // Échap arrête aussi la répétition
  });
  // « Rejouer » sur le résultat d'une prise : rejoue la prise (la main du Labo n'a qu'une carte, start() ne convient pas)
  addEventListener('click', e => {
    if (lastScene && !R.busy && e.target.closest?.('[data-a="again11"]') && /Réalisateur|Director/.test(S.opName || '')) { e.preventDefault(); e.stopImmediatePropagation(); shoot(lastScene); }
  }, true);
  window.__r14 = R; // pilotage par script pour l'enregistrement
  console.info('[Réalisateur] prêt. Ctrl+Alt+R ou ?realisateur=1. Fichier de dev — ne pas publier.');
}
window.BITUME ? init() : addEventListener('bitume14', init, { once: true });
})();
