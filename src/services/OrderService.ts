import type { Product } from "../models/Product";
import type { Order, OrderStatus, OrderLog } from "../models/Order";

export function createOrderService() {
  let orders: Order[] = [];

  function placeOrder(userId: number, products: Product[]): OrderLog {
    const total = products.reduce((s, p) => s + p.price, 0);

    const order: Order = {
      orderId: Date.now(),
      userId,
      products,
      totalAmount: total,
      status: "Pending",
    };

    orders.push(order);
    return `Order_${order.orderId}_created`;
  }

  function updateOrderStatus(orderId: number, status: OrderStatus): OrderLog {
    const order = orders.find(o => o.orderId === orderId);
    if (!order) throw new Error("Order not found");
    order.status = status;
    return `Order_${orderId}_updated_${status}`;
  }

  function removeOrder(orderId: number): OrderLog {
    orders = orders.filter(o => o.orderId !== orderId);
    return `Order_${orderId}_removed`;
  }

  return { placeOrder, updateOrderStatus, removeOrder, listOrders: () => [...orders] };
}
