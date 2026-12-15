# BITUME — Évolutions artistiques (V15, proposition)

> **Statut : PROPOSITION.** Rien n'est officiel tant que le créateur ne l'a pas validé.
> Documentation seule : aucun changement du moteur, des sauvegardes, de Supabase ou du SEO.
> Référence moteur : V14b.1, commit `47441ab`. Voir aussi `docs/EVOLUTION_ECONOMIE.md`.

## Principe artistique

**Le joueur doit pouvoir reconnaître toute l'ascension d'un personnage simplement en regardant ses différentes illustrations, même sans lire sa biographie.**

Chaque évolution associe quatre éléments :
- un nouveau niveau d'étoiles ;
- une nouvelle illustration ;
- une étape narrative ;
- selon le personnage, un changement de statistiques ou un pouvoir débloqué.

## 0. Ce qui existe déjà dans le moteur V14b.1

| Élément | Où | État |
|---|---|---|
| Une illustration par niveau | `skin()` / `skin7()` : planches `tri`, `evolutions_<clan>`, `atlas_v7` + `evo_<clan>`, `atlas_v9` + `evo10b_<niveau>` | Existe pour toutes les cartes non mythiques. Pour certaines cartes à 4★ des clans 0 à 3, le niveau 2★ réutilise l'ancienne planche `atlas`. |
| Un nom de forme et un texte par niveau | `forms` / `tales` (FR) et `enForms` / `stories` (EN) | Existe (exemple : Fêlure « Doublure, Mime, Spectre masqué, Visage brisé »). |
| Présentation après le duel | Fenêtre `#evo` (`showcase(i, n, true)`), titre « ÉVOLUTION ! » | Existe : portrait, nom de forme, texte, Puissance et Dégâts, pouvoir. |
| Plusieurs évolutions en même temps | `queue` puis `showNext()` : une présentation par carte, bouton « Suite » | Existe : présentations successives. Pas de vue groupée. |
| Bande des formes | `strip(i)` et boutons 1★…4★ dans la fenêtre | Existe : toutes les formes sont déjà visibles en clair. |
| Mythiques | `mythShowcase()`, 5★ fixes | Pas d'évolution. |

L'option B ci-dessous changerait donc un comportement actuel : aujourd'hui les formes futures sont visibles en clair.

## A. Présentation d'une évolution (à concevoir)

Déroulé proposé, dans l'ordre :
1. **Assombrissement** de l'arène après le résultat du duel.
2. **Animation du clan.** Réutiliser la couleur `--tone` du clan et ses effets V14 (signature, palette).
3. **Révélation** de la nouvelle illustration : la silhouette de l'option B s'allume puis laisse place à l'illustration.
4. **Statistiques comparées** : ancienne valeur, flèche, nouvelle valeur. Puissance et Dégâts, puis pouvoir.
5. **Pouvoir débloqué**, s'il y en a un (l'éveil au 2★ dans le moteur actuel).
6. **Citation d'évolution** : une phrase du personnage, en français et en anglais. Les citations restent des propositions à valider.
7. **Double évolution** : présentations successives, comme `queue` aujourd'hui, avec un bouton « Tout passer ».

**Modes à étudier :**

| Mode | Durée visée | Contenu |
|---|---|---|
| Cinématique | 4 à 6 s par carte | Les 7 étapes |
| Rapide | environ 2 s | Révélation et statistiques comparées |
| Express | moins de 1 s | Bandeau « Rox 3★ ! » ; détail dans l'Album |

Règles communes :
- toute présentation peut être passée, une par une ou toutes ensemble ;
- chaque présentation reste consultable depuis l'Album ;
- le réglage Son est respecté, y compris pour les bruitages déjà programmés (master14 de la V14b.1).

## B. Prévisualisation privilégiée — option B

**La forme future est affichée en silhouette noire opaque, avec un seul détail lumineux propre au personnage.** Ses statistiques et pouvoirs futurs restent visibles en clair. L'illustration complète n'est révélée qu'au moment de l'évolution.

| Personnage | Clan | Niveaux | Indice visuel proposé |
|---|---|---|---|
| HYE | Volt | 3★ | Lunettes dorées traversées par un éclair |
| Rox | Braise | 3★ | Plume incandescente |
| Râjah | Braise | 4★ | Regard de tigre |
| Kaïros | Braise, Mythique | 5★ fixe | Couronne d'éclipse |
| Miro | Minuit | 3★ | Yeux de son ombre |
| Prof. Pschitt | Acide | 4★ | Fiole bouillonnante |
| Rivet | Chrome | 4★ | Articulation métallique |
| Fêlure | Spectre | 4★ | Ligne de distorsion |
| Dalle | Béton | 3★ | Fissure lumineuse |
| Basilic | Venin | 4★ | Pupilles reptiliennes |

**Mythiques fixes (Kaïros, HYE DELTA…)** : ils n'évoluent pas. On peut étudier la même silhouette au moment de leur **découverte avant obtention**, par exemple dans le Pass ou l'Album.

