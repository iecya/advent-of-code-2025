interface State {
    timesAtZero: number,
    position: number
}

export interface Instruction {
    direction: "L" | "R",
    distance: number
}

class InvalidDialPosition extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'InvalidDialPosition';
  }
}

function applyInstruction(state: State, instruction: Instruction) {
    var currentPosition = state.position
    var currentTimesAtZero = state.timesAtZero
    let distance = instruction.distance % 100

    switch(instruction.direction) {
        case "L": currentPosition -= distance;
        break;

        case "R": currentPosition += distance;
        break;
    }

    if (currentPosition < 0) currentPosition += 100
    if (currentPosition > 99) currentPosition -= 100

    if (currentPosition === 0) currentTimesAtZero++

    return { timesAtZero: currentTimesAtZero, position: currentPosition }
}

export function retrieveSafePassword(input: Array<Instruction>): number {
    let state: State = { timesAtZero: 0, position: 0 }
    let finalState: State = input.reduce((state, instr) => applyInstruction(state, instr), state)

    return finalState.timesAtZero
}