import type { Todo } from "../domain/todo.entity.js";
import type { TodoRepository } from "../domain/todo.repository.js";
import { TodoTitle } from "../domain/todo-title.js";

// use case への入力。
// 将来的に項目が増えても拡張しやすいようオブジェクトで受ける。
export type CreateTodoInput = {
  title?: string;
};

// Todo 作成のユースケース関数型。
export type CreateTodoUseCase = (input: CreateTodoInput) => Promise<Todo>;

export const createCreateTodoUseCase = (repository: TodoRepository): CreateTodoUseCase => {
  return async (input) => {
    // タイトルの不変条件はドメインの Value Object で検証する。
    const title = TodoTitle.create(input.title);

    // 永続化の詳細は repository に委譲する。
    return repository.create(title);
  };
};
