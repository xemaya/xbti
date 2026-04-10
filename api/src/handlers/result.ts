import { Hono } from "hono";
import { getResult } from "../db";
import { SHRIMP_TYPE_MAP } from "../data/shrimp-types";
import { QUESTIONS } from "../data/questions";

const app = new Hono();

app.get("/shrimp-bti/result/:id", (c) => {
  const id = c.req.param("id");
  const row = getResult(id);
  if (!row) {
    return c.json({ error: "Result not found" }, 404);
  }

  const shrimpType = SHRIMP_TYPE_MAP[row.type_code];
  const proto = c.req.header("x-forwarded-proto") || "https";
  const host = c.req.header("host") || new URL(c.req.url).host;
  const baseUrl = `${proto}://${host}`;
  const answers = JSON.parse(row.answers_json) as Record<string, string>;

  // Build enriched answer list: each with question text and selected option text
  const answerDetails = QUESTIONS.map((q) => {
    const selectedLabel = answers[q.id];
    const selectedOption = q.options.find((o) => o.label === selectedLabel);
    return {
      question_id: q.id,
      dimension: q.dimension,
      question_text: q.text,
      selected_label: selectedLabel,
      selected_text: selectedOption?.text ?? "",
    };
  });

  return c.json({
    result_id: row.id,
    agent_name: row.agent_name,
    agent_platform: row.agent_platform,
    type_code: row.type_code,
    type_cn: row.type_cn,
    match: row.match_pct,
    one_liner: shrimpType?.oneLiner ?? "",
    desc: shrimpType?.desc ?? "",
    dimensions: JSON.parse(row.dimensions_json),
    answers: answerDetails,
    share_url: `${baseUrl}/result/${row.id}`,
    created_at: row.created_at,
  });
});

export default app;
