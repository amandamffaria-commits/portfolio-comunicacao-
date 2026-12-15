(function(){
  var btns=document.querySelectorAll('#filters button'),cards=document.querySelectorAll('#cards .card');
  btns.forEach(function(b){b.addEventListener('click',function(){
    btns.forEach(function(x){x.classList.remove('on')});b.classList.add('on');
    var f=b.dataset.f;
    cards.forEach(function(c){
      var cats=c.dataset.cat.split(' ');
      c.classList.toggle('hidden',!(f==='all'||cats.indexOf(f)>-1));
    });
  })});
})();

(function(){
  var cards=[].slice.call(document.querySelectorAll('#cards .card')),modal=document.getElementById('modal'),
  body=document.getElementById('m-body'),title=document.getElementById('m-title'),count=document.getElementById('m-count'),
  cur=-1,last=null;
  var SPOTS={
    12:[{x:734,y:130,w:412,h:840,u:'https://www.instagram.com/p/DUT97GCj_GN/',t:'Assistir ao vídeo do Projeto Avistando'},{x:1146,y:450,w:312,h:508,u:'https://www.instagram.com/p/DUT97GCj_GN/',t:'Assistir ao vídeo'}],
    13:{x:0,y:0,w:830,h:1080,u:'https://www.instagram.com/p/C0zQfmKrJ0s/',t:'Ver publicação da Will Bicicletas'},
    16:{x:520,y:200,w:860,h:560,k:'site',u:'https://gopabo.com.br/',t:'Visitar o site da Gopabo'},
    17:[{x:624,y:114,w:856,h:566,k:'site',u:'https://www.beltramiarquitetura.com/',t:'Visitar o site da Beltrami'},{x:384,y:446,w:652,h:454,k:'site',u:'https://www.clinicawarleycosta.com',t:'Visitar o site do Dr. Warley Costa'}],
    7:{x:110,y:110,w:450,h:864,u:'https://www.instagram.com/reel/DDpKKXGOOe_/',t:'Assistir ao reel da curadoria de conteúdo'},
    11:{x:190,y:44,w:484,h:992,u:'https://www.instagram.com/reel/DHlhd0-xr2H/',t:'Assistir ao reel da Caverna do Diabo'},
    6:{x:672,y:110,w:432,h:875,u:'https://www.instagram.com/reel/DDfgyb-Ro-d/',t:'Assistir ao reel da Maria-leque'},
    8:{x:1240,y:70,w:484,h:986,u:'https://www.instagram.com/reel/DDu2zVpyOdH/',t:'Assistir ao reel do Projeto Juçara'},
    9:{x:290,y:40,w:430,h:800,u:'https://www.instagram.com/reel/DIB7eGUME7Z/',t:'Assistir ao reel do Greenpeace Bertioga'},
    10:{x:1304,y:74,w:460,h:930,u:'https://www.instagram.com/reel/DHlhd0-xr2H/',t:'Assistir ao reel do SENAC'}
  };
  function slide(p,alt){
    var n=('0'+p).slice(-2),arr=[].concat(SPOTS[p]||[]),img='<img src="assets/img/p'+n+'.jpg" width="1920" height="1080" alt="'+alt+'" loading="lazy">';
    if(!arr.length)return '<div class="slide">'+img+'</div>';
    var f=function(v,t,tot){return (v/(tot-t)*100).toFixed(3)+'%'};
    return '<div class="slide">'+img+arr.map(function(s){return '<a class="play" href="'+s.u+'" target="_blank" rel="noopener" aria-label="'+s.t+'" style="left:'+(s.x/19.2).toFixed(3)+'%;top:'+(s.y/10.8).toFixed(3)+'%;width:'+(s.w/19.2).toFixed(3)+'%;height:'+(s.h/10.8).toFixed(3)+'%;background-image:url(assets/img/p'+n+'.jpg);background-size:'+(1920/s.w*100).toFixed(3)+'% auto;background-position:'+f(s.x,s.w,1920)+' '+f(s.y,s.h,1080)+'"><span class="pb">'+(s.k==='site'?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="margin-left:0"><path d="M7 17 17 7M9 7h8v8"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>')+'</span><span class="pt">'+s.t+' ↗</span></a>'}).join('')+'</div>';
  }
  var GAL={'guia-cubatao':{
    'Guia':{icon:'❐',items:[
      {src:'assets/img/cubatao/capa.jpg',w:486,h:626,alt:'Capa do guia turístico histórico Descubra Cubatão que você não conhece',pill:'capa · guia turístico histórico 2026',cap:'Descubra Cubatão que você não conhece · capa'}]}
  },
  'trip-tour':{
    'Identidade visual':{icon:'✦',wide:true,items:[
      {src:'assets/img/triptour/logo.jpg',w:1257,h:695,alt:'Logo da agência de turismo Trip Tour',pill:'logotipo',cap:'Logotipo Trip Tour'},
      {src:'assets/img/triptour/identidade.jpg',w:1237,h:692,alt:'Criação da identidade visual da Trip Tour e aplicações',pill:'identidade e aplicações',cap:'Identidade visual e aplicações'}]},
    'Turismo rural':{icon:'▦',wide:true,items:[
      {src:'assets/img/triptour/turismo-rural.jpg',w:1250,h:702,alt:'Turismo rural: feed e perfil da Trip Tour no Instagram',pill:'turismo rural · feed e perfil',cap:'Turismo rural · feed e perfil no Instagram'}]}
  },
  'verde-de-ferraz':{
    'Feed e conteúdo':{icon:'▦',wide:true,links:[{u:'https://www.instagram.com/p/CqS53_Fry-K/',t:'Ver publicação'}],items:[
      {src:'assets/img/verde/feed.jpg',w:1200,h:525,alt:'Feed do Instagram do Verde de Ferraz',pill:'reels, artes e conteúdos do feed',cap:'Feed do Verde de Ferraz'}]}
  },
  'gopabo':{
    'Google':{icon:'◎',wide:true,items:[
      {src:'assets/img/gopabo/google.jpg',w:1250,h:700,alt:'Perfil da Gopabo no Google Meu Negócio',pill:'perfil no Google criado do zero',cap:'Google Meu Negócio · De zero para visibilidade total'}]},
    'Site':{icon:'▭',wide:true,links:[{u:'https://gopabo.com.br/',t:'Visitar o site da Gopabo'}],items:[
      {src:'assets/img/gopabo/site-antes.jpg',w:1250,h:686,alt:'Site da Gopabo antes',pill:'antes',cap:'Site Gopabo · antes'},
      {src:'assets/img/gopabo/site-depois.jpg',w:1250,h:691,alt:'Site da Gopabo depois',pill:'depois',cap:'Site Gopabo · depois'}]},
    'Rótulos':{icon:'◈',items:[
      {src:'assets/img/gopabo/rotulo-lava-roupas.jpg',w:345,h:422,alt:'Rótulo Lava Roupas com Bicarbonato 5L',pill:'rótulo · Lava Roupas com Bicarbonato',cap:'Rótulo Lava Roupas com Bicarbonato 5L'},
      {src:'assets/img/gopabo/rotulo-sabao-querosene.jpg',w:340,h:415,alt:'Rótulo Sabão com Querosene 5L',pill:'rótulo · Sabão com Querosene',cap:'Rótulo Sabão com Querosene 5L'},
      {src:'assets/img/gopabo/arte-percarbonato.jpg',w:341,h:427,alt:'Arte de divulgação do Percarbonato de Sódio Ultra Maxx',pill:'arte · Percarbonato de Sódio',cap:'Arte de divulgação do Percarbonato de Sódio Ultra Maxx'},
      {src:'assets/img/gopabo/arte-bicarbomax.jpg',w:755,h:928,alt:'Arte de divulgação do Bicarbomax Ultra Maxx',pill:'arte · Bicarbomax',cap:'Arte de divulgação do Bicarbomax Ultra Maxx'}]},
    'Catálogo':{icon:'❐',items:[
      {slides:[{src:'assets/img/gopabo/catalogo-1.jpg',w:952,h:1346,alt:'Catálogo Gopabo 2026, página 1',cap:'Catálogo Gopabo 2026'},{src:'assets/img/gopabo/catalogo-2.jpg',w:952,h:1346,alt:'Catálogo Gopabo 2026, página 2',cap:'Catálogo Gopabo 2026'},{src:'assets/img/gopabo/catalogo-3.jpg',w:952,h:1346,alt:'Catálogo Gopabo 2026, página 3',cap:'Catálogo Gopabo 2026'},{src:'assets/img/gopabo/catalogo-4.jpg',w:952,h:1346,alt:'Catálogo Gopabo 2026, página 4',cap:'Catálogo Gopabo 2026'},{src:'assets/img/gopabo/catalogo-5.jpg',w:952,h:1346,alt:'Catálogo Gopabo 2026, página 5',cap:'Catálogo Gopabo 2026'}],pill:'catálogo 2026 · 5 páginas',cap:'Catálogo Gopabo 2026'}]}
  },
  'will-bicicletas':{
    'Feed e conteúdo':{icon:'▦',wide:true,links:[{u:'https://www.instagram.com/willbicicletas/',t:'Ver perfil @willbicicletas'},{u:'https://www.instagram.com/p/C-l8Vpjsjr7/',t:'Ver publicação'}],items:[
      {src:'assets/img/will/feed.jpg',w:1207,h:802,alt:'Feed do Instagram da Will Bicicletas',pill:'identidade, reels e conteúdos do feed',cap:'Feed da Will Bicicletas'}]}
  },
  'pesm-padre-doria':{
    'Apresentação':{icon:'▶',wide:true,items:[
      {src:'assets/img/pesm/integracao-capa.jpg',w:1100,h:620,alt:'Capa da apresentação de integração do PESM Núcleo Padre Dória',pill:'apresentação de integração',cap:'Apresentação de integração · PESM Núcleo Padre Dória'}]},
    'Publicações':{icon:'✎',links:[{u:'https://www.instagram.com/p/DDZiYXEOroI/?img_index=7',t:'Ver carrossel · Agendamento'},{u:'https://www.instagram.com/p/DEGBAf_xGA2/?img_index=3',t:'Ver carrossel · Trilha do Balcão'},{u:'https://www.instagram.com/reel/DDfgyb-Ro-d/',t:'Assistir reel · Maria-leque'},{u:'https://www.instagram.com/reel/DDpKKXGOOe_/',t:'Assistir reel · curadoria de conteúdo'},{u:'https://www.instagram.com/reel/DDu2zVpyOdH/',t:'Assistir reel · Palmeira juçara'}],items:[
      {src:'assets/img/pesm/natal.jpg',w:695,h:697,alt:'Post de Natal do PESM Núcleo Padre Dória',pill:'post · Natal',cap:'Post de Natal'}
      ,{slides:[{src:'assets/img/pesm/agendamento-1.jpg',w:917,h:927,alt:'Agendamento: como fazer?',cap:'Agendamento: como fazer?'},{src:'assets/img/pesm/agendamento-2.jpg',w:918,h:916,alt:'Acesse o link: período de visitação',cap:'Agendamento · acesse o link'},{src:'assets/img/pesm/agendamento-3.jpg',w:902,h:917,alt:'Click no atrativo escolhido',cap:'Agendamento · escolha do atrativo'},{src:'assets/img/pesm/agendamento-4.jpg',w:905,h:907,alt:'Clique em Onde quer embarcar',cap:'Agendamento · onde embarcar'}],pill:'carrossel · Agendamento · 4 telas',cap:'Carrossel · Agendamento'},
      {slides:[{src:'assets/img/pesm/balcao-1.jpg',w:910,h:908,alt:'Trilha do Balcão, Férias no Parque',cap:'Trilha do Balcão · Férias no Parque'},{src:'assets/img/pesm/balcao-2.jpg',w:913,h:917,alt:'9 km de pura conexão com a natureza',cap:'Trilha do Balcão · 9 km'},{src:'assets/img/pesm/balcao-3.jpg',w:907,h:907,alt:'Aprendizado e conexão',cap:'Trilha do Balcão · aprendizado e conexão'}],pill:'carrossel · Trilha do Balcão · 3 telas',cap:'Carrossel · Trilha do Balcão'},
      ]},
    'Feed':{icon:'▦',wide:true,items:[
      {src:'assets/img/pesm/feed.jpg',w:1100,h:588,alt:'Feed do Instagram padronizado',pill:'feed padronizado',cap:'Feed padronizado do Núcleo Padre Dória'}]}
  },
  'mais-aguas':{
    'Identidade visual':{icon:'✦',wide:true,items:[
      {src:'assets/img/mais-aguas/identidade-logo.jpg',w:1242,h:700,alt:'Logo do Projeto Mais Águas nos Mananciais',pill:'logotipo',cap:'Logotipo · Projeto Mais Águas nos Mananciais'},
      {src:'assets/img/mais-aguas/identidade-sobre.jpg',w:1241,h:676,alt:'Sobre o logo: conceito da gota',pill:'sobre o logo',cap:'Sobre o logo'},
      {src:'assets/img/mais-aguas/identidade-paleta.jpg',w:1248,h:698,alt:'Paleta cromática do projeto',pill:'paleta cromática',cap:'Paleta cromática'}]},
    'Banner':{icon:'▦',items:[{src:'assets/img/mais-aguas/banner.jpg',w:1400,h:1867,alt:'Banner do Projeto Mais Águas nos Mananciais',pill:'banner institucional',cap:'Banner do projeto'},
      {src:'assets/img/mais-aguas/banner-evento.jpg',w:1200,h:1601,alt:'Banner aplicado em evento (imagem ilustrativa)',pill:'em evento · ilustração',cap:'Banner aplicado em evento (imagem ilustrativa)'}]},
    'Folder':{icon:'❏',items:[
      {src:'assets/img/mais-aguas/folder-frente.jpg',w:819,h:1737,alt:'Folder institucional, frente',pill:'frente',cap:'Folder institucional · frente'},
      {src:'assets/img/mais-aguas/folder-verso.jpg',w:819,h:1737,alt:'Folder institucional, verso',pill:'verso · o projeto em ação',cap:'Folder institucional · verso'},
      {src:'assets/img/mais-aguas/folder-evento.jpg',w:1000,h:2134,alt:'Folder sendo distribuído em evento ambiental',pill:'em campo',cap:'Folder em evento ambiental'}]},
    'Tríptico':{icon:'❐',wide:true,items:[
      {src:'assets/img/mais-aguas/triptico-capa.jpg',w:891,h:677,alt:'Tríptico para proprietários rurais, capa e miolo',pill:'capa e miolo',cap:'Tríptico para proprietários · Água boa começa na sua terra'},
      {src:'assets/img/mais-aguas/triptico-aberto.jpg',w:910,h:672,alt:'Tríptico aberto: objetivo, benefícios e o que o projeto oferece',pill:'aberto · benefícios para a propriedade',cap:'Tríptico aberto'},
      {src:'assets/img/mais-aguas/triptico-leitura.jpg',w:919,h:682,alt:'Tríptico com contato e QR code',pill:'verso · contato e QR code',cap:'Tríptico · verso'}]}
  }};
  window.__GAL=GAL;
  var tabs=document.createElement('div');tabs.className='m-tabs';tabs.hidden=true;
  body.parentNode.insertBefore(tabs,body);
  var lb=document.createElement('div');lb.className='lb';lb.innerHTML='<button class="lb-x" aria-label="Fechar">✕</button><button class="lb-a lb-p" aria-label="Anterior">‹</button><img alt=""><button class="lb-a lb-n" aria-label="Próxima">›</button><p></p>';document.body.appendChild(lb);
  var lbL=[],lbI=0;
  function lbShow(){lb.querySelector('img').src=lbL[lbI].src;lb.querySelector('p').textContent=lbL.length>1?lbL[lbI].cap+' · '+(lbI+1)+'/'+lbL.length:lbL[lbI].cap;lb.classList.toggle('multi',lbL.length>1)}
  function lbOpen(list,i){lbL=list;lbI=i;lbShow();lb.classList.add('open')}
  function lbStep(d){lbI=(lbI+d+lbL.length)%lbL.length;lbShow()}
  function lbClose(){lb.classList.remove('open')}
  lb.onclick=function(e){if(e.target.closest('.lb-a')){e.stopPropagation();lbStep(e.target.classList.contains('lb-p')?-1:1)}else lbClose()};
  function gallery(t){return (t.links?'<div class="lk">'+t.links.map(function(l){return '<a class="dl" href="'+l.u+'" target="_blank" rel="noopener">'+l.t+' ↗</a>'}).join('')+'</div>':'')+(t.dl?'<a class="dl" href="'+t.dl.u+'" download target="_blank" rel="noopener">⬇ '+t.dl.t+'</a>':'')+'<div class="gal'+(t.wide?' wide':'')+'">'+t.items.map(function(g,i){
      if(g.slides){var f0=g.slides[0];return '<figure class="gi car" data-i="'+i+'" data-n="'+g.slides.length+'" tabindex="0"><div class="cv"><img src="'+f0.src+'" width="'+f0.w+'" height="'+f0.h+'" alt="'+f0.alt+'" loading="lazy"><button type="button" class="cn p" aria-label="Anterior">‹</button><button type="button" class="cn n" aria-label="Próxima">›</button></div><span class="dots">'+g.slides.map(function(_,k){return '<i'+(k?'':' class="on"')+'></i>'}).join('')+'</span><span class="gtag">'+g.pill+'</span></figure>'}
      return '<figure class="gi" data-src="'+g.src+'" data-cap="'+g.cap+'" tabindex="0"><img src="'+g.src+'" width="'+g.w+'" height="'+g.h+'" alt="'+g.alt+'" loading="lazy"><span class="gtag">'+g.pill+'</span></figure>'}).join('')+'</div>'}
  function showTab(name,overview,g){
    [].forEach.call(tabs.children,function(b){b.classList.toggle('on',b.dataset.t===name)});
    body.innerHTML=name==='Visão geral'?overview:gallery(g[name]);body.scrollTop=0;
    [].forEach.call(body.querySelectorAll('.dv'),function(b){b.onclick=function(){showTab(b.dataset.t,overview,g)}});
    [].forEach.call(body.querySelectorAll('.gi'),function(f){
      if(f.classList.contains('car')){
        var sl=g[name].items[+f.dataset.i].slides,k=0,im=f.querySelector('img'),ds=f.querySelectorAll('.dots i');
        var set=function(n){k=(n+sl.length)%sl.length;im.src=sl[k].src;im.alt=sl[k].alt;[].forEach.call(ds,function(d,j){d.classList.toggle('on',j===k)})};
        f.querySelector('.p').onclick=function(e){e.stopPropagation();set(k-1)};
        f.querySelector('.n').onclick=function(e){e.stopPropagation();set(k+1)};
        var go=function(){lbOpen(sl,k)};f.querySelector('.cv').onclick=go;f.onkeydown=function(e){if(e.key==='Enter')go()};return}
      var go=function(){lbOpen([{src:f.dataset.src,cap:f.dataset.cap}],0)};
      f.onclick=go;f.onkeydown=function(e){if(e.key==='Enter'){go()}}});
  }
  function vis(){return cards.filter(function(c){return !c.classList.contains('hidden')})}
  var CAT={amb:'Comunicação ambiental',video:'Vídeo e conteúdo',social:'Social media e marca',design:'Design',site:'Sites'};
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function topics(card){var ro=card.querySelector('.roles'),r='',per='';
    if(ro){var c=ro.cloneNode(true),y=c.querySelector('.yr');if(y){per=y.textContent.trim();y.remove()}r=c.textContent}
    var m=r.match(/\(([^)]*\d{4}[^)]*)\)/);if(m){per=per||m[1];r=r.replace(m[0],'')}
    return {list:r.split('·').map(function(x){return x.trim()}).filter(Boolean),period:per}}
  function cover(t){var i=t.items[0];return i.src||i.slides[0].src}
  function intro(card,g,links){
    var tp=topics(card),cats=card.dataset.cat.split(' ').map(function(c){return CAT[c]}).filter(Boolean),
        d=card.querySelector('p'),res=card.querySelector('.res'),client=card.querySelector('.handle');
    var h='<section class="phero"><div class="hero-t">'+cats.map(function(c){return '<span class="bd2">'+c+'</span>'}).join('')+(tp.period?'<span class="bd2 per">'+esc(tp.period)+'</span>':'')+'</div>'+
      '<h2>'+esc(card.querySelector('h3').textContent)+'</h2>'+
      (links.length?'<div class="m-links">'+links.map(function(l){var u=l[1].indexOf('http')===0?l[1]:'https://www.instagram.com/'+l[1]+'/';return '<a href="'+u+'" target="_blank" rel="noopener">'+l[0]+' ↗</a>'}).join('')+'</div>':'')+
      '</section><div class="two"><section class="box"><h4>O que foi abordado</h4>'+(d?'<p>'+esc(d.textContent)+'</p>':'')+
      '<ul class="chk">'+tp.list.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul></section>'+
      (res?'<section class="box nums"><h4>Em números</h4><p class="big">'+esc(res.textContent)+'</p></section>':'<section class="box nums"><h4>Para quem</h4><p class="big">'+esc(client?client.textContent:card.querySelector('h3').textContent)+'</p></section>')+'</div>';
    if(card.dataset.media){var m=card.dataset.media.split('|');h+='<section class="media"><h4>Na mídia</h4><a class="mcard" href="'+esc(m[0])+'" target="_blank" rel="noopener"><span class="mplay">▶</span><span class="mtxt"><small>'+esc(m[2]||'')+'</small><b>'+esc(m[1])+'</b><em>Assistir à reportagem ↗</em></span></a></section>'}
    if(g){var k=Object.keys(g);h+='<section class="devs"><h4>Desenvolvimentos <em>'+k.length+'</em></h4><div class="dgrid">'+k.map(function(n){var t=g[n];return '<button type="button" class="dv" data-t="'+esc(n)+'"><span class="dvi"><img src="'+cover(t)+'" alt="" loading="lazy"></span><span class="dvt"><b>'+esc(n)+'</b><small>'+t.items.length+(t.items.length>1?' peças':' peça')+'</small></span><i>→</i></button>'}).join('')+'</div></section>'}
    return h}
  function open(card,push){
    var list=vis();cur=list.indexOf(card);if(cur<0){cur=0;card=list[0]}
    title.textContent=card.querySelector('h3').textContent;
    count.textContent=(cur+1)+' / '+list.length;
    var links=[];try{links=JSON.parse(card.dataset.links)}catch(e){}
    var g=GAL[card.dataset.id],pages=card.dataset.pages.split(',').filter(Boolean);
    var h=intro(card,g,links);
    if(pages.length){h+='<section class="atu"><h4>Atuação completa</h4>';
      pages.forEach(function(p){h+=slide(p,card.querySelector('h3').textContent+' — atuação completa')});h+='</section>'}
    if(g){tabs.hidden=false;var first=h?'Visão geral':Object.keys(g)[0];tabs.innerHTML=(h?['Visão geral']:[]).concat(Object.keys(g)).map(function(n){return '<button type="button" data-t="'+n+'"><i>'+(n==='Visão geral'?'◉':g[n].icon)+'</i>'+n+(n==='Visão geral'?'':'<em>'+g[n].items.length+'</em>')+'</button>'}).join('');
      [].forEach.call(tabs.children,function(b){b.onclick=function(){showTab(b.dataset.t,h,g)}});showTab(first,h,g)}
    else{tabs.hidden=true;body.innerHTML=h;body.scrollTop=0}
    last=document.activeElement;
    modal.classList.add('open');document.body.classList.add('lock');
    if(push!==false){try{history.replaceState(null,'','#'+card.dataset.id)}catch(e){}}
    document.getElementById('m-close').focus();
  }
  function close(){
    modal.classList.remove('open');document.body.classList.remove('lock');
    try{history.replaceState(null,'','#projetos')}catch(e){}
    if(last&&last.focus)last.focus();
  }
  function step(d){var l=vis();if(!l.length)return;open(l[(cur+d+l.length)%l.length])}
  cards.forEach(function(c){
    c.addEventListener('click',function(){open(c)});
    c.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open(c)}});
  });
  document.getElementById('m-close').onclick=close;
  document.getElementById('m-prev').onclick=function(){step(-1)};
  document.getElementById('m-next').onclick=function(){step(1)};
  modal.addEventListener('click',function(e){if(e.target===modal||e.target.classList.contains('m-box'))close()});
  document.addEventListener('keydown',function(e){
    if(!modal.classList.contains('open'))return;
    if(lb.classList.contains('open')){if(e.key==='Escape')lbClose();if(lbL.length>1&&e.key==='ArrowLeft')lbStep(-1);if(lbL.length>1&&e.key==='ArrowRight')lbStep(1);return}
    if(e.key==='Escape')close();
    if(e.key==='ArrowLeft')step(-1);
    if(e.key==='ArrowRight')step(1);
  });
  function fromHash(){
    var id=location.hash.slice(1),c=cards.filter(function(x){return x.dataset.id===id})[0];
    if(c){c.classList.remove('hidden');open(c,false)}
  }
  window.addEventListener('hashchange',function(){if(!modal.classList.contains('open')||true){fromHash()}});
  fromHash();
})();

