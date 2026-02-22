// `.env` を読み込んで `process.env` から環境変数を使えるようにする。
import "dotenv/config";
import { Hono } from "hono";
import { getDb } from "./infrastructure/db/client.js";
import { createCreateTodoUseCase } from "./modules/todo/application/create-todo.usecase.js";
import { createListTodosUseCase } from "./modules/todo/application/list-todos.usecase.js";
import { DrizzleTodoRepository } from "./modules/todo/infrastructure/drizzle-todo.repository.js";
import { createTodoRoutes } from "./modules/todo/presentation/todo.route.js";
import { ValidationError } from "./shared/errors/validation-error.js";
import { requestLogger } from "./shared/middleware/request-logger.js";

// Hono アプリ本体。ここに機能モジュールを組み合わせる。
const app = new Hono();

// すべてのリクエストを記録するロギング middleware。
app.use("*", requestLogger);

// 依存関係の組み立て（Composition Root）。
const todoRepository = new DrizzleTodoRepository(getDb);
const listTodosUseCase = createListTodosUseCase(todoRepository);
const createTodoUseCase = createCreateTodoUseCase(todoRepository);

// ルート内で throw された例外をまとめて処理する共通ハンドラ。
app.onError((err, c) => {
  // 開発中に原因を追えるよう、サーバーログへ出力する。
  console.error(err);

  if (err instanceof ValidationError) {
    return c.json({ error: err.message }, 400);
  }

  // 想定外エラーは 500 として返す。
  return c.json({ error: err.message }, 500);
});

// 動作確認用のトップページ。
app.get("/", (c) => {
  return c.json({
    message: "Hono + Lambda + Neon + Drizzle starter",
    endpoints: ["/health", "/todos"]
  });
});

// ヘルスチェック用エンドポイント。DB に依存せず生存確認できる。
app.get("/health", (c) => {
  return c.json({ status: "ok", now: new Date().toISOString() });
});

// `/todos` 配下のルーティングを todo モジュールへ委譲する。
app.route(
  "/todos",
  createTodoRoutes({
    listTodosUseCase,
    createTodoUseCase
  })
);

export default app;
