import { handle } from "hono/aws-lambda";
import app from "./app.js";

// Hono アプリを AWS Lambda の `handler(event, context)` 形式に変換する。
export const handler = handle(app);