(function(){
  var CAT={amb:'Comunicação ambiental',video:'Vídeo e conteúdo',social:'Social media e marca',design:'Design',site:'Sites'},G=window.__GAL||{};
  document.querySelectorAll('#cards .card').forEach(function(c){
    var th=c.querySelector('.thumb'),cat=CAT[c.dataset.cat.split(' ')[0]];
    if(th&&cat){var b=document.createElement('span');b.className='bd';b.textContent=cat;th.appendChild(b)}
    var r=(c.querySelector('.roles')||{}).textContent||'',m=r.match(/\(([^)]*\d{4}[^)]*)\)/);if(m)r=r.replace(m[0],'');
    var tp=r.split('·').map(function(x){return x.trim()}).filter(Boolean),row=document.createElement('div');row.className='tp';
    row.innerHTML=tp.slice(0,2).map(function(x){return '<span>'+x.replace(/[&<>]/g,'')+'</span>'}).join('')+(tp.length>2?'<span class="mo">+'+(tp.length-2)+'</span>':'');
    var g=G[c.dataset.id];if(g){var n=Object.keys(g).length;var d=document.createElement('span');d.className='dn';d.textContent='✦ '+n+(n>1?' desenvolvimentos':' desenvolvimento');row.appendChild(d)}
    var rl=c.querySelector('.roles');if(rl)rl.after(row);
  });
  var btns=document.querySelectorAll('#filters button'),cs=document.querySelectorAll('#cards .card');
  btns.forEach(function(b){var f=b.dataset.f,n=f==='all'?cs.length:[].filter.call(cs,function(c){return c.dataset.cat.split(' ').indexOf(f)>-1}).length;var e=document.createElement('em');e.textContent=n;b.appendChild(e)});
})();
