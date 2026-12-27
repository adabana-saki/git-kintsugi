<img src="gallery/ja.svg" width="100%" alt="金で継いだひびが3本入った茶碗。ひびには番号と日付が付いている">

# git-kintsugi

**連続記録は、働いた日を数える。これは、戻ってきた日を残す。**

git-kintsugi は、GitHubでの1年を、ひとつの茶碗にします。長く休んだ期間はひびになり、そのひびはすべて金で継がれます。割れた器を漆と金で直す、金継ぎと同じです。茶碗はプロフィールに置けて、毎日継ぎ直されます。

**[自分の茶碗を作る →](https://adabana-saki.github.io/git-kintsugi/?lang=ja)** インストールもログインもいりません。GitHubの名前を入れるだけです。

[English](README.md) · [日本語](README.ja.md)

<table>
<tr><td width="50%"><img src="gallery/octo-crafter.svg" alt="139日の休みが長い金の継ぎ目になった、青い茶碗"></td><td width="50%"><img src="gallery/kettle.svg" alt="6回継がれた、淡い色の茶碗"></td></tr>
<tr><td width="50%"><img src="gallery/night-owl.svg" alt="継ぎ目が1本入った、黒い天目の茶碗"></td><td width="50%"><img src="gallery/teapot-dev.svg" alt="ひびがひとつもない、青磁の茶碗"></td></tr>
</table>

## 茶碗の読み方

| 見えるもの | 意味 |
|---|---|
| **金の継ぎ目** | 静かな日が続いた期間。休みが長いほど、ひびも長くなります。番号と日付が付き、1年の中で起きた位置に、左から右へ並びます |
| **釉薬** | いちばん使っている言語。TypeScriptは呉須（`gosu`）の青、Rustは鉄釉（`tetsu`）、Pythonは青磁（`celadon`）、JavaScriptは黄瀬戸（`kiseto`）、CとC++は天目（`tenmoku`）など、15種類すべて本物の釉薬の名前です |
| **片側に掛かった別の釉薬** | 2番目によく使う言語 |
| **かたち** | 使う言語が多いほど広く、途切れずに続けた日が長いほど深くなります |
| **細くて黒いひび** | 数日の休み。釉薬に貫入が入るだけです |
| **湯気** | 今日か昨日に手を動かした印。お茶がまだ温かい、ということです |

同じ茶碗はふたつとなく、同じ1年からはいつも同じ茶碗ができます。ひびがひとつもない1年も、良い茶碗です。そのときは「休んでも、いいんです」と添えられます。

## プロフィールに置く

[お試しページ](https://adabana-saki.github.io/git-kintsugi/?lang=ja)が、下の2つを書いてくれます。自分で書く場合：

1. プロフィール用リポジトリ（`自分の名前/自分の名前`）に `.github/workflows/kintsugi.yml` を追加します。

```yaml
name: kintsugi
on:
  schedule: [{ cron: "23 4 * * *" }]
  workflow_dispatch:
  push: { paths: [.github/workflows/kintsugi.yml] }
permissions:
  contents: write
jobs:
  mend:
    runs-on: ubuntu-latest
    steps:
      - uses: adabana-saki/git-kintsugi@v1
        with:
          lang: ja
```

2. `README.md` に次の1行を足します。`YOU` は2か所とも自分の名前にしてください。

```markdown
![金で継いだ、私の1年の茶碗](https://raw.githubusercontent.com/YOU/YOU/kintsugi/kintsugi.svg)
```

茶碗は `kintsugi` という専用のブランチに入るので、履歴は汚れません。JavaScriptも外部フォントも追跡もない、動くSVGです。自分のリポジトリのGitHub Actionが描きます。読むのは公開の活動だけです。

### 設定

| 項目 | 初期値 | 内容 |
|---|---|---|
| `seam` | `14` | 何日静かな日が続いたら茶碗が割れるか（7〜90） |
| `lang` | `en` | `en` か `ja` |
| `name` | ログイン名 | 茶碗の横に書く名前 |
| `glaze` | いちばん使う言語から | `gosu` `kiseto` `celadon` `tetsu` `seihakuji` `kaki` `tenmoku` `murasaki` `shinsha` `shino` `bizen` `ruri` `oribe` `hagi` `namako` |
| `user` | リポジトリの持ち主 | だれの1年を描くか |
| `branch` | `kintsugi` | 絵を置くブランチ。**毎回まるごと置き換わる**ので、ほかに使わない名前にしてください |

## なぜ作ったか

草や連続記録は、1日を2種類にしか分けず、片方を責めます。けれど1年の仕事には、休みが入っています。転職、子ども、病気、試験、夏。金継ぎは、割れた器を漆と金で直して、割れたところをいちばんの見どころにする技です。それを、1年分のコミットでやりました。

自分の1年について本当のことを言っていたら、⭐ を付けてもらえると、ほかの人に届きやすくなります。

## ライセンス

コードは [MIT](LICENSE)。文字の輪郭は、しっぽり明朝と Zen Kaku Gothic New（[SIL Open Font License](licenses)）から作りました。姉妹作：[commitfolk](https://github.com/adabana-saki/commitfolk)、[commit-toybox](https://github.com/adabana-saki/commit-toybox)。
