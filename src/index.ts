import type { Product } from "./models/Product";
import type { User } from "./models/User";
import { createProductService } from "./services/ProductService";
import { createUserService } from "./services/UserService";
import { createOrderService } from "./services/OrderService";
import { processPayment } from "./services/PaymentService";
import { applyDiscount } from "./services/DiscountService";
import { generateSalesReport, topSellingProducts } from "./dashboard/AdminDashboard";

async function main() {
  const productService = createProductService();
  const userService = createUserService();
  const orderService = createOrderService();

  const user1: User = { id: 1, name: "John", email: "john@test.com", role: "customer" };
  const admin: User = { id: 2, name: "Admin", email: "admin@test.com", role: "admin" };

  userService.registerUser(user1);
  userService.registerUser(admin);

  const product1: Product = { id: 1, title: "Slim Fit Shirt", price: 1500, size: "M", category: "Shirt", stock: 10 };
  const product2: Product = { id: 2, title: "Casual T-Shirt", price: 800, size: "L", category: "T-Shirt", stock: 20 };

  productService.addProduct("admin", product1);
  productService.addProduct("admin", product2);

  const orderLog = orderService.placeOrder(user1.id, [product1, product2]);
  console.log(orderLog);

  try {
    const result = await processPayment({ method: "upi", upiId: "johnny@upi" });
    console.log(result);
  } catch (err) {
    console.error(err);
  }


  const discounted = applyDiscount(product1, 10);
  console.log(`Discounted Price: ${discounted}`);

  const orders = orderService.listOrders();
  console.log("Sales Report:", generateSalesReport(orders));
  console.log("Top Products:", topSellingProducts(orders));
}

main();
