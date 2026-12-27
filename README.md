# Booster Fitness — nouveau site web

Refonte de booster-dakar.com (Next.js). Version de travail, pas encore en ligne.

## Pages
Accueil, boutique, fiches produits, panier (commande par WhatsApp), guide « Trouver mon produit », conseils, boutique physique, application, support et pages légales.

## Lancer le site sur un ordinateur
Il faut Node.js 20 ou plus.

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:3000

## Avant la mise en ligne
- Ajouter l'hébergeur dans les mentions légales.
- Faire relire les textes des catégories et les propositions du guide.
- Autoriser les moteurs de recherche (`robots` dans `app/layout.tsx`).
