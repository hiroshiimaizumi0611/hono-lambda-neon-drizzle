import { afterEach, describe, expect, it, vi } from "vitest";
import app from "../src/app";

// `app.ts` の振る舞いを HTTP 経由で確認するテスト。
// ここでは `app.request()` を使って、ルーティングと共通エラーハンドリングを検証する。
describe("app", () => {
  // 各テストで仕込んだ spy を掃除して、次のテストへ影響を残さない。
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("Given root endpoint, When GET / is requested, Then starter metadata is returned", async () => {
    // requestLogger の出力でテストログが汚れないよう抑止する。
    vi.spyOn(console, "log").mockImplementation(() => {});

    // Given: `app.ts` のルートエンドポイント
    // When: GET `/` を呼び出す
    const response = await app.request("http://localhost/");
    const body = await response.json();

    // Then: 期待するメタ情報を 200 で返す
    expect(response.status).toBe(200);
    expect(body).toEqual({
      message: "Hono + Lambda + Neon + Drizzle starter",
      endpoints: ["/health", "/todos"]
    });
  });

  it("Given health endpoint, When GET /health is requested, Then health payload is returned", async () => {
    vi.spyOn(console, "log").mockImplementation(() => {});

    // Given: ヘルスチェックエンドポイント
    // When: GET `/health` を呼び出す
    const response = await app.request("http://localhost/health");
    const body = await response.json();

    // Then: status と timestamp を含む 200 を返す
    expect(response.status).toBe(200);
    expect(body.status).toBe("ok");
    expect(typeof body.now).toBe("string");
  });

  it("Given blank title payload, When POST /todos is requested, Then 400 validation error is returned", async () => {
    vi.spyOn(console, "log").mockImplementation(() => {});
    // バリデーションエラー時は app.onError で console.error が呼ばれるため抑止する。
    vi.spyOn(console, "error").mockImplementation(() => {});

    // Given: title が空白のみの不正入力
    // When: POST `/todos` を呼び出す
    const response = await app.request("http://localhost/todos", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ title: "   " })
    });

    // Then: 400 と ValidationError メッセージを返す
    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ error: "title is required" });
  });

  it("Given invalid limit query, When GET /todos?limit=0 is requested, Then 400 validation error is returned", async () => {
    vi.spyOn(console, "log").mockImplementation(() => {});
    vi.spyOn(console, "error").mockImplementation(() => {});

    // Given: limit=0 (許容範囲外)
    // When: GET `/todos?limit=0` を呼び出す
    const response = await app.request("http://localhost/todos?limit=0");

    // Then: 400 を返し、入力エラー内容を返却する
    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({
      error: "limit must be an integer between 1 and 100"
    });
  });
});
