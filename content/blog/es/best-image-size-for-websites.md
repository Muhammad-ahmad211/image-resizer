---
title: El mejor tamaño de imagen para una web en 2027 (píxeles, KB y formato)
description: Las dimensiones y pesos ideales para banners, imágenes de blog, miniaturas y fotos de producto, además de los formatos y ajustes que hacen que las páginas carguen rápido.
keywords: mejor tamaño de imagen para web, tamaño de imagen para página web, optimizar imágenes para web, tamaño banner web, tamaño imagen blog, peso de imágenes web
---
Las imágenes suelen ser lo que más pesa en una página web. Las fotos demasiado grandes ralentizan tu sitio, perjudican tu posicionamiento en Google y gastan los datos móviles de tus visitantes. La solución es sencilla: sirve las imágenes al tamaño al que se muestran, en un formato moderno.

## Tamaños recomendados para webs

| Tipo de imagen | Ancho | Peso objetivo |
| --- | --- | --- |
| Banner / hero a ancho completo | 1920–2560 px | 150–400 KB |
| Imagen de artículo o contenido | 1200–1600 px | 80–250 KB |
| Imagen destacada / para compartir | 1200 × 630 px | 80–200 KB |
| Foto de producto | 1000–2000 px cuadrada | 100–300 KB |
| Miniatura / tarjeta | 400–800 px | 20–80 KB |
| Logo | SVG, o PNG al doble del tamaño mostrado | menos de 30 KB |

## ¿Por qué el doble del tamaño mostrado?

Los móviles y muchos portátiles tienen pantallas de alta densidad ("Retina") que usan dos píxeles físicos por cada píxel CSS. Una imagen que se muestra a 600 px de ancho se ve nítida a **1200 px**. Ir más allá del doble añade peso sin beneficio visible.

## Usa WebP (o AVIF)

Los formatos modernos pesan mucho menos que el JPG con la misma calidad. WebP lo admiten todos los navegadores modernos y suele pesar un 25–35 % menos que el JPG. Nuestra comparativa [JPG vs PNG vs WebP](/es/blog/jpg-vs-png-vs-webp) explica cuándo usar cada uno.

## Ajustes que funcionan

- **Fotos:** WebP o JPG con calidad 75–85.
- **Gráficos con texto:** PNG o WebP sin pérdida.
- **Nunca subas el original de la cámara.** Una foto de 5 MB y 6000 px mostrada a 800 px desperdicia casi todos sus bytes.

## Velocidad y SEO

Las Core Web Vitals de Google miden lo rápido que aparece tu contenido principal: el **Largest Contentful Paint (LCP)**. En la mayoría de páginas, el elemento LCP es una imagen. Imágenes más ligeras y bien dimensionadas mejoran el LCP, lo que ayuda al posicionamiento y a las conversiones.

Además:

- Añade los atributos `width` y `height` para que el diseño no salte mientras cargan las imágenes.
- Carga en diferido (lazy loading) las imágenes que están más abajo.
- Usa nombres de archivo y textos alternativos descriptivos.

## Cómo preparar las imágenes de tu web de una vez

1. Abre el [redimensionador masivo de imágenes](/) y suelta hasta 20 imágenes.
2. Define el ancho una vez, por ejemplo 1600 px para imágenes de artículos.
3. Elige **WebP** y una calidad cercana a 80.
4. Comprueba el peso en el indicador y pulsa **Download all** para obtener un ZIP.

## Preguntas frecuentes

### ¿Cuál es el mejor tamaño para un fondo de página web?

1920 px de ancho cubre la mayoría de pantallas de escritorio; 2560 px para monitores muy grandes. Mantenlo por debajo de unos 400 KB con WebP.

### ¿Cuántos KB debe pesar una imagen web?

La mayoría de imágenes de contenido pueden pesar 80–250 KB; las miniaturas, menos de 80 KB. Si una imagen supera los 500 KB, casi siempre se puede reducir.

### ¿Debo usar PNG para las fotos de mi web?

No: las fotos en PNG pesan muchísimo. Usa WebP o JPG para fotos y reserva el PNG para gráficos y transparencias.

## En resumen

Dimensiona las imágenes a unas dos veces su ancho de visualización, usa WebP con calidad ~80 y mantén la mayoría por debajo de 250 KB. Tus páginas cargarán más rápido, posicionarán mejor y se sentirán más ágiles en cualquier dispositivo.
