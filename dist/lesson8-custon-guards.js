"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function isUser(x) {
    if (typeof x !== "object" || x === null)
        return false;
    const obj = x;
    return typeof obj.id === "string" && typeof obj.name === "string";
}
function printUser(x) {
    if (isUser(x)) {
        console.log(x.id, x.name);
    }
    else {
        console.log("Not a user");
    }
}
//# sourceMappingURL=lesson8-custon-guards.js.map