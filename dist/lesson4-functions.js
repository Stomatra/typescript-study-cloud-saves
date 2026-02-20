"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function add(a, b) {
    return a + b;
}
const mul = (a, b) => a * b;
function greet(name, title) {
    if (title)
        return `${title},${name}`;
    return name;
}
function greet2(name, title = "Mr./Ms.") {
    return `${title},${name}`;
}
function sumAll(...nums) {
    return nums.reduce((acc, n) => acc + n, 0);
}
//# sourceMappingURL=lesson4-functions.js.map