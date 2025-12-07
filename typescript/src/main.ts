import { run } from "node:test";
import { retrieveSafePassword } from "./day01";
import { parseFile } from "./util";

export function runChallenges() {
    console.log(`[DAY 1 - CHALLENGE 1] Retrieve safe password: ${retrieveSafePassword(parseFile("../inputs/day-1-1.txt"))}`)
}

runChallenges();