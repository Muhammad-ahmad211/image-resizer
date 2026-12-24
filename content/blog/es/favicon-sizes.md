---
title: Tamaños de favicon 2027: guía completa (16, 32, 48, 180, 192, 512)
description: Qué tamaños de favicon necesitas para navegadores, Google, iPhone y Android, con las etiquetas HTML y cómo crearlos desde una sola imagen.
keywords: tamaño favicon, dimensiones favicon, tamaño apple touch icon, favicon 32x32, tamaño icono android, cómo hacer un favicon
---
El favicon es el pequeño icono de las pestañas del navegador, los marcadores y los resultados de Google. Es diminuto, pero un favicon ausente o borroso hace que un sitio parezca a medio terminar. Estos son los tamaños que importan hoy, muchos menos de los que indican las guías antiguas.

## Los tamaños de favicon que necesitas

| Archivo | Tamaño | Lo usa |
| --- | --- | --- |
| favicon.ico | 16 × 16, 32 × 32, 48 × 48 (en un solo archivo) | Navegadores antiguos, la petición por defecto a /favicon.ico |
| icon.svg | Escalable | Navegadores modernos (puede adaptarse al modo oscuro) |
| apple-touch-icon.png | 180 × 180 | Pantalla de inicio de iPhone y iPad |
| icon-192.png | 192 × 192 | Pantalla de inicio de Android (manifiesto web) |
| icon-512.png | 512 × 512 | Pantalla de bienvenida de Android, instalación PWA |

## Favicons en la búsqueda de Google

Google muestra los favicons junto a los resultados. Sus directrices piden un icono cuadrado que sea **múltiplo de 48 × 48 px** (48, 96, 144...), en una URL estable que Google pueda rastrear. Un favicon SVG también sirve.

## El HTML

Coloca en el head de tu página:

- un link con rel *icon* a /favicon.ico (sizes 32x32)
- un link con rel *icon* a /icon.svg (type image/svg+xml)
- un link con rel *apple-touch-icon* a /apple-touch-icon.png
- un link con rel *manifest* a /site.webmanifest, que enumera los iconos de 192 y 512 px

Frameworks como Next.js y la mayoría de CMS generan estas etiquetas automáticamente al añadir los archivos de icono.

## Consejos de diseño

- **Formas simples**: una letra o un símbolo contundente. Los detalles desaparecen a 16 px.
- **Mucho contraste**: pruébalo en pestañas claras y oscuras.
- **Lienzo cuadrado** con un poco de margen.
- **Nada de texto fino**: se vuelve ilegible.

## Cómo crear todos los tamaños desde una imagen

1. Parte de un logo cuadrado de al menos **512 × 512 px**.
2. Abre el [redimensionador de imágenes](/) y añádelo.
3. Usa **Presets → Favicon 64**, **Avatar 128/256/512**, o escribe 180 × 180 y 192 × 192.
4. Exporta en **PNG** para conservar la transparencia.
5. Descarga cada tamaño. Para el favicon.ico, combina los PNG de 16/32/48 con cualquier conversor ICO, o sirve un icono SVG/PNG en su lugar.

## Preguntas frecuentes

### ¿Cuál es el tamaño estándar de un favicon?

32 × 32 px para las pestañas, pero añade también 180 × 180 para Apple y 192/512 para Android.

### ¿Un favicon puede ser PNG?

Sí. Todos los navegadores modernos aceptan favicons PNG y SVG. El ICO solo hace falta para navegadores muy antiguos y la petición por defecto a /favicon.ico.

### ¿Por qué no aparece mi favicon en Google?

Comprueba que sea cuadrado, múltiplo de 48 px, enlazado en el head y no bloqueado por robots.txt. Google puede tardar días o semanas en actualizarlo.

## En resumen

Necesitas un icono de pestaña de 32 px (ICO o SVG), un apple-touch-icon de 180 × 180 e iconos de 192/512 px para Android. Créalos desde un logo cuadrado de 512 px y tu web se verá cuidada en todas partes.
