# PROJECT_CONTEXT — état technique de BITUME

> **BITUME doit donner envie de collectionner, de progresser, de découvrir et de relancer un duel, tout en construisant son propre univers.**
> — vision du créateur (✅ Validée par le créateur, 14/12/2026). Elle guide toutes les futures versions.

Dernière vérification dans GitHub : **14/12/2026**. Règles des assistants : [AGENTS.md](AGENTS.md). Statuts : voir AGENTS.md.

## Le jeu

- Duel de cartes de rue dans un Paris au crépuscule, bilingue FR/EN, contre une IA.
- 57 personnages, 8 clans, 8 quartiers avec leur boss, 8 Mythiques (HYE DELTA et MY-002 à MY-008).
- Règles : 4 cartes, 4 manches, 12 PV et 12 Flux. Attaque = Puissance × (Flux misé + 1) + effets. Surchauffe : 3 Flux pour +2 dégâts. Bonus de clan à partir de 2 cartes du même clan.
- Site statique (HTML, CSS, JavaScript sans framework). Comptes et sauvegarde en ligne par Supabase (clé publique seulement dans `config.js`), mode invité dans `sessionStorage`.

## Branches (vérifiées dans GitHub le 14/12/2026)

| Branche | Dernier commit | Contenu | Statut |
|---|---|---|---|
| `main` | `dca56fe` | V12 — comptes Supabase + SEO | 🌐 Publiée (Netlify, https://bitume-game.netlify.app) |
| `develop` | `b67d972` | V14a.2 — combats cinématiques (ROX, RÂJAH, KAÏROS, HYE), cadres V13 des 57 cartes, Labo | 🛠️ Implémentée · 🧪 Testée · non publiée |
| `feature/v14b-clans` | `b67d972` | identique à `develop`, rien de commencé | — |
| `feature/realisateur` | `1ed5724` | V14a.2 + mode Réalisateur (outil de développement) | 🛠️ Implémentée |
| `fix/ralenti-mobile` | `f2e4d59` | ralenti ×0,25 et premier cadrage 9:16 du Réalisateur | PR nº 1, brouillon → `feature/realisateur` |
| `fix/realisateur-finitions` | `534384b` | son au ralenti, vrai cadre 9:16, bandes noires, panneau masqué, « Rejouer » | PR nº 2, brouillon → `fix/ralenti-mobile` |
| `docs/bitume-knowledge` | `33288e3` + précisions | cette documentation | PR nº 3, brouillon → `develop`, sans conflit |

Trois PR en brouillon (nº 1, nº 2, nº 3), aucune fusionnée. Ne pas passer en « Ready for review » sans le créateur. **La V13c et la V14 ne sont pas en production** : Netlify sert la V12 (`main`).

## Organisation du code (`develop`)

- `index.html`, `accueil.css`, `accueil.js` : page d'accueil (SEO, comptes). `config.js`, `supabase.js`, `cloud.js`, `compte.js` : comptes et sauvegarde en ligne.
- `jeu/index.html` charge `session.js`, qui charge `invite.js` puis `jeu.js`.
- `jeu/jeu.js` : tout le jeu dans un seul bloc `{ … }` (moteur `resolve`, IA `aiPick`, affichage, combats). Constante `VERSION` = numéro affiché.
- Styles : `style.css` (base), `holo7.css`, `market8.css`, `v10a.css`, `legendes11.css`, `pantheon115.css`, `rox13.css` (cadres V13 par rareté et par clan), `combat14.css` (combats V14).
- `jeu/realisateur14.js` : mode Réalisateur, **branches de développement uniquement**, jamais dans `main`.
- SEO : `robots.txt`, `sitemap.xml`, `googlea0f4c3d4874a395e.html` (validation Google, ne jamais supprimer).
- Déploiement : `netlify.toml` (publie le dossier racine, CSP stricte), `vercel.json`.

## Sauvegarde (ne jamais casser)

- Clé `bitume-v2` ; invité : préfixe `bitume-v12-guest:` dans `sessionStorage` ; en ligne : Supabase avec numéro de révision.
- Sous-objets `v6`, `collector75`, `v8`, `v9`, `v10`, `v11`, `v115`. Les missions sont repérées par leur position : toujours ajouter à la fin.
- Le Labo et le mode Réalisateur n'écrivent rien (vérifié octet par octet).

## Outils de vérification

- Simulateur d'équilibrage (10 000 duels, moteur réel) : une empreinte identique avant/après prouve que les règles n'ont pas changé.
- Vérifications automatiques (`console.assert`) au chargement de `jeu.js`.
- Enregistrement vidéo par Chrome sans fenêtre ; **vérifier la synchronisation son/image à l'export** (décalage de l'enregistreur constaté jusqu'à 0,4 s).

## Proposition (💡) : séparer le site publié de la documentation interne

**Problème.** `netlify.toml` publie tout le dossier (`publish = "."`). Si la documentation, `AGENTS.md` ou `jeu/realisateur14.js` arrivent dans `main`, un dépôt par ZIP du dossier entier les rendrait lisibles en ligne (par exemple `/docs/CANON.md`). Rien n'est modifié tant que le créateur n'a pas choisi.

| Option | Principe | Avantages | Limites |
|---|---|---|---|
| **A. ZIP construit par `git archive`** (recommandée) | Fichier `.gitattributes` avec `export-ignore` pour `docs/`, `*.md`, `jeu/realisateur14.js`. Le ZIP de production se fait par `git archive --format=zip -o BITUME-site.zip main` | Aucun changement de déploiement ; compatible avec le glisser-déposer Netlify ; la liste d'exclusion est versionnée | Il faut faire le ZIP avec cette commande, pas en compressant le dossier à la main |
| B. Site dans un sous-dossier `site/` | Tous les fichiers publiés vont dans `site/` ; `publish = "site"` ; on zippe `site/` seulement | Séparation visible et nette | Gros déplacement de fichiers ; change la configuration de déploiement |
| C. Filet de sécurité Netlify | Règles de redirection 404 pour `/docs/*`, `/*.md`, `/jeu/realisateur14.js` dans `netlify.toml` | Protège même si un fichier passe par erreur | Les fichiers restent dans le ZIP ; change la configuration de déploiement |

Recommandation : **A**, puis éventuellement **C** en complément. Essai à blanc de A le 14/12 (sans rien enregistrer) : 66 fichiers, aucun `docs/`, aucun `.md`, fichier Google présent. Avant chaque dépôt : lister le contenu du ZIP et vérifier l'absence de `docs/`, des `.md` internes et de `realisateur14.js` (les licences `OFL.txt` et `Supabase-LICENSE.txt` restent).

## Documentation

[ROADMAP.md](ROADMAP.md) · [CHANGELOG.md](CHANGELOG.md) · [docs/DECISIONS.md](docs/DECISIONS.md) · [docs/CANON.md](docs/CANON.md) · [docs/TESTS.md](docs/TESTS.md) · [docs/UNIVERS.md](docs/UNIVERS.md) · [docs/PERSONNAGES.md](docs/PERSONNAGES.md) · [docs/CLANS.md](docs/CLANS.md) · [docs/ARCHIVES_PARIS.md](docs/ARCHIVES_PARIS.md) · [docs/CODEX_V15.md](docs/CODEX_V15.md) · [docs/MYTHIQUES.md](docs/MYTHIQUES.md) · [docs/COMBATS_V14.md](docs/COMBATS_V14.md)
