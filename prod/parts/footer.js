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
