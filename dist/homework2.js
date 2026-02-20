"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function toUpper(s) {
    if (typeof s === "string") {
        return s.toUpperCase();
    }
    else {
        return "NOT_A_STRING";
    }
}
function sum(arr) {
    if (Array.isArray(arr) && arr.every(item => typeof item === "number")) {
        return arr.reduce((a, b) => a + b, 0);
    }
    return 0;
}
//unknown 是 TypeScript 中 “安全的任意类型”：它表示变量可以存储任何类型的值（和 any 类似），但不能直接使用（比如调用方法、运算），必须先做类型判断 / 类型断言，这是它和 any 的核心区别（any 可以随意使用，会失去类型校验）。
//为什么用 unknown？因为后续变量值可能是字符串，也可能是数字，无法确定具体类型，用 unknown 是最严谨的选择（比 any 更安全）。
//# sourceMappingURL=homework2.js.map