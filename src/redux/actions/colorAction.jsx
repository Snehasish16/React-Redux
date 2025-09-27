export function redButton() {
    return { type: "red" }
}
export function greenButton() {
    return { type: "green" }
}
export function blueButton() {
    return { type: "blue" }
}
export function skyButton() {
    return { type: "sky" }
}
export function updateColor(data) {
    return { type: "updateClr", payload: data }
}