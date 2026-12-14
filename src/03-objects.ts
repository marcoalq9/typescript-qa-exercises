const products: { name: string; price: number; inStock: boolean }[] = [
    { name: "Sauce Labs Backpack", price: 29.99, inStock: true },
    { name: "Sauce Labs Bike Light", price: 9.99, inStock: true },
    { name: "Sauce Labs Fleece Jacket", price: 49.99, inStock: false },
];

for (const product of products) {
    if (product.price > 15) {
        console.log(`${product.name} - $${product.price}`);
    }
}

