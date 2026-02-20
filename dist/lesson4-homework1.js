"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function mapNumbers(arr, mapper) {
    const result = [];
    for (const num of arr) {
        const transformedNum = mapper(num);
        result.push(transformedNum);
    }
    return result;
}
console.log(mapNumbers([1, 2, 3], (x) => x * 2));
//# sourceMappingURL=lesson4-homework1.js.map