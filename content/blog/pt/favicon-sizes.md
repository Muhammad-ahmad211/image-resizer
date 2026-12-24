---
title: Tamanhos de favicon 2027 — guia completo (16, 32, 48, 180, 192, 512)
description: Os tamanhos de favicon que você realmente precisa para navegadores, Google, iPhone e Android — com as tags HTML e como criar todos a partir de uma imagem.
keywords: tamanho favicon, dimensões favicon, tamanho apple touch icon, favicon 32x32, tamanho ícone android, como fazer favicon
---
O favicon é o pequeno ícone nas abas do navegador, nos favoritos e nos resultados do Google. Ele é minúsculo, mas um favicon ausente ou borrado faz o site parecer inacabado. Estes são os tamanhos que importam hoje — bem menos do que os guias antigos sugerem.

## Os tamanhos de favicon que você precisa

| Arquivo | Tamanho | Usado por |
| --- | --- | --- |
| favicon.ico | 16 × 16, 32 × 32, 48 × 48 (num único arquivo) | Navegadores antigos, o pedido padrão de /favicon.ico |
| icon.svg | Escalável | Navegadores modernos (pode se adaptar ao modo escuro) |
| apple-touch-icon.png | 180 × 180 | Tela inicial do iPhone e iPad |
| icon-192.png | 192 × 192 | Tela inicial do Android (web manifest) |
| icon-512.png | 512 × 512 | Tela de abertura do Android, instalação de PWA |

## Favicons na busca do Google

O Google mostra favicons ao lado dos resultados. As diretrizes pedem um ícone quadrado que seja **múltiplo de 48 × 48 px** (48, 96, 144...), num endereço estável que o Google consiga rastrear. Um favicon SVG também funciona.

## O HTML

Coloque isto no head da página:

- um link com rel *icon* para /favicon.ico (sizes 32x32)
- um link com rel *icon* para /icon.svg (type image/svg+xml)
- um link com rel *apple-touch-icon* para /apple-touch-icon.png
- um link com rel *manifest* para /site.webmanifest, que lista os ícones de 192 e 512 px

Frameworks como Next.js e a maioria dos CMSs geram essas tags automaticamente quando você adiciona os arquivos de ícone.

## Dicas de design

- **Formas simples** — uma letra, um símbolo forte. Detalhes somem em 16 px.
- **Alto contraste** — teste em abas claras e escuras.
- **Tela quadrada** com um pouco de margem.
- **Nada de texto fino** — fica ilegível.

## Como criar todos os tamanhos a partir de uma imagem

1. Comece com um logo quadrado de pelo menos **512 × 512 px**.
2. Abra o [redimensionador de imagens](/) e adicione o logo.
3. Use **Presets → Favicon 64**, **Avatar 128/256/512**, ou digite 180 × 180 e 192 × 192.
4. Exporte em **PNG** para manter a transparência.
5. Baixe cada tamanho. Para o favicon.ico, junte os PNGs de 16/32/48 em qualquer conversor de ICO, ou use um ícone SVG/PNG.

## Perguntas frequentes

### Qual o tamanho padrão de favicon?

32 × 32 px para as abas do navegador, mas inclua também 180 × 180 para Apple e 192/512 para Android.

### O favicon pode ser PNG?

Sim. Todos os navegadores modernos aceitam favicons em PNG e SVG. O ICO só é necessário para navegadores muito antigos e para o pedido padrão de /favicon.ico.

### Por que meu favicon não aparece no Google?

Confira se ele é quadrado, múltiplo de 48 px, está no head da página e não está bloqueado no robots.txt. O Google pode levar dias ou semanas para atualizar.

## Resumindo

Você precisa de um ícone de aba de 32 px (ICO ou SVG), um Apple touch icon de 180 × 180 e ícones de 192/512 px para Android. Crie todos a partir de um logo quadrado de 512 px e seu site ficará caprichado em qualquer lugar.
