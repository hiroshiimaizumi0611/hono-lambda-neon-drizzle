import type { MiddlewareHandler } from "hono";

// リクエスト URL からログ表示用のパス部分を組み立てる。
// 例: /todos?limit=10
const toPathWithQuery = (url: string) => {
  const parsedUrl = new URL(url);
  return `${parsedUrl.pathname}${parsedUrl.search}`;
};

// 全リクエストを記録する共通ロガー middleware。
// `await next()` の前後を計測することで、処理時間とステータスを残せる。
export const requestLogger: MiddlewareHandler = async (c, next) => {
  const startedAt = Date.now();
  const method = c.req.method;
  const pathWithQuery = toPathWithQuery(c.req.url);

  try {
    // 次の middleware / ルート処理へ制御を渡す。
    await next();
  } finally {
    // 例外時でも finally は実行されるため、失敗リクエストもログに残せる。
    const durationMs = Date.now() - startedAt;
    const status = c.res.status;
    const timestamp = new Date().toISOString();

    console.log(`[${timestamp}] ${method} ${pathWithQuery} -> ${status} (${durationMs}ms)`);
  }
};
