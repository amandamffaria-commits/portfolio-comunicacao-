# Como editar o site

Todos os textos estão no `index.html`. Abra com o Bloco de Notas ou, melhor, com um editor de código (VS Code). Use "Localizar" (Ctrl+F) para achar o trecho.

## Trocar um número de resultado

- **Seção "Resultados que o território gerou":** procure `class="stat"` e edite o número grande (`<b>`), o texto (`<span>`) e o projeto (`<em>`).
- **Caixa roxa dentro do card:** procure `class="res"`.

Os mesmos números aparecem **desenhados dentro dos slides** do Canva (`assets/img/pXX.jpg`). Para atualizar lá: altere no Canva, exporte a página em JPG ou PNG e substitua o arquivo com o **mesmo nome**.

## Trocar um slide ou uma imagem

Substitua o arquivo em `assets/img/` mantendo o nome. Os slides são `p05.jpg` a `p18.jpg` (1920×1080). As miniaturas dos cards são `t05.jpg` etc. (720×405); crie uma nova a partir do slide se quiser que a miniatura mude também.

## Trocar um link de vídeo ou de site nos slides

Abra `assets/js/main.js` e procure `SPOTS`. Cada linha é um slide (o número é a página do portfólio):
`u:` é o link, `t:` é o texto que aparece ao passar o mouse, e `x, y, w, h` é a área do celular ou do monitor dentro do slide (em pixels de um slide 1920×1080).

Ainda sem link: Slimp Clean (p15) e Verde de Ferraz (p18). A curadoria (p7) e a Caverna do Diabo (p11) estão com links que repetem os de outros projetos e precisam ser conferidos.

## Adicionar um projeto

1. Copie um bloco `<article class="card" ...> ... </article>` no `index.html` e edite título, funções, texto e resultado.
2. Em `data-id` coloque um nome curto sem espaços; em `data-pages` o número do slide (ex.: `19`); em `data-cat` as categorias separadas por espaço (`amb`, `video`, `social`, `design`, `site`).
3. Coloque o slide em `assets/img/p19.jpg` e a miniatura em `assets/img/t19.jpg`, e ajuste o `src` da miniatura dentro do card.

## Adicionar identidade visual e outras galerias aos projetos

Ainda não está no site. É o próximo passo combinado: dentro de cada projeto, o slide vira capa e botões abrem galerias (identidade visual, posts, vídeos).
