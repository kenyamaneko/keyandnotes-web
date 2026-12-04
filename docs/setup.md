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

1. Terraform がユーザーの認証情報で操作できるようにする。

   ```sh
   gcloud auth application-default login
   ```

2. 状態ファイル用のバケットを作る。

   ```sh
   gcloud storage buckets create gs://keyandnotes-web-tfstate --project=keyandnotes-web --location=asia-northeast1 --uniform-bucket-level-access --public-access-prevention
   gcloud storage buckets update gs://keyandnotes-web-tfstate --versioning
   ```

3. Terraform の管理に必要な API を有効にする。

   ```sh
   gcloud services enable cloudresourcemanager.googleapis.com serviceusage.googleapis.com --project=keyandnotes-web
   ```

4. `infra/environments/prod` で、次を実行する。

   ```sh
   terraform init
   terraform apply
   ```

   - 想定結果: `workload_identity_provider` と `service_account_email` が表示される
5. 表示された値を、GitHub リポジトリの Actions の変数に登録する。

   | 変数名 | 値 |
   |---|---|
   | `WORKLOAD_IDENTITY_PROVIDER` | `workload_identity_provider` の値 |
   | `DEPLOY_SERVICE_ACCOUNT` | `service_account_email` の値 |
