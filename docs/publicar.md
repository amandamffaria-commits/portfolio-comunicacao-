# Como colocar o site no ar

O site é só uma página e arquivos de imagem. Qualquer hospedagem de site estático serve.

## Antes de começar

- Se o `amandammaya.com.br` **já mostra um site hoje**, enviar estes arquivos para a mesma hospedagem vai **substituir** o que está lá. Faça uma cópia do site atual antes.
- O `index.html` deve ficar na **raiz** (a pasta principal do site), com a pasta `assets` ao lado dele. Não coloque dentro de uma subpasta, senão os endereços das imagens quebram.

## Opção A: hospedagem que você já tem (cPanel, FTP, gerenciador de arquivos)

1. Entre no painel da hospedagem e abra o gerenciador de arquivos (ou use um programa de FTP).
2. Abra a pasta do domínio (muitas vezes chamada `public_html` ou `www`).
3. Envie `index.html` e a pasta `assets` para dentro dela. Se pedir, substitua os arquivos existentes.
4. Abra `https://www.amandammaya.com.br` e confira.

## Opção B: Netlify, Vercel, Cloudflare Pages ou GitHub Pages (planos gratuitos)

1. Crie uma conta e escolha "novo site" com envio de pasta (no Netlify, é arrastar a pasta na tela "Deploy manually").
2. Envie esta pasta inteira.
3. Nas configurações do site, adicione o domínio `amandammaya.com.br` (e `www.amandammaya.com.br`).
4. A plataforma mostra quais registros DNS criar. No painel de onde o domínio está registrado (por exemplo, o Registro.br), apague os apontamentos antigos do mesmo tipo e crie os que a plataforma indicar. Pode levar de alguns minutos a algumas horas para valer.
5. Ative o HTTPS (a plataforma costuma fazer isso sozinha depois que o DNS propaga).

## Conferir depois de publicar

- [ ] A capa abre com a foto e os botões de WhatsApp, Instagram e e-mail funcionam
- [ ] Os filtros (Todos, Comunicação ambiental, Vídeo e conteúdo, Social media e marca, Design, Sites) trocam os cards
- [ ] Ao clicar em um card, abre o slide do projeto
- [ ] Os botões de play e de link nos slides abrem o Instagram e os sites
- [ ] Tudo funciona no celular
- [ ] O endereço abre com `https://` (cadeado)
