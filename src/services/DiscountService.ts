import type { Product } from "../models/Product";

export function applyDiscount<T extends Product>(product: T, discount: number): number {
  return product.price - (product.price * discount) / 100;
}
