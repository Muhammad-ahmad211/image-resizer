---
title: Tailles de favicon 2027 — le guide complet (16, 32, 48, 180, 192, 512)
description: Les tailles de favicon vraiment nécessaires pour les navigateurs, Google, l'iPhone et Android — avec les balises HTML et comment toutes les créer à partir d'une image.
keywords: taille favicon, dimensions favicon, taille apple touch icon, favicon 32x32, taille icône android, comment créer un favicon
---
Le favicon est la petite icône des onglets du navigateur, des favoris et des résultats Google. Il est minuscule, mais un favicon absent ou flou donne l'impression d'un site inachevé. Voici les tailles qui comptent aujourd'hui — bien moins que ne le suggèrent les anciens guides.

## Les tailles de favicon nécessaires

| Fichier | Taille | Utilisé par |
| --- | --- | --- |
| favicon.ico | 16 × 16, 32 × 32, 48 × 48 (dans un seul fichier) | Anciens navigateurs, la requête par défaut /favicon.ico |
| icon.svg | Vectoriel | Navigateurs modernes (peut s'adapter au mode sombre) |
| apple-touch-icon.png | 180 × 180 | Écran d'accueil iPhone et iPad |
| icon-192.png | 192 × 192 | Écran d'accueil Android (web manifest) |
| icon-512.png | 512 × 512 | Écran de démarrage Android, installation PWA |

## Les favicons dans la recherche Google

Google affiche les favicons à côté des résultats. Ses consignes demandent une icône carrée dont la taille est un **multiple de 48 × 48 px** (48, 96, 144...), à une URL stable que Google peut explorer. Un favicon SVG fonctionne aussi.

## Le HTML

Placez ceci dans le head de la page :

- un lien rel *icon* vers /favicon.ico (sizes 32x32)
- un lien rel *icon* vers /icon.svg (type image/svg+xml)
- un lien rel *apple-touch-icon* vers /apple-touch-icon.png
- un lien rel *manifest* vers /site.webmanifest, qui liste les icônes de 192 et 512 px

Les frameworks comme Next.js et la plupart des CMS génèrent ces balises automatiquement quand vous ajoutez les fichiers d'icône.

## Conseils de design

- **Formes simples** — une lettre, un symbole fort. Les détails disparaissent à 16 px.
- **Fort contraste** — testez sur des onglets clairs et sombres.
- **Toile carrée** avec un peu de marge.
- **Pas de texte fin** — il devient illisible.

## Créer toutes les tailles à partir d'une image

1. Partez d'un logo carré d'au moins **512 × 512 px**.
2. Ouvrez le [redimensionneur d'images](/) et ajoutez-le.
3. Utilisez **Presets → Favicon 64**, **Avatar 128/256/512**, ou saisissez 180 × 180 et 192 × 192.
4. Exportez en **PNG** pour garder la transparence.
5. Téléchargez chaque taille. Pour le favicon.ico, assemblez les PNG 16/32/48 avec n'importe quel convertisseur ICO, ou servez une icône SVG/PNG.

## Questions fréquentes

### Quelle est la taille standard d'un favicon ?

32 × 32 px pour les onglets, mais fournissez aussi 180 × 180 pour Apple et 192/512 pour Android.

### Un favicon peut-il être en PNG ?

Oui. Tous les navigateurs modernes acceptent les favicons PNG et SVG. L'ICO n'est utile que pour les très vieux navigateurs et la requête par défaut /favicon.ico.

### Pourquoi mon favicon ne s'affiche-t-il pas dans Google ?

Vérifiez qu'il est carré, multiple de 48 px, déclaré dans le head et non bloqué par le robots.txt. Google peut mettre des jours ou des semaines à le mettre à jour.

## En résumé

Il vous faut une icône d'onglet de 32 px (ICO ou SVG), une Apple touch icon de 180 × 180 et des icônes de 192/512 px pour Android. Créez-les à partir d'un logo carré de 512 px et votre site sera soigné partout.
