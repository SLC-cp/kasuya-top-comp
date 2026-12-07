(function(){

/* ===== header ===== */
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

/* ===== movie ===== */
// 動画：サムネイルを押すとポップアップで再生する
// ・動画（YouTube）は開いた時だけ読み込む（ページの表示を重くしないため）
// ・閉じると読み込んだ動画を消して再生を止める
// ・Ctrl／⌘／Shift＋クリックの時は、従来どおりYouTubeを別タブで開く
(function(){
  var m=document.getElementById('mo-modal');if(!m)return;
  var box=m.querySelector('.mo-modal-box'),fr=m.querySelector('.mo-modal-frame'),x=m.querySelector('.mo-modal-x'),last=null;
  function open(a){
    var id=a.getAttribute('data-yt');if(!id)return;
    last=a;
    box.className='mo-modal-box '+(a.getAttribute('data-shape')==='tall'?'is-tall':'is-wide');
    var t=(a.querySelector('h3')||{}).textContent||'動画';
    fr.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+encodeURIComponent(id)+'?autoplay=1&rel=0&playsinline=1" title="'+t.replace(/"/g,'')+'" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
    m.hidden=false;
    document.documentElement.style.overflow='hidden';
    x.focus();
  }
  function close(){
    if(m.hidden)return;
    fr.innerHTML='';m.hidden=true;
    document.documentElement.style.overflow='';
    if(last)last.focus();
  }
  document.querySelectorAll('#movie [data-yt]').forEach(function(a){
    a.addEventListener('click',function(e){
      if(e.ctrlKey||e.metaKey||e.shiftKey||e.button!==0)return;
      e.preventDefault();open(a);
    });
  });
  m.addEventListener('click',function(e){if(e.target.hasAttribute('data-close'))close()});
  document.addEventListener('keydown',function(e){
    if(m.hidden)return;
    if(e.key==='Escape')close();
    // Tabキーでポップアップの外へ移動しないようにする
    if(e.key==='Tab'&&!m.contains(document.activeElement)){e.preventDefault();x.focus()}
  });
})();

/* ===== feature ===== */
// 治療の特徴：PC・タブレットはタブ切り替え（.is-sel）、スマホはアコーディオン開閉（.is-open）
(function(){
  var sec=document.getElementById('feature');
  if(!sec)return;
  var tabs=sec.querySelectorAll('.ft-tab');
  var accs=sec.querySelectorAll('.fe-acc');
  var panels=sec.querySelectorAll('.ft-panel');
  // タブ：押したタブのパネルだけ表示
  Array.prototype.forEach.call(tabs,function(b){
    b.addEventListener('click',function(){
      var id=b.getAttribute('aria-controls');
      Array.prototype.forEach.call(tabs,function(t){t.setAttribute('aria-selected',t===b?'true':'false')});
      Array.prototype.forEach.call(panels,function(p){p.classList.toggle('is-sel',p.id===id)});
    });
  });
  // アコーディオン：押した項目だけ開閉（他は閉じない）
  Array.prototype.forEach.call(accs,function(b){
    b.addEventListener('click',function(){
      var open=b.getAttribute('aria-expanded')!=='true';
      var p=document.getElementById(b.getAttribute('aria-controls'));
      b.setAttribute('aria-expanded',open?'true':'false');
      if(p)p.classList.toggle('is-open',open);
    });
  });
})();

/* ===== case ===== */
// 症例：治療前後スライダー。つまみの位置（input の値）を変数 --p に反映する
document.querySelectorAll('#kt-top #case .ba input[type=range]').forEach(function(r){
  function f(){r.parentNode.style.setProperty('--p',r.value+'%')}
  r.addEventListener('input',f);
  f();
});

/* ===== footer ===== */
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

})();
