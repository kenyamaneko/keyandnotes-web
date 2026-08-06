# keyandnotes-web

Key and Notes のブランドサイト・app-ads.txt・各アプリのプライバシーポリシー・サポートページを配信する Firebase Hosting サイト(プロジェクト: `keyandnotes-web`)。カスタムドメイン `keyandnotes.com` で配信する。

- ブランドトップページ: https://keyandnotes.com/ (準備中の暫定ページ)
- app-ads.txt: https://keyandnotes.com/app-ads.txt(publisher IDは`kenya.m.amaoto@gmail.com`のAdMobアカウント)
- Urahack サポート: https://keyandnotes.com/urahack/
- Urahack Free プライバシーポリシー: https://keyandnotes.com/urahack/free/privacy/
- Urahack Pro プライバシーポリシー: https://keyandnotes.com/urahack/pro/privacy/
- 公開ディレクトリは `public/`。本文は各 `index.html` に直接記述する
- アプリごとに収集情報が異なるため、プライバシーポリシーはアプリ単位のページに分けている(統合ドキュメントにしない)

## デプロイ

```bash
firebase login   # 初回のみ
firebase deploy --only hosting
```

## 更新時の注意

次のいずれかを変更したら、該当ページとストア申告(Play ConsoleのData Safety、App Store Connectのプライバシーラベル)を併せて更新する。

- データを外部送信するSDK(AdMob・Sentry等)の追加・削除・設定変更
- 収集項目や送信条件の変更
- 対象アプリの追加・削除
- 問い合わせ先・運営者名義の変更
- AdMobのpublisher ID変更(`app-ads.txt`)

## 未照合の項目

`app-ads.txt`の内容はAdMobコンソールで発行されたApp ID(`pub-8607674600095262`)から組み立てた標準形式であり、AdMobコンソールの「アプリ広告掲載」画面に表示される行とは未照合。差異があればコンソール側の表示をそのまま採用する。
