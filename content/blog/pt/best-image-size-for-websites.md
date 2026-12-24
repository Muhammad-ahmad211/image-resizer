---
title: Melhor tamanho de imagem para sites em 2027 (pixels, KB e formato)
description: As dimensões e tamanhos ideais para banners, imagens de blog, miniaturas e fotos de produto, além dos formatos e ajustes que fazem as páginas carregarem rápido.
keywords: melhor tamanho de imagem para site, tamanho de imagem para site, otimizar imagens para site, tamanho banner site, tamanho imagem blog, peso de imagens no site
---
As imagens costumam ser a parte mais pesada de uma página. Fotos grandes demais deixam o site lento, prejudicam o ranking no Google e gastam os dados móveis dos visitantes. A solução é simples: sirva as imagens no tamanho em que são exibidas, em um formato moderno.

## Tamanhos recomendados para sites

| Tipo de imagem | Largura | Tamanho alvo |
| --- | --- | --- |
| Banner / hero em largura total | 1920–2560 px | 150–400 KB |
| Imagem de post ou conteúdo | 1200–1600 px | 80–250 KB |
| Imagem destacada / compartilhamento | 1200 × 630 px | 80–200 KB |
| Foto de produto | 1000–2000 px quadrada | 100–300 KB |
| Miniatura / card | 400–800 px | 20–80 KB |
| Logo | SVG, ou PNG no dobro do tamanho exibido | menos de 30 KB |

## Por que o dobro do tamanho exibido?

Celulares e muitos notebooks têm telas de alta densidade ("Retina"), que usam dois pixels físicos para cada pixel CSS. Uma imagem exibida com 600 px de largura fica nítida com **1200 px**. Passar do dobro só aumenta o peso, sem benefício visível.

## Use WebP (ou AVIF)

Formatos modernos são bem menores que o JPG com a mesma qualidade. O WebP é compatível com todos os navegadores modernos e costuma ser 25–35% menor que o JPG. Nossa comparação [JPG vs PNG vs WebP](/pt/blog/jpg-vs-png-vs-webp) explica quando usar cada um.

## Ajustes que funcionam

- **Fotos:** WebP ou JPG com qualidade 75–85.
- **Gráficos com texto:** PNG ou WebP sem perda.
- **Nunca envie o original da câmera.** Uma foto de 5 MB e 6000 px exibida a 800 px desperdiça quase todos os bytes.

## Velocidade e SEO

As Core Web Vitals do Google medem a rapidez com que o conteúdo principal aparece — o **Largest Contentful Paint (LCP)**. Na maioria das páginas, o elemento LCP é uma imagem. Imagens menores e no tamanho certo melhoram o LCP, o que ajuda no ranking e nas conversões.

Além disso:

- Adicione os atributos `width` e `height` para o layout não pular enquanto as imagens carregam.
- Use carregamento lento (lazy loading) para imagens mais abaixo na página.
- Use nomes de arquivo e textos alternativos descritivos.

## Como preparar as imagens do seu site de uma vez

1. Abra o [redimensionador de imagens em lote](/) e solte até 20 imagens.
2. Defina a largura uma vez — por exemplo 1600 px para imagens de posts.
3. Escolha **WebP** e uma qualidade perto de 80.
4. Confira o tamanho no indicador e clique em **Download all** para baixar um ZIP.

## Perguntas frequentes

### Qual o melhor tamanho para o fundo de um site?

1920 px de largura atende a maioria das telas de computador; 2560 px para monitores muito grandes. Mantenha abaixo de uns 400 KB com WebP.

### Quantos KB deve ter uma imagem de site?

A maioria das imagens de conteúdo pode ter 80–250 KB; miniaturas, menos de 80 KB. Se uma imagem passa de 500 KB, quase sempre dá para diminuir.

### Devo usar PNG para fotos no site?

Não — fotos em PNG são muito pesadas. Use WebP ou JPG para fotos e deixe o PNG para gráficos e transparência.

## Resumindo

Dimensione as imagens para cerca de duas vezes a largura exibida, use WebP com qualidade ~80 e mantenha a maioria abaixo de 250 KB. Suas páginas vão carregar mais rápido, ranquear melhor e ficar mais ágeis em qualquer aparelho.
