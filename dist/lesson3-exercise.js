"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function canDeletePost(role) {
    if (role === "admin") {
        return true;
    }
    else {
        return false;
    }
}
function getDisplayName(input) {
    if (typeof input === "string") {
        return input;
    }
    else {
        return input.name;
    }
}
//# sourceMappingURL=lesson3-exercise.js.map