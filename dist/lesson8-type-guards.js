"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function normalize(x) {
    if (typeof x === "string") {
        return x.trim();
    }
    return x.toFixed(2);
}
function talk(pet) {
    if ("meow" in pet) {
        pet.meow();
    }
    else {
        pet.bark();
    }
}
class ApiError extends Error {
    code;
    constructor(code, message) {
        super(message);
        this.code = code;
    }
}
function handle(err) {
    if (err instanceof ApiError) {
        console.log(err.code, err.message);
    }
}
//# sourceMappingURL=lesson8-type-guards.js.map