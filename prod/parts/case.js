// 症例：治療前後スライダー。つまみの位置（input の値）を変数 --p に反映する
document.querySelectorAll('#kt-top #case .ba input[type=range]').forEach(function(r){
  function f(){r.parentNode.style.setProperty('--p',r.value+'%')}
  r.addEventListener('input',f);
  f();
});
