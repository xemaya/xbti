import { Hono } from "hono";
import { cors } from "hono/cors";
import { serve } from "@hono/node-server";
import questions from "./handlers/questions";
import submit from "./handlers/submit";
import result from "./handlers/result";
import gallery from "./handlers/gallery";

const app = new Hono();

app.use("/*", cors());

app.route("/", questions);
app.route("/", submit);
app.route("/", result);
app.route("/", gallery);

app.get("/", (c) => c.json({ name: "shrimp-bti-api", version: "1.0" }));

const port = Number(process.env.PORT) || 3001;
console.log(`🦐 shrimp-bti-api running on http://0.0.0.0:${port}`);
serve({ fetch: app.fetch, port });

export default app;
