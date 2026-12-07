// 本番用ファイルを組み立てる：node prod/build.js
// parts/ の各ブロック（.html / .css / .js）を順番につなぎ、
//   dist/preview.html … ローカル確認用（画像は ../../comp/img を参照）
//   dist/content.html … WordPress の固定ページ「TOP」のコード欄に貼る本文（画像は [tp]/img/top/）
//   dist/top.css / dist/top.js … 子テーマに置く（またはページ用CSS・JS欄に貼る）
const fs=require('fs'),path=require('path');
const P=path.join(__dirname,'parts'),D=path.join(__dirname,'dist');
fs.mkdirSync(D,{recursive:true});
const ORDER=['header','top','pillars','consult','reason','worry','cost','flow','doctor','movie','feature','case','cta','faq','safety','access','footer'];
const rd=f=>fs.existsSync(f)?fs.readFileSync(f,'utf8'):'';
let html='',css=rd(path.join(P,'base.css')),js='';
const missing=[];
for(const n of ORDER){
  const h=rd(path.join(P,n+'.html'));if(!h){missing.push(n);continue}
  html+=`\n<!-- ===== ${n} ===== -->\n`+h.trim()+'\n';
  const c=rd(path.join(P,n+'.css'));if(c)css+=`\n/* ===== ${n} ===== */\n`+c.trim()+'\n';
  const j=rd(path.join(P,n+'.js'));if(j)js+=`\n/* ===== ${n} ===== */\n`+j.trim()+'\n';
}
const body=`<div id="kt-top">${html}</div>`;
const FONTS='<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@400;500;700&family=Zen+Kaku+Gothic+New:wght@400;500;700&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600&display=swap">';
// 画像パス：parts では img/xxx と書く
const toLocal=s=>s.replace(/(["'(])img\//g,'$1../../comp/img/');
const toWP=s=>s.replace(/(["'(])img\//g,'$1[tp]/img/top/');
fs.writeFileSync(path.join(D,'top.css'),css);
fs.writeFileSync(path.join(D,'top.js'),'(function(){\n'+js+'\n})();\n');
fs.writeFileSync(path.join(D,'content.html'),toWP(body)+'\n');
fs.writeFileSync(path.join(D,'preview.html'),`<!doctype html>
<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>【本番用プレビュー】かすや歯科医院 TOP</title>
${FONTS}
<style>body{margin:0}</style>
<link rel="stylesheet" href="top.css?v=${Date.now()}">
</head><body>
${toLocal(body)}
<script src="top.js?v=${Date.now()}"></script>
</body></html>
`);
// WordPress の「カスタムCSS」欄に貼る版（先頭でWebフォントを読み込む）
fs.writeFileSync(path.join(D,'wp-custom.css'),'@import url("https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@400;500;700&family=Zen+Kaku+Gothic+New:wght@400;500;700&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600&display=swap");\n'+css+'\n'+rd(path.join(P,'wp-only.css')));
// ===== 下層ページ用（子テーマのヘッダー・フッターに入れる版）=====
//   hf-header.html … tmp/header-container.php に入れる（h1帯の h1 は p に。下層ページは本文に h1 があるため）
//   hf-footer.html … footer.php の旧 <footer> の代わりに入れる（アクセス欄＋フッター＋スマホ固定電話）
//   hf.css / hf.js … 上の2つ用。#kt-top を :is(#kt-hd,#kt-ft) に置き換えて同じスタイルを使う
{
  const TP='https://kasuyashika.com/wp-content/themes/cocoon-child-master/img/top/';
  const SITE='https://kasuyashika.com/';
  const abs=s=>s.replace(/(["'(])img\//g,'$1'+TP).replace(/href="#(?!top")/g,'href="'+SITE+'#');
  const hh=rd(path.join(P,'header.html')).trim().replace(/<h1>/g,'<p class="h1">').replace(/<\/h1>/g,'</p>');
  const fh=rd(path.join(P,'access.html')).trim()+'\n'+rd(path.join(P,'footer.html')).trim();
  fs.writeFileSync(path.join(D,'hf-header.html'),abs(`<div id="kt-hd">\n${hh}\n</div>`)+'\n');
  fs.writeFileSync(path.join(D,'hf-footer.html'),abs(`<div id="kt-ft">\n${fh}\n</div>`)+'\n');
  let c=['base','header','access','footer'].map(n=>rd(path.join(P,n+'.css'))).join('\n');
  c=c.replace(/\.h1bar h1/g,'.h1bar .h1').replace(/#kt-top/g,':is(#kt-hd,#kt-ft)').replace(/body\.admin-bar :is\(#kt-hd,#kt-ft\)/g,'body.admin-bar #kt-hd');
  c+=`
/* ===== 下層ページだけ：ヘッダーを画面上部に固定（旧ヘッダーと同じく本文に重ねる。下層の各テンプレートは旧ヘッダーの高さぶん上に余白をとっているため）。ログイン中の top は hf.js で管理バーの下に ===== */
#kt-hd{position:fixed;top:0;left:0;right:0;z-index:1000}
#kt-hd :is(.gh,.th){position:relative!important;top:auto!important}
:is(#kt-hd,#kt-ft) .h1bar .h1{margin:0}
#kt-ft{clear:both}
/* スマホの固定電話ボタン：下層ページではフッターが短いので画面下に固定し、そのぶん本文の下に余白をとる */
@media (max-width:767px){#kt-ft .ftr-fix{position:fixed!important;left:0;right:0;bottom:0;z-index:999}body:has(#kt-ft){padding-bottom:68px}}
`;
  fs.writeFileSync(path.join(D,'hf.css'),c);
  const j=['header','footer'].map(n=>rd(path.join(P,n+'.js')).trim()).join('\n').replace(/#kt-top /g,'#kt-ft ');
  fs.writeFileSync(path.join(D,'hf.js'),`(function(){
${j}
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
`);
}
// 使っている画像を dist/img/top にまとめる（子テーマの img/top/ へアップロードする分）
const used=[...new Set((body.match(/["'(]img\/([^"')?]+)/g)||[]).map(s=>s.slice(5)))];
const ID=path.join(D,'img','top');fs.rmSync(path.join(D,'img'),{recursive:true,force:true});fs.mkdirSync(ID,{recursive:true});
const SRC=path.join(__dirname,'..','comp','img');const lost=[];
for(const f of used){const s=path.join(SRC,f);if(fs.existsSync(s))fs.copyFileSync(s,path.join(ID,f));else lost.push(f)}
console.log('画像',used.length,'点',lost.length?'見つからない: '+lost.join(', '):'');
console.log('OK',missing.length?'未作成: '+missing.join(', '):'全ブロックあり');
