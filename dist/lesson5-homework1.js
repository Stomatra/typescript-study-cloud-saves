"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function identity(x) {
    return x;
}
function pluck(arr, key) {
    return arr.map((item) => item[key]);
}
const users = [
    { name: "a", age: 1 },
    { name: "b", age: 2 },
];
const names = pluck(users, "name");
console.log(names);
console.log(typeof names[0]);
const ages = pluck(users, "age");
console.log(ages);
console.log(typeof ages[0]);
//keyof T：取属性名 → 提取对象类型 T 的所有属性名，组成联合类型（比如 "name" | "age"），核心用于约束属性名的合法性；
//T[K]：取属性类型 → 根据属性名 K，获取 T 中该属性的类型（比如 string/number），核心用于精准推断属性值的类型；
//# sourceMappingURL=lesson5-homework1.js.map