"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function assertUser(x) {
    if (typeof x !== "object" || x === null)
        throw new Error("Not object");
    const obj = x;
    if (typeof obj.id !== "string" || typeof obj.name !== "string")
        throw new Error("Not User");
}
function loadAndUse(raw) {
    assertUser(raw);
    console.log(raw.id, raw.name);
}
//# sourceMappingURL=lesson8-assertion-function.js.map