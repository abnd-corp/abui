# abui

Les composants Vue 3 et les design tokens partagés par tous les sites d'abnd-corp.

Toute la direction artistique tient dans [`src/tokens.css`](src/tokens.css) : couleurs, police, espacements,
rayons. Les composants n'utilisent que ces variables. Changer une valeur ici change tous les sites à leur
prochaine montée de version d'abui.

## Utiliser abui dans un site

1. Déclarer le registre de l'organisation dans le `.npmrc` du site :

   ```
   @abnd-corp:registry=https://npm.pkg.github.com
   //npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
   ```

   GitHub Packages demande un jeton même pour lire un paquet public : en local, un jeton GitHub avec
   `read:packages` dans `NODE_AUTH_TOKEN` ; en CI, `secrets.GITHUB_TOKEN`, après avoir donné l'accès au dépôt du
   site dans les réglages du paquet (« Manage Actions access »).

2. Installer : `pnpm add @abnd-corp/abui` (Vue 3 doit déjà être là : abui ne l'embarque pas).

3. Charger le style une fois, puis utiliser les composants :

   ```ts
   import '@abnd-corp/abui/style.css'
   import { AbBouton } from '@abnd-corp/abui'
   ```

   ```vue
   <AbBouton variante="secondaire" @click="envoyer">Envoyer</AbBouton>
   ```

Dependabot propose la montée de version d'abui dans chaque site : c'est ainsi qu'un changement arrive partout.

## Composants

| Composant | Props |
|---|---|
| `AbBouton` | `variante` (`primaire` par défaut, `secondaire`), `type` (`button` par défaut), `desactive` |

## Développer

```bash
make install   # pnpm install
make check     # lint (ESLint + vue-tsc) et tests (Vitest)
make build     # dist/abui.js, dist/abui.css et les types
```

Pour essayer un changement dans un site sans publier : `pnpm link ../abui` depuis le site.

## Livraison

abui suit [bam](https://github.com/Rxdy/bam), la pipeline de référence : `feature/…`, `fix/…` → `dev` → `staging`
→ `main`.

| Étape | Workflow | Ce qui se passe |
|---|---|---|
| PR vers `dev` | `ci.yml`, `flux.yml` | lint, tests, build ; branche source autorisée |
| Fusion dans `dev` | `construction.yml` | build **une seule fois**, archive rangée sur GHCR sous `abui-paquet:c-<empreinte>` |
| Fusion dans `staging` | `promotion.yml` | même archive publiée en `X.Y.Z-rc.<commit>`, installée pour vérification, tag npm `staging` |
| PR vers `main` | `flux.yml` | refusée si le code n'est pas celui validé en recette |
| Fusion dans `main` | `promotion.yml` | même archive publiée en `X.Y.Z`, vérifiée, tag npm `latest`, release `vX.Y.Z` |
| À la demande | `retour-arriere.yml` | remet `latest` sur une version précédente |
| Chaque lundi | `nettoyage.yml` | supprime les archives non promues de plus de 14 jours |

**Poser une version** : monter `version` dans `package.json` par une PR vers `dev`. La promotion vers `main`
refuse une version déjà publiée.

### Écarts à bam

- Le « déploiement » d'une bibliothèque est sa publication sur le registre npm : la vérification consiste à
  l'installer dans un projet vierge et à importer les composants.
- La promotion change le numéro de version dans `package.json` de l'archive (`X.Y.Z-rc.…` puis `X.Y.Z`) : le
  code construit sur `dev` est repris tel quel, seul ce champ change.
- Le tag npm de production est `latest`, parce que c'est celui que `npm install` prend par défaut. Le tag `prod`
  existe sur l'archive GHCR.
- La version est posée dans `package.json`, pas par un tag Git manuel : la release `vX.Y.Z` est créée par la
  promotion.
