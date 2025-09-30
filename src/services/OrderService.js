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
exports.createOrderService = createOrderService;
function createOrderService() {
    var orders = [];
    function placeOrder(userId, products) {
        var total = products.reduce(function (s, p) { return s + p.price; }, 0);
        var order = {
            orderId: Date.now(),
            userId: userId,
            products: products,
            totalAmount: total,
            status: "Pending",
        };
        orders.push(order);
        return "Order_".concat(order.orderId, "_created");
    }
    function updateOrderStatus(orderId, status) {
        var order = orders.find(function (o) { return o.orderId === orderId; });
        if (!order)
            throw new Error("Order not found");
        order.status = status;
        return "Order_".concat(orderId, "_updated_").concat(status);
    }
    function removeOrder(orderId) {
        orders = orders.filter(function (o) { return o.orderId !== orderId; });
        return "Order_".concat(orderId, "_removed");
    }
    return { placeOrder: placeOrder, updateOrderStatus: updateOrderStatus, removeOrder: removeOrder, listOrders: function () { return __spreadArray([], orders, true); } };
}
