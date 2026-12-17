# BITUME — V14c Lot 4 : propositions artistiques du clan Acide

> **Statut : propositions validées par le créateur, puis intégrées (V14c Lot 4, branche `feature/v14c-lot4-acide`). Le rendu final attend son jugement artistique.** Le code fait foi : `jeu/clans/acide.js` et `acide.css`. Avancement : `docs/AVANCEMENT.md`.
> Prof. Pschitt est déjà animé et **reste inchangé**, comme les 26 personnages déjà animés. Restent six personnages : Knox, Zéna, Gator, Aéro, Tache et la Mythique Omega. Après ce lot : **32 personnages sur 57 (56,1 %)**.
> Analyse faite sur les vraies cartes (illustrations de chaque niveau, pouvoirs, récits, raretés), branche `feature/v14c-lot3-minuit` (`45f9419`).

## 0. Direction du clan : expérimentation, transformations chimiques, humour, imprévu

Même cadre que les lots précédents : entrée 0,7 s, signature ≤ 0,8 s, K.-O. 2,4 s passable (3,2 s pour la Mythique), **effets de pouvoir lus dans le moteur** (valeurs réellement appliquées), **bluff préservé** (rien ne démarre avant la confirmation des deux mises), sons synthétisés via le volume maître.

**Base partagée Acide (`jeu/clans/acide.css` + `acide.js`)** : coulures vert fluo, bulles qui éclatent, petites fumées. Son commun : pétillement (« fizz »).
**L'imprévu, sans tricher** : chaque attaque tire au hasard **une variante purement décorative** parmi trois (teinte de l'éclaboussure, sens d'une coulure, forme d'une bulle). Ce hasard ne dépend ni de la mise ni du résultat : il ne révèle rien et ne change aucune règle.

### Ce que chacun doit éviter (déjà pris)
| Déjà pris | Par | Donc |
|---|---|---|
| Fiole, bulles de laboratoire, tache de corrosion | Prof. Pschitt | personne d'autre n'utilise la fiole |
| Anneaux d'onde, basse | Naya | **Knox** : larsen du micro, amplis, foule — pas d'anneaux |
| Notes de musique rouges | Pix | **Knox** : aucune note de musique |
| Vague, marée, Seine | Récif | **Gator** : grille d'égout, eau stagnante vert toxique, mâchoire — pas de vague |
| Serpent sinueux | Basilic | **Zéna** : lianes ramifiées et fleurs, jamais un trait unique ondulant |
| Graffiti fluo | (partagé) | **Aéro** = pochoir et lettres wildstyle ; **Tache** = bombe, coulures, éclaboussures |
| Poison (vert) | Venin | **Omega** : son poison reste discret (le jeu affiche déjà ses dégâts) |

### Points relevés à l'analyse
1. **Aéro et Tache sont tous deux graffeurs** : la séparation pochoir / bombe fluo est essentielle.
2. **Knox chante** comme Pix et fait vibrer comme Naya : son identité doit être l'**émeute** (foule, amplis, larsen).
3. **Gator** vit dans la Seine comme Récif : on le place **sous la ville** (égouts).
4. **Omega** a deux pouvoirs (attaque adverse −8, et poison 2 en victoire) : la signature montre la peinture vivante, le poison reste celui du jeu.

---

## 1. Knox — « Feedback » · Épique · 4★
**Carte :** Puissance 5/6/6/7, Dégâts 3. *Émeute* : **Stop Bonus** (dès 2★).
**Illustration :** punk à crête verte, lunettes, piercings ; 3★ micro ; 4★ pied de micro, veste à pointes.
**Récits :** le parking lui sert de scène · le quartier chante aux fenêtres · sa basse fait sauter les compteurs · les murs vibrent trois jours après le concert.

| | Proposition |
|---|---|
| Entrée | Il tape deux fois sur le micro : « un, deux » ; les compteurs électriques derrière lui grésillent |
| Attaque | Un **mur d'amplis** se dresse ; un larsen strident (éclairs en zigzag vert fluo) part vers l'adversaire ; des poings de la foule se lèvent en bas de l'écran |
| Pouvoir lisible | Quand il **coupe réellement** le bonus de clan adverse : le câble du bonus adverse est **débranché** (prise qui saute, « Bonus coupé ») |
| Bruitage | Tapotement de micro, larsen qui monte, clameur de foule (bruit filtré) |
| K.-O. | Les compteurs du quartier sautent un à un, la lumière s'éteint, seul le larsen reste, puis la foule hurle |
| Effets réduits | Étiquette fixe « FEEDBACK » avec une prise débranchée immobile |
| Répliques | Entrée « Un, deux… un, deux. » / *One, two… one, two.* · Attaque « Plus fort ! » / *Louder!* · Victoire « Le quartier chante avec moi. » / *The block sings with me.* · Défaite « Ampli grillé… » / *Amp's fried…* |

