"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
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
exports.createProductService = createProductService;
function createProductService() {
    var products = [];
    function addProduct(userRole, product) {
        if (userRole !== "admin")
            throw new Error("Only admin can add products");
        products.push(product);
    }
    function updateProduct(userRole, id, update) {
        if (userRole !== "admin")
            throw new Error("Only admin can update products");
        products = products.map(function (p) { return (p.id === id ? __assign(__assign({}, p), update) : p); });
    }
    function deleteProduct(userRole, id) {
        if (userRole !== "admin")
            throw new Error("Only admin can delete products");
        products = products.filter(function (p) { return p.id !== id; });
    }
    function filterBy(key, value) {
        return products.filter(function (p) { return p[key] === value; });
    }
    function sortBy(key, asc) {
        if (asc === void 0) { asc = true; }
        return __spreadArray([], products, true).sort(function (a, b) {
            return asc ? (a[key] > b[key] ? 1 : -1) : (a[key] < b[key] ? 1 : -1);
        });
    }
    return { addProduct: addProduct, updateProduct: updateProduct, deleteProduct: deleteProduct, filterBy: filterBy, sortBy: sortBy, getProducts: function () { return products; } };
}
