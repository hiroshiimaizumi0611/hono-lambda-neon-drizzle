import type { Todo } from "../domain/todo.entity.js";

// `POST /todos` で受け取るリクエストボディ。
// ドメインバリデーションは Value Object(TodoTitle) 側で行うため、
// ここでは HTTP 入力の形だけ定義する。
export type CreateTodoRequest = {
  title?: string;
};

// API レスポンスとして返す Todo の形。
// domain の `Todo` をベースに、HTTP で返す項目だけを明示している。
export type TodoResponse = {
  id: Todo["id"];
  title: Todo["title"];
  createdAt: Todo["createdAt"];
};
