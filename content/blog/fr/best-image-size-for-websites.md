---
title: Meilleure taille d'image pour un site web en 2027 (pixels, Ko et format)
description: Les dimensions et poids idéaux pour bannières, images de blog, vignettes et photos produits — plus les formats et réglages qui accélèrent le chargement des pages.
keywords: meilleure taille image site web, taille image site web, taille image pour le web, optimiser images site web, taille image bannière, taille image blog
---
Les images sont généralement la partie la plus lourde d'une page web. Des photos surdimensionnées ralentissent votre site, nuisent à votre référencement Google et consomment les données mobiles des visiteurs. La solution est simple : servir les images à leur taille d'affichage, dans un format moderne.

## Tailles d'images recommandées pour un site

| Type d'image | Largeur | Poids visé |
| --- | --- | --- |
| Bannière pleine largeur (hero) | 1920–2560 px | 150–400 Ko |
| Image d'article / de contenu | 1200–1600 px | 80–250 Ko |
| Image mise en avant / partage social | 1200 × 630 px | 80–200 Ko |
| Photo produit | 1000–2000 px carré | 100–300 Ko |
| Vignette / carte | 400–800 px | 20–80 Ko |
| Logo | SVG, ou PNG à 2× la taille affichée | moins de 30 Ko |

## Pourquoi 2× la taille d'affichage ?

Les téléphones et de nombreux portables ont des écrans haute densité (« Retina ») qui affichent deux pixels physiques par pixel CSS. Une image affichée sur 600 px de large paraît nette en **1200 px**. Au-delà de 2×, on ajoute du poids sans gain visible.

## Utilisez le WebP (ou l'AVIF)

Les formats modernes sont bien plus légers que le JPG à qualité égale. Le WebP est pris en charge par tous les navigateurs modernes et pèse généralement 25 à 35 % de moins que le JPG. Notre comparatif [JPG, PNG ou WebP](/fr/blog/jpg-vs-png-vs-webp) explique quand utiliser chacun.

## Les réglages qui marchent

- **Photos :** WebP ou JPG en qualité 75–85.
- **Visuels avec texte :** PNG ou WebP sans perte.
- **N'envoyez jamais l'original de l'appareil photo.** Une photo de 5 Mo et 6000 px affichée à 800 px gaspille presque tous ses octets.

## Vitesse et SEO

Les Core Web Vitals de Google mesurent la vitesse d'apparition du contenu principal — le **Largest Contentful Paint (LCP)**. Sur la plupart des pages, l'élément LCP est une image. Des images plus légères et bien dimensionnées améliorent le LCP, ce qui aide le référencement et les conversions.

Aussi :

- Ajoutez les attributs `width` et `height` pour que la mise en page ne saute pas pendant le chargement.
- Chargez en différé (lazy loading) les images sous la ligne de flottaison.
- Utilisez des noms de fichiers descriptifs et un texte alternatif.

## Préparer les images de votre site en une fois

1. Ouvrez le [redimensionneur d'images en lot](/) et déposez jusqu'à 20 images.
2. Réglez la largeur une fois — par exemple 1600 px pour les images de blog.
3. Choisissez **WebP** et une qualité d'environ 80.
4. Vérifiez le poids dans l'indicateur, puis **Download all** en ZIP.

## Questions fréquentes

### Quelle taille pour une image de fond de site ?

1920 px de large couvrent la plupart des écrans d'ordinateur ; 2560 px pour les très grands écrans. Restez sous ~400 Ko avec le WebP.

### Combien de Ko doit peser une image de site web ?

La plupart des images de contenu peuvent faire 80–250 Ko ; les vignettes moins de 80 Ko. Au-delà de 500 Ko, une image peut presque toujours être allégée.

### Faut-il utiliser le PNG pour les photos d'un site ?

Non — les photos en PNG sont très lourdes. Utilisez WebP ou JPG pour les photos et gardez le PNG pour les visuels et la transparence.

## En résumé

Dimensionnez les images à environ deux fois leur largeur d'affichage, utilisez le WebP en qualité ~80 et gardez la plupart des images sous 250 Ko. Vos pages se chargeront plus vite, se positionneront mieux et seront plus réactives sur tous les appareils.
