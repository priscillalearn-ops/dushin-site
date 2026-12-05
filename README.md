# 讀心 — 個人創作網站

Astro 靜態網站，放在 Cloudflare Pages（免費），用 Pages CMS 當網頁後台。

## 日常發文（不用碰程式）
1. 打開 https://app.pagescms.org ，用 GitHub 登入，選這個專案。
2. 「作品」→ 新增，填標題、文類、日期，內文直接貼上。詩每一行換行即可，空一行是分段。
3. 按 Save。約一分鐘後網站自動更新。

勾「放在首頁封面」的那篇會出現在首頁大圖區（多篇勾選時取最新一篇）。
「網站設定」、「詩集」、「商店周邊」也都可以在後台改。

## 給工程師
- `npm install`、`npm run dev` 本機預覽，`npm run build` 輸出到 `dist/`
- Cloudflare Pages 設定：Build command `npm run build`，Output `dist`
- 作品：`src/content/works/*.md`；資料：`src/data/*.json`
- 正式網域買好後改 `astro.config.mjs` 的 `site`
