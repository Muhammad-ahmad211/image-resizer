---
title: Tamaño de imagen Open Graph (1200 × 630) explicado
description: El tamaño ideal de og:image para vistas previas en Facebook, LinkedIn, X, WhatsApp y Slack, con las etiquetas meta y los errores más comunes.
keywords: tamaño imagen open graph, tamaño og image, tamaño vista previa de enlace, dimensiones og:image, imagen para compartir en redes, 1200x630
---
Cuando alguien comparte tu página web, la tarjeta de vista previa (imagen, título y descripción) decide si la gente hace clic. Esa imagen sale de las etiquetas **Open Graph** de la página. Ajusta su tamaño una vez y todos los enlaces compartidos se verán profesionales.

## El tamaño ideal de la imagen Open Graph

| Propiedad | Recomendación |
| --- | --- |
| Tamaño | **1200 × 630 px** |
| Relación de aspecto | 1,91:1 |
| Mínimo | 600 × 315 px (las más pequeñas se muestran como miniatura diminuta) |
| Peso | Menos de 1 MB aprox. (algunas apps ignoran archivos de más de 5 MB) |
| Formato | JPG o PNG (WebP no se admite en todas partes) |

1200 × 630 funciona en Facebook, LinkedIn (1200 × 627 es prácticamente igual), las tarjetas grandes de X, WhatsApp, Slack, Discord e iMessage.

## Las etiquetas meta

Añade estas etiquetas en el head de cada página:

- **og:image**: la URL completa y absoluta de la imagen (https://...).
- **og:image:width** y **og:image:height**: 1200 y 630.
- **og:image:alt**: una descripción breve.
- **twitter:card** con el valor *summary_large_image* para una vista previa grande en X.

La mayoría de gestores y frameworks (plugins SEO de WordPress, Shopify, Next.js) permiten definirlas por página.

## Consejos de diseño

- **Texto en el centro**: algunas apps recortan los bordes o muestran una versión cuadrada.
- **Titular grande y corto**: las vistas previas son pequeñas en el móvil.
- **Pon tu marca**: tu logo o el nombre del sitio en una esquina.
- **Evita detalles diminutos**: desaparecen en tamaño de vista previa.

## Errores comunes

- **URL relativas** (/images/og.png): muchos rastreadores necesitan la dirección completa con https://.
- **Imagen demasiado pequeña**: por debajo de 600 px de ancho se muestra como miniatura lateral.
- **Archivos enormes**: WhatsApp y otras apps omiten imágenes de varios cientos de KB a varios MB.
- **Vista previa antigua en caché**: las plataformas guardan las vistas previas. Usa el Depurador de contenido compartido de Facebook o el Post Inspector de LinkedIn para actualizarlas.

## Cómo crear una imagen de 1200 × 630

1. Abre el [redimensionador de imágenes](/) y añade tu imagen.
2. Desactiva el candado y escribe **1200 × 630**.
3. Elige **Fill** (rellenar) para recortar a 1,91:1 sin estirar.
4. Exporta en JPG con calidad ~85 (o PNG para gráficos con mucho texto) y comprueba que pese bastante menos de 1 MB.

## Preguntas frecuentes

### ¿Qué tamaño debe tener una og:image?

1200 × 630 px, 1,91:1, menos de 1 MB aproximadamente.

### ¿Por qué mi vista previa de enlace no muestra imagen?

Causas habituales: falta la etiqueta og:image, la URL es relativa, la imagen está bloqueada por robots.txt o la vista previa está en caché. Usa la herramienta de depuración de la plataforma para volver a rastrearla.

### ¿Necesito otra imagen para X (Twitter)?

No. X usa og:image cuando no hay twitter:image, y 1200 × 630 se ve bien como tarjeta grande. Consulta los [tamaños de imagen para X](/es/blog/x-twitter-image-sizes) para el resto.

## En resumen

Usa un JPG o PNG de 1200 × 630 de menos de 1 MB con URL absoluta, centra lo importante y cada vez que compartan tu web se verá impecable.
