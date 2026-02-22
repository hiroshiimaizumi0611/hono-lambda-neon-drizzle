import { ValidationError } from "../../../shared/errors/validation-error.js";

const MAX_TODO_TITLE_LENGTH = 200;

// Todo タイトルを表す Value Object。
// 生成時に不変条件を検証し、以後は常に妥当な文字列だけを保持する。
export class TodoTitle {
  readonly value: string;

  private constructor(value: string) {
    this.value = value;
  }

  // 外部入力から TodoTitle を生成するファクトリ。
  // 不正値の場合は ValidationError を投げる。
  static create(raw: string | undefined): TodoTitle {
    if (raw === undefined) {
      throw new ValidationError("title is required");
    }

    const normalized = raw.trim();

    if (!normalized) {
      throw new ValidationError("title is required");
    }

    if (normalized.length > MAX_TODO_TITLE_LENGTH) {
      throw new ValidationError(
        `title must be ${MAX_TODO_TITLE_LENGTH} characters or less`
      );
    }

    return new TodoTitle(normalized);
  }
}
