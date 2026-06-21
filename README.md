# 沐爪宠物洗护

基于 Next.js App Router、TypeScript、Prisma 和 PostgreSQL 的宠物洗护品牌网站。

## 本地运行

要求 Node.js 20.9 或更高版本，并准备一个 PostgreSQL 数据库。

```bash
npm install
cp .env.example .env
npm run prisma:migrate
npm run dev
```

打开 `http://localhost:3000`。

## 环境变量

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?schema=public"
```

## 数据库与预约

- `POST /api/bookings` 创建预约。
- Prisma schema 位于 `prisma/schema.prisma`。
- 初始 migration 已提交到 `prisma/migrations/`。
- 本项目不提供预约查询或管理后台。

## Vercel 部署

1. 在 Vercel 项目中配置 `DATABASE_URL`。
2. 在连接的 PostgreSQL 数据库上执行 `npx prisma migrate deploy`。
3. 使用默认构建命令 `npm run build` 部署。

建议使用支持连接池的 PostgreSQL 地址，避免 Serverless 环境出现连接数耗尽。

## 校验命令

```bash
npm run lint
npm run typecheck
npm run build
```
