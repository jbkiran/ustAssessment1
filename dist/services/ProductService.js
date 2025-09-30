export function createProductService() {
    let products = [];
    function addProduct(userRole, product) {
        if (userRole !== "admin")
            throw new Error("Only admin can add products");
        products.push(product);
    }
    function updateProduct(userRole, id, update) {
        if (userRole !== "admin")
            throw new Error("Only admin can update products");
        products = products.map(p => (p.id === id ? { ...p, ...update } : p));
    }
    function deleteProduct(userRole, id) {
        if (userRole !== "admin")
            throw new Error("Only admin can delete products");
        products = products.filter(p => p.id !== id);
    }
    function filterBy(key, value) {
        return products.filter(p => p[key] === value);
    }
    function sortBy(key, asc = true) {
        return [...products].sort((a, b) => asc ? (a[key] > b[key] ? 1 : -1) : (a[key] < b[key] ? 1 : -1));
    }
    return { addProduct, updateProduct, deleteProduct, filterBy, sortBy, getProducts: () => products };
}
