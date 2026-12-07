# 本番用TOPページ 組み直しのルール

## 目的
`comp/` にある承認済みカンプ（追加案）3ファイルを、WordPress（Cocoon子テーマ）の固定ページ「TOP」に載せられる
**1つのレスポンシブなHTML＋CSS＋JS** に作り直す。見た目は各画面幅でカンプと同じにする（文言・リンク・画像も変えない）。

| 画面幅 | 合わせるカンプ |
|---|---|
| 1280px以上 | `comp/pc_plan.html`（1440pxで設計） |
| 768〜1279px | `comp/tb_plan.html`（PC版のHTMLに `<style id="tb-layout">` で上書き。900px以上は横向きの調整） |
| 767px以下 | `comp/sp_plan.html`（375pxで設計、320pxでも崩れないこと） |

PC版とタブレット版はHTMLが同じで、タブレットは `tb-layout` の上書きだけ。スマホ版はHTMLがほぼ同じ構造だが、インラインstyleの値や一部の文言・改行が違う。

## 出力
`prod/parts/<ブロック名>.html` ／ `.css` ／（必要なら）`.js`。組み立ては `node prod/build.js`。
ブロック名と順番：header, top, pillars, consult, reason, worry, cost, flow, doctor, movie, feature, case, cta, faq, safety, access, footer
（cta＝「11 下部CTA」の無名section、safety＝「13 安全対策」の無名section、pillars＝`<section class="pl" id="pillars">`）

## 書き方のルール
1. **インラインの `style="..."` は使わない**。クラスに置き換えてCSSに書く。例外は、JSで値を変える箇所（症例スライダーの `--p` など）だけ。
2. **CSSはすべて `#kt-top` から始める**（例：`#kt-top #reason .rs-card{...}`）。Cocoon・子テーマのCSSとぶつけないため。
3. 新しく作るクラス名はブロックごとの接頭辞をつける（例：reason→`rs-`、cost→`co-`）。カンプにすでにあるクラス（`.pl-card`、`.cs`、`.ft-tab` など）はそのまま使ってよい。
4. 共通部品は `prod/parts/base.css` にある（`.wrap .mi .en .num .gold .bl .mk .ph .frame .hatch .chamf .tag .dots .btn .btnb .more .tbl .hd .ck`）。**base.css は編集しない**。足りない分は自分のブロックのCSSで上書きする。
5. 画面幅の区切りは大きい方から順に上書き（デスクトップ・ファースト）：
   ```css
   /* 基本＝PC */
   @media (max-width:1279px){ /* タブレット（横・縦共通） */ }
   @media (max-width:899px){  /* タブレット縦向き */ }
   @media (max-width:767px){  /* スマホ：PC・タブレットで付けた指定が残らないよう、必要な値はすべて打ち消す */ }
   ```
   タブレットのカンプは「縦向きが基本、横向き(900px以上)で上書き」なので、順番を入れ替えて書き直すこと。
6. 文言・改行・並びがスマホだけ違う箇所は、なるべくCSSで吸収する（`<br class="u-pc">` / `<br class="u-sp">` のように改行だけ出し分ける等）。どうしても無理な小さい部分だけ、`.u-pc`（スマホで非表示）・`.u-sp`（スマホだけ表示）で両方を書く。**見出し（h2・h3）は二重に書かない**。
7. 画像は `img/ファイル名`（カンプと同じ相対パス）で書く。組み立て時に本番用のパスへ置き換わる。**CSSの中で画像URLは使わない**（背景画像が必要ならHTML側に `<img>` を置く）。
8. id属性はカンプのものを残す（ページ内リンクで使用）。同じidを2回使わない。
9. JSは素のJavaScript（jQuery不要）。グローバル変数を作らない。対象要素が無い時はエラーを出さずに何もしない。
10. 「【制作中カンプ】…」の帯、`noindex`、カンプ用の外枠 `<div style="width:100%;min-width:1280px...">` は不要。
11. コメントは日本語で、何のための指定か短く書く。

## 確認
- `node prod/build.js` → `http://localhost:5510/prod/dist/preview.html` で見る（サーバーは起動済み）。カンプは `http://localhost:5510/comp/pc_plan.html` など。
- ブラウザを使う場合は **自分専用のタブを `tabs_create` で作り、すべての操作でその tabId を指定する**（他の作業者とタブを共有しているため）。`resize_window` も自分のタブを指定し、終わったら preset "desktop" に戻してタブを閉じる。
- 1440 / 1024 / 768 / 375 / 320px で、担当ブロックがカンプと同じに見えるか見比べる。
