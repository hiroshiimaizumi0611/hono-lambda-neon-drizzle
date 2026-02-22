import { describe, expect, it, vi } from "vitest";
import { createCreateTodoUseCase } from "../../../../src/modules/todo/application/create-todo.usecase";
import type { TodoRepository } from "../../../../src/modules/todo/domain/todo.repository";
import { TodoTitle } from "../../../../src/modules/todo/domain/todo-title";
import { ValidationError } from "../../../../src/shared/errors/validation-error";

// CreateTodo ユースケースのテスト。
// 目的は「ドメインで検証した値だけを repository へ渡す」ことの保証。
describe("createCreateTodoUseCase", () => {
  it("Given valid title input, When use case is executed, Then repository.create is called with TodoTitle", async () => {
    // repository をモック化して、引数として渡される値を観察する。
    const create = vi.fn(async (title: TodoTitle) => {
      return {
        id: 1,
        title: title.value,
        createdAt: "2026-02-22T00:00:00.000Z"
      };
    });

    const repository: TodoRepository = {
      listLatest: vi.fn(),
      create
    };

    // Given: repository モックを持つ use case
    const useCase = createCreateTodoUseCase(repository);

    // When: 有効タイトルで実行
    const result = await useCase({ title: "  first todo  " });

    // Then: repository には TodoTitle が渡り、正規化後タイトルで結果が返る
    expect(create).toHaveBeenCalledTimes(1);
    const passedTitle = create.mock.calls[0]?.[0];
    expect(passedTitle).toBeInstanceOf(TodoTitle);
    expect(passedTitle?.value).toBe("first todo");
    expect(result.title).toBe("first todo");
  });

  it("Given invalid title input, When use case is executed, Then ValidationError is thrown and repository.create is not called", async () => {
    // Given: repository モック
    const create = vi.fn();

    const repository: TodoRepository = {
      listLatest: vi.fn(),
      create
    };

    const useCase = createCreateTodoUseCase(repository);

    // When/Then: 不正入力時は例外になり、永続化処理は実行されない
    await expect(useCase({ title: "   " })).rejects.toThrowError(ValidationError);
    expect(create).not.toHaveBeenCalled();
  });
});
