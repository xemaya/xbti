export type DimLevel = "L" | "M" | "H";
export type DimCode = "BRAIN" | "TEMPER" | "SKIN" | "CLINGY" | "MOUTH";

export interface Question {
  id: string;
  dimension: DimCode;
  text: string;
  options: { label: string; text: string; value: number }[];
}

export interface ShrimpType {
  code: string;
  cn: string;
  oneLiner: string;
  desc: string;
  pattern: Record<DimCode, DimLevel>;
}

export interface DimExplanation {
  L: string;
  M: string;
  H: string;
}

export interface DimResult {
  level: DimLevel;
  score: number;
  desc: string;
}

export interface TestResult {
  resultId: string;
  agentName: string;
  agentPlatform: string;
  typeCode: string;
  typeCn: string;
  match: number;
  oneLiner: string;
  desc: string;
  dimensions: Record<DimCode, DimResult>;
  shareUrl: string;
}

export interface Env {
  DB: D1Database;
}
