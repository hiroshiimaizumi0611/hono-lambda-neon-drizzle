import { Hono } from "hono";
import { describe, expect, it, vi } from "vitest";
import { createTodoRoutes } from "../../../../src/modules/todo/presentation/todo.route";

// presentation(route/controller) 層のテスト。
// HTTP 入力を use case 入力へ正しく変換しているかを確認する。
describe("todo routes", () => {
  it("Given limit query on GET /todos, When route handles request, Then normalized limit is forwarded to listTodosUseCase", async () => {
    // Given: use case モックと Todo ルート
    const listTodosUseCase = vi.fn(async () => [
      { id: 1, title: "learn hono", createdAt: "2026-02-22T00:00:00.000Z" }
    ]);
    const createTodoUseCase = vi.fn(async () => {
      return { id: 2, title: "unused", createdAt: "2026-02-22T00:00:00.000Z" };
    });

    const app = new Hono();
    app.route("/todos", createTodoRoutes({ listTodosUseCase, createTodoUseCase }));

    // When: limit クエリ付きで GET /todos を呼び出す
    const response = await app.request("http://localhost/todos?limit=3");

    // Then: status 200 かつ use case に { limit: 3 } が渡る
    expect(response.status).toBe(200);
    expect(listTodosUseCase).toHaveBeenCalledWith({ limit: 3 });
    expect(await response.json()).toEqual([
      { id: 1, title: "learn hono", createdAt: "2026-02-22T00:00:00.000Z" }
    ]);
  });

  it("Given title payload on POST /todos, When route handles request, Then payload is forwarded to createTodoUseCase and 201 is returned", async () => {
    // Given: use case モックと Todo ルート
    const listTodosUseCase = vi.fn(async () => []);
    const createTodoUseCase = vi.fn(async ({ title }: { title?: string }) => {
      return { id: 3, title: title ?? "", createdAt: "2026-02-22T00:00:00.000Z" };
    });

    const app = new Hono();
    app.route("/todos", createTodoRoutes({ listTodosUseCase, createTodoUseCase }));

    // When: title 付きで POST /todos を呼び出す
    const response = await app.request("http://localhost/todos", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ title: "write tests" })
    });

    // Then: 201 かつ use case に入力が渡される
    expect(response.status).toBe(201);
    expect(createTodoUseCase).toHaveBeenCalledWith({ title: "write tests" });
    expect(await response.json()).toEqual({
      id: 3,
      title: "write tests",
      createdAt: "2026-02-22T00:00:00.000Z"
    });
  });
});
