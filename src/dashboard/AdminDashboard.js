"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateSalesReport = generateSalesReport;
exports.topSellingProducts = topSellingProducts;
function generateSalesReport(orders) {
    var report = {
        Shirt: 0,
        "T-Shirt": 0,
        Jeans: 0,
        Jacket: 0,
        Shorts: 0,
    };
    orders.forEach(function (order) {
        return order.products.forEach(function (p) {
            report[p.category] += p.price;
        });
    });
    return report;
}
function topSellingProducts(orders) {
    var productMap = new Map();
    orders.forEach(function (order) {
        return order.products.forEach(function (p) {
            if (!productMap.has(p.id))
                productMap.set(p.id, { product: p, qty: 0 });
            productMap.get(p.id).qty++;
        });
    });
    return Array.from(productMap.values())
        .sort(function (a, b) { return b.qty - a.qty; })
        .slice(0, 3)
        .map(function (p) { return p.product; });
}
