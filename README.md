# keyandnotes-web

Key and Notes のブランドサイトと、製品ページ (Urahack・mimipi)・プライバシーポリシー・app-ads.txt を配信する Firebase Hosting サイト (プロジェクト: `keyandnotes-web`)。カスタムドメイン `keyandnotes.com` で配信する。

- Urahack の製品ページ: https://keyandnotes.com/urahack/
- mimipi の製品ページ: https://keyandnotes.com/mimipi/
- プライバシーポリシー: https://keyandnotes.com/privacy/ (アプリごとの節に分け、Urahack は `#urahack` で開く。mimipi の節は `#mimipi` として追加する)
- 旧 URL の `/urahack/privacy/`・`/urahack/free/privacy/`・`/urahack/pro/privacy/` は、`/privacy/#urahack` へ転送する
- app-ads.txt: https://keyandnotes.com/app-ads.txt (AdMob のクローラーが、ストアに登録した開発者のウェブサイトのドメイン直下で確認する)

## ドキュメント

| ドキュメント | 内容 |
|---|---|
| [セットアップ](docs/setup.md) | 開発環境の準備とビルドの手順 |

## プライバシーポリシーの更新

次のいずれかを変更したら、プライバシーポリシーのページと、ストア申告 (Play Console のデータ セーフティ、App Store Connect のプライバシーの回答) を併せて更新する。

- データを外部送信する SDK (AdMob・RevenueCat・Sentry など) の追加・削除・設定変更
- 収集項目や送信条件の変更
- 対象アプリの追加・削除
- 問い合わせ先・運営者名義の変更
- AdMob の publisher ID の変更 (app-ads.txt も更新する)
