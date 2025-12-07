export interface State {
    timesAtZero: number,
    position: number
}

export interface Instruction {
    direction: "L" | "R",
    distance: number
}