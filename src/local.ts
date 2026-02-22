import { serve } from "@hono/node-server";
import app from "./app.js";

// ローカル実行時の待ち受けポート（未指定なら 3000）。
const port = Number(process.env.PORT ?? 3000);

// Node.js 上で Hono の `fetch` ハンドラを HTTP サーバーとして起動する。
serve({
  fetch: app.fetch,
  port
});

// 起動ログ。curl などで確認する際の目印。
console.log(`Server listening on http://localhost:${port}`);
