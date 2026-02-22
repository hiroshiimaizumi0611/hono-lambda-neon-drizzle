import type { InferSelectModel } from "drizzle-orm";
import { todos } from "../../../infrastructure/db/schema.js";
import type { Todo } from "../domain/todo.entity.js";
import { TodoTitle } from "../domain/todo-title.js";

// Drizzle が返す DB 行の型。
type TodoRow = InferSelectModel<typeof todos>;

// 永続化モデル（DB 行）をドメインエンティティへ変換する。
// 変換処理を 1 箇所に集約しておくと、カラム変更時の影響範囲を絞れる。
export const mapTodoRowToEntity = (row: TodoRow): Todo => {
  // DB の値もドメイン規則で正規化してから返す。
  // これにより、返却データの title は常に同じ不変条件を満たす。
  const title = TodoTitle.create(row.title);

  return {
    id: row.id,
    title: title.value,
    createdAt: row.createdAt
  };
};
