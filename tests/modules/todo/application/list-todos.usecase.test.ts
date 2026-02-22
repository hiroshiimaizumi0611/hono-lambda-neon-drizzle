import { describe, expect, it, vi } from "vitest";
import { createListTodosUseCase } from "../../../../src/modules/todo/application/list-todos.usecase";
import type { TodoRepository } from "../../../../src/modules/todo/domain/todo.repository";
import { ValidationError } from "../../../../src/shared/errors/validation-error";

// ListTodos ユースケースの入力検証テスト。
// `limit` の既定値・正常値・異常値それぞれの挙動を確認する。
describe("createListTodosUseCase", () => {
  it("Given no limit input, When use case is executed, Then repository.listLatest is called with default 20", async () => {
    // Given: repository モック
    const listLatest = vi.fn(async () => []);
    const repository: TodoRepository = {
      listLatest,
      create: vi.fn()
    };

    // When: limit 未指定で実行
    const useCase = createListTodosUseCase(repository);
    await useCase();

    // Then: 既定値 20 で呼ばれる
    expect(listLatest).toHaveBeenCalledTimes(1);
    expect(listLatest).toHaveBeenCalledWith(20);
  });

  it("Given valid limit input, When use case is executed, Then repository.listLatest is called with provided limit", async () => {
    // Given: repository モック
    const listLatest = vi.fn(async () => []);
    const repository: TodoRepository = {
      listLatest,
      create: vi.fn()
    };

    // When: 有効な limit=5 を指定して実行
    const useCase = createListTodosUseCase(repository);
    await useCase({ limit: 5 });

    // Then: 指定値 5 がそのまま渡る
    expect(listLatest).toHaveBeenCalledWith(5);
  });

  it("Given invalid limit input, When use case is executed, Then ValidationError is thrown and repository.listLatest is not called", async () => {
    // Given: repository モック
    const listLatest = vi.fn(async () => []);
    const repository: TodoRepository = {
      listLatest,
      create: vi.fn()
    };

    const useCase = createListTodosUseCase(repository);

    // When/Then: 複数の不正値を渡しても常に ValidationError
    await expect(useCase({ limit: 0 })).rejects.toThrowError(ValidationError);
    await expect(useCase({ limit: 101 })).rejects.toThrowError(ValidationError);
    await expect(useCase({ limit: Number.NaN })).rejects.toThrowError(ValidationError);
    await expect(useCase({ limit: 1.2 })).rejects.toThrowError(ValidationError);

    // Then: 永続化処理は呼ばれない
    expect(listLatest).not.toHaveBeenCalled();
  });
});
