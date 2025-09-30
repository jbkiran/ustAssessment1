import type { Product } from "./Product";

export type OrderStatus = "Pending" | "Completed" | "Cancelled";

export interface Order {
  orderId: number;
  userId: number;
  products: Product[];
  totalAmount: number;
  status: OrderStatus;
}

export type OrderLog =
  | `Order_${number}_created`
  | `Order_${number}_updated_${OrderStatus}`
  | `Order_${number}_removed`;
