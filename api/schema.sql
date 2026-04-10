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
