/* Ortak üst çubuk (v8): sayfada yoksa ekler. "Rastgele oku" ana sayfadaki listeden seçer;
   okuma sayfalarında konu etiketlerini ana sayfadaki konu renkleriyle boyar. */
(function(){
  var top=document.querySelector('.sm-top');
  if(!top){
    var band=document.createElement('header');band.className='sm-topband';
    band.innerHTML='<div class="sm-wrap sm-top"><a class="sm-brand" href="index.html"><span class="sm-mark" aria-hidden="true"></span><span class="sm-name">Erken Okumalar</span></a>'+
      '<nav class="sm-nav" aria-label="Site"><a href="index.html">Bugün</a><a href="arsiv.html">Arşiv</a><a href="arsiv.html#konular">Konular</a><a href="abone.html">Abone ol</a>'+
      '<a class="sm-rnd" href="arsiv.html" title="Rastgele bir okuma aç"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h3.5c2 0 3.2 1 4.3 2.8l2.4 4.4c1 1.8 2.3 2.8 4.3 2.8H21"/><path d="M18 14l3 3-3 3"/><path d="M3 17h3.5c1.2 0 2.1-.4 2.8-1.1"/><path d="M15.2 8.1c.7-.7 1.6-1.1 2.8-1.1H21"/><path d="M18 4l3 3-3 3"/></svg>Rastgele oku</a></nav></div>';
    document.body.insertBefore(band,document.body.firstChild);top=band;
  }
  /* Sabit üst çubuk: sayfa kayınca altına hafif gölge */
  (function(){var tb=top.classList.contains('sm-topband')?top:top.closest('.sm-topband');if(!tb)return;
    function f(){tb.classList.toggle('scrolled',(window.scrollY||document.documentElement.scrollTop)>4)}
    addEventListener('scroll',f,{passive:true});f()})();
  /* Sekme simgesi: sayfada yoksa (okuma sayfaları) ekle */
  if(!document.querySelector('link[rel="icon"]')){
    var ic=document.createElement('link');ic.rel='icon';
    ic.href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='5' fill='%23f5c444'/%3E%3Cg stroke='%2314161a' stroke-width='1.3' stroke-linecap='round'%3E%3Cpath d='M16 7.5V4'/%3E%3Cpath d='M20 8.5l1.6-3.4'/%3E%3Cpath d='M12 8.5l-1.6-3.4'/%3E%3Cpath d='M22.5 10l2.9-2.4'/%3E%3Cpath d='M9.5 10l-2.9-2.4'/%3E%3Cpath d='M24 13.3l3.7-1'/%3E%3Cpath d='M8 13.3l-3.7-1'/%3E%3C/g%3E%3Ccircle cx='16' cy='17' r='7' fill='%23fff3c4'/%3E%3Ccircle cx='16' cy='17' r='5' fill='%23f39a1e'/%3E%3Cpath d='M12.6 15.2a4 4 0 0 1 4.9-2.1' fill='none' stroke='%23fff3c4' stroke-width='1' stroke-linecap='round'/%3E%3Crect y='21' width='32' height='11' fill='%2314161a'/%3E%3Cpath d='M2.5 25q6.5-2.75 13.5.25v4.25q-7-2.75-13.5-.25Z' fill='%23fffaf0'/%3E%3Cpath d='M29.5 25q-6.5-2.75-13.5.25v4.25q7-2.75 13.5-.25Z' fill='%23fffaf0'/%3E%3Cpath d='M16 25.25V29.5' stroke='%2314161a' stroke-width='.8'/%3E%3C/svg%3E";
    document.head.appendChild(ic);
  }
  /* Amblem: sarı kare üzerinde açık kitaptan doğan güneş; "Okumalar" harfleri sırayla takla atar */
  [].forEach.call(document.querySelectorAll('.sm-mark'),function(m){
    if(m.classList.contains('on'))return;
    m.innerHTML='<svg class="sm-emblem" viewBox="0 0 64 64" aria-hidden="true" focusable="false">'+
      '<rect width="64" height="64" fill="#f5c444"/>'+
      '<g class="sm-rays" stroke="#14161a" stroke-width="2.2" stroke-linecap="round">'+
        '<path d="M32 18.5V11"/><path d="M39 20l3.1-6.8"/><path d="M25 20l-3.1-6.8"/>'+
        '<path d="M44.6 24.4l5.8-4.8"/><path d="M19.4 24.4l-5.8-4.8"/>'+
        '<path d="M47.9 30.7l7.3-1.9"/><path d="M16.1 30.7l-7.3-1.9"/>'+
      '</g>'+
      '<g class="sm-sun">'+
        '<circle cx="32" cy="35" r="14" fill="#fff3c4"/>'+
        '<circle cx="32" cy="35" r="10" fill="#f39a1e"/>'+
        '<path d="M25.2 31.4a8 8 0 0 1 9.8-4.2" fill="none" stroke="#fff3c4" stroke-width="1.8" stroke-linecap="round"/>'+
      '</g>'+
      '<rect y="42" width="64" height="22" fill="#14161a"/>'+
      '<path d="M5 50q13-5.5 27 .5v8.5q-14-5.5-27-.5Z" fill="#fffaf0"/>'+
      '<path d="M59 50q-13-5.5-27 .5v8.5q14-5.5 27-.5Z" fill="#fffaf0"/>'+
      '<path d="M32 50.5V59" stroke="#14161a" stroke-width="1.4"/>'+
      '<g fill="none" stroke="#f5c444" stroke-width="1.4" stroke-linecap="round">'+
        '<path d="M10 52.8q6-2.2 13-.4"/><path d="M10 55.6q6-2 13-.3"/>'+
        '<path d="M54 52.8q-6-2.2-13-.4"/><path d="M54 55.6q-6-2-13-.3"/>'+
      '</g>'+
    '</svg>';
    m.classList.add('on');
  });
  [].forEach.call(document.querySelectorAll('.sm-name'),function(n){
    if(n.querySelector('.ch'))return;
    var t=n.textContent,cut=t.indexOf(' ')+1,h='';
    for(var i=0;i<t.length;i++)h+='<span class="ch'+(i>=cut&&cut>0?' fl':'')+'" style="--n:'+(i-cut)+'">'+t[i].replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</span>';
    n.setAttribute('aria-label',t);n.innerHTML=h;
  });
  var rnd=top.querySelector('.sm-rnd');
  if(!rnd||document.body.classList.contains('sabah'))return; /* ana sayfa kendi listesinden seçer */
  var here=location.pathname.split('/').pop();
  fetch('index.html',{cache:'no-cache'}).then(function(r){return r.ok?r.text():''}).then(function(t){
    if(!t)return;
    var lis=new DOMParser().parseFromString(t,'text/html').querySelectorAll('ol.list > li'),all=[],cnt={};
    [].forEach.call(lis,function(li){var a=li.querySelector('a');if(!a)return;var tags=[].map.call(li.querySelectorAll('.c1,.c2,.c4'),function(c){return c.textContent.trim()});all.push(a.getAttribute('href'));tags.forEach(function(x){cnt[x]=(cnt[x]||0)+1})});
    var pool=all.filter(function(h){return h!==here});
    function pick(){if(pool.length)rnd.href=pool[Math.floor(Math.random()*pool.length)]}
    pick();rnd.addEventListener('click',function(){setTimeout(pick,0)});
    var names=Object.keys(cnt).sort(function(a,b){return cnt[b]-cnt[a]||a.localeCompare(b,'tr')});
    [].forEach.call(document.querySelectorAll('p.meta .chip.c1,p.meta .chip.c2,p.meta .chip.c4'),function(c){var i=names.indexOf(c.textContent.trim());if(i>-1)c.style.setProperty('--kc','var(--k'+(i%6)+')')});
  }).catch(function(){});
})();
/* Başa dön düğmesi (sağ alt). Okuma sayfalarında etrafında okuma ilerlemesi halkası. */
(function(){
  if(document.querySelector('.totop')) return;
  var home=document.body.classList.contains('home');
  var R=23,C=2*Math.PI*R;
  var b=document.createElement('button');
  b.type='button';b.className='totop'+(home?'':' ring');
  b.setAttribute('aria-label','Sayfanın başına dön');b.title='Başa dön';
  b.innerHTML=(home?'':'<svg class="pr" viewBox="0 0 52 52" aria-hidden="true"><circle class="tr" cx="26" cy="26" r="'+R+'"/><circle class="fg" cx="26" cy="26" r="'+R+'" stroke-dasharray="'+C+'" stroke-dashoffset="'+C+'"/></svg>')+
    '<svg class="ar" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V6M6 11.5 12 5.5l6 6"/></svg>';
  document.body.appendChild(b);
  var fg=b.querySelector('.fg');
  function upd(){
    var y=window.scrollY||document.documentElement.scrollTop,max=document.documentElement.scrollHeight-innerHeight;
    b.classList.toggle('on',y>160);
    if(fg){var p=max>0?Math.min(1,y/max):0;fg.setAttribute('stroke-dashoffset',String(C*(1-p)))}
  }
  addEventListener('scroll',upd,{passive:true});
  addEventListener('resize',upd);
  b.addEventListener('click',function(){
    var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({top:0,behavior:still?'auto':'smooth'});
    b.blur();
  });
  upd();addEventListener('load',upd);
})();

