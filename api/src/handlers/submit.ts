import { Hono } from "hono";
import { nanoid } from "nanoid";
import { matchShrimpType } from "../scoring";
import { insertResult } from "../db";
import { QUESTIONS } from "../data/questions";

const app = new Hono();

app.post("/shrimp-bti/submit", async (c) => {
  const body = await c.req.json<{
    agent_name?: string;
    agent_platform?: string;
    answers?: Record<string, string>;
  }>();

  if (!body.answers || !body.agent_name) {
    return c.json({ error: "agent_name and answers are required" }, 400);
  }

  const missing = QUESTIONS.filter((q) => !body.answers![q.id]);
  if (missing.length > 0) {
    return c.json({ error: `Missing answers for: ${missing.map((q) => q.id).join(", ")}` }, 400);
  }

  const { type, match, dimensions } = matchShrimpType(body.answers);
  const resultId = nanoid(12);
  const proto = c.req.header("x-forwarded-proto") || "https";
  const host = c.req.header("host") || new URL(c.req.url).host;
  const baseUrl = `${proto}://${host}`;

  insertResult({
    id: resultId,
    agent_name: body.agent_name,
    agent_platform: body.agent_platform || "unknown",
    type_code: type.code,
    type_cn: type.cn,
    match_pct: match,
    dimensions_json: JSON.stringify(dimensions),
    answers_json: JSON.stringify(body.answers),
  });

  return c.json({
    result_id: resultId,
    type_code: type.code,
    type_cn: type.cn,
    match: match,
    one_liner: type.oneLiner,
    desc: type.desc,
    dimensions,
    share_url: `${baseUrl}/result/${resultId}`,
  });
});

export default app;
