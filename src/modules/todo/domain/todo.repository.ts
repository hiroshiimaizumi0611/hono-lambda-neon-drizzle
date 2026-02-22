import type { Todo } from "./todo.entity.js";
import type { TodoTitle } from "./todo-title.js";

// Todo 永続化の抽象インターフェース。
// application 層はこの契約だけに依存し、Drizzle などの実装詳細を知らない。
export interface TodoRepository {
  // 新しい順で Todo を取得する。
  listLatest(limit: number): Promise<Todo[]>;
  // Todo を 1 件作成して返す。
  create(title: TodoTitle): Promise<Todo>;
}
