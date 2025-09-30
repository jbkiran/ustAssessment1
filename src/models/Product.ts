export type Size = "S" | "M" | "L" | "XL" | "XXL";
export type Category = "Shirt" | "T-Shirt" | "Jeans" | "Jacket" | "Shorts";

export interface Product {
  id: number;
  title: string;
  price: number;
  size: Size;
  category: Category;
  stock: number;
}
