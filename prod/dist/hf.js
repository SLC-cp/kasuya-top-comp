(function(){
// タブレット・スマホのメニュー開閉（パネルの上端はヘッダーの下端に合わせる）
(function(){
  var b=document.getElementById('sh-btn'),d=document.getElementById('dr'),h=document.getElementById('sh'),bg=document.getElementById('dr-bg');
  if(!b||!d||!h)return;
  function set(o){
    if(o)d.style.top=Math.max(0,h.getBoundingClientRect().bottom)+'px';
    d.classList.toggle('open',o);
    if(bg)bg.classList.toggle('open',o);
    h.classList.toggle('open',o);
    b.setAttribute('aria-expanded',o);
    b.setAttribute('aria-label',o?'メニューを閉じる':'メニューを開く');
    document.body.style.overflow=o?'hidden':'';
  }
  function isOpen(){return d.classList.contains('open')}
  b.addEventListener('click',function(){set(!isOpen())});
  if(bg)bg.addEventListener('click',function(){set(false)});
  // メニュー内のリンクを押したら閉じる
  d.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('a'))set(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&isOpen())set(false)});
  // PC幅に広がったら閉じる（スクロール禁止が残らないように）
  var mq=window.matchMedia('(min-width:1280px)');
  function onMq(){if(mq.matches&&isOpen())set(false)}
  if(mq.addEventListener)mq.addEventListener('change',onMq);else if(mq.addListener)mq.addListener(onMq);
})();
// フッターのサイトマップ：スマホはアコーディオン（閉じた状態で開始）、PC・タブレットは常に開いた一覧にする
(function(){
  var ds=document.querySelectorAll('#kt-top .ft-map details');
  if(!ds.length)return;
  var mq=window.matchMedia('(max-width:767px)');
  function apply(){
    for(var i=0;i<ds.length;i++){
      if(mq.matches)ds[i].removeAttribute('open');else ds[i].setAttribute('open','');
    }
  }
  apply();
  if(mq.addEventListener)mq.addEventListener('change',apply);else if(mq.addListener)mq.addListener(apply);
  // PC・タブレットでは見出しを押しても閉じないようにする
  for(var i=0;i<ds.length;i++){
    var s=ds[i].querySelector('summary');
    if(s)s.addEventListener('click',function(e){if(!mq.matches)e.preventDefault()});
  }
})();
/* 下層ページ：ログイン中は管理バーの下に固定。h1帯にはそのページの見出し（h1）の文言を出す（本文の h1 はヘッダーの下に隠れる位置にあるため） */
(function(){
  var hd=document.getElementById('kt-hd');if(!hd)return;
  var h1=document.querySelector('#main h1, .main h1'),p=hd.querySelector('.h1bar .h1');
  if(h1&&p&&h1.textContent.trim())p.textContent=h1.textContent.trim();
  function upd(){
    var ab=document.getElementById('wpadminbar');
    hd.style.top=((ab&&getComputedStyle(ab).position==='fixed')?ab.offsetHeight:0)+'px';
  }
  upd();window.addEventListener('resize',upd);window.addEventListener('load',upd);
})();
})();
