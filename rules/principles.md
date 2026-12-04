> NOTE: このファイルは原則として人間が運用する。例外的に許可があった場合のみClaude Codeが修正しても良い。

# keyandnotes-web 固有ルール (overlay)

## [keyandnotes-web] デプロイ

- デプロイ戦略は keyandnotes-rules の Merge → Prod に従う
- main へのマージで、Firebase Hosting の本番へ自動デプロイする

## [keyandnotes-web] バージョニング

- タグは使わない。main へのマージが本番反映の起点である

## [keyandnotes-web] ブランチ保護 (GitHub Rulesets)

- main へのマージに必要なステータスチェック: build (ビルドの成功)

## [keyandnotes-web] 画面の大きさ

- 最も多く使われると想定する画面の大きさ: スマートフォンの画面幅

## [keyandnotes-web] ポート番号

- 開発マシンで開発用サーバーが待ち受けるポート番号の範囲: 4321 から 4330 まで
