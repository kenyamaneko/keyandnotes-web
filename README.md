# keyandnotes-privacy

Key and Notes が公開する各アプリのプライバシーポリシー・app-ads.txt・サポートページを配信する GitHub Pages サイト。カスタムドメイン `keyandnotes.com`(`CNAME`)で配信する。

- app-ads.txt: https://keyandnotes.com/app-ads.txt
- Urahack サポート: https://keyandnotes.com/urahack/
- Urahack Free プライバシーポリシー: https://keyandnotes.com/urahack/free/privacy/
- Urahack Pro プライバシーポリシー: https://keyandnotes.com/urahack/pro/privacy/
- 本文は各 `index.html` に直接記述する(Jekyll未使用、`.nojekyll`で無効化)
- アプリごとに収集情報が異なるため、プライバシーポリシーはアプリ単位のページに分けている(統合ドキュメントにしない)

## 更新時の注意

次のいずれかを変更したら、該当ページとストア申告(Play ConsoleのData Safety、App Store Connectのプライバシーラベル)を併せて更新する。

- データを外部送信するSDK(AdMob・Sentry等)の追加・削除・設定変更
- 収集項目や送信条件の変更
- 対象アプリの追加・削除
- 問い合わせ先・運営者名義の変更
- AdMobのpublisher ID変更(`app-ads.txt`)

## 未照合の項目

`app-ads.txt`の内容はAndroidManifest/Info.plistで確認したpublisher ID(`pub-9463969788142861`)から組み立てた標準形式であり、AdMobコンソールの「アプリ広告掲載」画面に表示される行とは未照合。差異があればコンソール側の表示をそのまま採用する。
