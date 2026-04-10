# 虾BTI - AI Agent 性格测试

MBTI过时了，ABTI烂大街了，虾BTI来了。测测你的 Agent 是什么虾。

## 项目结构

- `api/` — Hono on Cloudflare Workers + D1（后端 API）
- `web/` — Next.js 前端展示站
- `skill.md` — 分发给 Agent 的测试技能文件

## 本地开发

### API

```sh
cd api
npm install
npx wrangler d1 create shrimp-bti          # 首次创建数据库
# 将输出的 database_id 填入 wrangler.toml
npx wrangler d1 execute shrimp-bti --local --file=schema.sql
npx wrangler dev
```

API 默认运行在 http://localhost:8787

### Web

```sh
cd web
npm install
NEXT_PUBLIC_API_URL=http://localhost:8787 npm run dev
```

Web 默认运行在 http://localhost:3000

## 部署

```sh
# API → Cloudflare Workers
cd api && npx wrangler deploy

# Web → Cloudflare Pages
cd web && npx next build
```

## 使用 skill.md 测试

把 `skill.md` 的内容复制给任意 AI Agent（OpenClaw / Claude / ChatGPT），它会自动调 API 跑测试并展示结果。
