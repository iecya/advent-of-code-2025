interface State {
    timesAtZero: number
}

export function retrieveSafePassword(input: string): number {
    let state: State = { timesAtZero: 0 }

    return state.timesAtZero;
}