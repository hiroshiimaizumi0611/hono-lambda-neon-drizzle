import { describe, expect, it } from "vitest";
import { ValidationError } from "../../../../src/shared/errors/validation-error";
import { TodoTitle } from "../../../../src/modules/todo/domain/todo-title";

// ドメイン Value Object `TodoTitle` の不変条件テスト。
// タイトル生成時に正規化・バリデーションが一貫して行われることを担保する。
describe("TodoTitle", () => {
  it("Given title with surrounding spaces, When TodoTitle is created, Then value is trimmed", () => {
    // Given: 前後に空白を含む入力
    // When: TodoTitle を生成する
    const title = TodoTitle.create("  learn hono  ");

    // Then: 空白が除去された値を保持する
    expect(title.value).toBe("learn hono");
  });

  it("Given undefined title, When TodoTitle is created, Then ValidationError is thrown", () => {
    // Given/When/Then: 必須入力欠落は ValidationError
    expect(() => TodoTitle.create(undefined)).toThrowError(ValidationError);
    expect(() => TodoTitle.create(undefined)).toThrowError("title is required");
  });

  it("Given blank title, When TodoTitle is created, Then ValidationError is thrown", () => {
    // Given/When/Then: 空白のみ入力は未入力として扱う
    expect(() => TodoTitle.create("   ")).toThrowError(ValidationError);
    expect(() => TodoTitle.create("   ")).toThrowError("title is required");
  });

  it("Given title longer than 200 chars, When TodoTitle is created, Then ValidationError is thrown", () => {
    // Given: 上限超過文字列
    const tooLong = "a".repeat(201);

    // When/Then: 生成時に ValidationError で拒否される
    expect(() => TodoTitle.create(tooLong)).toThrowError(ValidationError);
    expect(() => TodoTitle.create(tooLong)).toThrowError(
      "title must be 200 characters or less"
    );
  });
});
