// ドメイン層で扱う Todo エンティティ。
// HTTP や DB 実装に依存しない、アプリ内で共通の形。
// `title` は生成時に TodoTitle を通して検証された値を前提にする。
export type Todo = {
  id: number;
  title: string;
  createdAt: Date | string;
};
