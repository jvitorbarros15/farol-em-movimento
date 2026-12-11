import { test } from "node:test";
import assert from "node:assert/strict";
import { contrastRatio } from "../lib/contrast.ts";

const pairs: [string, string, number][] = [
  ["#4E1A47", "#F4EFE7", 4.5],
  ["#4E1A47", "#fffdf9", 4.5],
  ["#566A49", "#F4EFE7", 4.5],
  ["#566A49", "#efe4d3", 4.5],
  ["#9C4429", "#F4EFE7", 4.5],
  ["#9C4429", "#efe4d3", 4.5],
  ["#7E5596", "#F4EFE7", 4.5],
  ["#B4553C", "#F4EFE7", 3],
  ["#F4EFE7", "#2B0F28", 4.5],
  ["#B691C6", "#2B0F28", 4.5],
  ["#E7C46B", "#2B0F28", 4.5],
  ["#2B0F28", "#E2856C", 4.5],
  ["#F4EFE7", "#566A49", 4.5],
];
for (const [fg, bg, min] of pairs)
  test(`${fg} on ${bg} >= ${min}`, () => assert.ok(contrastRatio(fg, bg) >= min));
