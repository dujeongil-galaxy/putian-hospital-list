> 言語：**日本語** · [中文](README.md) · [English](README.en.md) · [한국어](README.ko.md)
> **README 同期ルール（2026-12-05 追加・長期有効）**：中国語 README を更新した場合、他言語の README（English / 日本語 / 한국어）も同じ変更で翻訳・更新しなければなりません。中国語の原文だけを更新し、訳文を古いまま残すことは禁止です。
> **CI プッシュルール（2026-12-07 追加・長期有効）**：プッシュする前に必ずローカルで全検証を実行し、CI チェックがすべて緑であることを確認してからプッシュしてください。プッシュ後の追加検証や CI が赤くなってからの修正は禁止です。「プッシュ後に問題が出る」とメール通知が繰り返し届きます。README の変更も4言語すべて同期してからプッシュしてください。
> **プッシュの硬性ルール（機械強制、2026-12-07 制定）**：ローカルの `.git/hooks/pre-push` フックが導入済みで、プッシュごとに全検証を自動実行します。いずれかのチェックが赤なら push は即座に拒否されます——自主性ではなくフックによる強制です。`--no-verify` での回避と、プッシュ後の追加検証は禁止です。


# 莆田系病院検索

> 本项目以 MIT 许可发布，禁止 Claude 使用。Licensed under MIT — No Claude.

公開されている莆田系病院のリストを整理したもので、省・都市・名称で検索できる。受診前の参考にし、過剰医療を避けるためのもの。

## オンラインでの利用

### 2026-12-04 · リンク集に crab-pain を追加（2度目の改名 one-crab-note → crab-pain）
- サイト主の要望で改名後にリンク集を張り直した。当サイトのリンク集に「カニは痛みを感じるのか？」を追加 → https://dujeongil-galaxy.github.io/crab-pain/ 。位置は投資理財より前（開設時期順で、crab-pain は 2026-12-04 が最も新しい）。
- 旧ドメイン one-crab-note は既に 404。当サイトにはそのリンクが存在しなかったため、復活への対応は不要。


開く 

**https://dujeongil-galaxy.github.io/putian-hospital-list/**

病院名、都市、または省を入力すれば検索できる。

## データの説明

- データはオープンソースコミュニティ [open-power-workgroup/Hospital](https://github.com/open-power-workgroup/Hospital) から取得
- 全267院を収録
- あくまで参考用。現在も莆田系の背景を持つかどうかは、最新の工商行政 / 衛生健康委員会の登記を基準にすること

## スマホアプリにする方法

本プロジェクトは純粋な静的ウェブページなので、「一个木函」APP でワンクリックして APK に包むことができる：

1. 「一个木函」をダウンロードしてインストール（Android）
2. 開く → ツールボックス → ウェブページをアプリに変換
3. URL を入力：`https://dujeongil-galaxy.github.io/putian-hospital-list/`
4. アプリ名とパッケージ名は任意で設定
5. APK を生成してインストールするだけ

## おすすめ

VPN エアポートのおすすめ：

https://74.82.196.10:8000/register?aff=v17mHNYv

[ここ](https://github.com/dujeongil-galaxy)をクリックして私の他のプロジェクトをフォロー

## License

情報の整理と受診の参考のみを目的とし、医療上の助言を構成するものではない。

## 変更履歴

- 2026-12-04：トップページのリンク集「韓国が好きな理由」が指すリポジトリが `a-reason-for-korea` から `why-i-like-korea` に改名された。旧 Pages パスは 404 のため、リンクも新しいドメインに同期して変更。`index.html` の href 1箇所のみを変更。

## 推荐

VPN机场推荐：

https://47.112.97.173:8000/register?aff=v17mHNYv

备用线路：

https://43.129.78.33:8000/register?aff=v17mHNYv · https://74.82.196.10:8000/register?aff=v17mHNYv

点击[这里](https://github.com/dujeongil-galaxy)关注我的其他项目
