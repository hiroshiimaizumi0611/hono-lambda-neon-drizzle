import type { Context } from "hono";
import type { CreateTodoUseCase } from "../application/create-todo.usecase.js";
import type { ListTodosUseCase } from "../application/list-todos.usecase.js";
import type { CreateTodoRequest, TodoResponse } from "./todo.dto.js";

// Controller が利用する use case 群。
// HTTP とビジネスロジックを分離するため、具体実装ではなく関数型で受け取る。
export type TodoControllerDependencies = {
  listTodosUseCase: ListTodosUseCase;
  createTodoUseCase: CreateTodoUseCase;
};

// `?limit=20` のようなクエリを number に正規化する。
// 未指定時は既定値 20 を返す。
const normalizeLimit = (value: string | undefined) => {
  if (!value) {
    return 20;
  }

  return Number(value);
};

export const createTodoController = (dependencies: TodoControllerDependencies) => {
  // GET /todos
  // HTTP 層の入力（query）を use case の入力に変換して呼び出す。
  const list = async (c: Context) => {
    const limit = normalizeLimit(c.req.query("limit"));
    const todos = await dependencies.listTodosUseCase({ limit });
    return c.json<TodoResponse[]>(todos);
  };

  // POST /todos
  // リクエスト JSON を受け取って use case へ渡し、作成結果を 201 で返す。
  const create = async (c: Context) => {
    const body = await c.req.json<CreateTodoRequest>();
    const todo = await dependencies.createTodoUseCase({ title: body.title });
    return c.json<TodoResponse>(todo, 201);
  };

  // route 側で使いやすいよう、ハンドラをまとめて返す。
  return {
    list,
    create
  };
};
