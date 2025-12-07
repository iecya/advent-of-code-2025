import { describe, it, expect } from "vitest";
import { parseInput } from "../src/util";

describe("Input Parser", () => {
  it("Can correctly parse input", () => {
    const input: string = "L2\nR3\nR7\nL798";
    const result = parseInput(input);
    const expected = [
        {direction: "L", distance: 2},
        {direction: "R", distance: 3},
        {direction: "R", distance: 7},
        {direction: "L", distance: 798},
    ]
    expect(result).toStrictEqual(expected);
  });
});