# Portfolio

Portfolio personnel construit avec [Next.js](https://nextjs.org), exporté en site statique et déployé automatiquement sur **GitHub Pages** via GitHub Actions.

## ✨ Points forts

- **Terminal interactif** dans le hero : tape `help`, `whoami`, `projects`, `experience`, `skills`, `contact`, `cv`, `sudo hire-me`… pour explorer le portfolio comme un vrai shell.
- **Palette de commandes ⌘K** : navigation instantanée, bascule de thème, copie d'email, téléchargement du CV.
- **Bilingue FR/EN** avec bascule persistée (voir [Internationalisation](#-internationalisation)).
- Mode clair / sombre (persisté, basé sur les préférences système) — corrigé pour fonctionner avec Tailwind v4 (`@custom-variant dark`).
- Icônes de technologies réelles (React, Spring Boot, Docker, Keycloak, etc.) via `simple-icons`.
- CV téléchargeable, redessiné dans le style du site (voir [Régénérer le CV](#-régénérer-le-cv)).
- Statistiques GitHub en direct, avec repli propre si le service tiers est indisponible.
- Favicon et image de partage (Open Graph) personnalisés.
- 100% statique : aucun serveur nécessaire, hébergement gratuit sur GitHub Pages.

## 🛠️ Stack

- Next.js (App Router, export statique)
- TypeScript
- Tailwind CSS v4
- Framer Motion
- next-themes

## 🚀 Démarrer en local

```bash
npm install
npm run dev
```

Ouvre [http://localhost:3000](http://localhost:3000).

## ✍️ Personnaliser le contenu

Le contenu (profil, bio, expérience, formation, projets, compétences) est séparé par langue :

```
src/data/content.fr.ts   # contenu français
src/data/content.en.ts   # contenu anglais
src/data/ui.ts           # libellés d'interface (nav, boutons, terminal, palette...)
src/data/types.ts        # types partagés
```

Modifie ces fichiers avec tes propres informations (en gardant les deux langues synchronisées), puis commit/push.

## 🌍 Internationalisation

Le contenu et l'interface basculent entre français et anglais via `src/lib/language-context.tsx` (`LanguageProvider` + hook `useLanguage()`). Le choix est persisté en `localStorage` et synchronisé avec l'attribut `<html lang>`. Chaque composant lit son contenu via `useLanguage()` plutôt que d'importer des données statiques.

## 📄 Régénérer le CV

Le CV téléchargeable (`public/cv-ibrahima-lang-diop-fr.pdf` / `-en.pdf`) est généré à partir du même contenu que le site (`content.fr.ts` / `content.en.ts`), stylé pour matcher l'identité visuelle du portfolio (thème sombre, accents emerald, police mono).

Pour le régénérer après une modification du contenu :

```bash
npm i -D playwright   # si Playwright n'est pas déjà disponible
node --experimental-strip-types scripts/generate-cv.mjs
```

Si Playwright est installé ailleurs que dans `node_modules` du projet, indique son chemin :

```bash
PLAYWRIGHT_REQUIRE_PATH=/chemin/vers/playwright/index.js node --experimental-strip-types scripts/generate-cv.mjs
```

## 📦 Build statique

```bash
npm run build
```

Le site statique est généré dans le dossier `out/`.

## 🌐 Déploiement sur GitHub Pages

Le déploiement est automatique via `.github/workflows/deploy.yml` à chaque push sur `main`.

Pour l'activer sur ton dépôt :

1. Va dans **Settings → Pages**.
2. Dans **Build and deployment → Source**, sélectionne **GitHub Actions**.
3. Push sur `main` : le site sera build et publié automatiquement.

Le site sera disponible à `https://<ton-user>.github.io/<nom-du-repo>/`.

> Le `basePath` dans `next.config.ts` est calculé automatiquement pour correspondre au nom du dépôt lors du build en CI (`GITHUB_ACTIONS=true`). Si tu renommes le dépôt, mets à jour la constante `repoName` dans `next.config.ts`.

## 📁 Structure

```
src/
  app/            # Layout, métadonnées, icônes, image OG (App Router)
  components/     # Composants UI (hero, terminal, palette de commandes, projets, skills, ...)
  data/           # Contenu bilingue (content.fr.ts, content.en.ts, ui.ts, types.ts)
  lib/            # Contexte de langue, icônes de technologies, utilitaires
scripts/
  generate-cv.mjs # Génère les CV PDF stylés à partir du contenu du site
.github/workflows/deploy.yml   # CI/CD vers GitHub Pages
```
