import type { DimCode, DimLevel, DimResult } from "./types";
import { QUESTIONS } from "./data/questions";
import { SHRIMP_TYPES, SHRIMP_TYPE_MAP } from "./data/shrimp-types";
import { DIM_EXPLANATIONS, DIMENSION_ORDER } from "./data/dimensions";

const LEVEL_NUM: Record<DimLevel, number> = { L: 1, M: 2, H: 3 };

export function scoreToDimLevel(score: number, questionCount: number): DimLevel {
  if (questionCount === 4) {
    if (score <= 5) return "L";
    if (score <= 8) return "M";
    return "H";
  }
  if (score <= 4) return "L";
  if (score <= 6) return "M";
  return "H";
}

export function computeDimScores(
  answers: Record<string, string>
): Record<DimCode, DimResult> {
  const scores: Record<string, number> = {};
  const counts: Record<string, number> = {};

  for (const dim of DIMENSION_ORDER) {
    scores[dim] = 0;
    counts[dim] = 0;
  }

  for (const q of QUESTIONS) {
    const chosen = answers[q.id];
    if (!chosen) continue;
    const option = q.options.find((o) => o.label === chosen);
    if (!option) continue;
    scores[q.dimension] += option.value;
    counts[q.dimension] += 1;
  }

  const result: Record<string, DimResult> = {};
  for (const dim of DIMENSION_ORDER) {
    const level = scoreToDimLevel(scores[dim], counts[dim]);
    result[dim] = {
      level,
      score: scores[dim],
      desc: DIM_EXPLANATIONS[dim as DimCode][level],
    };
  }

  return result as Record<DimCode, DimResult>;
}

export function matchShrimpType(answers: Record<string, string>): {
  type: (typeof SHRIMP_TYPES)[number];
  match: number;
  dimensions: Record<DimCode, DimResult>;
} {
  const dimensions = computeDimScores(answers);
  const userVector = DIMENSION_ORDER.map(
    (dim) => LEVEL_NUM[dimensions[dim].level]
  );

  const ranked = SHRIMP_TYPES.map((shrimpType) => {
    const typeVector = DIMENSION_ORDER.map(
      (dim) => LEVEL_NUM[shrimpType.pattern[dim]]
    );
    let distance = 0;
    for (let i = 0; i < userVector.length; i++) {
      distance += Math.abs(userVector[i] - typeVector[i]);
    }
    const match = Math.max(0, Math.round((1 - distance / 10) * 100));
    return { shrimpType, distance, match };
  }).sort((a, b) => a.distance - b.distance);

  const best = ranked[0];

  if (best.match < 50) {
    return {
      type: SHRIMP_TYPE_MAP["JOKER-SHRIMP"],
      match: best.match,
      dimensions,
    };
  }

  return {
    type: best.shrimpType,
    match: best.match,
    dimensions,
  };
}