**Contraintes de fabrication à prévoir :**
- une silhouette par forme future : un masque noir tiré de l'illustration existante et un calque lumineux pour l'indice ;
- l'indice doit rester lisible à la taille d'une carte mobile, d'environ 90 px de large.

## C. Interface Collection — maquette documentaire

Données **réelles** du moteur V14b.1 :

| Personnage | Rareté | Niveaux | Puissance par niveau | Dégâts par niveau | Pouvoir (éveil au 2★, plein effet au niveau max) |
|---|---|---|---|---|---|
| HYE | Légendaire | 3 | 6 / 6 / 7 | 3 / 3 / 3 | Départ rapide : Attaque +3, puis +5, s'il joue en premier |
| Rox | Commune | 3 | 5 / 6 / 7 | 3 / 3 / 3 | Plein gaz : Dégâts +1, puis +2, avec 3 Flux ou plus |
| Râjah | Légendaire | 4 | 4 / 5 / 5 / 6 | 3 / 4 / 4 / 5 | Venin brûlant : Poison 1, puis 2 (min. 2), s'il gagne |
| Miro | Commune | 3 | 5 / 5 / 6 | 3 / 4 / 4 | Tour de passe : +1 PV, puis +2, s'il gagne |
| Prof. Pschitt | Épique | 4 | 5 / 5 / 6 / 7 | 3 / 3 / 4 / 4 | Solvant : Attaque adverse −6, puis −11 (min. 5), s'il joue en second |
| Rivet | Légendaire | 4 | 4 / 5 / 6 / 6 | 4 / 4 / 4 / 5 | Ailes de titane : Puissance adverse −1, puis −2 (min. 1) |
| Fêlure | Épique | 4 | 5 / 5 / 6 / 7 | 3 / 3 / 4 / 4 | Silence radio : Stop Bonus s'il joue en premier |
| Dalle | Commune | 3 | 4 / 5 / 6 | 4 / 4 / 4 | Faille urbaine : Puissance +1, puis +2, après une manche perdue |
| Basilic | Légendaire | 4 | 5 / 5 / 6 / 7 | 3 / 4 / 4 / 5 | Regard de jade : Stop Pouvoir |
| Kaïros | Mythique | 5 fixe | 8 | 6 | Empereur des Cendres : Dégâts +2 avec 3 Flux ou plus |

Maquette de la fiche de **HYE**. *Les valeurs d'XP et de solde sont illustratives. Le prix suit la formule provisoire du scénario hybride : 100 B au maximum pour 1★ → 2★, palier de 40 XP.*

```
┌──────────────────────────────────────────────┐
│ HYE · Volt · Légendaire          ★☆☆  1★ / 3★ │
│ [illustration 1★]   →   [silhouette 2★ ⚡👓]  │
│ XP du palier : ███████░░░  28 / 40   (illustratif)
│                                              │
│            1★ actuel     2★ suivant          │
│ Puissance    6        →    6                 │
│ Dégâts       3        →    3                 │
│ Pouvoir      —        →  Départ rapide :     │
│                          Attaque +3 en premier│
│                                              │
│ Prix restant : 100 × (1 − 28/40) = 30 B      │
│ Ton solde : 145 B                (illustratif)│
│                                              │
│ [ Entraîner en duel ]   [ Évoluer maintenant ]│
│        (gratuit)          30 B · confirmation │
└──────────────────────────────────────────────┘
```

Règles de la fiche :
- **Évoluer maintenant** ouvre toujours une confirmation avec le prix exact et le solde après achat ;
- le bouton est désactivé avec une raison claire si le solde est insuffisant, si le niveau max est atteint ou si le plafond de 25★ de l'équipe serait dépassé (règle actuelle `MAX_STARS`) ;
- **Entraîner en duel** lance un duel rapide avec l'équipe actuelle.

## D. Accessibilité

- **Mobile** : la fiche tient en 390 px de large sans défilement horizontal. Les noms de carte, PV, Flux et dégâts restent lisibles pendant la présentation.
- **Effets Bas** (`S.calm` / `calm13`) : pas d'assombrissement animé ni d'animation de clan. Révélation en fondu court, statistiques affichées directement.
- **Animations réduites** (`prefers-reduced-motion`) : même traitement qu'Effets Bas.
- **Noir et blanc** : chaque indice doit se reconnaître par sa **forme**, pas par sa couleur. Contrôle prévu : capture en niveaux de gris de chaque silhouette avant validation.
- **Lecteurs d'écran** : la silhouette porte un texte du type « Forme 2★ cachée : indice lunettes ». Les statistiques futures sont du texte, pas une image.

## Points ouverts pour le créateur

1. Valider ou non l'option B : elle masquerait des formes aujourd'hui visibles dans `strip()` et dans les boutons 1★…4★.
2. Valider les indices visuels et les futures citations d'évolution.
3. Choisir le mode de présentation par défaut : Cinématique, Rapide ou Express.
4. Choisir si les cartes à 4★ des clans 0 à 3 reçoivent une illustration 2★ dédiée, au lieu de la planche `atlas` réutilisée.