## 2. Zéna — « Ivy » · Commune · 3★
**Carte :** Puissance 4/5/6, Dégâts 3. *Racines* : **victoire** → régénération 1 PV par manche (2 au max), jusqu'à 12.
**Illustration :** jardinière des toits, tresses, anneaux dorés ; 3★ couronne de fleurs, lianes.
**Récits :** elle récupère les graines perdues sur les toits · une nuit, les racines répondent à son appel · au matin, un jardin suspendu relie les immeubles.

| | Proposition |
|---|---|
| Entrée | Une graine tombe à ses pieds et germe |
| Attaque | Des **lianes ramifiées** jaillissent du sol, s'enroulent autour de la carte adverse et fleurissent d'un coup (fleurs fluo) |
| Pouvoir lisible | **Victoire** : une pousse s'installe sur sa carte ; aux manches suivantes, elle fleurit à chaque **PV réellement régénéré** par le jeu (+1 / +2) |
| Bruitage | Craquement de tige, froissement de feuilles, petit « pop » de fleur |
| K.-O. | Un jardin suspendu relie les toits de Paris ; les lianes couvrent l'écran puis s'ouvrent en fleurs |
| Effets réduits | Étiquette fixe « IVY » avec une fleur immobile |
| Répliques | Entrée « Tout pousse, même ici. » / *Everything grows, even here.* · Attaque « Racines ! » / *Roots!* · Victoire « Le béton finit toujours par céder. » / *Concrete always gives in.* · Défaite « Juste une mauvaise herbe… » / *Just a weed…* |

## 3. Gator — « Undertow » · Épique · 4★
**Carte :** Puissance 4/5/5/6, Dégâts 4/4/5/5. *Mâchoire* : **ouverture** (joue en premier) → Dégâts +1 (+2 au max).
**Illustration :** crocodile en sweat violet ; 2–3★ gueule ouverte, bave verte ; 4★ peau toxique, marais.
**Récits :** une paire d'yeux brille sous la grille · il garde les tunnels inondés · le fleuve gronde quand il se réveille · une île apparaît au milieu de la Seine, elle ouvre la gueule.

| | Proposition |
|---|---|
| Entrée | Une **grille d'égout** ; deux yeux s'allument dessous |
| Attaque | L'eau verte stagnante monte sous la carte adverse ; la **mâchoire** surgit d'en bas et se referme (pas de vague) |
| Pouvoir lisible | **En ouverture** (pouvoir réellement appliqué) : l'**embuscade** — la mâchoire part avant même l'entrée adverse ; la gueule est plus large |
| Bruitage | Goutte dans un tunnel, grondement sourd, claquement de mâchoire |
| K.-O. | Une île verte émerge au milieu de la Seine… et ouvre la gueule |
| Effets réduits | Étiquette fixe « UNDERTOW » avec la grille et deux yeux immobiles |
| Répliques | Entrée « T'as entendu ? Sous la grille. » / *Hear that? Under the grate.* · Attaque « Glouglou. » / *Gulp.* · Victoire « Personne ne nage ici. » / *Nobody swims here.* · Défaite « Je retourne au frais. » / *Back to the cool water.* |

## 4. Aéro — « Wildstyle » · Rare · 3★
**Carte :** Puissance 5/6/7, Dégâts 3/3/4. *Pochoir* : **revanche** (manche précédente perdue) → Attaque +4 (+6 au max).
**Illustration :** graffeur à capuche, masque à gaz ; 3★ lettres wildstyle lumineuses.
**Récits :** il signe les palissades avant l'aube · ses fresques bougent quand les trains passent · ce matin, Paris ressemble au mur qu'il a peint hier.

| | Proposition |
|---|---|
| Entrée | Un **pochoir** se pose sur sa carte ; un coup de bombe, il se retire : son tag apparaît |
| Attaque | Des **lettres wildstyle** en 3D (flèches, angles) s'assemblent et filent vers l'adversaire comme un train peint |
| Pouvoir lisible | **Revanche** (pouvoir réellement appliqué) : la fresque **se redessine plus grande** par-dessus la précédente (« repassé ») |
| Bruitage | Bille de bombe qui claque, pschitt bref, passage de train lointain |
| K.-O. | Un mur de Paris se couvre de sa fresque ; un train passe et la fresque bouge avec lui |
| À éviter | Coulures et éclaboussures (Tache) |
| Effets réduits | Étiquette fixe « WILDSTYLE » en lettres pochoir |
| Répliques | Entrée « Signé avant l'aube. » / *Signed before dawn.* · Attaque « Wildstyle ! » · Victoire « Paris porte ma signature. » / *Paris wears my tag.* · Défaite « Repassé… » / *Gone over…* |

