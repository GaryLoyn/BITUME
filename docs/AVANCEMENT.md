# BITUME — avancement V14c (au 17 décembre 2026)

Le créateur a l'autorité finale. Ce document sépare ce qui est **mesuré**, **rapporté**, **proposé** et **validé par le créateur**.
Le code fait foi ; le roster se régénère avec `node scripts/roster.cjs`.

## Branches

| Branche | État | Fusion |
|---|---|---|
| `main` | V12, en ligne | — |
| `develop` | V14a.2 | — |
| `feature/v14c-lot3-minuit` | Lot 3 Minuit, clôture validée par le créateur | non fusionnée |
| `feature/v14c-lot4-acide` | Lot 4 + 4.1 Acide, livrés, **en attente du jugement artistique du créateur** | non fusionnée |

Aucune fusion, aucune publication Netlify. Lot 5 (Chrome) : non lancé, attend la validation d'Acide.

## Roster (régénéré depuis le moteur, commit `83074a3`)

57 personnages, **32 animés (56 %)**. Raretés : 15 Communes, 12 Rares, 12 Épiques, 11 Légendaires, 7 Mythiques.
HYE DELTA est la forme Mythique de HYE (même identifiant), pas un 58ᵉ personnage.

| Clan | Animés |
|---|---|
| Volt · Braise · Minuit · Acide | 7/7 chacun |
| Chrome · Spectre · Venin | 1/7 |
| Béton | 1/8 |

## Lot 4 Acide — ce qui est livré

Knox, Zéna, Gator, Aéro, Tache et Omega (Mythique). Prof. Pschitt est inchangé.
Fichiers : `jeu/clans/acide.js`, `jeu/clans/acide.css`, raccords d'affichage dans `jeu/jeu.js`.
Aucune règle, statistique, pouvoir, économie, sauvegarde, Supabase ou SEO modifié.

- Les effets lisent les valeurs **réellement appliquées** : bonus réellement coupé (Knox), PV réellement régénérés (Zéna), baisse d'attaque minimum compris (Tache, Omega).
- L'imprévu décoratif utilise `crypto.getRandomValues`, jamais le hasard du moteur.
- Le bluff est conservé : tout se joue après la confirmation des deux mises.

## Mesuré (machine de développement, Chrome, pas de téléphone physique)

| Mesure | Résultat |
|---|---|
| Tests automatisés | 69/69 (moteur, navigateur, pouvoirs, modes réduits, audio) |
| 10 000 duels de référence | empreinte identique |
| Poids Acide | JS 10,1 Ko (3,9 Ko gzip), CSS 19,5 Ko (5,3 Ko gzip) |
| Chargement du menu | 334 ms avant, 310 ms après (bruit de mesure) |
| Mémoire JS après 6 manches | 2,1 Mo avant, 2,2 Mo après |
| Éléments DOM après 6 manches | 279 avant, 281 après (pas de fuite) |
| K.-O. Mythique Omega et Nyx | 3,2 s ; 1,6 s en ×2 ; passable d'un clic |
| K.-O. standard | 2,4 s ; 1,2 s en ×2 ; passable |
| Synchronisation son/image des démos | à une image près (33 ms au plus) |

Images lentes (> 50 ms), processeur ralenti ×4, moyenne de 6 passages :

