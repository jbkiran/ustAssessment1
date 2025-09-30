export function createOrderService() {
    let orders = [];
    function placeOrder(userId, products) {
        const total = products.reduce((s, p) => s + p.price, 0);
        const order = {
            orderId: Date.now(),
            userId,
            products,
            totalAmount: total,
            status: "Pending",
        };
        orders.push(order);
        return `Order_${order.orderId}_created`;
    }
    function updateOrderStatus(orderId, status) {
        const order = orders.find(o => o.orderId === orderId);
        if (!order)
            throw new Error("Order not found");
        order.status = status;
        return `Order_${orderId}_updated_${status}`;
    }
    function removeOrder(orderId) {
        orders = orders.filter(o => o.orderId !== orderId);
        return `Order_${orderId}_removed`;
    }
    return { placeOrder, updateOrderStatus, removeOrder, listOrders: () => [...orders] };
}
