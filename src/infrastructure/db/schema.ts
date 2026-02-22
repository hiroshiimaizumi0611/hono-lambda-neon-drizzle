import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

// `todos` テーブル定義。
// Drizzle ではこのオブジェクトを通して型安全に SELECT/INSERT できる。
export const todos = pgTable("todos", {
  // 自動採番の主キー。
  id: serial("id").primaryKey(),
  // Todo 本文。必須項目。
  title: text("title").notNull(),
  // 作成日時。DB 側の now() をデフォルト値として使う。
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
});
