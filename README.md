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

Le workflow `.github/workflows/deploy.yml` construit et publie le site sur GitHub Pages à chaque push sur `main`
(activer Pages dans *Settings → Pages → Source : GitHub Actions*).
