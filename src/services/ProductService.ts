import type { Product } from "../models/Product";
import type { UserRole } from "../models/User";

export type ProductUpdateDTO = Partial<Product>;

export function createProductService() {
  let products: Product[] = [];

  function addProduct(userRole: UserRole, product: Product): void {
    if (userRole !== "admin") throw new Error("Only admin can add products");
    products.push(product);
  }

  function updateProduct(userRole: UserRole, id: number, update: ProductUpdateDTO): void {
    if (userRole !== "admin") throw new Error("Only admin can update products");
    products = products.map(p => (p.id === id ? { ...p, ...update } : p));
  }

  function deleteProduct(userRole: UserRole, id: number): void {
    if (userRole !== "admin") throw new Error("Only admin can delete products");
    products = products.filter(p => p.id !== id);
  }

  function filterBy<T extends keyof Product>(key: T, value: Product[T]): Product[] {
    return products.filter(p => p[key] === value);
  }

  function sortBy<T extends keyof Product>(key: T, asc: boolean = true): Product[] {
    return [...products].sort((a, b) =>
      asc ? (a[key] > b[key] ? 1 : -1) : (a[key] < b[key] ? 1 : -1)
    );
  }

  return { addProduct, updateProduct, deleteProduct, filterBy, sortBy, getProducts: () => products };
}
