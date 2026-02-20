"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//1)原始类型
let a = 1;
let b = "hi";
let c = true;
//2)数组
let nums = [1, 2, 3];
let names = ["a", "b"];
//3)any(能不用就不用)
let something = 123;
something = "now string";
something.toFixed(); //不会报错，但可能运行时炸
//4)unknown(更安全的“我还不知道是什么类型”)
let input = Math.random() > 0.5 ? "ok" : 123;
//input.toUpperCase(); //×不能直接用
if (typeof input === "string") {
    console.log(input.toUpperCase()); //经过缩小类型后可用
}
//5)void(通常用于函数无返回值)
function logMessage(msg) {
    console.log(msg);
}
//6)null/undefined(strict下要更谨慎)
let maybe = undefined;
maybe = "done";
//# sourceMappingURL=lesson2-basic-types.js.map