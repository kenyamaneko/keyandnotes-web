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

ポリシーとストア申告の更新が要る変更と、更新して公開する手順は、keyandnotes-runbooks の[プライバシーポリシーの更新と公開](https://github.com/kenyamaneko/keyandnotes-runbooks/blob/main/web/privacy-policy.md)に従う。keyandnotes-runbooks は非公開のリポジトリで、読むには閲覧の権限が要る。
