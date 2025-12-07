// test/day01.test.ts
import { describe, it, expect } from "vitest";
import { retrieveSafePassword } from "../src/day01";
import { Instruction } from "../src/types";

describe("Day 1 - Part 1", () => {
  it("works on a simple example", () => {
    const instructions: Instruction[] = [
      {direction: "L", distance: 68},
      {direction: "L", distance: 30},
      {direction: "R", distance: 48},
      {direction: "L", distance: 5},
      {direction: "R", distance: 60},
      {direction: "L", distance: 55},
      {direction: "L", distance: 1}, 
      {direction: "L", distance: 99},
      {direction: "R", distance: 14},
      {direction: "L", distance: 8},
      {direction: "L", distance: 306}
    ];
    const result = retrieveSafePassword(instructions);
    expect(result).toBe(4);
  });
});
