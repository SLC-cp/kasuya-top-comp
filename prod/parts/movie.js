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