## 5. Tache — « Bombe fluo » · Rare · 3★
**Carte :** Puissance 5/6/6, Dégâts 3/3/4. *Peinture fraîche* : **attaque adverse −5** (−8 au max), minimum 6.
**Illustration :** colleuse aux cheveux vert fluo, masque, bombe rose ; 3★ un monstre de peinture surgit du mur.
**Bio :** elle repeint les murs plus vite que la ville ne les nettoie.

| | Proposition |
|---|---|
| Entrée | Elle secoue sa bombe (bille qui claque) ; une coulure rose descend sur sa carte |
| Attaque | Une **bombe fluo** éclate sur l'adversaire : éclaboussures roses et vertes, coulures qui descendent |
| Pouvoir lisible | Le **chiffre d'attaque adverse** se fait recouvrir de peinture et baisse de la valeur **réellement retirée** par le jeu (« −5 », « −8 », ou moins si le minimum 6 l'arrête) |
| Bruitage | Bille qui claque, jet de bombe, « splotch » mouillé |
| K.-O. | Le monstre de peinture de son illustration sort du mur, avale l'écran et laisse une grosse coulure |
| À éviter | Pochoir et lettres (Aéro) ; fiole (Pschitt) |
| Effets réduits | Étiquette fixe « BOMBE FLUO » avec une tache immobile |
| Répliques | Entrée « Peinture fraîche, attention. » / *Wet paint, careful.* · Attaque « Ça tache ! » / *That'll stain!* · Victoire « Je repasse demain. » / *I'll be back tomorrow.* · Défaite « Lessivée… » / *Washed out…* |

## 6. Omega — « TOXIC GENESIS » · Mythique
**Carte :** Puissance 7, Dégâts 6. *L'Incontrôlable* : **attaque adverse −8** (minimum 5) ; en victoire, **poison 2** (minimum 1).
**Illustration :** sourire immense, lunettes jaunes, gants, peinture verte qui grimpe ; entrepôts de Bercy.
**Bio :** la peinture a grimpé le long de ses gants et signé son nom sur les murs ; il la laisse choisir sa prochaine destination.

| | Proposition |
|---|---|
| Entrée (avec l'entrée Mythique existante) | La peinture **grimpe le long de ses gants** jusqu'au cadre de la carte |
| Attaque | La peinture vivante se détache, rampe vers l'adversaire et **signe « Ω »** sur sa carte, toute seule ; Omega éclate de rire |
| Pouvoir lisible | Le chiffre d'attaque adverse est recouvert et baisse de la valeur **réellement retirée** ; en victoire, une petite goutte toxique se pose (le poison lui-même reste affiché par le jeu) |
| Bruitage | Glouglou épais, rire synthétique déformé, chuintement acide |
| K.-O. (3,2 s, Mythique) | Les entrepôts de Bercy : la peinture choisit seule ses murs et les signe « Ω » un par un, puis tout Paris se couvre de vert |
| À éviter | Fiole (Pschitt), serpent (Basilic) |
| Effets réduits | Étiquette fixe « TOXIC GENESIS » avec un « Ω » immobile |
| Répliques | Entrée « Elle a choisi. » / *She chose.* · Attaque « Ce n'est pas moi, c'est elle ! » / *It's not me, it's her!* · Victoire « Elle signe toujours la dernière. » / *She always signs last.* · Défaite « Elle s'ennuie déjà. » / *She's bored already.* |

---

## 7. Besoins techniques (sans changement de règles)
- **Knox (Stop Bonus)** : le moment « bloque » existant ne regarde que les pouvoirs ; il faut le même relevé pour le **bonus de clan** réellement neutralisé.
- **Zéna (régénération)** : la régénération s'applique en fin des manches suivantes ; il faut transmettre au personnage les **PV réellement régénérés** à chaque manche.
- **Tache et Omega (attaque adverse réduite)** : il faut transmettre la **réduction réellement appliquée** (attaque avant / après), calculée par le moteur, sans la recalculer dans l'animation.
- **Gator (ouverture)** et **Aéro (revanche)** : déjà couverts par le contexte actuel (`o.on`).
- Les tests : comme Minuit — chaque personnage, chaque pouvoir avec ses valeurs réelles (dont le minimum 6 de Tache et 5 d'Omega), bluff (`choix()` sur les 32), Effets réduits, 10 000 duels identiques, mesures avant/après, démonstrations PC et mobile avec son.

## 8. Décisions attendues du créateur
1. Valider, modifier ou refuser chacune des six signatures.
2. Valider l'**imprévu décoratif** (variante tirée au hasard, sans lien avec la mise ni le résultat).
3. Knox : émeute, amplis et larsen plutôt que musique, pour le distinguer de Naya et Pix ?
4. Gator : sous la ville (égouts) plutôt que sur la Seine, pour le distinguer de Récif ?
5. Aéro (pochoir, wildstyle) et Tache (bombe, coulures) : la séparation convient-elle ?
