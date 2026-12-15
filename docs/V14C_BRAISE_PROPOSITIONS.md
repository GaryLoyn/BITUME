# BITUME — V14c Lot 2 : propositions artistiques du clan Braise

> **Statut : validé par le créateur et intégré (V14c Lot 2, branche `feature/v14c-lot2-braise`, commits `eb308fe` et `43f4a1d`).**
>
> **Décisions du créateur et écarts avec le jeu livré** (le code fait foi : `jeu/clans/braise.js` et `braise.css`) :
> - Big-O : la cloche ne sonne que si son Stop Pouvoir neutralise réellement un pouvoir adverse (pas contre Basilic, dont le pouvoir bloque aussi le sien).
> - Flare : pleine lumière (toute la rue) seulement si Étincelle s'applique réellement (mise nulle) ; sinon trois réverbères.
> - Mèche : ailes de feu non animées ; le « −N » affiché est la brûlure réellement retirée par le jeu (rien si 0).
> - Basalte : lave liquide qui noircit en refroidissant ; carapace fendue seulement en revanche.
> - **Bluff** : aucun effet, bulle, entrée, son ou étiquette ne démarre avant la confirmation des deux mises (test automatique).
> - Allègement : halos courts et calques composés pour Big-O et Flare ; K.-O. de Big-O (ring vu d'en haut) et de Basalte (veines autour du cœur) affinés.
> Rox, Râjah et Kaïros (Mythique) sont déjà animés et **restent inchangés**. Restent quatre personnages : Big-O, Flare, Mèche, Basalte.
> Analyse faite sur les vraies cartes (illustrations de chaque niveau, pouvoirs, récits, raretés).

## 0. Cadre commun et base du clan

Même cadre que Volt : entrée 0,7 s, signature ≤ 0,8 s (impact vers 0,72 s), K.-O. 2,4 s passable, étiquette fixe en Effets réduits, sons synthétisés via le volume maître, **effets de pouvoir lus dans `resolve()`** (jamais une copie de la condition).

**Base partagée Braise (`jeu/clans/braise.css` + `braise.js`)** : braises qui montent, air qui ondule de chaleur, orange incandescent. Son commun : crépitement de feu.

### Ce que chacun doit éviter (déjà pris par un personnage animé)
| Déjà pris | Par | Donc |
|---|---|---|
| Phénix, ailes de feu, moto, traînée de flammes | Rox | **Mèche** : ses ailes de feu à 3★ ne sont **pas** animées |
| Griffes, rugissement, rayures | Râjah | — |
| Soleil, éruption, temps arrêté | Kaïros | **Flare** : aube et lampadaires, jamais de soleil noir ni d'arrêt du temps |
| Fissure grise, poussière de béton | Dalle (Béton) | **Basalte** : lave **liquide** qui coule et refroidit, pas une fissure sèche |

### Points relevés à l'analyse
1. **Mèche** a des ailes de feu derrière elle à 3★ : trop proche du phénix de Rox → on anime sa mèche et sa soudure, pas les ailes.
2. **Flare** a une tête de flammes et un halo solaire à 3★ : proche de Kaïros → on garde la lumière de la rue (lampadaires, aube), pas l'astre.
3. **Basalte** s'appelle « Faille ardente » comme la « Faille urbaine » de Dalle → la différence passe par la matière : coulée de lave contre fissure de béton.
4. **Big-O** a le pouvoir Stop Pouvoir : il faut un nouveau moment « pouvoir adverse bloqué » dans le registre (voir § 5).

---

## 1. Big-O — « Magma » · Rare · 4★
**Carte :** Puissance 5/6/6/7, Dégâts 3/3/4/4. *Garde haute* : Stop Pouvoir (dès 2★).
**Illustration :** portier hilare, bagues et poings dorés ; 3★ ceinture de champion ; 4★ peau de magma et couronne.
**Récits :** il reconnaît les habitués à leur rire · il a fondu ses pourboires en bagues · son rire couvre la cloche du ring · le sol se fissure à chaque éclat de rire.

| | Proposition |
|---|---|
| Motif propre | **Le rire** (des « HA » incandescents) et les **poings dorés** |
| Entrée | Il fait craquer ses doigts : ses bagues s'allument une à une |
| Attaque | Uppercut doré ; trois « HA ! » brûlants roulent vers l'adversaire et le secouent |
| Pouvoir lisible | Quand il **bloque réellement** un pouvoir adverse : la **cloche du ring** sonne et le pouvoir adverse est barré (« Pas sur la liste ») |
| K.-O. | Ring de boxe vu d'en haut ; la cloche sonne trois fois ; des bagues dorées volent ; le sol rougeoie sous son rire |
| Son | Craquement de doigts, rire grave (oscillateurs), cloche de ring |
| Répliques | Entrée « Bienvenue au club. » / *Welcome to the club.* · Attaque « Ha ! Ha ! Ha ! » · Victoire « Pas sur la liste. » / *You're not on the list.* · Défaite « Ça me fait rire. » / *That's funny.* |

## 2. Flare — « Supernova » · Commune · 3★
**Carte :** Puissance 5/5/6, Dégâts 3/4/4. *Étincelle* : **mise nulle** → Attaque +4 (+6 au max).
**Illustration :** tête de flammes, grand sourire, réverbère ; 3★ halo lumineux, lever du jour.
**Récits :** le soir de la panne, il a éclairé son immeuble · il rallume la rue à mains nues · à cinq heures, les boulangers le prennent pour le soleil.

| | Proposition |
|---|---|
| Motif propre | **Les lampadaires qui se rallument** entre les deux cartes |
| Entrée | Une étincelle sur sa main, sa tête s'embrase |
| Attaque | Une rangée de réverbères s'allume un à un jusqu'à l'adversaire, puis flash blanc chaud |
| Pouvoir lisible | **Mise 0 = pleine lumière** (comme l'intensité inversée de Sona) : sans Flux, la rue entière s'allume d'un coup ; avec une mise, seulement quelques lampadaires |
| K.-O. | Rue de Paris à l'aube : fenêtres et vitrines s'allument en cascade, la lumière monte derrière les toits |
| À éviter | Disque solaire, éclipse, arrêt du temps (Kaïros) |
| Son | Allumette, grésillement de néon, accord clair qui monte |
| Répliques | Entrée « Qui a coupé la lumière ? » / *Who turned off the lights?* · Attaque « Lumière ! » / *Lights on!* · Victoire « Bonjour Paris. » / *Good morning, Paris.* · Défaite « Juste une étincelle… » / *Just a spark…* |

## 3. Mèche — « Retour de flamme » · Commune · 3★
**Carte :** Puissance 5/6/6, Dégâts 3/3/4. *Feu couvant* : **défaite** → Brûlure 1 (2 au max), PV minimum 2.
**Illustration :** soudeuse, lunettes de soudure, cheveux roux, mèche allumée à la main, Belleville ; 3★ ailes de feu.
**Bio :** soudeuse le jour, elle allume les feux de Belleville la nuit.

| | Proposition |
|---|---|
| Motif propre | **La mèche qui se consume** et les **gerbes de soudure** |
| Entrée | Elle baisse ses lunettes ; une gerbe d'étincelles jaillit |
| Attaque | Arc de soudure (étincelles), puis une mèche court au sol jusqu'à l'adversaire et éclate |
| Pouvoir lisible | **Quand elle perd** : le feu couve sur sa carte puis **revient** par la mèche brûler l'adversaire ; le chiffre affiché est la brûlure réellement infligée (0 si l'adversaire est déjà à 2 PV) |
| K.-O. | Toits de Belleville la nuit : une guirlande de mèches s'allume en chaîne, puis une petite gerbe de feu d'artifice |
| À éviter | Ailes de feu et phénix (Rox), même si elle les porte à 3★ |
| Son | Chalumeau, mèche qui fuse, petit « pop » |
| Répliques | Entrée « Attention, ça chauffe. » / *Careful, it's hot.* · Attaque « Allumage ! » / *Ignition!* · Victoire « Belleville brille ce soir. » / *Belleville shines tonight.* · Défaite « Ça couve encore… » / *Still smouldering…* |

## 4. Basalte — « Faille ardente » · Légendaire · 4★
**Carte :** Puissance 4/5/5/6, Dégâts 4/4/5/5. *Contrecoup* : **revanche** (manche précédente perdue) → Puissance +1 (+2 au max).
**Illustration :** colosse barbu ; porteur → fondeur → forge vivante → cœur du volcan (corps de roche fendu de lave), Sacré-Cœur au fond.
**Bio :** il encaisse sans broncher, puis rend chaque coup avec la chaleur d'une coulée.

| | Proposition |
|---|---|
| Motif propre | **La coulée de lave** qui avance puis refroidit en croûte noire |
| Entrée | Il se pose lourdement ; la roche de ses épaules fume |
| Attaque | Il frappe le sol : une coulée **liquide** avance jusqu'à l'adversaire, sa surface noircit en refroidissant |
| Pouvoir lisible | **Revanche active** : avant la frappe, sa carapace se fend et laisse voir le cœur de lave (« Contrecoup ») ; coulée plus large |
| K.-O. | Le cœur du volcan bat : trois pulsations de lumière à travers les fissures, puis la lave durcit et se tait |
| À éviter | Fissure grise et poussière (Dalle) ; éruption et chant solaire (Kaïros) |
| Son | Grondement sourd, glouglou de lave, sifflement de refroidissement |
| Répliques | Entrée « J'encaisse. » / *I can take it.* · Attaque « À mon tour. » / *My turn.* · Victoire « Chaque coup se rend. » / *Every blow comes back.* · Défaite « Une égratignure de roche. » / *Just a chip in the stone.* |

---

## 5. Besoins techniques pour le Lot 2 (sans changement de règles)
- **Big-O** : nouveau moment du registre, « pouvoir adverse bloqué » (lu dans `resolve()` : pouvoir adverse `stopped`), joué qu'il gagne ou perde la manche.
- **Mèche** : la brûlure réellement infligée dépend des PV (minimum 2) ; le registre doit recevoir la valeur effectivement retirée, calculée par le jeu.
- **Flare** (mise nulle) et **Basalte** (revanche) : déjà couverts par le contexte actuel (`o.on`).
- Mêmes vérifications que Volt : 10 000 duels identiques à la référence, tests Playwright par personnage et par pouvoir, Effets réduits, mesures avant/après, démonstrations PC et mobile avec son.

## 6. Décisions du créateur (prises)
1. Valider, modifier ou refuser chacune des quatre signatures.
2. Mèche : confirmer que ses ailes de feu (3★) ne sont pas animées, pour laisser le phénix à Rox.
3. Flare : valider l'intensité inversée (pleine lumière à mise 0), comme Sona.
4. Répliques : les garder ou les réécrire.
