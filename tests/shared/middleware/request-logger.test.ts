import { Hono } from "hono";
import { afterEach, describe, expect, it, vi } from "vitest";
import { requestLogger } from "../../../src/shared/middleware/request-logger";

// requestLogger middleware のテスト。
// リクエスト 1 回につき 1 ログ出力され、内容に必要情報が含まれることを確認する。
describe("requestLogger", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("Given request logger middleware, When a request is handled, Then method path status and duration are logged", async () => {
    // console.log を spy して、ログ内容をアサートする。
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});

    // Given: requestLogger を適用した Hono アプリ
    const app = new Hono();
    app.use("*", requestLogger);
    app.get("/health", (c) => c.text("ok"));

    // When: クエリ付きで GET /health を呼び出す
    const response = await app.request("http://localhost/health?from=test");

    // Then: 200 応答と 1 回のログ出力が確認できる
    expect(response.status).toBe(200);
    expect(logSpy).toHaveBeenCalledTimes(1);

    const message = String(logSpy.mock.calls[0]?.[0] ?? "");
    expect(message).toContain("GET /health?from=test -> 200");
    expect(message).toContain("ms");
  });
});
