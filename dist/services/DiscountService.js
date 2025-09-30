export function applyDiscount(product, discount) {
    return product.price - (product.price * discount) / 100;
}
