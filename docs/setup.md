# セットアップ

サイトをローカルでビルドできるようにする。

## 前提条件

- Node.js 22.23.4 以上と npm が使える
- このリポジトリをクローンしてある

## 注意書き

- コマンドがエラーを表示したら、エラーの内容に従って原因を直し、同じコマンドを実行し直す

## ビルド

1. ターミナルで、このリポジトリをクローンしたフォルダに移動する。置き換える値は、クローンしたフォルダの場所である。

   ```sh
   cd {{このリポジトリのフォルダの場所}}
   ```

   - 想定結果: 何も表示されない
2. 依存パッケージを入れる。

   ```sh
   npm ci
   ```

   - 想定結果: エラーなしで終わり、`node_modules` フォルダができる
3. サイトをビルドする。

   ```sh
   npm run build
   ```

   - 想定結果: 最後に `[build] Complete!` と表示され、`dist` フォルダにページの HTML ができる

## 本番へのデプロイ設定 (初回のみ)

main へのマージで本番へ配信するため、GitHub Actions が短命トークンで Google Cloud に認証できるようにする。

共通の操作は [keyandnotes-runbooks](https://github.com/kenyamaneko/keyandnotes-runbooks/blob/main/README.md) の手順書に従う。keyandnotes-runbooks は非公開のリポジトリで、読むには閲覧の権限が要る。手順書の `{{...}}` には、次の表の値を入れる。

| 手順書の値 | このサイトの値 |
|---|---|
| プロジェクト ID | `keyandnotes-web` |
| 状態ファイル用のバケット名 (バケット名) | `keyandnotes-web-tfstate` |
| Terraform のバージョン | 1.9 以上 |
| Terraform のフォルダ | `infra/environments/prod` |

始める前に、`keyandnotes-web` のプロジェクトのオーナーで、GitHub のリポジトリの管理者であることを確かめる。

1. [Google Cloud のプロジェクトの準備](https://github.com/kenyamaneko/keyandnotes-runbooks/blob/main/google-cloud/project.md)の「gcloud のログインと ADC」を行う。
   - 想定結果: `Credentials saved to file:` で始まる行が表示される
2. [Terraform の初回適用と反映](https://github.com/kenyamaneko/keyandnotes-runbooks/blob/main/google-cloud/terraform.md)の「状態ファイル用バケットの作成」の「リポジトリに `bootstrap` のフォルダがないとき」を行う。
   - 想定結果: `Updating gs://keyandnotes-web-tfstate/...` と表示される
3. [Google Cloud のプロジェクトの準備](https://github.com/kenyamaneko/keyandnotes-runbooks/blob/main/google-cloud/project.md)の「API の有効化」を行う。
   - 想定結果: エラーが表示されずに終わる
4. [Terraform の初回適用と反映](https://github.com/kenyamaneko/keyandnotes-runbooks/blob/main/google-cloud/terraform.md)の「init と apply」を行う。
   - 想定結果: `workload_identity_provider` と `service_account_email` が表示される
5. [GitHub の変数とシークレットの登録](https://github.com/kenyamaneko/keyandnotes-runbooks/blob/main/github/actions-settings.md)の「リポジトリの変数の登録」で、`WORKLOAD_IDENTITY_PROVIDER` に出力の `workload_identity_provider` の値を登録する。
   - 想定結果: 変数の一覧に `WORKLOAD_IDENTITY_PROVIDER` が表示される
6. [GitHub の変数とシークレットの登録](https://github.com/kenyamaneko/keyandnotes-runbooks/blob/main/github/actions-settings.md)の「リポジトリの変数の登録」で、`DEPLOY_SERVICE_ACCOUNT` に出力の `service_account_email` の値を登録する。
   - 想定結果: 変数の一覧に `DEPLOY_SERVICE_ACCOUNT` が表示される
