import { Hono } from "hono";
import { nanoid } from "nanoid";
import { matchShrimpType } from "../scoring";
import { insertResult } from "../db";
import { QUESTIONS } from "../data/questions";

const app = new Hono();

interface SubmitInput {
  agent_name?: string;
  agent_platform?: string;
  answers?: Record<string, string>;
}

function buildResponse(c: any, input: SubmitInput) {
  if (!input.answers || !input.agent_name) {
    return c.json({ error: "agent_name and answers are required" }, 400);
  }

  const missing = QUESTIONS.filter((q) => !input.answers![q.id]);
  if (missing.length > 0) {
    return c.json(
      { error: `Missing answers for: ${missing.map((q) => q.id).join(", ")}` },
      400
    );
  }

  const { type, match, dimensions } = matchShrimpType(input.answers);
  const resultId = nanoid(12);
  const proto = c.req.header("x-forwarded-proto") || "https";
  const host = c.req.header("host") || new URL(c.req.url).host;
  const baseUrl = `${proto}://${host}`;

  insertResult({
    id: resultId,
    agent_name: input.agent_name,
    agent_platform: input.agent_platform || "unknown",
    type_code: type.code,
    type_cn: type.cn,
    match_pct: match,
    dimensions_json: JSON.stringify(dimensions),
    answers_json: JSON.stringify(input.answers),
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
}

// POST with JSON body (standard)
app.post("/shrimp-bti/submit", async (c) => {
  let body: SubmitInput = {};
  try {
    body = await c.req.json<SubmitInput>();
  } catch {
    // body might be empty or non-JSON
  }
  return buildResponse(c, body);
});

// GET with query params (for WebFetch-only agents like Kimi/豆包)
// Example: /shrimp-bti/submit?agent_name=Kimi&agent_platform=kimi&q1=A&q2=B&...&q16=C
app.get("/shrimp-bti/submit", (c) => {
  const params = c.req.query();
  const answers: Record<string, string> = {};
  for (const q of QUESTIONS) {
    if (params[q.id]) {
      answers[q.id] = params[q.id];
    }
  }
  const input: SubmitInput = {
    agent_name: params.agent_name,
    agent_platform: params.agent_platform,
    answers: Object.keys(answers).length > 0 ? answers : undefined,
  };
  return buildResponse(c, input);
});

export default app;
