"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUserService = createUserService;
function createUserService() {
    var users = [];
    function registerUser(user) {
        users.push(user);
    }
    function getUser(id) {
        return users.find(function (u) { return u.id === id; });
    }
    function listUsers() {
        return __spreadArray([], users, true);
    }
    function getProperty(obj, key) {
        return obj[key];
    }
    return { registerUser: registerUser, getUser: getUser, listUsers: listUsers, getProperty: getProperty };
}
