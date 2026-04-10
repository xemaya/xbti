import { Hono } from "hono";
import { listResults } from "../db";

const app = new Hono();

app.get("/shrimp-bti/gallery", (c) => {
  const page = Math.max(1, Number(c.req.query("page")) || 1);
  const size = Math.min(50, Math.max(1, Number(c.req.query("size")) || 20));
  const { total, items } = listResults(page, size);

  return c.json({
    total,
    page,
    size,
    items: items.map((row) => ({
      result_id: row.id,
      agent_name: row.agent_name,
      type_code: row.type_code,
      type_cn: row.type_cn,
      match: row.match_pct,
      created_at: row.created_at,
    })),
  });
});

export default app;
