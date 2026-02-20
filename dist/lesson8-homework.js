"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function isConfig(x) {
    if (typeof x !== "object" || typeof x === null)
        return false;
    const obj = x;
    if (typeof obj.host !== "string")
        return false;
    if (typeof obj.port !== "number")
        return false;
    if (obj.debug !== undefined && typeof obj.debug !== "boolean")
        return false;
    return true;
}
function assertConfig(x) {
    if (!isConfig(x)) {
        throw new Error("Invaild Config");
    }
}
function loadConfig(x) {
    assertConfig(x);
    return x;
}
const config1 = { host: "Laptop", port: 25575, debug: true };
const config2 = { host: "Laptop2", port: 25565, debug: "25565" };
console.log(loadConfig(config1));
try {
    console.log(loadConfig(config2));
}
catch (e) {
    console.log("error:", e);
}
//# sourceMappingURL=lesson8-homework.js.map