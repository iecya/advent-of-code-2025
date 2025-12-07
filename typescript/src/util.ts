import * as fs from 'fs';
import { Instruction } from "./types";


function parseDirection(ch: string): "L" | "R" {
    if (ch == "L" || ch == "R") return ch;
    throw new Error(`Invalid direction '${ch}'`)
}

export function parseInput(raw: string): Instruction[] {
    return raw.trim().split(/\r?\n/).map(line => ({
        direction: parseDirection(line[0]),
        distance: Number(line.slice(1))
    }))

}

export function parseFile(filename: string): Instruction[] {
    const text = fs.readFileSync(filename, "utf-8").trim();

    return parseInput(text)
}