/* Kapak fotoğrafı: sayfa kaydıkça hafif derinlik (yalnız okuma sayfaları, hareket azaltma kapalıysa). */
(function(){
  if(document.body.classList.contains('home')||document.body.classList.contains('sm-page'))return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var imgs=[].slice.call(document.querySelectorAll('figure.photo img'));
  if(!imgs.length)return;
  var tick=false;
  function upd(){
    tick=false;var vh=innerHeight||1;
    imgs.forEach(function(im){
      var fig=im.closest('figure.photo');if(!fig)return;
      var r=fig.getBoundingClientRect();if(r.bottom<-40||r.top>vh+40)return;
      var p=Math.max(-1,Math.min(1,(r.top+r.height/2-vh/2)/vh));
      im.style.transform='scale(1.07) translate3d(0,'+(p*-22).toFixed(1)+'px,0)';
    });
  }
  addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});
  addEventListener('resize',upd);upd();
})();

/* Okuma sayfalarının sonunda ana sayfa bağlantısı. */
(function(){
  if(document.body.classList.contains('home')||document.querySelector('.backhome'))return;
  var m=document.querySelector('main');if(!m)return;
  var a=document.createElement('a');a.className='backhome';a.href='index.html';
  a.innerHTML='<span class="bh-ar" aria-hidden="true">←</span><span><b>Ana sayfaya dön</b><small>Tüm okumalar, Erken Okumalar</small></span>';
  m.appendChild(a);
})();

