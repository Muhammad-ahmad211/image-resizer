---
title: Taille de l'image Open Graph (1200 × 630) — aperçus de liens expliqués
description: La taille idéale de l'og:image pour les aperçus de liens sur Facebook, LinkedIn, X, WhatsApp et Slack — 1200 × 630 expliqué, les balises meta et les erreurs fréquentes.
keywords: taille image open graph, taille og image, taille image aperçu de lien, dimensions og:image, image de partage social, 1200x630
---
Quand quelqu'un partage votre page, la carte d'aperçu — image, titre et description — décide si les gens cliquent. Cette image vient des balises **Open Graph** de la page. Réglez sa taille une fois, et chaque partage aura l'air professionnel.

## La taille idéale de l'image Open Graph

| Propriété | Recommandation |
| --- | --- |
| Taille | **1200 × 630 px** |
| Ratio | 1,91:1 |
| Minimum | 600 × 315 px (en dessous, petite vignette) |
| Poids | Moins de ~1 Mo (certaines applis ignorent les fichiers de plus de 5 Mo) |
| Format | JPG ou PNG (le WebP n'est pas accepté partout) |

1200 × 630 fonctionne sur Facebook, LinkedIn (1200 × 627 est quasi identique), les grandes cartes X, WhatsApp, Slack, Discord et iMessage.

## Les balises meta

Ajoutez-les dans le head de chaque page :

- **og:image** — l'URL complète et absolue de l'image (https://...).
- **og:image:width** et **og:image:height** — 1200 et 630.
- **og:image:alt** — une courte description.
- **twitter:card** avec la valeur *summary_large_image* pour un grand aperçu sur X.

La plupart des créateurs de sites et frameworks (extensions SEO WordPress, Shopify, Next.js) permettent de les définir par page.

## Conseils de design

- **Texte au centre** — certaines applis rognent les bords ou affichent une version carrée.
- **Titre grand et court** — les aperçus sont petits sur mobile.
- **Marquez-la** — votre logo ou le nom du site dans un coin.
- **Évitez les petits détails** — ils disparaissent à la taille de l'aperçu.

## Erreurs fréquentes

- **URL relatives** (/images/og.png) — beaucoup de robots exigent l'adresse complète en https://.
- **Image trop petite** — moins de 600 px de large donne une petite vignette latérale.
- **Fichiers énormes** — WhatsApp et d'autres applis ignorent les images de plus de quelques centaines de Ko à quelques Mo.
- **Ancienne image en cache** — les plateformes mettent les aperçus en cache. Utilisez l'outil de débogage de partage de Facebook ou le Post Inspector de LinkedIn pour rafraîchir.

## Comment créer une image 1200 × 630

1. Ouvrez le [redimensionneur d'images](/) et ajoutez votre image.
2. Désactivez le cadenas et saisissez **1200 × 630**.
3. Choisissez **Fill** (remplir) pour recadrer en 1,91:1 sans étirer.
4. Exportez en JPG qualité ~85 (ou PNG pour les visuels riches en texte) et vérifiez que le fichier reste bien sous 1 Mo.

## Questions fréquentes

### Quelle taille doit faire une og:image ?

1200 × 630 px, 1,91:1, moins de ~1 Mo.

### Pourquoi l'aperçu de mon lien n'affiche-t-il pas d'image ?

Causes fréquentes : balise og:image absente, URL relative, image bloquée par le robots.txt ou aperçu en cache. Utilisez l'outil de débogage de la plateforme pour relancer l'analyse.

### Faut-il une image différente pour X (Twitter) ?

Non. X utilise l'og:image en l'absence de twitter:image ; 1200 × 630 s'affiche bien en grande carte. Voir les autres [tailles d'images X](/fr/blog/x-twitter-image-sizes).

## En résumé

Utilisez un JPG ou PNG de 1200 × 630 de moins de 1 Mo avec une URL absolue, gardez l'essentiel au centre, et chaque partage de votre site sera soigné.
