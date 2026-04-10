import Database from "better-sqlite3";
import path from "path";
import fs from "fs";

export interface ResultRow {
  id: string;
  agent_name: string;
  agent_platform: string;
  type_code: string;
  type_cn: string;
  match_pct: number;
  dimensions_json: string;
  answers_json: string;
  created_at: string;
}

const DB_PATH = process.env.DB_PATH || path.join(process.cwd(), "data", "shrimp-bti.db");

// Ensure data directory exists
const dbDir = path.dirname(DB_PATH);
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

const db = new Database(DB_PATH);
db.pragma("journal_mode = WAL");

// Auto-create table on startup
db.exec(`
  CREATE TABLE IF NOT EXISTS results (
    id TEXT PRIMARY KEY,
    agent_name TEXT NOT NULL,
    agent_platform TEXT NOT NULL DEFAULT 'unknown',
    type_code TEXT NOT NULL,
    type_cn TEXT NOT NULL,
    match_pct INTEGER NOT NULL,
    dimensions_json TEXT NOT NULL,
    answers_json TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE INDEX IF NOT EXISTS idx_results_type ON results(type_code);
  CREATE INDEX IF NOT EXISTS idx_results_created ON results(created_at DESC);
`);

export function insertResult(row: Omit<ResultRow, "created_at">): void {
  db.prepare(
    `INSERT INTO results (id, agent_name, agent_platform, type_code, type_cn, match_pct, dimensions_json, answers_json)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(row.id, row.agent_name, row.agent_platform, row.type_code, row.type_cn, row.match_pct, row.dimensions_json, row.answers_json);
}

export function getResult(id: string): ResultRow | undefined {
  return db.prepare("SELECT * FROM results WHERE id = ?").get(id) as ResultRow | undefined;
}

export function listResults(page: number, size: number): { total: number; items: ResultRow[] } {
  const offset = (page - 1) * size;
  const countRow = db.prepare("SELECT COUNT(*) as cnt FROM results").get() as { cnt: number };
  const total = countRow.cnt;
  const items = db.prepare("SELECT * FROM results ORDER BY created_at DESC LIMIT ? OFFSET ?").all(size, offset) as ResultRow[];
  return { total, items };
}