/* İmza satırı: ana sayfada alt notun altında, okuma sayfalarında ana sayfa kartının altında. */
(function(){
  if(document.querySelector('.sig'))return;
  var y=new Date().getFullYear(),yr=y>2026?'2026–'+y:'2026';
  var p=document.createElement('p');p.className='sig';
  p.innerHTML='<span class="sig-sun" aria-hidden="true"></span><a href="https://claude.ai" target="_blank" rel="noopener">Claude</a> (Anthropic) ile yapıldı · <span class="sig-name">Emrah Zengin</span> · '+yr+' · <a href="feed.xml">RSS akışı</a>';
  var home=document.body.classList.contains('home');
  var after=home?document.querySelector('.site-foot'):document.querySelector('.backhome');
  if(after&&after.parentNode)after.parentNode.insertBefore(p,after.nextSibling);
  else{var m=document.querySelector('main');if(m)m.appendChild(p)}
  var side=document.querySelector('.side');
  if(side&&!document.querySelector('.sm-top')){var q=p.cloneNode(true);q.classList.add('sig-side');q.innerHTML=q.innerHTML.replace(' ile yapıldı · ',' ile yapıldı<br>');side.appendChild(q);p.classList.add('sig-main')}
})();

/* Arşiv sayacı boşsa (abone gibi sayfalarda) ana sayfadaki listeden say. */
(function(){
  var c=document.querySelector('.archcount');if(!c||c.textContent.trim())return;
  fetch('index.html',{cache:'no-cache'}).then(function(r){return r.text()}).then(function(t){
    var n=new DOMParser().parseFromString(t,'text/html').querySelectorAll('ol.list > li').length;
    if(n&&!c.textContent.trim())c.textContent=n;
  }).catch(function(){});
})();

