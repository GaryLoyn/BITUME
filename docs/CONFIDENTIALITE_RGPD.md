# BITUME — Confidentialité et RGPD (document de travail)

> **Statut : document de travail, pas une politique de confidentialité.** Il ne constitue pas un avis juridique et **doit être validé par un juriste** (ou au minimum confronté aux guides de la CNIL) avant toute publication publique ou ouverture large des comptes. Le créateur de BITUME décide.

## 1. Inventaire des données actuelles (lecture seule du dépôt)

Inventaire fait sur `main` (V12, en ligne) et sur la V14b.1 : le code de compte et de sauvegarde est le même. Ce qui se passe **dans** Supabase et Netlify (journaux, réglages du projet, région) n'est pas visible depuis le dépôt et reste **à vérifier dans leurs tableaux de bord**.

### 1.1 Joueur invité (aucun compte)

| Donnée | Où | Durée |
|---|---|---|
| Partie complète (`bitume-v12-guest:bitume-v2`), langue | `sessionStorage` du navigateur, onglet courant | Jusqu'à la fermeture de l'onglet |
| — | Rien n'est envoyé à Supabase | — |

### 1.2 Joueur avec compte (Supabase)

| Donnée | Où | Finalité | Remarques |
|---|---|---|---|
| Adresse e-mail, mot de passe (haché par Supabase Auth) | Supabase Auth (`auth.users`) | Connexion, récupération de mot de passe | E-mails de confirmation et de réinitialisation envoyés par Supabase |
| Pseudo choisi | `user_metadata.bitume_name` à l'inscription, puis table `profiles.pseudo` | Identité de jeu | 3–16 caractères A-Z, 0-9, `_`, `-` |
| Sauvegarde du jeu | Table `player_saves` : `user_id`, `revision`, `state` (JSON), `updated_at` | Collection, deck, pièces, XP, victoires/défaites, statistiques par personnage, Pass, missions, éditions | Écrite par le client ; contrôle de conflit par `revision` |
| Création du départ | Fonction `bitume_start(p_name, p_import, p_owner)` | Pseudo + éventuel import d'une partie locale | — |
| Session de connexion (jetons) | `localStorage` (`persistSession`, flux PKCE) | Rester connecté | Nécessaire au service demandé |
| Adresse IP, journaux techniques | Supabase et Netlify (côté serveur) | Sécurité, fonctionnement | **À vérifier** : contenu et durée de conservation chez chaque prestataire |
| Connexion Google | Prévue dans le code, **désactivée** (`google:false`) | — | Si activée : nouveau destinataire (Google) à déclarer |

### 1.3 Ancienne partie locale
`compte.js` lit une ancienne sauvegarde `localStorage` `bitume-v2` (versions antérieures) **uniquement pour proposer de l'importer** dans le compte, sur action du joueur.

### 1.4 Traceurs et tiers
- **Aucun outil de mesure d'audience, de publicité ou de réseau social** dans le code (pas de Google Analytics, pixel, police externe…). La politique de sécurité (`netlify.toml`, CSP) n'autorise que le site lui-même et le projet Supabase.
- **Aucun cookie** n'est posé par le code de BITUME. Le stockage local sert à la session de connexion et à la partie invitée : usages strictement nécessaires au service demandé (à confirmer juridiquement, voir § 4).
- Vibration du téléphone (`navigator.vibrate`) : effet local, aucune donnée.
- Fichier `googlea0f4c3d4874a395e.html` : validation Google Search Console du site, ne collecte rien sur les joueurs.

### 1.5 Prestataires (destinataires / sous-traitants)

| Prestataire | Rôle | À vérifier |
|---|---|---|
| Supabase | Authentification, base de données, e-mails d'authentification | Région d'hébergement du projet, contrat de sous-traitance (DPA), transferts hors UE |
| Netlify | Hébergement du site | Journaux d'accès, DPA, transferts hors UE |
| GitHub | Hébergement du code | Ne doit contenir **aucune** donnée de joueur ni clé secrète (seule la clé publishable Supabase y figure) |

## 2. Principes proposés : confidentialité par défaut

- **Profil privé par défaut**, collection privée, historique et Archives (voir `MEMOIRE_DES_PERSONNAGES.md`) privés.
- **Minimisation** : e-mail + pseudo + sauvegarde suffisent. Pas de date de naissance stockée si une simple déclaration d'âge suffit (§ 3), pas de nom réel, pas de localisation.
- **Jouer sans compte** reste possible (invité).
- Refuser toutes les options facultatives **ne retire aucun accès au jeu**.
- Formulation à préférer à « Vous êtes propriétaire de vos données » : *« Vous disposez de droits sur vos données personnelles et gardez le contrôle sur les informations que vous choisissez de partager. »*

### Préférences facultatives (toutes décochées par défaut, indépendantes)

| Préférence | Effet | Existe ? |
|---|---|---|
| Rendre mon profil public | Pseudo, rang et vitrine visibles des autres | Non (pas de profil public aujourd'hui) |
| Partager mes exploits personnels | Records et séries visibles | Non |
| Partager les souvenirs de mes personnages | Fiches d'exemplaires visibles | Non |
| Recevoir les actualités de BITUME | E-mails d'information | Non (aucun envoi hors authentification) |
| Autoriser les analyses facultatives | Mesure d'usage non exemptée | Non (aucun outil aujourd'hui) |

« Tout accepter » / « Tout refuser » ne portent **que** sur ces options ; les CGU restent une case séparée, obligatoire, non pré-cochée.

### Maquette d'inscription mobile (proposition)

