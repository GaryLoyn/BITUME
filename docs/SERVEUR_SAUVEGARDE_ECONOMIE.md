# BITUME — Sauvegarde, restauration et validation économique côté serveur (besoins futurs)

> **Statut : document de travail. Rien n'est implémenté, rien n'est modifié dans Supabase.**
> Écrit à partir du dépôt seul (branche `feature/v14c-lot2-braise`). Les réglages internes de Supabase (règles d'accès RLS, sauvegardes du projet, fonctions SQL) ne sont pas visibles depuis le dépôt : ils sont à vérifier dans le tableau de bord.

## 1. Ce que fait le jeu aujourd'hui (lu dans le code)

| Élément | Fonctionnement | Conséquence |
|---|---|---|
| Sauvegarde en ligne | Table `player_saves` : une ligne par joueur, `state` = **toute la partie** en JSON, `revision` | Une seule version : pas d'historique, pas de retour en arrière |
| Écriture | `cloud.js` : le navigateur envoie l'état complet (`update({state})` si `revision` n'a pas changé) | Le serveur **fait confiance au navigateur** : pièces, cartes, XP, niveaux sont calculés et écrits par le client |
| `revision` | Évite qu'un autre onglet ou appareil écrase la partie (« Conflit · Recharger ») | Ce n'est **pas** un numéro de format : la sauvegarde n'a pas de version de format, les évolutions passent par des sous-objets (`v6`, `v8`, `v11`…) |
| Création du compte | Fonction `bitume_start(p_name, p_import, p_owner)` : pseudo + pack de bienvenue, ou import d'une partie locale | L'import reprend un état fourni par le navigateur (à vérifier : contrôles faits par la fonction) |
| Duels solo | Entièrement calculés dans le navigateur | Un résultat ne peut pas être vérifié par le serveur aujourd'hui |

**Risque principal** : avec les outils du navigateur, un joueur peut écrire n'importe quel état (Bitumes, cartes, niveaux). Sans enjeu entre joueurs c'est limité ; dès qu'il y aura un marché, un classement ou des échanges, cela devient bloquant.

## 2. Sauvegarde et restauration (à faire en premier, sans toucher au jeu)

1. **Historique des sauvegardes** : à chaque écriture, copier l'ancienne ligne dans une table `player_saves_history` (déclencheur SQL), avec date et `revision`. Conservation proposée : les 50 dernières versions ou 30 jours.
2. **Restauration** : une procédure d'administration pour remettre une version précise d'un joueur (après bogue, triche ou erreur), journalisée.
3. **Numéro de format** : ajouter un champ `format` dans `state` pour les futures migrations (V15 : XP par exemplaire), distinct de `revision`. Chaque migration garde une copie de secours et peut être rejouée sans effet en double.
4. **Sauvegardes du projet** : vérifier le plan Supabase (sauvegarde quotidienne, restauration à un instant donné) et tester une restauration sur un projet de test.
5. **Contrôle de forme** côté serveur : refuser un `state` mal formé (types, tailles, identifiants de cartes inconnus).

## 3. Validation économique côté serveur

Principe : **le navigateur envoie une intention, le serveur calcule le résultat** et l'écrit lui-même. Chaque récompense est donnée **une seule fois**, à partir d'un résultat vérifié.

| Opération | Calcul serveur proposé |
|---|---|
| Bitumes gagnés | à partir d'un résultat de duel vérifié (voir § 4), barème lu côté serveur |
| Ouverture de booster | tirage au sort côté serveur, débit et crédit dans la même transaction |
| Acquisition de cartes | uniquement via booster, récompense ou marché validés |
| Évolutions | seuils d'XP et prix (V15) vérifiés par le serveur ; XP attribuée par résultat vérifié |
| Marché | transaction atomique : la carte et les Bitumes changent de main ensemble, commission prélevée côté serveur |
| Résultats compétitifs | classement calculé côté serveur |

Garde-fous : clé d'unicité par récompense (un résultat = une récompense), **journal comptable** en ajout seul (qui a reçu quoi, pourquoi), limites de fréquence, et règles RLS qui interdisent au joueur d'écrire directement les champs économiques.

## 4. Vérifier un duel

- **Duels contre l'IA** : pour qu'ils rapportent des Bitumes vérifiés, le serveur doit pouvoir rejouer le duel. Piste : extraire le moteur de règles de `jeu.js` (fonctions pures : `resolve`, effets, IA) pour l'exécuter aussi dans une fonction serveur ; le navigateur envoie seulement la graine et les choix.
- **Multijoueur futur** : les **mises restent secrètes sur le serveur** jusqu'à ce que les deux joueurs aient confirmé ; révélation simultanée ; aucun canal temps réel ne diffuse une mise avant. Les canaux privés Supabase se contrôlent par RLS. C'est la condition du **bluff**, déjà protégé côté affichage (test automatique : rien ne s'affiche avant la confirmation des deux mises).

## 5. Ordre proposé (chaque étape sans changer les règles)

1. Historique + restauration + numéro de format (§ 2) — aucun effet visible pour le joueur.
2. Vérification des règles RLS actuelles et de `bitume_start` (lecture seule dans le tableau de bord).
3. Boosters et marché côté serveur (avant toute ouverture du marché communautaire).
4. Moteur de règles extrait et partagé navigateur/serveur ; récompenses de duel vérifiées.
5. Multijoueur avec mises gardées par le serveur.

## 6. À vérifier dans Supabase (non visible depuis le dépôt)
- Règles RLS de `player_saves` et `profiles` : qui peut lire, qui peut écrire `state`.
- Contrôles de la fonction `bitume_start` sur la partie importée.
- Plan et fréquence des sauvegardes, région d'hébergement.
- La clé `service_role` n'est jamais côté navigateur (déjà respecté dans le dépôt : seule la clé publique y figure).
