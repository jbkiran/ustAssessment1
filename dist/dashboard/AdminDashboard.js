export function generateSalesReport(orders) {
    const report = {
        Shirt: 0,
        "T-Shirt": 0,
        Jeans: 0,
        Jacket: 0,
        Shorts: 0,
    };
    orders.forEach(order => order.products.forEach(p => {
        report[p.category] += p.price;
    }));
    return report;
}
export function topSellingProducts(orders) {
    const productMap = new Map();
    orders.forEach(order => order.products.forEach(p => {
        if (!productMap.has(p.id))
            productMap.set(p.id, { product: p, qty: 0 });
        productMap.get(p.id).qty++;
    }));
    return Array.from(productMap.values())
        .sort((a, b) => b.qty - a.qty)
        .slice(0, 3)
        .map(p => p.product);
}