| Personnage | Images lentes | Témoin HYE |
|---|---|---|
| Omega | 5,0 (fin de manche 1,7 ; K.-O. 1,2) | 3,0 |
| Tache | 2,8 (surtout à l'apparition de la baisse) | 3,0 |

Omega a été allégé (halos sans filtre). Il reste un peu plus lourd que le témoin ; c'est attendu pour une Mythique.
La machine était chargée par d'autres programmes : les chiffres sont comparatifs, pas absolus.

## Lot 4.1 Acide — finitions (autorisées par le créateur)

Commits `4a87bc3` et `8b79307`.
- **Omega** : visage dégagé (le grand Ω passe derrière le portrait) ; signature sonore au grand Ω, synchronisée en ×1 et ×2 et annulée si le K.-O. est passé ; corrosion.
- **Aéro** : jet directionnel, pochoir, pschitt ; ni coulure ni éclaboussure.
- **Lisibilité** : informations secondaires à 12–13 px à toutes les largeurs.
- **Tests** : 69/69, dont 3 tests audio ; ces tests audio échouent sur la version d'avant.
- **10 000 duels** : identiques à la référence, non régénérée.
- **Performances** : aucune dégradation reproductible (mesure alternée avant/après).
- **Erreurs audio muettes** : `sfx14` ignore volontairement les erreurs Web Audio (commentaire dans `jeu/jeu.js`). La fonction globale n'a pas été refondue.

## Minuit — contrôles

Le code Minuit est inchangé depuis `45f9419` (CI verte, exécution nº 11 confirmée par le créateur). Les mesures du Lot 3 restent valables :

- Soren : 1,4 image lente en normal, 0,2 en Effets réduits (témoin 3,8) ;
- Velours : silhouette lisible sur Venin et sur Spectre ;
- Nyx : applaudissements 9 dB sous le coup principal ; K.-O. de 3,2 s passable (remesuré ce jour) ;
- Sélène : le rouge reste réservé au K.-O. (suggestion GLM d'un fil rouge dans le reflet : **non appliquée**, en attente d'arbitrage).

## Rapporté par d'autres IA (non vérifié ici, sauf mention)

- ChatGPT : vérifications du calcul d'attaque, de l'égalité, de HYE DELTA 8/5, Nyx 7/5, Pass 30 niveaux.
- GLM : poids des clans (Volt 32 Ko, Braise 22 Ko, Minuit 33 Ko, Acide 29 Ko).
- Revue 001 (Hermes) : **à revoir plus tard, marché non modifié.** Dans `sellPlan`, la réserve est complétée par la carte de plus bas niveau sans essayer les suivantes. Exemple : deck [50,51,3,4], collection [0,50,51,3,4,5], DELTA actif, HYE niveau 1 ; vendre Rox (4) échoue, car HYE ferait trois Mythiques. Attendu : essayer les réserves dans l'ordre jusqu'au premier deck valide, soit [50,51,3,5]. Le comportement décrit est confirmé par **lecture** du code (`jeu/jeu.js`, `sellPlan`), sans exécution ni modification.

## Enquête K.-O. fantômes (P2) — enquête terminée, plan de correction à valider

Règles arbitrées par le créateur : soin et régénération à 0 PV conservés, pluie acide jusqu'à la résolution complète, 0-0 = égalité. Un survivant ne donne aucun crédit de K.-O. Un K.-O. de terrain est identifié comme tel. Un K.-O. n'est définitif qu'en fin de manche.

- **Reproduit en duels complets, fin naturelle** : Polka et Zéna relèvent l'adversaire ; le K.-O. est crédité quand même (statistique de carte, mission Râjah : +80 B, +150 points de Pass). C'est le même cas en Ligue, Survie et Draft.
- **Pluie acide** (boss Toxik) : les crédits sont justes, mais l'affichage est faux. La scène K.-O. est attribuée à un personnage pour un K.-O. de terrain ou pour un 0-0.
- **Soins au-delà de 12 PV** : ils sont réels (jusqu'à 18) et fréquents (15 % des duels). C'est une question de règle ouverte.
- **Tests préparés** : `tests/ko-fantomes.test.cjs`, avec 3 garde-fous et 9 tests « à faire ». La suite compte 81 tests, 0 échec.
- **Aucune correction du moteur** avant la validation du plan (`PLAN-KO-FANTOMES.md`, dossier du créateur).

## Idées à étudier plus tard (non programmées)

Terrains urbains cosmétiques · traces personnelles après chaque duel · fragments des Archives de Paris · synergies interclans.
Verrouillé tant que le créateur ne décide pas : rééquilibrage des Mythiques, monétisation, Battle Pass premium.

## Validé par le créateur

- Lot 3 Minuit : clôture validée.
- Lot 4 Acide : six propositions artistiques et imprévu décoratif validés **avant** programmation. Le rendu final attend le jugement du créateur.

## Non fait ou non vérifié

- Aucun test sur téléphone physique ; les vidéos mobiles sont des simulations 9:16 dans Chrome.
- Résultat GitHub Actions de la branche Acide non visible d'ici (dépôt privé).
