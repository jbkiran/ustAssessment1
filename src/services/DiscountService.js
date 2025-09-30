"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.applyDiscount = applyDiscount;
function applyDiscount(product, discount) {
    return product.price - (product.price * discount) / 100;
}
