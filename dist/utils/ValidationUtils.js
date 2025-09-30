import { ValidationError } from "../models/Errors";
export function validateEmail(email) {
    if (!email.includes("@")) {
        throw new ValidationError("Invalid email format");
    }
}
export function validateStock(stock) {
    if (stock < 0) {
        throw new ValidationError("Stock cannot be negative");
    }
}
