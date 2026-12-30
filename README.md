# 株式会社スリーアイカンパニー 公式ホームページ

Ameba Ownd（`three-i-co.amebaownd.com`）からの移行・リニューアル用 Astro 静的サイトです。  
Cloudflare Workers（Static Assets）での公開を前提とした構成になっています。

## 技術スタック

- [Astro 5](https://astro.build/) (`output: 'static'`)
- `@astrojs/sitemap`
- Cloudflare Workers Static Assets (`wrangler.jsonc`)

## コマンド

```bash
npm install
npm run dev
npm run build
npm run preview
```

ビルド成果物は `./dist` に出力されます。

## Cloudflare 公開時の設定

- Build command: `npm run build`
- Build output directory: `dist`
- 公開URL確定後、`astro.config.mjs` の `site` を本番URLに更新してください。
