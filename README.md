# Site Amanda Maya — Portfólio

Site estático (HTML + CSS + JavaScript), sem servidor e sem banco de dados. Basta enviar esta pasta para uma hospedagem.

## Estrutura

```
index.html          página única do site
assets/
  css/style.css     estilos
  js/main.js        filtros de projetos, janela "Ver atuação completa", botões de play/link nos slides
  img/              imagens: slides do portfólio (pXX.jpg), miniaturas (tXX.jpg), logos e fotos
content/
  textos.md         cópia dos textos do site, só para consulta
docs/
  publicar.md       como colocar no ar em amandammaya.com.br
  como-editar.md    como trocar números, slides, links e adicionar projetos
```

## Colocar no ar (resumo)

1. Envie **o conteúdo** desta pasta (o `index.html` precisa ficar na raiz do site, junto da pasta `assets`).
2. Aponte o domínio para a hospedagem. Passo a passo em `docs/publicar.md`.

## Testar no seu computador

Dê dois cliques no `index.html`. Precisa de internet só para carregar as fontes do Google.

## Observação importante

Os slides que abrem em "Ver atuação completa" são **imagens exportadas do Canva**. O texto e os números dentro deles só mudam se você alterar no Canva, exportar de novo e substituir o arquivo correspondente em `assets/img/`.
