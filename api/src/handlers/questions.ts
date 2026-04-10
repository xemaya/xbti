import { Hono } from "hono";
import { QUESTIONS } from "../data/questions";

const app = new Hono();

app.get("/shrimp-bti/questions", (c) => {
  return c.json({
    version: "1.0",
    total: QUESTIONS.length,
    questions: QUESTIONS,
  });
});

export default app;
