"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function first(arr) {
    return arr[0];
}
const a = first([1, 2, 3]);
const b = first(["x", "y", "z"]);
console.log(a);
console.log(b);
function pair(a, b) {
    return [a, b];
}
const p = pair("id", 123);
console.log(p);
function lengthOf(x) {
    return x.length;
}
console.log(lengthOf("hello"));
console.log(lengthOf([1, 2, 3]));
function mapArray(arr, mapper) {
    return arr.map(mapper);
}
const r1 = mapArray([1, 2, 3], x => x * 2);
const r2 = mapArray(["a", "bb"], s => s.length);
console.log(r1);
console.log(r2);
//# sourceMappingURL=lesson5-generics.js.map