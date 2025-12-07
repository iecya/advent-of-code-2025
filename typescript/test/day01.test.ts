// test/day01.test.ts
import { describe, it, expect } from "vitest";
import { retrieveSafePassword, Instruction } from "../src/day01";

describe("Day 1 - Part 1", () => {
  it("works on a simple example", () => {
    const instructions: Instruction[] = [
      {direction: "L", distance: 1}, 
      {direction: "R", distance: 1}
    ];
    const result = retrieveSafePassword(instructions);
    expect(result).toBe(1); // update once you implement real logic
  });
});
