# BITUME — V14c Lot 3 : propositions artistiques du clan Minuit

> **Statut : intégré (V14c Lot 3, branche `feature/v14c-lot3-minuit`), selon les directives précédemment établies.** Le code fait foi : `jeu/clans/minuit.js` et `minuit.css`.
> Après audit : les PV et Flux affichés pour Sélène, Velours, Nyx et Soren sont relevés pendant l'application des effets par le moteur (terrain Venin : aucun soin ; terrain Spectre : effet doublé ; Flux retiré limité à ce que l'adversaire possède), sans calcul dupliqué.
> Miro est déjà animé et **reste inchangé**. Restent six personnages : Sylla, Soren, Pix, Sélène, Velours et la Mythique Nyx. Après ce lot : **26 personnages sur 57**.
> Analyse faite sur les vraies cartes (illustrations de chaque niveau, pouvoirs, récits, raretés), branche `feature/v14c-lot2-braise` (`2e43217`).

## 0. Cadre commun

Même cadre que Volt et Braise : entrée 0,7 s, signature ≤ 0,8 s, K.-O. 2,4 s passable (3,2 s pour la Mythique), étiquette fixe en Effets réduits, sons synthétisés via le volume maître, **effets de pouvoir lus dans `resolve()`**, et **bluff préservé** : rien ne démarre avant la confirmation des deux mises.

**Base partagée Minuit (`jeu/clans/minuit.css` + `minuit.js`)** : violet nuit, brume basse, petites étoiles. Son commun : souffle grave et carillon lointain.

### Ce que chacun doit éviter
| Déjà pris ou proche | Par | Donc |
|---|---|---|
| Ombre, chapeau, mirage, yeux qui brillent | Miro | **Velours** (même chapeau, mêmes yeux, même pouvoir de soin) : on anime **les murs et le rideau de théâtre**, jamais l'ombre |
| Éclipse, temps arrêté, soleil | Kaïros | **Soren** : miroir et souvenirs, pas d'éclipse ; **Nyx** : éclipse **lunaire** de cabaret (projection sur rideau), ni feu ni arrêt du temps |
| Onde sonore, anneaux, casque | Naya | **Pix** : voix et notes rouges, morsure ; pas d'anneaux d'onde |
| Lune rouge | Pix et Sélène | **Sélène** garde une lune **argentée** et la marée ; le rouge est réservé à Pix |
| Masques, distorsion, silence | Fêlure | — |

---

## 1. Sylla — « Astral » · Rare · 3★
**Carte :** Puissance 5/6/7, Dégâts 3. *Présage* : **en réponse** (jouée en second) → Attaque +3 (+5 au max).
**Illustration :** voyante, bijoux dorés, fumée violette ; 3★ halo d'astres, boule de cristal.
**Récits :** elle lit les paumes à la sortie du métro · dans la fumée, elle voit ton prochain coup · la nuit, elle remet les constellations dans le bon ordre.

| | Proposition |
|---|---|
| Motif propre | **Constellation** qui se dessine, et **fumée** qui prend une forme |
| Attaque | Des étoiles se relient en constellation jusqu'à l'adversaire, puis se referment sur lui |
| Pouvoir lisible | **En réponse** (pouvoir réellement appliqué) : la fumée dessine d'abord la silhouette de la carte adverse — « elle l'avait vu venir » — puis la constellation frappe. Visible seulement au combat, après les deux mises |
| K.-O. | Ciel de Paris : elle remet les étoiles en place une à une, la dernière s'allume sur le nom de l'adversaire et s'éteint |
| Son | Carillon cristallin, souffle de fumée |
| Répliques | Entrée « Je t'attendais. » / *I was expecting you.* · Attaque « Écrit dans les étoiles. » / *Written in the stars.* · Victoire « Je l'avais vu. » / *I saw it coming.* · Défaite « Le ciel s'est trompé… » / *The sky was wrong…* |

## 2. Soren — « Eclipse » · Légendaire · 4★
**Carte :** Puissance 6/7/7/8, Dégâts 2. *Sang-froid* : **victoire** → +1 Flux (+2 au max).
**Illustration :** cheveux blancs, cicatrices ; 4★ couronne et manteau de fourrure.
**Récits :** il cherche son nom sur les anciens murs · un miroir lui rend son visage · chaque victoire lui rend un souvenir · sous l'éclipse, il reconnaît son royaume.

