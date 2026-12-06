# Servant-de-messe

Site web des Servants de Messe de la paroisse Saint-Bernard d'Adiopodoumé.

Construit avec **React 19 + TypeScript + Vite** et **Tailwind CSS v4**.

## Développement

```bash
npm install
npm run dev       # serveur local sur http://localhost:5173
npm run build     # vérification TypeScript + build de production dans dist/
npm run preview   # prévisualiser le build
```

## Structure

- `src/data.ts` — tout le contenu du site (textes, horaires, contacts, galerie) : c'est ici qu'on modifie les informations.
- `src/components/` — une section du site par composant.
- `public/images/` — logos et photos. Pour ajouter une photo à la galerie : la déposer ici puis l'ajouter au tableau `gallery` de `src/data.ts`.

## Déploiement

Le site est publié sur GitHub Pages depuis la branche `gh-pages` (contenu de `dist/`).
Pour publier une nouvelle version :

```bash
npm run build
git worktree add /tmp/ghp -f HEAD && cd /tmp/ghp && git checkout --orphan gh-pages-tmp
# copier dist/, commiter sur la branche gh-pages et pousser
```

Activer Pages une seule fois : *Settings → Pages → Source : Deploy from a branch → gh-pages*.

Le workflow `.github/workflows/deploy.yml` (déclenchement manuel) permettra de revenir à un déploiement
automatique une fois le blocage de facturation du compte GitHub réglé.
