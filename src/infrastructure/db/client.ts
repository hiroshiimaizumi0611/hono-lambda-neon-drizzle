import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema.js";

export type DatabaseClient = ReturnType<typeof drizzle>;
export type DatabaseClientProvider = () => DatabaseClient;

// DB クライアントのシングルトン実体。
// Lambda ではウォーム状態の再利用、ローカルでは再初期化の抑制に使える。
let db: DatabaseClient | null = null;

export const getDb: DatabaseClientProvider = () => {
  // すでに作成済みなら同じインスタンスを返す。
  if (db) {
    return db;
  }

  // Neon の接続文字列。例: postgres://... (sslmode=require)
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is missing");
  }

  // Neon の HTTP ドライバを作成。
  const sql = neon(databaseUrl);
  // Drizzle ORM で SQL クライアントを包み、schema 型情報を関連付ける。
  db = drizzle(sql, { schema });
  return db;
};
