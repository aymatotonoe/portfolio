# maya. portfolio

Astro で作成した GitHub Pages 向けの静的サイトです。

## 開発

Windows では `preview-site.bat` をダブルクリックすると、必要に応じて依存関係をインストールし、ローカルサーバーを起動して既定のブラウザでサイトを開きます。サーバーを停止するには、起動したウィンドウで `Ctrl+C` を押します。

Node.js 22.12 以降を用意し、依存関係をインストールします。

```sh
npm install
npm run dev
npm run build
npm run preview
```

ビルド成果物は `dist/` に出力されます。ページの本文は `src/pages/`、サービスと記事の情報は `src/data/content.js`、画像は `public/images/` にあります。

## GitHub Pages

`astro.config.mjs` は `https://aymatotonoe.github.io/portfolio/` 用に設定しています。GitHub のリポジトリ設定で Pages の公開元を GitHub Actions にすると、`main` ブランチへの push でデプロイします。

お問い合わせフォームは入力確認用です。実際の送信先、SNS の URL、記事本文は未設定です。プロフィール写真は参照デザインに含まれる生成画像です。
