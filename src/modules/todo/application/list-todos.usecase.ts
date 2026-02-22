import { ValidationError } from "../../../shared/errors/validation-error.js";
import type { Todo } from "../domain/todo.entity.js";
import type { TodoRepository } from "../domain/todo.repository.js";

// 一覧取得ユースケースの入力。
export type ListTodosInput = {
  limit?: number;
};

// 一覧取得ユースケース関数型。
export type ListTodosUseCase = (input?: ListTodosInput) => Promise<Todo[]>;

export const createListTodosUseCase = (repository: TodoRepository): ListTodosUseCase => {
  return async (input = {}) => {
    // 未指定時は 20 件。
    const limit = input.limit ?? 20;

    // 不正な limit はアプリ層で弾く（repository 側へ不正値を渡さない）。
    if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
      throw new ValidationError("limit must be an integer between 1 and 100");
    }

    // 取得順・件数の意味づけは use case で決め、実データ取得は repository に委譲する。
    return repository.listLatest(limit);
  };
};
