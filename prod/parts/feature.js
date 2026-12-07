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
