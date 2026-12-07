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
// 使っている画像を dist/img/top にまとめる（子テーマの img/top/ へアップロードする分）
const used=[...new Set((body.match(/["'(]img\/([^"')?]+)/g)||[]).map(s=>s.slice(5)))];
const ID=path.join(D,'img','top');fs.rmSync(path.join(D,'img'),{recursive:true,force:true});fs.mkdirSync(ID,{recursive:true});
const SRC=path.join(__dirname,'..','comp','img');const lost=[];
for(const f of used){const s=path.join(SRC,f);if(fs.existsSync(s))fs.copyFileSync(s,path.join(ID,f));else lost.push(f)}
console.log('画像',used.length,'点',lost.length?'見つからない: '+lost.join(', '):'');
console.log('OK',missing.length?'未作成: '+missing.join(', '):'全ブロックあり');
