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
