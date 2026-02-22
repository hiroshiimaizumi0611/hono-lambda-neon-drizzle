import { desc } from "drizzle-orm";
import type { DatabaseClientProvider } from "../../../infrastructure/db/client.js";
import { todos } from "../../../infrastructure/db/schema.js";
import type { TodoRepository } from "../domain/todo.repository.js";
import type { TodoTitle } from "../domain/todo-title.js";
import { mapTodoRowToEntity } from "./todo.mapper.js";

// TodoRepository の Drizzle 実装。
// domain/application からは `TodoRepository` として利用される。
export class DrizzleTodoRepository implements TodoRepository {
  // DB クライアントは関数で受け取り、必要なタイミングで取得する。
  constructor(private readonly getDb: DatabaseClientProvider) {}

  async listLatest(limit: number) {
    const db = this.getDb();
    // 新しい Todo から順に limit 件取得する。
    const rows = await db.select().from(todos).orderBy(desc(todos.id)).limit(limit);
    return rows.map(mapTodoRowToEntity);
  }

  async create(title: TodoTitle) {
    const db = this.getDb();
    // `returning()` で作成直後の行を受け取る。
    const [row] = await db.insert(todos).values({ title: title.value }).returning();

    if (!row) {
      // 通常は起きない想定だが、念のため異常系を明示する。
      throw new Error("todo creation failed");
    }

    return mapTodoRowToEntity(row);
  }
}
