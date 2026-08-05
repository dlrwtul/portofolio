# Portfolio

Portfolio personnel construit avec [Next.js](https://nextjs.org), exporté en site statique et déployé automatiquement sur **GitHub Pages** via GitHub Actions.

## ✨ Points forts

- **Terminal interactif** dans le hero : tape `help`, `whoami`, `projects`, `skills`, `contact`, `sudo hire-me`… pour explorer le portfolio comme un vrai shell.
- Mode clair / sombre (persisté, basé sur les préférences système).
- Animations fluides avec Framer Motion.
- Statistiques GitHub en direct (cartes de stats, langages, graphe de contributions).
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

Tout le contenu (nom, bio, projets, compétences, liens sociaux) se trouve dans un seul fichier :

```
src/data/profile.ts
```

Modifie-le avec tes propres informations, puis commit/push.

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
  app/            # Layout et page principale (App Router)
  components/     # Composants UI (hero, terminal, projets, skills, ...)
  data/           # Contenu du portfolio (profile.ts)
  lib/            # Utilitaires
.github/workflows/deploy.yml   # CI/CD vers GitHub Pages
```
