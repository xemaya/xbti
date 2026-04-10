import { describe, it, expect } from "vitest";
import { computeDimScores, scoreToDimLevel, matchShrimpType } from "../src/scoring";
import { QUESTIONS } from "../src/data/questions";

describe("scoreToDimLevel", () => {
  it("returns L for low scores (3-question dim)", () => {
    expect(scoreToDimLevel(3, 3)).toBe("L");
    expect(scoreToDimLevel(4, 3)).toBe("L");
  });
  it("returns M for mid scores (3-question dim)", () => {
    expect(scoreToDimLevel(5, 3)).toBe("M");
    expect(scoreToDimLevel(6, 3)).toBe("M");
  });
  it("returns H for high scores (3-question dim)", () => {
    expect(scoreToDimLevel(7, 3)).toBe("H");
    expect(scoreToDimLevel(9, 3)).toBe("H");
  });
  it("returns L for low scores (4-question dim)", () => {
    expect(scoreToDimLevel(4, 4)).toBe("L");
    expect(scoreToDimLevel(5, 4)).toBe("L");
  });
  it("returns M for mid scores (4-question dim)", () => {
    expect(scoreToDimLevel(6, 4)).toBe("M");
    expect(scoreToDimLevel(8, 4)).toBe("M");
  });
  it("returns H for high scores (4-question dim)", () => {
    expect(scoreToDimLevel(9, 4)).toBe("H");
    expect(scoreToDimLevel(12, 4)).toBe("H");
  });
});

describe("computeDimScores", () => {
  it("sums scores per dimension from answers", () => {
    const answers: Record<string, string> = {};
    QUESTIONS.forEach((q) => { answers[q.id] = "A"; });
    const result = computeDimScores(answers);
    expect(result.BRAIN.score).toBe(3);
    expect(result.BRAIN.level).toBe("L");
    expect(result.MOUTH.score).toBe(4);
    expect(result.MOUTH.level).toBe("L");
  });

  it("computes H levels for all-C answers", () => {
    const answers: Record<string, string> = {};
    QUESTIONS.forEach((q) => { answers[q.id] = "C"; });
    const result = computeDimScores(answers);
    expect(result.BRAIN.level).toBe("H");
    expect(result.MOUTH.level).toBe("H");
  });
});

describe("matchShrimpType", () => {
  it("returns best matching type with match percentage", () => {
    const answers: Record<string, string> = {};
    QUESTIONS.forEach((q) => { answers[q.id] = "A"; });
    const result = matchShrimpType(answers);
    expect(result.type).toBeDefined();
    expect(result.type.code).toBeTruthy();
    expect(result.match).toBeGreaterThan(0);
    expect(result.match).toBeLessThanOrEqual(100);
  });

  it("returns dimensions with levels and descriptions", () => {
    const answers: Record<string, string> = {};
    QUESTIONS.forEach((q) => { answers[q.id] = "A"; });
    const result = matchShrimpType(answers);
    expect(result.dimensions.BRAIN).toHaveProperty("level");
    expect(result.dimensions.BRAIN).toHaveProperty("score");
    expect(result.dimensions.BRAIN).toHaveProperty("desc");
    expect(typeof result.dimensions.BRAIN.desc).toBe("string");
  });
});