```
🔐 Votre aventure vous appartient
BITUME utilise les informations nécessaires à la gestion de votre compte,
à la sauvegarde de votre collection et à la sécurité du jeu.
→ Politique de confidentialité (comment vos données sont utilisées, vos droits)

☐ J'accepte les Conditions générales d'utilisation de BITUME. (obligatoire)

Mes préférences facultatives
☐ Rendre mon profil public
☐ Partager mes exploits personnels
☐ Partager les souvenirs de mes personnages
☐ Recevoir les actualités de BITUME
☐ Autoriser les analyses facultatives d'utilisation du jeu
[ Tout accepter ]  [ Tout refuser ]   ← options facultatives uniquement

[ CRÉER MON COMPTE ]
```
Les préférences doivent rester **modifiables à tout moment** depuis « Mon compte ».

## 3. Mineurs

- En France, pour un service en ligne proposé directement à un mineur, **lorsque le traitement repose sur le consentement**, le mineur de moins de 15 ans ne peut consentir seul : l'accord conjoint du mineur et du titulaire de l'autorité parentale est requis (loi Informatique et Libertés, art. 45 ; RGPD, art. 8).
- La gestion du compte et de la sauvegarde relève plutôt de l'**exécution des CGU** que du consentement ; les **options facultatives** (§ 2), elles, reposent sur le consentement. **À faire qualifier par un juriste.**
- Une simple case « J'ai plus de 15 ans » ne suffit pas toujours : la CNIL attend des **efforts raisonnables de vérification, proportionnés au risque**.
- Proposition à étudier : déclaration d'âge à l'inscription ; sous 15 ans, toutes les options facultatives restent désactivées et non activables sans accord parental ; jamais de profil public par défaut ; pas de messagerie entre joueurs sans décision spécifique.
- Les **CGU** devront aussi préciser la capacité d'un mineur à accepter un contrat (et, si un jour il y a des achats réels, les règles propres aux mineurs).

## 4. Traceurs (cookies et stockage local)

- La règle (loi Informatique et Libertés, art. 82) s'applique à **tout stockage sur l'appareil**, y compris `localStorage` / `sessionStorage`.
- Exemptés de consentement : les traceurs **strictement nécessaires** au service demandé (session de connexion, partie invitée, langue) — c'est le cas aujourd'hui.
- Mesure d'audience : certaines solutions peuvent être exemptées **sous conditions précises** fixées par la CNIL (finalité strictement limitée, données anonymisées, durée limitée…). Toute future mesure d'audience devra être examinée **outil par outil, configuration comprise**, avant activation. Sinon, bannière de consentement avec « Tout refuser » aussi visible que « Tout accepter ».

## 5. Droits des joueurs

À prévoir dans « Mon compte » ou par un contact identifié :

| Droit | Aujourd'hui | Proposition |
|---|---|---|
| Accès / copie | Non | Bouton « Télécharger mes données » (JSON de la sauvegarde + profil) |
| Rectification | Pseudo non modifiable après création | Changement de pseudo encadré ; e-mail via Supabase |
| Effacement | **Pas de suppression de compte en libre-service** | Bouton « Supprimer mon compte » (compte, profil, sauvegarde, Archives), avec confirmation |
| Portabilité | Non | Même export que l'accès, format JSON lisible |
| Opposition / retrait du consentement | Sans objet (aucune option facultative) | Préférences modifiables, effet immédiat |
| Réclamation | — | Mention du droit de saisir la CNIL |

## 6. Conservation (propositions à valider)

| Donnée | Durée proposée |
|---|---|
| Partie invitée | Fermeture de l'onglet (déjà le cas) |
| Compte actif et sauvegarde | Tant que le compte existe |
| Compte inactif | Avertissement par e-mail puis suppression après une durée à fixer (ex. 3 ans sans connexion) |
| Compte supprimé | Effacement immédiat des données de jeu ; sauvegardes techniques purgées selon le cycle du prestataire (à vérifier) |
| Journaux techniques (IP) | Durée du prestataire, à vérifier et documenter |
| Archives d'un exemplaire vendu | Rattachées au compte du vendeur ; supprimées avec lui |

## 7. Obligations restant à vérifier avant une ouverture publique

1. **Responsable du traitement** : identité et coordonnées (le créateur ? une structure ?), contact pour l'exercice des droits.
2. **Bases légales** par finalité (contrat, intérêt légitime pour la sécurité, consentement pour les options).
3. **Politique de confidentialité** complète (RGPD, art. 13) : finalités, bases légales, destinataires, transferts hors UE et garanties, durées, droits, réclamation CNIL.
4. **Prestataires** : région Supabase, contrats de sous-traitance Supabase et Netlify, transferts vers les États-Unis.
5. **Suppression de compte** et **export des données** à implémenter (absents aujourd'hui).
6. **Mineurs** : choix du mécanisme de vérification et texte des CGU.
7. **Registre des traitements** (même simplifié) et analyse des risques sur les données de mineurs.
8. **Sécurité** : règles d'accès Supabase (RLS) à relire ; la clé `service_role` ne doit jamais apparaître dans le dépôt ni le client (déjà respecté).
9. **Notification de violation** : procédure en cas de fuite (72 h vers la CNIL si risque).
10. **CGU** : rédaction, case non pré-cochée, versionnement et date d'acceptation enregistrée.

## 8. Existant / proposé — résumé

| Existe aujourd'hui | Proposé (non implémenté) |
|---|---|
| Invité sans compte, données dans l'onglet | Préférences facultatives, toutes décochées |
| Compte e-mail + mot de passe, pseudo, sauvegarde en ligne | Case CGU séparée, lien vers la politique |
| Aucun traceur non nécessaire, aucun cookie posé par le site | Export et suppression du compte en libre-service |
| CSP limitant les connexions au site et à Supabase | Protection des moins de 15 ans |
| Google désactivé | Durées de conservation et purge des comptes inactifs |