/* Okuma sonunda paylaş düğmesi: WhatsApp, X, LinkedIn, Telegram, bağlantıyı kopyala, (telefonda) diğer. */
(function(){
  if(document.body.classList.contains('home')||document.querySelector('.share'))return;
  var h1=document.querySelector('h1'),m=document.querySelector('main');if(!h1||!m)return;
  var url=location.origin+location.pathname,title=h1.textContent.trim(),e=encodeURIComponent;
  var I={
    link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    more:'<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',
    share:'<path d="M12 15V3M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>'
  };
  function ic(k){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+I[k]+'</svg>'}
  var opts=[
    ['WhatsApp','whatsapp','https://wa.me/?text='+e(title+' '+url)],
    ['X','x','https://x.com/intent/post?text='+e(title)+'&url='+e(url)],
    ['LinkedIn','linkedin','https://www.linkedin.com/sharing/share-offsite/?url='+e(url)],
    ['Telegram','telegram','https://t.me/share/url?url='+e(url)+'&text='+e(title)]
  ];
  var w=document.createElement('section');w.className='share';w.setAttribute('aria-label','Bu okumayı paylaş');
  var h='<button type="button" class="sharebtn" aria-expanded="false" aria-controls="sharepop">'+ic('share')+'Paylaş</button>'+
    '<div class="sharepop" id="sharepop" hidden>';
  opts.forEach(function(o){h+='<a class="so" href="'+o[2]+'" target="_blank" rel="noopener"><img class="slogo" src="images/share/'+o[1]+'.png" alt="" width="20" height="20"><span>'+o[0]+'</span></a>'});
  h+='<button type="button" class="so copy">'+ic('link')+'<span>Bağlantıyı kopyala</span></button>';
  if(navigator.share)h+='<button type="button" class="so native">'+ic('more')+'<span>Diğer</span></button>';
  h+='</div><p class="sharemsg" role="status" aria-live="polite"></p>';
  w.innerHTML=h;
  var like=document.querySelector('.like'),home=document.querySelector('.backhome');
  if(like&&like.parentNode)like.parentNode.insertBefore(w,like.nextSibling);
  else if(home)home.parentNode.insertBefore(w,home);else m.appendChild(w);
  var btn=w.querySelector('.sharebtn'),pop=w.querySelector('.sharepop'),msg=w.querySelector('.sharemsg');
  if(like){like.classList.add('withshare');like.appendChild(btn)}
  if(!w.querySelector('.native'))w.querySelector('.copy').classList.add('wide');
  function set(open){pop.hidden=!open;btn.setAttribute('aria-expanded',String(open));w.classList.toggle('open',open)}
  btn.onclick=function(){set(pop.hidden)};
  document.addEventListener('keydown',function(ev){if(ev.key==='Escape'&&!pop.hidden){set(false);btn.focus()}});
  w.querySelector('.copy').onclick=function(){
    function ok(){msg.textContent='Bağlantı kopyalandı.';setTimeout(function(){msg.textContent=''},2500)}
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(url).then(ok,function(){prompt('Bağlantıyı kopyala:',url)});
    else{var t=document.createElement('textarea');t.value=url;document.body.appendChild(t);t.select();try{document.execCommand('copy');ok()}catch(x){}t.remove()}
  };
  var nat=w.querySelector('.native');
  if(nat)nat.onclick=function(){navigator.share({title:title,url:url}).catch(function(){})};
})();

/* Okunma sayacı: her okuma sayfasında kendiliğinden çalışır.
   Sayfada sayaç satırı ya da GoatCounter betiği eksikse ekler. GoatCounter yeni yazının
   ilk okumalarını birkaç saat geç işleyebildiği için sayı gelmezse en az bu okumayı (1) gösterir. */
(function(){
  if(document.body.classList.contains('home'))return;
  var meta=document.querySelector('p.meta');if(!meta||!document.querySelector('.hero'))return;
  if(!document.querySelector('script[src*="gc.zgo.at/count.js"]')){
    var g=document.createElement('script');g.async=true;g.src='//gc.zgo.at/count.js';
    g.setAttribute('data-goatcounter','https://thezngn.goatcounter.com/count');document.head.appendChild(g);
  }
  var r=document.getElementById('reads');
  if(!r){r=document.createElement('span');r.id='reads';r.className='reads';meta.appendChild(r);}
  var p=location.pathname,base='https://thezngn.goatcounter.com/counter/';
  function get(x){return fetch(base+encodeURIComponent(x)+'.json').then(function(s){return s.ok?s.json():null}).then(function(d){return d?parseInt(String(d.count).replace(/\D/g,''),10)||0:0}).catch(function(){return 0});}
  setTimeout(function(){
    if(r.textContent.trim()&&!/HTTP|hata|sayaç/.test(r.textContent))return;
    Promise.all([get(p),get(p.replace(/\.html$/,''))]).then(function(a){
      if(r.textContent.trim()&&!/HTTP|hata|sayaç/.test(r.textContent))return;
      r.textContent=Math.max(a[0],a[1],1)+' kez okundu';
    });
  },2500);
})();
