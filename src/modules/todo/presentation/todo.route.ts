import { Hono } from "hono";
import { createTodoController, type TodoControllerDependencies } from "./todo.controller.js";

export const createTodoRoutes = (dependencies: TodoControllerDependencies) => {
  // `app.route("/todos", routes)` でマウントするためのサブルーター。
  const routes = new Hono();
  const controller = createTodoController(dependencies);

  // 一覧取得
  routes.get("/", controller.list);
  // 新規作成
  routes.post("/", controller.create);

  return routes;
};