| | Proposition |
|---|---|
| Motif propre | **Le miroir brisé** : des éclats qui reflètent son visage |
| Attaque | Un miroir se dresse, se brise ; les éclats partent vers l'adversaire comme des lames froides |
| Pouvoir lisible | **Victoire** : un éclat revient se fondre en lui (« un souvenir ») et le Flux rendu s'affiche (+1/+2) |
| K.-O. | Le miroir se recompose ; Soren s'y voit couronné. Le nom « Eclipse » reste le titre de la signature, sans éclipse animée (réservée à Kaïros et Nyx) |
| Son | Verre qui tinte puis se brise, note grave et froide |
| Répliques | Entrée « Mon nom me revient. » / *My name comes back to me.* · Attaque « À genoux devant ton reflet. » / *Kneel before your reflection.* · Victoire « Un souvenir de plus. » / *One more memory.* · Défaite « Le miroir ment. » / *The mirror lies.* |

## 3. Pix — « Nocturne » · Épique · 3★
**Carte :** Puissance 5/6/7, Dégâts 3/3/4. *Morsure* : **en retard** (moins de PV que l'adversaire) → Dégâts +1 (+2 au max).
**Illustration :** chanteuse vampire, cheveux roses, crocs ; 3★ couronne de ronces, lune rouge.
**Récits :** elle attend minuit pour sortir · sa voix ouvre les portes du club interdit · la lune vire au rouge dès le premier refrain.

| | Proposition |
|---|---|
| Motif propre | **Notes de musique rouges** et **morsure** (deux marques de crocs) |
| Attaque | Un refrain : des notes rouges serpentent jusqu'à l'adversaire et se referment en morsure |
| Pouvoir lisible | **En retard** (pouvoir réellement appliqué) : la lune rouge se lève derrière elle et la morsure est plus profonde |
| K.-O. | La porte du club interdit s'ouvre sur un projecteur rouge ; la lune devient pourpre au premier refrain |
| À éviter | Anneaux d'onde (Naya) |
| Son | Note chantée synthétique, claquement de crocs |
| Répliques | Entrée « Il est minuit. » / *It's midnight.* · Attaque « Premier refrain ! » / *First chorus!* · Victoire « Rappel ? » / *Encore?* · Défaite « Fausse note… » / *Wrong note…* |

## 4. Sélène — « Lune de sang » · Épique · 4★
**Carte :** Puissance 5/6/6/7, Dégâts 2/3/3/4. *Dîme lunaire* : **victoire** → +1 PV et −1 Flux adverse (+2 / −2 au max).
**Illustration :** prêtresse aux tresses violettes, croissant de lune ; Seine, Sacré-Cœur, tour Eiffel.
**Bio :** elle prélève sa dîme sous la lune : un peu de souffle, un peu de Flux.

| | Proposition |
|---|---|
| Motif propre | **Fils d'argent** tirés sous un croissant de lune, et **reflet sur la Seine** |
| Attaque | Le croissant se reflète dans l'eau ; des fils d'argent relient l'adversaire à elle |
| Pouvoir lisible | **Victoire** : les fils tirent sa dîme — « +N PV » vers elle et « −N Flux » chez l'adversaire, valeurs réellement appliquées |
| K.-O. | Grande lune d'argent sur la Seine ; la marée monte doucement et efface le reflet de l'adversaire |
| À éviter | Lune rouge (Pix) — malgré le nom « Lune de sang », la lune reste argentée ; seule une fine bordure rougit au K.-O. (à trancher) |
| Son | Harpe très douce, ressac lointain |
| Répliques | Entrée « La lune réclame son dû. » / *The moon wants its due.* · Attaque « Paie la dîme. » / *Pay the tithe.* · Victoire « Merci pour l'offrande. » / *Thank you for the offering.* · Défaite « La marée reviendra. » / *The tide will return.* |

## 5. Velours — « Rideau noir » · Commune · 3★
**Carte :** Puissance 5/6/7, Dégâts 2/2/3. *Passe-muraille* : **victoire** → +1 PV (+2 au max).
**Illustration :** chapeau, yeux violets lumineux, carte à la main ; 3★ manteau, toits de Montmartre.
**Bio :** il traverse les murs de Montmartre sans faire craquer un parquet.

| | Proposition |
|---|---|
| Motif propre | **Le mur qu'il traverse** et **le rideau de théâtre** |
| Attaque | Un mur de briques se dresse entre les cartes ; Velours passe au travers (le mur ondule) et réapparaît devant l'adversaire ; un rideau noir tombe |
| Pouvoir lisible | **Victoire** : le rideau se relève sur « +N PV » (soin réellement appliqué) |
| K.-O. | Scène de théâtre de Montmartre : le rideau tombe, il salue, la salle est vide |
| À éviter | Ombre détachée, mirage, yeux en gros plan (Miro) |
| Son | Parquet silencieux (rien), velours du rideau, trois coups de théâtre |
| Répliques | Entrée « Par ici… ou par là. » / *This way… or that.* · Attaque « Rideau ! » / *Curtain!* · Victoire « Personne ne m'a vu entrer. » / *Nobody saw me come in.* · Défaite « Mauvaise porte. » / *Wrong door.* |

## 6. Nyx — « BLACK MOON » · Mythique
**Carte :** Puissance 7, Dégâts 5. *Reine de l'Éclipse* : **victoire** → +3 PV et −2 Flux adverse.
**Illustration :** reine aux cheveux blancs, bijoux dorés, Sacré-Cœur sous un ciel violet.
**Bio :** dans son cabaret de Montmartre, elle accepte les souvenirs comme billets ; elle rejoue au-dessus de Paris l'éclipse qu'un inconnu lui a offerte.

| | Proposition |
|---|---|
| Motif propre | **Le cabaret** : projecteur, billet-souvenir, et **la lune noire** projetée sur le rideau |
| Attaque | Le projecteur s'éteint ; une lune noire cerclée d'argent se projette au-dessus de l'adversaire ; un billet-souvenir se déchire |
| Pouvoir lisible | **Victoire** : le billet déchiré laisse échapper « +3 PV » vers elle et « −2 Flux » chez l'adversaire (valeurs réelles) |
| K.-O. (3,2 s, Mythique) | Le cabaret affiche complet ; l'éclipse lunaire se rejoue au-dessus de Paris, les lumières de la ville s'éteignent puis se rallument quand la lune se dégage |
| À éviter | Soleil, feu, temps arrêté (Kaïros) |
| Son | Brouhaha de salle qui s'éteint, accord grave et feutré, applaudissements lointains |
| Répliques | Entrée « La salle est comble. » / *Full house tonight.* · Attaque « Éteignez les lumières. » / *Lights out.* · Victoire « Merci pour ce souvenir. » / *Thank you for the memory.* · Défaite « Le spectacle continue. » / *The show goes on.* |

---

## 7. Besoins techniques (sans changement de règles)
- Tous les pouvoirs sont déjà couverts par le contexte du registre : `o.on` (Sylla en réponse, Pix en retard, Soren en victoire), `gain` (Flux rendu), et les effets `drain`/`heal` à lire dans `resolve()` comme les PV et Flux réellement appliqués (Sélène, Velours, Nyx). Un petit raccord transmettra ces valeurs réelles, comme pour la brûlure de Mèche.
- Mythique : la scène de K.-O. dure 3,2 s ; l'entrée mythique existante (`mythEntrance`) reste en place.
- Mêmes vérifications : 10 000 duels identiques, tests Playwright par personnage et par pouvoir, bluff, Effets réduits, mesures avant/après, démonstrations PC et mobile avec son.

## 8. Décisions attendues du créateur
1. Valider, modifier ou refuser chacune des six signatures.
2. Velours : confirmer le mur et le rideau (et aucune ombre), pour le distinguer de Miro.
3. Soren : garder le nom « Eclipse » sans éclipse animée (miroir à la place) ?
4. Sélène : lune argentée malgré « Lune de sang » (le rouge reste à Pix) ?
5. Nyx : éclipse lunaire de cabaret, distincte du soleil de Kaïros ?
