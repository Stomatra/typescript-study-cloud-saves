"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function toUserMap(users) {
    const userMap = {};
    for (const user of users) {
        userMap[user.id] = user;
    }
    return userMap;
}
const users = [
    { id: "1", name: "Tom", age: 18, role: "user" },
    { id: "2", name: "Amy", age: 20, role: "admin" }
];
const userMap = toUserMap(users);
console.log(userMap["1"]);
//# sourceMappingURL=lesson6-homework.js.map