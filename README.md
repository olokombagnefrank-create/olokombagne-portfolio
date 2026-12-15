# Portfolio — Emmanuel Frank Olokombagne

Portfolio professionnel Next.js, en français, conçu pour un déploiement Vercel.

## Lancer en local

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:3000.

## Déployer sur Vercel

1. Décompresser le projet et pousser le dossier dans un dépôt GitHub.
2. Dans Vercel, importer le dépôt.
3. Framework : Next.js (détection automatique). Build : `npm run build`.
4. Déployer. Aucun secret ni variable d'environnement n'est requis.

Le CV PDF et le portrait sont dans `public/`. Le bouton de téléchargement pointe vers `/CV_Olokombagne_Emmanuel.pdf`.

## Personnalisation

- Contenu : `src/app/page.tsx`
- Design et responsive : `src/app/globals.css`
- Métadonnées SEO : `src/app/layout.tsx`

Les numéros, coordonnées, diplômes et réalisations présentés sont ceux du CV fourni. Les prototypes CARE N HOPE et DEMTOU sont explicitement qualifiés de prototypes/proposition.
