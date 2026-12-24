---
title: Tamanho da imagem Open Graph (1200 × 630) — prévia de links explicada
description: O tamanho ideal de og:image para prévias de links no Facebook, LinkedIn, X, WhatsApp e Slack — 1200 × 630 explicado, as meta tags e os erros mais comuns.
keywords: tamanho imagem open graph, tamanho og image, tamanho imagem prévia de link, dimensões og:image, imagem de compartilhamento, 1200x630
---
Quando alguém compartilha sua página, o cartão de prévia — imagem, título e descrição — decide se as pessoas vão clicar. Essa imagem vem das tags **Open Graph** da página. Acerte o tamanho uma vez e todo compartilhamento parecerá profissional.

## O tamanho ideal da imagem Open Graph

| Propriedade | Recomendação |
| --- | --- |
| Tamanho | **1200 × 630 px** |
| Proporção | 1,91:1 |
| Mínimo | 600 × 315 px (imagens menores viram uma miniatura pequena) |
| Peso | Abaixo de ~1 MB (alguns apps ignoram arquivos acima de 5 MB) |
| Formato | JPG ou PNG (WebP não é aceito em todo lugar) |

1200 × 630 funciona no Facebook, LinkedIn (1200 × 627 é praticamente igual), cartões grandes do X, WhatsApp, Slack, Discord e iMessage.

## As meta tags

Adicione estas tags no head de cada página:

- **og:image** — o endereço completo e absoluto da imagem (https://...).
- **og:image:width** e **og:image:height** — 1200 e 630.
- **og:image:alt** — uma descrição curta.
- **twitter:card** com o valor *summary_large_image* para uma prévia grande no X.

A maioria dos criadores de sites e frameworks (plugins de SEO do WordPress, Shopify, Next.js) permite definir isso por página.

## Dicas de design

- **Texto no centro** — alguns apps cortam as bordas ou mostram uma versão quadrada.
- **Título grande e curto** — as prévias são pequenas no celular.
- **Coloque sua marca** — logo ou nome do site num canto.
- **Evite detalhes minúsculos** — eles somem no tamanho da prévia.

## Erros comuns

- **Endereços relativos** (/images/og.png) — muitos robôs precisam do endereço completo com https://.
- **Imagem pequena demais** — menos de 600 px de largura vira uma miniatura lateral.
- **Arquivos enormes** — o WhatsApp e outros apps ignoram imagens acima de algumas centenas de KB a poucos MB.
- **Imagem antiga em cache** — as plataformas guardam as prévias. Use o Depurador de Compartilhamento do Facebook ou o Post Inspector do LinkedIn para atualizar.

## Como criar uma imagem 1200 × 630

1. Abra o [redimensionador de imagens](/) e adicione sua imagem.
2. Desative o cadeado e digite **1200 × 630**.
3. Escolha **Fill** (preencher) para cortar em 1,91:1 sem esticar.
4. Exporte em JPG com qualidade ~85 (ou PNG para artes com muito texto) e confira se o arquivo fica bem abaixo de 1 MB.

## Perguntas frequentes

### Qual deve ser o tamanho da og:image?

1200 × 630 px, 1,91:1, abaixo de ~1 MB.

### Por que a prévia do meu link não mostra imagem?

Causas comuns: falta a tag og:image, endereço relativo, imagem bloqueada no robots.txt ou prévia em cache. Use a ferramenta de depuração da plataforma para atualizar.

### Preciso de outra imagem para o X (Twitter)?

Não. O X usa a og:image quando não existe twitter:image, e 1200 × 630 aparece bem como cartão grande. Veja os outros [tamanhos de imagem do X](/pt/blog/x-twitter-image-sizes).

## Resumindo

Use um JPG ou PNG de 1200 × 630 com menos de 1 MB e endereço absoluto, mantenha o conteúdo importante no centro e todo compartilhamento do seu site ficará caprichado.
