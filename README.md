# Hono + AWS Lambda + Neon + Drizzle + TypeScript Starter

Hono を学びながら、Lambda + Neon + Drizzle を試すための最小構成です。

## 1. セットアップ

```bash
npm install
cp .env.example .env
```

`.env` の `DATABASE_URL` を Neon の接続文字列に置き換えてください。

## 2. Drizzle でテーブル作成

初期 migration は `drizzle/0000_abnormal_randall_flagg.sql` として生成済みです。

```bash
npm run db:push
```

スキーマ変更後に migration を再生成する場合:

```bash
npm run db:generate
```

## 3. ローカル起動

```bash
npm run dev
```

ホットリロードで動かす場合:

```bash
npm run dev:watch
```

- `GET /health`
- `GET /todos`
- `POST /todos`

## 4. テスト

```bash
npm test
```

ウォッチ実行:

```bash
npm run test:watch
```

## 5. 例

```bash
curl http://localhost:3000/health

curl -X POST http://localhost:3000/todos \
  -H "content-type: application/json" \
  -d '{"title":"learn hono"}'

curl http://localhost:3000/todos
```

## 6. Lambda ハンドラ

Lambda のエントリポイントは以下です。

- `dist/lambda.handler`

ビルド:

```bash
npm run build
```

## ディレクトリ構成

```text
src/
  app.ts
  lambda.ts
  local.ts
  infrastructure/
    db/
      client.ts
      schema.ts
  modules/
    todo/
      presentation/
        todo.route.ts
        todo.controller.ts
        todo.dto.ts
      application/
        list-todos.usecase.ts
        create-todo.usecase.ts
      domain/
        todo.entity.ts
        todo-title.ts
        todo.repository.ts
      infrastructure/
        drizzle-todo.repository.ts
        todo.mapper.ts
  shared/
    errors/
      validation-error.ts
    middleware/
      request-logger.ts
tests/
  app.test.ts
  modules/
    todo/
      domain/
        todo-title.test.ts
      application/
        create-todo.usecase.test.ts
        list-todos.usecase.test.ts
      presentation/
        todo.route.test.ts
  shared/
    middleware/
      request-logger.test.ts
drizzle.config.ts
```
