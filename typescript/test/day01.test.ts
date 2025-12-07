// test/day01.test.ts
import { describe, it, expect } from "vitest";
import { retrieveSafePassword } from "../src/day01";

describe("Day 1 - Part 1", () => {
  it("works on a simple example", () => {
    const input = "example";
    const result = retrieveSafePassword(input);
    expect(result).toBe(0); // update once you implement real logic
  });
});
