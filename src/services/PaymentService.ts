import type { Payment } from "../models/Payment";

export async function processPayment(payment: Payment): Promise<string> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (payment.method === "card" && payment.cardNumber.startsWith("4")) {
        resolve("Card payment successful");
      } else if (payment.method === "upi") {
        resolve("UPI payment successful");
      } else if (payment.method === "cod") {
        resolve("Cash on Delivery selected");
      } else {
        reject("Payment failed");
      }
    }, 500);
  });
}
