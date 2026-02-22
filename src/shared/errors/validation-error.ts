// 入力値などの妥当性エラーを表す共通例外。
// app.onError で捕捉し、HTTP 400 として返すために利用する。
export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ValidationError";
  }
}
