import type { Product, Category } from "../models/Product";
import type { Order } from "../models/Order";

export function generateSalesReport(orders: Order[]): Record<Category, number> {
  const report: Record<Category, number> = {
    Shirt: 0,
    "T-Shirt": 0,
    Jeans: 0,
    Jacket: 0,
    Shorts: 0,
  };

  orders.forEach(order =>
    order.products.forEach(p => {
      report[p.category] += p.price;
    })
  );

  return report;
}

export function topSellingProducts(orders: Order[]): ReadonlyArray<Product> {
  const productMap = new Map<number, { product: Product; qty: number }>();

  orders.forEach(order =>
    order.products.forEach(p => {
      if (!productMap.has(p.id)) productMap.set(p.id, { product: p, qty: 0 });
      productMap.get(p.id)!.qty++;
    })
  );

  return Array.from(productMap.values())
    .sort((a, b) => b.qty - a.qty)
    .slice(0, 3)
    .map(p => p.product);
}
